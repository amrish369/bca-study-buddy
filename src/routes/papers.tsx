import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { FileText, FileCheck2, Search, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { semesters, subjectsBySemester, papersForCourse } from "@/lib/data";
import { StudyVideos } from "@/components/StudyVideos";
import { getPaperUrl } from "@/lib/papers.functions";
import { PaperSolution } from "@/components/PaperSolution";


export const Route = createFileRoute("/papers")({
  head: () => ({
    meta: [
      { title: "IGNOU BCA Previous Year Question Papers (PYQ) — IGNOU Assignment Hub" },
      {
        name: "description",
        content:
          "Download IGNOU BCA previous year question papers semester-wise and course-wise. June & December sessions with solved answers.",
      },
      { property: "og:title", content: "IGNOU BCA Previous Year Question Papers" },
      { property: "og:description", content: "Year-wise IGNOU BCA PYQ database with solved answers." },
    ],
    links: [{ rel: "canonical", href: "/papers" }],
  }),
  component: PapersPage,
});

function PaperRow({
  courseCode,
  year,
  session,
  hasSolution,
}: {
  courseCode: string;
  year: number;
  session: "June" | "December";
  hasSolution: boolean;
}) {
  const fetchPaperUrl = useServerFn(getPaperUrl);
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    const pending = toast.loading(`Fetching ${courseCode} ${session} ${year} paper…`);
    try {
      const result = await fetchPaperUrl({ data: { courseCode, year, session } });
      toast.dismiss(pending);
      if (result.pdfUrl) {
        toast.success(`${courseCode} ${session} ${year} paper found — opening PDF`);
        window.open(result.pdfUrl, "_blank", "noopener,noreferrer");
      } else {
        toast.error(
          `${courseCode} ${session} ${year} paper is not available online yet. We'll keep checking IGNOU's site.`,
        );
      }
    } catch (error) {
      console.error(error);
      toast.dismiss(pending);
      toast.error("Could not reach the paper server. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2">
      <span className="text-sm font-medium">
        {session} {year}
      </span>
      <div className="flex items-center gap-2">
        {hasSolution && (
          <Badge className="bg-success/15 text-success hover:bg-success/15">
            <FileCheck2 className="mr-1 h-3 w-3" /> Solved
          </Badge>
        )}
        <Button
          size="sm"
          variant="outline"
          className="h-8"
          onClick={handleDownload}
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="mr-1 h-3.5 w-3.5" />
          )}
          PDF
        </Button>
      </div>
      <PaperSolution courseCode={courseCode} year={year} session={session} />
    </div>
  );
}

function PapersPage() {

  const [sem, setSem] = useState(1);
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<[number, number]>([2025, 2021]);
  const ranges: Array<{ label: string; r: [number, number] }> = [
    { label: "2021–2025", r: [2025, 2021] },
    { label: "Last 10 yrs", r: [2025, 2016] },
    { label: "2010–2015", r: [2015, 2010] },
    { label: "2005–2009", r: [2009, 2005] },
    { label: "All 20 yrs", r: [2025, 2005] },
  ];

  const subjects = useMemo(() => {
    const list = subjectsBySemester(sem);
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter(
      (s) => s.title.toLowerCase().includes(q) || s.courseCode.toLowerCase().includes(q),
    );
  }, [sem, query]);

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="PYQ Database"
        title="Previous Year Question Papers"
        subtitle="Browse IGNOU BCA question papers by semester and course. Each subject lists June & December sessions with solved answers where available."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {semesters.map((s) => (
              <button
                key={s}
                onClick={() => setSem(s)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  sem === s
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                Sem {s}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search subject or course code"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {ranges.map((x) => (
            <button
              key={x.label}
              onClick={() => setRange(x.r)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${range[0] === x.r[0] && range[1] === x.r[1] ? "bg-secondary text-secondary-foreground ring-2 ring-primary" : "border border-border bg-card text-muted-foreground"}`}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {subjects.map((s) => {
            const list = papersForCourse(s.courseCode);
            return (
              <div key={s.courseCode + s.semester} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Badge variant="secondary" className="font-mono">{s.courseCode}</Badge>
                    <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.credits} credits · {s.units} units</p>
                  </div>
                  <FileText className="h-6 w-6 shrink-0 text-primary" />
                </div>

                <div className="mt-4 max-h-[28rem] space-y-2 overflow-y-auto pr-1">
                  {list.filter((p) => p.year <= range[0] && p.year >= range[1]).map((p) => (
                    <PaperRow
                      key={p.year + p.session}
                      courseCode={s.courseCode}
                      year={p.year}
                      session={p.session}
                      hasSolution={p.hasSolution}
                    />
                  ))}
                </div>

                <StudyVideos
                  query={`IGNOU ${s.courseCode} ${s.title} question paper solution lecture`}
                  label={`${s.courseCode} paper solution videos`}
                />
              </div>
            );
          })}
        </div>

        {subjects.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No subjects match your search.</p>
        )}
      </div>
    </SiteLayout>
  );
}
