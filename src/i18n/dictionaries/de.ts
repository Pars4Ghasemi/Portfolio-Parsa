import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    title: "Parsa Ghasemi — AI & Software Engineer",
    description:
      "Portfolio von Parsa Ghasemi, AI/ML Engineer und Informatik-Masterstudent an der TU Berlin.",
  },
  nav: { summary: "Über mich", projects: "Projekte", cv: "Lebenslauf", blog: "Blog", primary: "Hauptnavigation", menu: "Menü", skip: "Zum Inhalt springen" },
  lang: { label: "Sprache", en: "English", de: "Deutsch" },
  hero: {
    eyebrow: "AI- & Software-Engineer · Berlin",
    headline: "Machine Learning von der Mathematik aus, als Software, die genutzt wird.",
    intro:
      "Ich studiere Informatik im Master an der TU Berlin mit Schwerpunkt Machine Learning, Deep Learning, NLP und Computer Vision. Mich interessiert, warum ein Modell funktioniert: die lineare Algebra dahinter, die Wahrscheinlichkeitsannahmen in der Loss-Funktion und das Verhalten des Optimierers. Danach baue ich es sauber, mit Baselines, getrennten Datensplits, Tests und einer Demo zum Ausprobieren.",
    status: "Offen für Werkstudentenstellen in KI und Softwareentwicklung.",
    cta: "Projekte ansehen",
    portraitAlt: "Porträt von Parsa Ghasemi, lächelnd, in dunklem Mantel unter einer herbstlichen Eiche",
    contact: "Kontakt aufnehmen",
  },
  links: { heading: "Links", github: "GitHub", linkedin: "LinkedIn", email: "E-Mail", copy: "E-Mail kopieren", copied: "Kopiert", failed: "Kopieren fehlgeschlagen" },
  contact: { heading: "Kontakt", body: "Suchen Sie eine Werkstudentin oder einen Werkstudenten für KI oder Software? Schreiben Sie mir oder sehen Sie sich zuerst den Code an." },
  depth: {
    heading: "Grundlagen",
    math: {
      title: "Mathematik und Statistik",
      items: [
        { name: "Lineare Algebra", text: "SVD und PCA: Niedrigrang-Struktur, Projektionen und was Singulärwerte über Daten aussagen." },
        { name: "Wahrscheinlichkeit und Inferenz", text: "Maximum-Likelihood- und MAP-Schätzung und die Loss-Funktion als Modellannahme verstehen." },
        { name: "Optimierung", text: "Gradientenabstieg und seine Konvergenz: Glattheit, Konvexität und die Wahl der Schrittweite." },
      ],
    },
    ml: {
      title: "Machine Learning, Deep Learning und KI",
      items: [
        { name: "Deep Learning", text: "Backpropagation aus der Kettenregel hergeleitet; CNNs mit PyTorch trainiert und evaluiert." },
        { name: "Generative Modelle", text: "DDPMs und ihre Variationsschranke, GANs und RAG, vorgestellt in Universitätsseminaren." },
        { name: "Angewandtes ML", text: "Modelle mit scikit-learn und PyTorch, an Baselines gemessen; NLP und Computer Vision." },
      ],
    },
    eng: {
      title: "Engineering",
      items: [
        { name: "Interne Werkzeuge", text: "Ein SharePoint-System zur Musterverwaltung, heute unternehmensweit genutzt, inklusive Migration alter Excel-Daten." },
        { name: "Produkte", text: "Ein React-Dashboard zur Kursverwaltung, von vier Einrichtungen erworben, und das Frontend einer Online-Lernplattform." },
        { name: "Stack", text: "Python, SQL, FastAPI, Django, Node.js, React, PostgreSQL mit pgvector, Git und CI/CD." },
      ],
    },
  },
  projects: {
    heading: "Projekte",
    all: "Alle Projekte",
    empty: "Projekte erscheinen hier bald.",
    back: "Zurück zu den Projekten",
    stack: "Technologien",
    links: { code: "Quellcode", demo: "Live-Demo" },
    details: "Details",
    problem: "Problem",
    method: "Methode",
    result: "Ergebnis",
    screenshot: "Screenshot von",
    noImage: "In Arbeit",
  },
  cv: {
    heading: "Lebenslauf",
    experience: "Berufserfahrung",
    education: "Ausbildung",
    skills: "Fähigkeiten",
    languages: "Sprachen",
    present: "heute",
    expected: "voraussichtlich",
  },
  blog: { heading: "Blog", empty: "Noch keine Beiträge.", back: "Zurück zum Blog", readingTime: "Min. Lesezeit" },
  footer: { rights: "Alle Rechte vorbehalten.", imprint: "Impressum", privacy: "Datenschutz" },
  notFound: { title: "Seite nicht gefunden", body: "Diese Seite existiert nicht.", home: "Zur Startseite" },
};
