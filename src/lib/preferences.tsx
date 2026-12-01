import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Language } from "./institution";

type Theme = "light" | "dark";
interface Prefs {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
}
const Ctx = createContext<Prefs | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("fr");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const l = localStorage.getItem("ifp-lang");
    if (l === "en" || l === "fr") setLangState(l);
    const t = localStorage.getItem("ifp-theme");
    if (t === "dark" || t === "light") setTheme(t);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("ifp-lang", l);
  };
  const toggleTheme = () =>
    setTheme((t) => {
      const n = t === "dark" ? "light" : "dark";
      localStorage.setItem("ifp-theme", n);
      return n;
    });

  return <Ctx.Provider value={{ lang, setLang, theme, toggleTheme }}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePrefs outside provider");
  return c;
}
