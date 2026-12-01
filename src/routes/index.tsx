import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { officeSkillsProgram as p } from "@/lib/institution";
import { usePrefs } from "@/lib/preferences";
import { copy } from "@/lib/site-copy";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [ { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title: "IFP — Institut de Formation Professionnelle" }, { name: "description", content: "Practical, accessible vocational training. Apprendre • Se Former • Réussir." }, { property: "og:title", content: "IFP — Institut de Formation Professionnelle" }, { property: "og:description", content: "Practical, accessible vocational training. Apprendre • Se Former • Réussir." } ] }),
  component: Home,
});

function Home() {
  const { lang } = usePrefs();
  const h = copy.home;
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal">{h.eyebrow[lang]}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">{h.title[lang]}</h1>
          <p className="mt-6 max-w-2xl text-lg text-navy-foreground/80">{h.intro[lang]}</p>
          <p className="mt-4 font-display italic text-teal">{copy.slogan.fr}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/enrollment">{h.ctaEnroll[lang]} <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"><Link to="/programs">{h.ctaProgram[lang]}</Link></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
        <div>
          <div className="mb-3 h-1 w-10 rounded-full bg-teal" />
          <h2 className="font-display text-3xl font-bold">{h.missionTitle[lang]}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{h.missionText[lang]}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{h.currentProgram[lang]}</p>
          <h3 className="mt-2 font-display text-2xl font-bold">{p.title[lang]}</h3>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="size-4" /> {p.durationMonths} {copy.programs.months[lang]} · {p.modules.length} {copy.programs.modules[lang].toLowerCase()}</p>
          <ul className="mt-4 space-y-2">
            {p.modules.map((m) => (
              <li key={m.id} className="flex gap-2 text-sm"><CheckCircle2 className="size-4 shrink-0 text-teal" /> {m.title[lang]}</li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-2 px-0"><Link to="/programs">{h.ctaProgram[lang]} <ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="bg-muted/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-3xl font-bold">{h.whyTitle[lang]}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.values.map((v) => (
              <div key={v.title.en} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold">{v.title[lang]}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.text[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold">{h.contactTitle[lang]}</h2>
            <p className="mt-1 text-primary-foreground/85">{h.contactText[lang]}</p>
          </div>
          <Button asChild variant="secondary" size="lg"><Link to="/contact">{copy.nav.contact[lang]}</Link></Button>
        </div>
      </section>
    </SiteLayout>
  );
}
