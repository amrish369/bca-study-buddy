export type PaperQuestion = { qno: string; question: string; marks: number };
export function academicSession(year: number, intake: "July" | "January") {
  const start = intake === "January" ? year - 1 : year;
  return `${start}-${String(start + 1).slice(-2)}`;
}
export function isOfficialIgnouUrl(value: string) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" && (u.hostname === "ignou.ac.in" || u.hostname.endsWith(".ignou.ac.in"));
  } catch { return false; }
}
export function assignmentAction(text: string, hasUpload: boolean, reading: boolean, officialPending: boolean) {
  if (reading || officialPending) return "blocked";
  if (text.trim()) return "solve";
  return hasUpload ? "upload_unread" : "fetch_original";
}
