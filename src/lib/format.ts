import type { Language } from "./institution";
export const formatHTG = (n: number, lang: Language) =>
  `${new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US").format(n).replace(/\u202f|\u00a0/g, " ")} HTG`;
