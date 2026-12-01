import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, ClipboardList } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { formatHTG } from "@/lib/format";
import { officeSkillsProgram as p } from "@/lib/institution";
import { usePrefs } from "@/lib/preferences";
import { copy } from "@/lib/site-copy";

export const Route = createFileRoute("/enrollment")({
  head: () => ({ meta: [ { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title: "Enrollment — Fees and steps | IFP" }, { name: "description", content: "Enroll at IFP: 500 HTG registration fee, 2,500 HTG training fee, four-month program. Enrollment is done with IFP staff." }, { property: "og:title", content: "Enrollment — Fees and steps | IFP" }, { property: "og:description", content: "Enroll at IFP: 500 HTG registration fee, 2,500 HTG training fee, four-month program. Enrollment is done with IFP staff." } ] }),
  component: Enrollment,
});

function Enrollment() {
  const { lang } = usePrefs();
  const e = copy.enrollment;
  return (
    <SiteLayout>
      <PageHero title={e.title[lang]} intro={e.intro[lang]} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{p.title[lang]} · {p.durationMonths} {copy.programs.months[lang]}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[[e.registration, p.fees.registration], [e.training, p.fees.training]].map(([label, n]) => (
            <div key={(label as { en: string }).en} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <p className="text-muted-foreground">{(label as { en: string; fr: string })[lang]}</p>
              <p className="mt-2 font-display text-4xl font-bold text-primary">{formatHTG(n as number, lang)}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">{e.stepsTitle[lang]}</h2>
            <ol className="mt-5 space-y-4">
              {e.steps.map((s, i) => (
                <li key={s.en} className="flex gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal text-sm font-bold text-teal-foreground">{i + 1}</span>
                  <span className="pt-1">{s[lang]}</span>
                </li>
              ))}
            </ol>
            <Button asChild className="mt-6"><Link to="/contact">{copy.nav.contact[lang]}</Link></Button>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl bg-muted/60 p-5">
              <h3 className="flex items-center gap-2 font-semibold"><CalendarClock className="size-5 text-primary" />{e.schedulesTitle[lang]}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.schedulesText[lang]}</p>
            </div>
            <div className="rounded-xl bg-muted/60 p-5">
              <h3 className="flex items-center gap-2 font-semibold"><ClipboardList className="size-5 text-primary" />{e.requirementsTitle[lang]}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.requirementsText[lang]}</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
