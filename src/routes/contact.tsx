import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { usePrefs } from "@/lib/preferences";
import { copy } from "@/lib/site-copy";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [ { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title: "Contact IFP — Institut de Formation Professionnelle" }, { name: "description", content: "Get in touch with IFP for information about its training program and enrollment." }, { property: "og:title", content: "Contact IFP — Institut de Formation Professionnelle" }, { property: "og:description", content: "Get in touch with IFP for information about its training program and enrollment." } ] }),
  component: Contact,
});

function Contact() {
  const { lang } = usePrefs();
  const c = copy.contact;
  return (
    <SiteLayout>
      <PageHero title={c.title[lang]} intro={c.intro[lang]} />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="flex items-start gap-4 rounded-2xl border border-dashed border-border bg-card p-8">
          <MessageCircle className="size-8 shrink-0 text-teal" />
          <p className="text-lg text-muted-foreground">{c.pending[lang]}</p>
        </div>
      </section>
    </SiteLayout>
  );
}
