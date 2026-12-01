import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import logo from "@/assets/ifp-logo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { usePrefs } from "@/lib/preferences";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Staff sign-in — IFP" },
      { name: "description", content: "Sign-in for IFP staff members." },
      { property: "og:title", content: "Staff sign-in — IFP" },
      { property: "og:description", content: "Sign-in for IFP staff members." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
});

const tx = {
  title: { en: "Staff sign-in", fr: "Connexion du personnel" },
  note: { en: "Accounts are created by IFP administration only.", fr: "Les comptes sont créés uniquement par l’administration de l’IFP." },
  email: { en: "Email", fr: "Adresse e-mail" },
  password: { en: "Password", fr: "Mot de passe" },
  submit: { en: "Sign in", fr: "Se connecter" },
  error: { en: "Incorrect email or password.", fr: "Adresse e-mail ou mot de passe incorrect." },
  back: { en: "Back to website", fr: "Retour au site" },
};

function Login() {
  const { lang } = usePrefs();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(false);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setError(true);
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4">
      <div className="w-full max-w-sm rounded-2xl bg-card p-8 shadow-card">
        <div className="mx-auto mb-6 w-fit rounded-lg bg-logo px-3 py-2">
          <img src={logo} alt="IFP" className="h-14 w-auto" />
        </div>
        <h1 className="text-center text-2xl font-bold">{tx.title[lang]}</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">{tx.note[lang]}</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">{tx.email[lang]}</Label>
            <Input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">{tx.password[lang]}</Label>
            <Input id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="text-sm text-destructive">{tx.error[lang]}</p>}
          <Button type="submit" className="w-full" disabled={busy}>{tx.submit[lang]}</Button>
        </form>
        <Link to="/" className="mt-6 block text-center text-sm text-muted-foreground hover:text-foreground">{tx.back[lang]}</Link>
      </div>
    </div>
  );
}
