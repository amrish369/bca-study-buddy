import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Crown } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudyNotice } from "@/components/StudyNotice";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { PREMIUM_PLAN } from "@/lib/business";

export const Route = createFileRoute("/premium")({
  head: () => ({
    meta: [
      { title: `IGNOU Premium — ₹${PREMIUM_PLAN.priceInr}/semester | IGNOU Assignment Hub` },
      {
        name: "description",
        content: `All solved assignments and unlimited AI answers for IGNOU students at ₹${PREMIUM_PLAN.priceInr} per semester. English and Hindi medium.`,
      },
      { property: "og:title", content: "IGNOU Assignment Hub Premium" },
    ],
  }),
  component: PremiumPage,
});

function PremiumPage() {
  const msg = `Namaste! Mujhe IGNOU Assignment Hub ka ${PREMIUM_PLAN.name} (₹${PREMIUM_PLAN.priceInr}/${PREMIUM_PLAN.period}) lena hai.\nNaam:\nEnrolment No.:\nProgramme:\nSession:`;
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Premium"
        title={`₹${PREMIUM_PLAN.priceInr} me poora semester`}
        subtitle="सभी हल किए गए असाइनमेंट + असीमित AI उत्तर — एक सेमेस्टर के लिए।"
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        <div className="rounded-2xl border-2 border-primary/40 bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 text-primary">
            <Crown className="h-5 w-5" />
            <span className="font-bold">{PREMIUM_PLAN.name}</span>
          </div>
          <p className="mt-3 text-4xl font-extrabold">
            ₹{PREMIUM_PLAN.priceInr}
            <span className="text-base font-medium text-muted-foreground"> / semester</span>
          </p>
          <ul className="mt-5 space-y-3">
            {PREMIUM_PLAN.benefits.map((b) => (
              <li key={b.en} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>
                  <span className="font-medium">{b.en}</span>
                  <br />
                  <span className="text-muted-foreground">{b.hi}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton message={msg} label="WhatsApp par Premium lo" />
            <Button asChild variant="outline" size="lg">
              <Link to="/assignment-maker">Free me try karo</Link>
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Online payment jald aa raha hai. Abhi order WhatsApp par confirm hota hai.
          </p>
        </div>
        <StudyNotice />
      </div>
    </SiteLayout>
  );
}
