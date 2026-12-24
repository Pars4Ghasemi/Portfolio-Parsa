import type { Locale } from "@/i18n/config";

/** A string available in every supported locale. */
export type L10n = Record<Locale, string>;

export interface Experience {
  id: string;
  role: L10n;
  org: string;
  place: L10n;
  /** ISO year-month, e.g. "2026-02" */
  start: string;
  /** null = ongoing */
  end: string | null;
  bullets: Record<Locale, string[]>;
}

export interface Education {
  id: string;
  degree: L10n;
  org: string;
  place: string;
  start: string;
  end: string;
  /** true when `end` is an expected date */
  expected?: boolean;
  bullets: Record<Locale, string[]>;
}

export interface SkillGroup {
  id: string;
  label: L10n;
  items: string[];
}

export interface Language {
  id: string;
  name: L10n;
  level: L10n;
}

/** Sources: Parsa_Ghasemi_Dogaheh_CV.pdf; teaching and supervisor roles from parsa-resume.pdf. Do not add claims that aren't in it. */
export const cv = {
  title: {
    en: "Applied AI Engineer",
    de: "Applied AI Engineer",
  } satisfies L10n,
  tagline: "Product Development · AI · Data · Prototyping",

  experience: [
    {
      id: "birkamidon",
      role: { en: "Working Student, Digital Operations & Quality Management", de: "Werkstudent, Digital Operations & Qualitätsmanagement" },
      org: "Birkamidon Rohstoffhandel GmbH",
      place: { en: "Germany", de: "Deutschland" },
      start: "2026-02",
      end: null,
      bullets: {
        en: [
          "Built a SharePoint sample-inventory system, now used company-wide.",
          "Migrated legacy Excel data, replacing an error-prone tracker.",
          "Test workflow changes before release, log bugs and verify fixes.",
          "Validate records for 400–500 sample types across multiple products.",
        ],
        de: [
          "Ein SharePoint-System zur Musterverwaltung aufgebaut, das heute unternehmensweit genutzt wird.",
          "Alte Excel-Daten migriert und damit eine fehleranfällige Tabelle abgelöst.",
          "Änderungen an Arbeitsabläufen vor dem Release testen, Fehler dokumentieren und Korrekturen verifizieren.",
          "Datensätze zu 400–500 Mustertypen über mehrere Produkte hinweg validieren.",
        ],
      },
    },
    {
      id: "guilan-ml",
      role: { en: "Applied ML Engineer & Research Assistant", de: "Applied ML Engineer & wissenschaftliche Hilfskraft" },
      org: "University of Guilan",
      place: { en: "Iran", de: "Iran" },
      start: "2024-04",
      end: "2025-09",
      bullets: {
        en: [
          "Trained and evaluated ML models (CNNs, computer vision) in PyTorch and scikit-learn.",
          "Presented university seminars on generative AI: Denoising Diffusion Probabilistic Models, GANs and RAG.",
        ],
        de: [
          "ML-Modelle (CNNs, Computer Vision) mit PyTorch und scikit-learn trainiert und evaluiert.",
          "Universitätsseminare zu generativer KI gehalten: Denoising Diffusion Probabilistic Models, GANs und RAG.",
        ],
      },
    },
    {
      id: "rangarang",
      role: { en: "Product Developer & Data Analyst", de: "Produktentwickler & Data Analyst" },
      org: "Rangarang",
      place: { en: "Iran", de: "Iran" },
      start: "2021-06",
      end: "2024-08",
      bullets: {
        en: [
          "Co-built a two-sided course-management dashboard (React, REST APIs) for ~180 students and 45 teachers; purchased by 3 schools and 1 education provider.",
          "Turned user needs into feature requirements and tested during development.",
          "Grew seminar audience to 15,000+ and ticket revenue by ~40%.",
        ],
        de: [
          "Ein zweiseitiges Kursverwaltungs-Dashboard (React, REST-APIs) für ca. 180 Studierende und 45 Lehrkräfte mitentwickelt; von 3 Schulen und 1 Bildungsanbieter erworben.",
          "Nutzerbedürfnisse in Anforderungen übersetzt und während der Entwicklung getestet.",
          "Seminarreichweite auf über 15.000 Teilnehmende und Ticketumsatz um ca. 40 % gesteigert.",
        ],
      },
    },
    {
      id: "nodet",
      role: { en: "Programming Instructor and CS Supervisor", de: "Programmierlehrkraft und CS Supervisor" },
      org: "National Organization for Development of Exceptional Talents (NODET)",
      place: { en: "Iran", de: "Iran" },
      start: "2020-06",
      end: "2023-09",
      bullets: {
        en: [
          "Teaching and mentoring over 300 students, developing their technical and teamwork skills.",
          "Providing in-depth analysis of data structures and logical problem-solving.",
          "Organizing and managing programming education events, assigning real-world problems to students.",
          "Leading 10 percent of selected talented students in the Olympiad in Informatics.",
          "Analyzed and optimized over 100 projects, selecting the top 20 percent for city-level presentation, the top 10 percent for provincial level, and the best project for the national level.",
          "Supervised the programming division, overseeing the awards and evaluating students' projects.",
        ],
        de: [
          "Über 300 Schülerinnen und Schüler unterrichtet und betreut und ihre technischen und Teamfähigkeiten gefördert.",
          "Datenstrukturen und logisches Problemlösen vertieft vermittelt.",
          "Veranstaltungen zur Programmierausbildung organisiert und geleitet, mit Aufgaben aus der Praxis.",
          "10 Prozent der ausgewählten talentierten Schülerinnen und Schüler in der Informatik-Olympiade angeleitet.",
          "Über 100 Projekte analysiert und optimiert und die besten 20 Prozent für die Stadtebene, die besten 10 Prozent für die Provinzebene und das beste Projekt für die nationale Ebene ausgewählt.",
          "Die Programmiersparte geleitet, die Preisvergabe beaufsichtigt und Schülerprojekte bewertet.",
        ],
      },
    },
  ] satisfies Experience[],

  education: [
    {
      id: "tu-berlin",
      degree: { en: "M.Sc. Computer Science", de: "M.Sc. Informatik" },
      org: "Technische Universität Berlin",
      place: "Berlin",
      start: "2025-10",
      end: "2028-03",
      expected: true,
      bullets: {
        en: ["Focus: Machine Learning, Deep Learning, NLP, Computer Vision."],
        de: ["Schwerpunkte: Machine Learning, Deep Learning, NLP, Computer Vision."],
      },
    },
    {
      id: "guilan-bsc",
      degree: { en: "B.Sc. Computer Science", de: "B.Sc. Informatik" },
      org: "University of Guilan",
      place: "Rasht, Iran",
      start: "2018-09",
      end: "2023-09",
      bullets: {
        en: ["Thesis: Sentiment analysis with experiment tracking – model comparison and MLflow model registry."],
        de: ["Abschlussarbeit: Sentimentanalyse mit Experiment-Tracking – Modellvergleich und MLflow Model Registry."],
      },
    },
  ] satisfies Education[],

  skills: [
    { id: "ai", label: { en: "AI & LLMs", de: "KI & LLMs" }, items: ["LLM APIs", "RAG", "Embeddings", "Prompt engineering", "Agentic workflows & tool use"] },
    { id: "ml", label: { en: "Machine Learning", de: "Machine Learning" }, items: ["PyTorch", "scikit-learn", "NLP", "Computer Vision", "MLflow"] },
    { id: "data", label: { en: "Data", de: "Daten" }, items: ["Python", "SQL", "PostgreSQL + pgvector", "Pandas", "NumPy", "Power BI"] },
    { id: "web", label: { en: "Backend & Frontend", de: "Backend & Frontend" }, items: ["REST APIs", "FastAPI", "Django", "Node.js", "React", "JavaScript"] },
    { id: "tools", label: { en: "Tools & Workflow", de: "Tools & Workflow" }, items: ["Git", "CI/CD", "Jupyter", "Docker (basic)", "AWS (basic)", "Claude Code", "Cursor", "Codex", "GitHub Copilot"] },
  ] satisfies SkillGroup[],

  languages: [
    { id: "en", name: { en: "English", de: "Englisch" }, level: { en: "C1 (IELTS 7.5)", de: "C1 (IELTS 7,5)" } },
    { id: "de", name: { en: "German", de: "Deutsch" }, level: { en: "B2", de: "B2" } },
    { id: "fa", name: { en: "Persian", de: "Persisch" }, level: { en: "Native", de: "Muttersprache" } },
  ] satisfies Language[],
} as const;
