import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import logo from "@/assets/ifp-logo.png";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/lib/preferences";
import { copy } from "@/lib/site-copy";

const links = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/programs", key: "programs" },
  { to: "/enrollment", key: "enrollment" },
  { to: "/contact", key: "contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const { lang, setLang, theme, toggleTheme } = usePrefs();
  const [open, setOpen] = useState(false);

  const controls = (
    <div className="flex items-center gap-2">
      <div className="flex rounded-full border border-border p-0.5 text-xs font-semibold">
        {(["fr", "en"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={copy.ui.theme[lang]}>
        {theme === "dark" ? <Sun /> : <Moon />}
      </Button>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center rounded-lg bg-logo px-2 py-1">
            <img src={logo} alt="IFP — Institut de Formation Professionnelle" className="h-11 w-auto" />
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: true }}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {copy.nav[l.key][lang]}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">{controls}</div>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label={copy.ui.menu[lang]}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <div className="border-t border-border px-4 py-3 lg:hidden">
            <nav className="flex flex-col">
              {links.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 text-sm font-medium" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>
                  {copy.nav[l.key][lang]}
                </Link>
              ))}
            </nav>
            <div className="mt-3">{controls}</div>
          </div>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-navy text-navy-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-bold">Institut de Formation Professionnelle</p>
            <p className="text-sm text-navy-foreground/70">{copy.slogan.fr}</p>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm text-navy-foreground/80">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-navy-foreground">{copy.nav[l.key][lang]}</Link>
            ))}
            <Link to="/login" className="text-teal hover:text-navy-foreground">{copy.nav.staff[lang]}</Link>
          </nav>
        </div>
        <p className="border-t border-navy-foreground/10 py-4 text-center text-xs text-navy-foreground/60">
          © {new Date().getFullYear()} IFP. {copy.footer.rights[lang]}
        </p>
      </footer>
    </div>
  );
}

export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-4 h-1 w-12 rounded-full bg-teal" />
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-navy-foreground/80">{intro}</p>
      </div>
    </section>
  );
}
