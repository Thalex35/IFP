import type { LocalizedText } from "./institution";

const t = (en: string, fr: string): LocalizedText => ({ en, fr });

export const copy = {
  nav: {
    home: t("Home", "Accueil"),
    about: t("About IFP", "À propos"),
    programs: t("Programs", "Formations"),
    enrollment: t("Enrollment", "Inscription"),
    contact: t("Contact", "Contact"),
    staff: t("Staff sign-in", "Espace personnel"),
  },
  slogan: t("Learn • Train • Succeed", "Apprendre • Se Former • Réussir"),
  home: {
    eyebrow: t("Institut de Formation Professionnelle", "Institut de Formation Professionnelle"),
    title: t("Practical skills for real working life.", "Des compétences pratiques pour la vie professionnelle."),
    intro: t(
      "IFP is a vocational training institution focused on practical, accessible learning — and growing step by step.",
      "L’IFP est un institut de formation professionnelle axé sur un apprentissage pratique et accessible, qui grandit pas à pas.",
    ),
    ctaEnroll: t("How to enroll", "Comment s’inscrire"),
    ctaProgram: t("See the program", "Voir la formation"),
    missionTitle: t("Our mission", "Notre mission"),
    missionText: t(
      "To give every learner hands-on skills they can use right away, in an environment built on respect and fairness.",
      "Offrir à chaque apprenant des compétences concrètes, utilisables immédiatement, dans un cadre fondé sur le respect et l’équité.",
    ),
    currentProgram: t("Current program", "Formation actuelle"),
    whyTitle: t("Why choose IFP", "Pourquoi choisir l’IFP"),
    contactTitle: t("Have a question?", "Une question ?"),
    contactText: t("Reach out to IFP for enrollment information.", "Contactez l’IFP pour toute information sur l’inscription."),
  },
  values: [
    { title: t("Practical learning", "Apprentissage pratique"), text: t("Hands-on work at the computer from the first sessions.", "Travail pratique sur ordinateur dès les premières séances.") },
    { title: t("Accessibility", "Accessibilité"), text: t("Clear, affordable fees and training open to beginners.", "Des frais clairs et abordables, une formation ouverte aux débutants.") },
    { title: t("Integrity & honesty", "Intégrité et honnêteté"), text: t("Transparent information, no hidden promises.", "Une information transparente, sans promesses cachées.") },
    { title: t("Fairness", "Équité"), text: t("Every learner is treated with the same attention.", "Chaque apprenant reçoit la même attention.") },
    { title: t("Collaboration", "Collaboration"), text: t("Learners and trainers move forward together.", "Apprenants et formateurs avancent ensemble.") },
    { title: t("Respect", "Respect"), text: t("A calm, respectful place to learn.", "Un cadre calme et respectueux pour apprendre.") },
  ],
  about: {
    title: t("About IFP", "À propos de l’IFP"),
    intro: t(
      "The Institut de Formation Professionnelle (IFP) is a vocational training institution dedicated to practical, accessible learning.",
      "L’Institut de Formation Professionnelle (IFP) est un établissement de formation professionnelle dédié à un apprentissage pratique et accessible.",
    ),
    visionTitle: t("Our vision", "Notre vision"),
    visionText: t(
      "To become a trusted reference for professional training, opening new programs as the institution grows.",
      "Devenir une référence de confiance en formation professionnelle, en ouvrant de nouvelles filières au fil de notre croissance.",
    ),
    valuesTitle: t("Our values", "Nos valeurs"),
    growthTitle: t("Growing step by step", "Une croissance progressive"),
    growthText: t(
      "IFP starts with one carefully built program, Informatics & Office Skills. More programs will be added gradually.",
      "L’IFP commence avec une formation soigneusement construite, Informatique et bureautique. D’autres filières s’ajouteront progressivement.",
    ),
  },
  programs: {
    title: t("Programs", "Formations"),
    intro: t("Our current program. New programs will be announced here.", "Notre formation actuelle. Les nouvelles filières seront annoncées ici."),
    duration: t("Duration", "Durée"),
    months: t("months", "mois"),
    modules: t("Modules", "Modules"),
    fees: t("Fees", "Frais"),
  },
  enrollment: {
    title: t("Enrollment", "Inscription"),
    intro: t(
      "Enrollment is done directly with IFP staff. There is no online registration form.",
      "L’inscription se fait directement auprès du personnel de l’IFP. Il n’y a pas de formulaire en ligne.",
    ),
    registration: t("Registration fee", "Frais d’inscription"),
    training: t("Training fee", "Frais de formation"),
    schedulesTitle: t("Schedules", "Horaires"),
    schedulesText: t(
      "Session schedules will be published soon. Contact IFP for the next start date.",
      "Les horaires des sessions seront publiés prochainement. Contactez l’IFP pour la prochaine rentrée.",
    ),
    stepsTitle: t("How to enroll", "Comment s’inscrire"),
    steps: [
      t("Contact IFP to ask about the next session.", "Contactez l’IFP pour connaître la prochaine session."),
      t("Complete your enrollment with IFP staff.", "Finalisez votre inscription auprès du personnel de l’IFP."),
      t("Pay the registration fee to reserve your place.", "Réglez les frais d’inscription pour réserver votre place."),
    ],
    requirementsTitle: t("Requirements", "Conditions"),
    requirementsText: t(
      "Admission requirements will be confirmed by IFP. Ask staff when you contact us.",
      "Les conditions d’admission seront confirmées par l’IFP. Renseignez-vous lors de votre prise de contact.",
    ),
  },
  contact: {
    title: t("Contact", "Contact"),
    intro: t("We’ll be happy to answer your questions about IFP and its program.", "Nous serons ravis de répondre à vos questions sur l’IFP et sa formation."),
    pending: t(
      "Our phone number and address will be published here shortly.",
      "Notre numéro de téléphone et notre adresse seront publiés ici très bientôt.",
    ),
  },
  footer: {
    rights: t("All rights reserved.", "Tous droits réservés."),
  },
  ui: { theme: t("Toggle theme", "Changer de thème"), menu: t("Menu", "Menu") },
};
