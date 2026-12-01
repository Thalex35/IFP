import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { usePrefs } from "@/lib/preferences";
import { copy } from "@/lib/site-copy";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [ { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title: "About IFP — Mission, vision and values" }, { name: "description", content: "Learn about the Institut de Formation Professionnelle: its mission, vision and core values." }, { property: "og:title", content: "About IFP — Mission, vision and values" }, { property: "og:description", content: "Learn about the Institut de Formation Professionnelle: its mission, vision and core values." } ] }),
  component: About,
});

function About() {
  const { lang } = usePrefs();
  const a = copy.about;
  return (
    <SiteLayout>
      <PageHero title={a.title[lang]} intro={a.intro[lang]} />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        {[[copy.home.missionTitle, copy.home.missionText], [a.visionTitle, a.visionText]].map(([t, x]) => (
          <div key={t!.en} className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-2xl font-bold">{t![lang]}</h2>
            <p className="mt-3 text-muted-foreground">{x![lang]}</p>
          </div>
        ))}
      </section>
      <section className="bg-muted/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-3xl font-bold">{a.valuesTitle[lang]}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.values.map((v) => (
              <div key={v.title.en} className="rounded-xl border-l-4 border-teal bg-card p-5">
                <h3 className="font-semibold">{v.title[lang]}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.text[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="font-display text-3xl font-bold">{a.growthTitle[lang]}</h2>
        <p className="mt-4 text-lg text-muted-foreground">{a.growthText[lang]}</p>
      </section>
    </SiteLayout>
  );
}
