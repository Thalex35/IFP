import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { formatHTG } from "@/lib/format";
import { trainingPrograms } from "@/lib/institution";
import { usePrefs } from "@/lib/preferences";
import { copy } from "@/lib/site-copy";

export const Route = createFileRoute("/programs")({
  head: () => ({ meta: [ { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title: "Programs — IFP Informatics & Office Skills" }, { name: "description", content: "Four-month Informatics & Office Skills program: computers, Windows, internet, Google tools, ChatGPT and Microsoft Word." }, { property: "og:title", content: "Programs — IFP Informatics & Office Skills" }, { property: "og:description", content: "Four-month Informatics & Office Skills program: computers, Windows, internet, Google tools, ChatGPT and Microsoft Word." } ] }),
  component: Programs,
});

function Programs() {
  const { lang } = usePrefs();
  const c = copy.programs;
  return (
    <SiteLayout>
      <PageHero title={c.title[lang]} intro={c.intro[lang]} />
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16">
        {trainingPrograms.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="flex flex-col justify-between gap-4 border-b border-border p-6 md:flex-row md:items-center">
              <h2 className="font-display text-2xl font-bold md:text-3xl">{p.title[lang]}</h2>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal/15 px-3 py-1 text-sm font-semibold text-teal-strong">
                <Clock className="size-4" /> {p.durationMonths} {c.months[lang]}
              </span>
            </div>
            <div className="grid gap-8 p-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{c.modules[lang]}</h3>
                <ol className="mt-4 space-y-3">
                  {p.modules.map((m, i) => (
                    <li key={m.id} className="flex items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                      <span className="font-medium">{m.title[lang]}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl bg-muted/60 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{c.fees[lang]}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div><dt className="text-muted-foreground">{copy.enrollment.registration[lang]}</dt><dd className="font-display text-xl font-bold">{formatHTG(p.fees.registration, lang)}</dd></div>
                  <div><dt className="text-muted-foreground">{copy.enrollment.training[lang]}</dt><dd className="font-display text-xl font-bold">{formatHTG(p.fees.training, lang)}</dd></div>
                </dl>
                <Button asChild className="mt-5 w-full"><Link to="/enrollment">{copy.home.ctaEnroll[lang]}</Link></Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
