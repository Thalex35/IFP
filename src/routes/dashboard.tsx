import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Bell, BookOpen, CalendarCheck, CreditCard, LayoutDashboard, LogOut, Menu, Moon, Settings, Sun, Target, Users, UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/ifp-logo.png";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { usePrefs } from "@/lib/preferences";
import type { StaffRole } from "@/lib/staff-access";
import { getStaffAccess } from "@/lib/staff.functions";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — IFP staff" },
      { name: "description", content: "Private IFP staff dashboard." },
      { property: "og:title", content: "Dashboard — IFP staff" },
      { property: "og:description", content: "Private IFP staff dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

const T = (en: string, fr: string) => ({ en, fr });
const nav = [
  { icon: LayoutDashboard, label: T("Dashboard", "Tableau de bord"), active: true },
  { icon: Users, label: T("Students", "Étudiants") },
  { icon: UsersRound, label: T("Groups & Sessions", "Groupes et sessions") },
  { icon: CalendarCheck, label: T("Attendance", "Présences") },
  { icon: CreditCard, label: T("Payments", "Paiements") },
  { icon: BookOpen, label: T("Curriculum", "Programme") },
  { icon: Target, label: T("Institutional Strategy", "Stratégie institutionnelle") },
  { icon: Bell, label: T("Notifications", "Notifications") },
  { icon: Settings, label: T("Settings", "Paramètres") },
];
const cards = [
  T("Total students", "Total des étudiants"),
  T("Active students", "Étudiants actifs"),
  T("Groups", "Groupes"),
  T("Attendance", "Présences"),
  T("Payments", "Paiements"),
];
const tx = {
  welcome: T("Welcome", "Bienvenue"),
  roles: { administrator: T("Administrator", "Administrateur"), secretary: T("Secretary", "Secrétaire") },
  notConnected: T("Not connected yet", "Pas encore connecté"),
  later: T("Available in a later phase", "Disponible dans une phase ultérieure"),
  activity: T("Recent activity", "Activité récente"),
  noActivity: T("No activity recorded yet.", "Aucune activité enregistrée pour l’instant."),
  signOut: T("Sign out", "Se déconnecter"),
  denied: T("This account does not have staff access.", "Ce compte n’a pas d’accès au personnel."),
  backHome: T("Back to website", "Retour au site"),
  loading: T("Checking access…", "Vérification de l’accès…"),
};

function Dashboard() {
  const { lang, setLang, theme, toggleTheme } = usePrefs();
  const navigate = useNavigate();
  const check = useServerFn(getStaffAccess);
  const [state, setState] = useState<{ status: "loading" | "denied" } | { status: "ok"; role: StaffRole; email: string }>({ status: "loading" });
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) return navigate({ to: "/login" });
      try {
        const { role } = await check();
        if (!alive) return;
        if (!role) {
          await supabase.auth.signOut();
          setState({ status: "denied" });
        } else setState({ status: "ok", role, email: data.session.user.email ?? "" });
      } catch {
        if (alive) setState({ status: "denied" });
      }
    });
    return () => { alive = false; };
  }, [check, navigate]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/login" });
  }

  if (state.status !== "ok")
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
        <p className="text-muted-foreground">{state.status === "loading" ? tx.loading[lang] : tx.denied[lang]}</p>
        {state.status === "denied" && <Button asChild variant="outline"><Link to="/">{tx.backHome[lang]}</Link></Button>}
      </div>
    );

  const sidebar = (
    <aside className="flex h-full w-64 flex-col bg-navy text-navy-foreground">
      <div className="m-4 rounded-lg bg-logo px-3 py-2"><img src={logo} alt="IFP" className="h-10 w-auto" /></div>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map((n) => (
          <div
            key={n.label.en}
            aria-disabled={!n.active}
            title={n.active ? undefined : tx.later[lang]}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${n.active ? "bg-primary text-primary-foreground" : "text-navy-foreground/55"}`}
          >
            <n.icon className="size-4" /> {n.label[lang]}
          </div>
        ))}
      </nav>
      <button onClick={signOut} className="m-3 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-navy-foreground/80 hover:bg-navy-foreground/10">
        <LogOut className="size-4" /> {tx.signOut[lang]}
      </button>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div className="sticky top-0 hidden h-screen md:block">{sidebar}</div>
      {menu && (
        <div className="fixed inset-0 z-50 flex md:hidden" onClick={() => setMenu(false)}>
          {sidebar}
          <div className="flex-1 bg-navy/50" />
        </div>
      )}
      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b border-border px-4 md:px-8">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMenu(true)} aria-label="Menu"><Menu /></Button>
          <div className="hidden md:block" />
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-border p-0.5 text-xs font-semibold">
              {(["fr", "en"] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1 uppercase ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{l}</button>
              ))}
            </div>
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Theme">{theme === "dark" ? <Sun /> : <Moon />}</Button>
          </div>
        </header>
        <main className="space-y-6 p-4 md:p-8">
          <div>
            <h1 className="text-2xl font-bold">{tx.welcome[lang]}</h1>
            <p className="text-sm text-muted-foreground">{state.email} · {tx.roles[state.role][lang]}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {cards.map((c) => (
              <div key={c.en} className="rounded-xl border border-border bg-card p-5 shadow-card">
                <p className="text-sm text-muted-foreground">{c[lang]}</p>
                <p className="mt-3 text-2xl font-bold text-muted-foreground">—</p>
                <p className="mt-1 text-xs text-muted-foreground">{tx.notConnected[lang]}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-semibold">{tx.activity[lang]}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{tx.noActivity[lang]}</p>
          </div>
        </main>
      </div>
    </div>
  );
}
