import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { FileText, PenLine, ScanLine } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudyNotice } from "@/components/StudyNotice";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HANDWRITTEN_DELIVERY, HANDWRITTEN_PRICE_PER_COURSE_INR } from "@/lib/business";
import { assignmentProgrammes } from "@/lib/assignment-subjects";

export const Route = createFileRoute("/handwritten")({
  head: () => ({
    meta: [
      { title: "Handwritten IGNOU Assignment PDF — Scanned | IGNOU Assignment Hub" },
      {
        name: "description",
        content:
          "Order a scanned handwritten IGNOU assignment PDF in English or Hindi medium for BA, B.Com, BCA and compulsory UG courses.",
      },
      { property: "og:title", content: "Handwritten IGNOU Assignment PDF" },
    ],
  }),
  component: HandwrittenPage,
});

const steps = [
  { icon: PenLine, en: "Choose your courses and medium", hi: "अपने कोर्स और माध्यम चुनें" },
  { icon: ScanLine, en: "We hand-write and scan it", hi: "हम हाथ से लिखकर स्कैन करते हैं" },
  { icon: FileText, en: HANDWRITTEN_DELIVERY.en, hi: HANDWRITTEN_DELIVERY.hi },
];

function HandwrittenPage() {
  const [f, setF] = useState({
    name: "",
    enrolment: "",
    programme: assignmentProgrammes[0]!.label,
    courses: "",
    medium: "English",
  });
  const count = f.courses.split(/[,\s]+/).filter(Boolean).length;
  const total =
    HANDWRITTEN_PRICE_PER_COURSE_INR != null ? HANDWRITTEN_PRICE_PER_COURSE_INR * count : null;
  const ready = f.name.trim() && f.enrolment.trim() && count > 0;
  const msg = `Namaste! Mujhe handwritten assignment ki scanned PDF chahiye.\nNaam: ${f.name}\nEnrolment No.: ${f.enrolment}\nProgramme: ${f.programme}\nCourse codes: ${f.courses}\nMedium: ${f.medium}${total != null ? `\nTotal: ₹${total}` : ""}`;
  const input = "mt-1 w-full rounded-lg border border-input bg-background p-2 text-sm";
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Handwritten PDF"
        title="Handwritten assignment, scanned PDF me"
        subtitle="हाथ से लिखा असाइनमेंट, स्कैन की हुई PDF — कोई कूरियर नहीं।"
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.en} className="rounded-xl border border-border bg-card p-4 text-sm">
              <s.icon className="h-5 w-5 text-primary" />
              <p className="mt-2 font-semibold">{s.en}</p>
              <p className="text-muted-foreground">{s.hi}</p>
            </div>
          ))}
        </div>
        <div className="space-y-3 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-semibold">Order details</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Name
              <input
                className={input}
                value={f.name}
                onChange={(e) => setF({ ...f, name: e.target.value })}
              />
            </label>
            <label className="text-sm">
              Enrolment No.
              <input
                className={input}
                value={f.enrolment}
                onChange={(e) => setF({ ...f, enrolment: e.target.value })}
              />
            </label>
            <label className="text-sm">
              Programme
              <select
                className={input}
                value={f.programme}
                onChange={(e) => setF({ ...f, programme: e.target.value })}
              >
                {assignmentProgrammes.map((p) => (
                  <option key={p.code}>{p.label}</option>
                ))}
                <option>Other</option>
              </select>
            </label>
            <label className="text-sm">
              Medium
              <select
                className={input}
                value={f.medium}
                onChange={(e) => setF({ ...f, medium: e.target.value })}
              >
                <option value="English">English</option>
                <option value="Hindi">हिन्दी</option>
              </select>
            </label>
            <label className="text-sm sm:col-span-2">
              Course codes (comma se alag)
              <input
                className={input}
                placeholder="BEVAE-181, BEGAE-182"
                value={f.courses}
                onChange={(e) => setF({ ...f, courses: e.target.value })}
              />
            </label>
          </div>
          <p className="text-sm">
            {total != null ? (
              <>
                Price: ₹{HANDWRITTEN_PRICE_PER_COURSE_INR} per course · <b>Total ₹{total}</b> (
                {count} course)
              </>
            ) : (
              <span className="text-muted-foreground">Price jald announce hoga.</span>
            )}
          </p>
          <WhatsAppButton message={msg} label="WhatsApp par order karo" disabled={!ready} />
          {!ready && (
            <p className="text-xs text-muted-foreground">
              Naam, enrolment number aur kam se kam ek course code bharo.
            </p>
          )}
        </div>
        <StudyNotice />
      </div>
    </SiteLayout>
  );
}
