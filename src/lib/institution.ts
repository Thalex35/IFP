export const supportedLanguages = ["en", "fr"] as const;
export type Language = (typeof supportedLanguages)[number];

export type LocalizedText = Record<Language, string>;

export interface TrainingProgram {
  id: string;
  title: LocalizedText;
  durationMonths: number;
  fees: {
    currency: "HTG";
    registration: number;
    training: number;
  };
  modules: ReadonlyArray<{ id: string; title: LocalizedText }>;
}

export const officeSkillsProgram: TrainingProgram = {
  id: "informatics-office-skills",
  title: {
    en: "Informatics & Office Skills",
    fr: "Informatique et bureautique",
  },
  durationMonths: 4,
  fees: { currency: "HTG", registration: 500, training: 2500 },
  modules: [
    {
      id: "computer-introduction",
      title: {
        en: "Introduction to Informatics and Computers",
        fr: "Introduction à l’informatique et aux ordinateurs",
      },
    },
    {
      id: "windows-files",
      title: {
        en: "Windows and File Management",
        fr: "Windows et gestion des fichiers",
      },
    },
    {
      id: "internet-research",
      title: {
        en: "Internet and Online Research",
        fr: "Internet et recherche en ligne",
      },
    },
    {
      id: "google-chatgpt",
      title: {
        en: "Google Tools and ChatGPT",
        fr: "Outils Google et ChatGPT",
      },
    },
    {
      id: "microsoft-word",
      title: { en: "Microsoft Word", fr: "Microsoft Word" },
    },
  ],
};

export const trainingPrograms: ReadonlyArray<TrainingProgram> = [officeSkillsProgram];