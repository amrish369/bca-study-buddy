import { isOfficialIgnouUrl } from "./assignment-policy";

function links(html: string, base: string) {
  const out: string[] = [];
  for (const m of html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)) {
    try {
      const u = new URL((m[1] ?? "").replace(/&amp;/g, "&"), base).href;
      if (isOfficialIgnouUrl(u) && /\/assignments\//i.test(u)) out.push(u);
    } catch { /* malformed official link */ }
  }
  return [...new Set(out)];
}
async function getHtml(url: string) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) return "";
    return (await r.text()).slice(0, 500000);
  } catch { return ""; }
}
function normalize(s: string) { return decodeURIComponent(s).toLowerCase().replace(/[^a-z0-9]/g, ""); }

/** Bounded traversal of official IGNOU directories; no fabricated archive or third-party answer sites. */
export async function findOriginalAssignment(courseCode: string, session: string, medium: string): Promise<string | null> {
  const code = normalize(courseCode);
  const startYear = session.split("-")[0] ?? "";
  const nextYear = String(Number(startYear) + 1);
  const short = `${startYear.slice(-2)}-${nextYear.slice(-2)}`;
  const roots = ["https://webservices.ignou.ac.in/assignments/Bachelor-Degree/Bachelor.htm", "https://webservices.ignou.ac.in/assignments/Master-Degree/Master.htm"];
  const undergrad = /^(bev|beg|bhd|bps|bhi|bso|bpa|bpc|bco|bca|bcs|mcs)/i.test(courseCode);
  const root = roots[undergrad ? 0 : 1]!;
  const html = await getHtml(root);
  if (!html) return null;
  const branches = links(html, root).filter((u) => {
    const path = u.toLowerCase();
    if (/^(bca|bcs|mcs)/i.test(courseCode)) return path.includes("/bca/");
    if (/^(bcoc|bcoe|bcos)/i.test(courseCode)) return path.includes("bcom");
    if (undergrad) return path.includes("cbcs/ba") || path.includes("cbcs/bcom");
    const prefix = code.replace(/\d.*$/, "");
    return normalize(path).includes(prefix);
  }).sort((a, b) => Number(b.includes(startYear.slice(-2))) - Number(a.includes(startYear.slice(-2))));
  const queue = branches.slice(0, 4).map((url) => ({ url, depth: 0 }));
  let visited = 0;
  while (queue.length && visited < 6) {
    const page = queue.shift()!; visited++;
    if (/\.pdf($|\?)/i.test(page.url)) continue;
    const body = await getHtml(page.url);
    if (!body) continue;
    const found = links(body, page.url);
    const pageHasSession = body.includes(startYear) && (body.includes(nextYear) || body.includes(short));
    const pdfs = found.filter((u) => /\.pdf($|\?)/i.test(u) && normalize(u).includes(code))
      .filter((u) => pageHasSession || u.includes(startYear) || u.includes(short))
      .sort((a, b) => {
        const rank = (u: string) => Number(normalize(u).includes(medium === "Hindi" ? "hindi" : "english")) + Number(u.includes(startYear)) * 2;
        return rank(b) - rank(a);
      });
    if (pdfs[0]) return pdfs[0]; // Printed course/session is checked again by the document reader.
    if (page.depth < 1) for (const url of found.filter((u) => /\.(html?|asp)($|\?)/i.test(u) && (u.includes(startYear) || u.includes(short))).slice(0, 2)) queue.push({ url, depth: page.depth + 1 });
  }
  return null;
}

export async function downloadOriginalPdf(url: string) {
  if (!isOfficialIgnouUrl(url)) throw new Error("Original PDF must be from an official IGNOU website.");
  const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "User-Agent": "Mozilla/5.0" } });
  if (!isOfficialIgnouUrl(r.url)) throw new Error("IGNOU redirected outside its official website.");
  if (!r.ok) throw new Error("Original PDF is temporarily unreachable. Please retry or upload your copy.");
  const limit = 15 * 1024 * 1024;
  const reader = r.body?.getReader();
  if (!reader) throw new Error("Original PDF download was empty.");
  const chunks: Uint8Array[] = []; let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) { await reader.cancel(); throw new Error("Original PDF is too large. Upload only your course pages."); }
    chunks.push(value);
  }
  const buf = new Uint8Array(length); let offset = 0;
  for (const chunk of chunks) { buf.set(chunk, offset); offset += chunk.length; }
  if (String.fromCharCode(...buf.subarray(0, 5)) !== "%PDF-") throw new Error("The official link did not return a PDF. Please upload your paper.");
  let bin = "";
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(bin);
}
