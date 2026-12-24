export const en = {
  meta: {
    title: "Parsa Ghasemi — AI & Software Engineer",
    description:
      "Portfolio of Parsa Ghasemi, AI and software engineer and computer science master's student at TU Berlin.",
  },
  nav: { summary: "About", projects: "Projects", cv: "CV", blog: "Blog", primary: "Main", menu: "Menu", skip: "Skip to content" },
  lang: { label: "Language", en: "English", de: "Deutsch" },
  hero: {
    eyebrow: "AI & Software Engineer · Berlin",
    headline: "Machine learning from the math up, engineered into things people use.",
    intro:
      "I am an M.Sc. Computer Science student at TU Berlin working on machine learning, deep learning, NLP and computer vision. I care about why a model works: the linear algebra behind it, the probabilistic assumptions in its loss, and how its optimiser behaves. Then I build it properly, with baselines, clean data splits, tests and a demo you can try.",
    status: "Open to working-student roles in AI and software.",
    cta: "See projects",
    portraitAlt: "Portrait of Parsa Ghasemi, smiling, in a dark coat beneath an autumn oak tree",
    contact: "Get in touch",
  },
  links: { heading: "Links", github: "GitHub", linkedin: "LinkedIn", email: "Email", copy: "Copy email", copied: "Copied", failed: "Copy failed" },
  contact: { heading: "Contact", body: "Hiring a working student in AI or software? Write to me, or look through the code first." },
  depth: {
    heading: "Foundations",
    math: {
      title: "Mathematics and statistics",
      items: [
        { name: "Linear algebra", text: "SVD and PCA: low-rank structure, projections and what the singular values say about data." },
        { name: "Probability and inference", text: "Maximum likelihood and MAP estimation, and reading a loss function as a modelling assumption." },
        { name: "Optimisation", text: "Gradient descent and its convergence: smoothness, convexity and the choice of step size." },
      ],
    },
    ml: {
      title: "Machine learning, deep learning and AI",
      items: [
        { name: "Deep learning", text: "Backpropagation derived from the chain rule; CNNs trained and evaluated in PyTorch." },
        { name: "Generative models", text: "DDPMs and their variational bound, GANs and RAG, presented in university seminars." },
        { name: "Applied ML", text: "scikit-learn and PyTorch models judged against baselines; NLP and computer vision." },
      ],
    },
    eng: {
      title: "Engineering",
      items: [
        { name: "Internal tools", text: "A SharePoint sample-inventory system, now used company-wide, with legacy Excel data migrated." },
        { name: "Products", text: "A React course-management dashboard bought by four institutions, and the frontend of an online-learning platform." },
        { name: "Stack", text: "Python, SQL, FastAPI, Django, Node.js, React, PostgreSQL with pgvector, Git and CI/CD." },
      ],
    },
  },
  projects: {
    heading: "Projects",
    all: "All projects",
    empty: "Projects will appear here soon.",
    back: "Back to projects",
    stack: "Stack",
    links: { code: "Source code", demo: "Live demo" },
    details: "Details",
    problem: "Problem",
    method: "Method",
    result: "Result",
    screenshot: "Screenshot of",
    noImage: "In progress",
  },
  cv: {
    heading: "CV",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
    languages: "Languages",
    present: "Present",
    expected: "expected",
  },
  blog: { heading: "Blog", empty: "No posts yet.", back: "Back to blog", readingTime: "min read" },
  footer: { rights: "All rights reserved.", imprint: "Imprint", privacy: "Privacy" },
  notFound: { title: "Page not found", body: "This page doesn't exist.", home: "Back to home" },
};

export type Dictionary = typeof en;
