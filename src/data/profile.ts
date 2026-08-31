/* ------------------------------------------------------------------
   Portfolio content.

   GitHub repos had no descriptions, so the project blurbs below are
   inferred from repo names + primary language. Anything marked
   `TODO` is a safe guess you should confirm or replace.
   ------------------------------------------------------------------ */

export type ProjectLink = {
  name: string;
  title: string;
  blurb: string;
  tags: string[];
  language: string;
  langColor: string;
  repo: string;
  demo?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "Nishikant Kumar",
  handle: "Nishikant090",
  role: "ML & Full-Stack Engineer",
  // TODO: add your city / country if you want it shown in the About card
  location: "",
  // TODO: this is the email on your public GitHub commits — swap it if you
  // want a different contact address on the site.
  email: "nishikant3745@gmail.com",

  headline: ["I build intelligent systems", "end to end."],
  summary:
    "Machine learning, data pipelines and web apps — from 5G network intelligence and predictive analytics to real-time products.",

  about: [
    "I'm a developer working across **machine learning** and **full-stack web development**. Most of my recent work sits where the two meet: building predictive models for problems like 5G network optimisation, customer churn and market sentiment, then wrapping them in interfaces people can actually use.",
    "On the web I mostly work with **TypeScript, React and Node**. On the ML side I'm usually in **Python and Jupyter** — time-series forecasting, NLP and retrieval-augmented generation. I like projects where a model has to survive contact with a real product.",
  ],

  links: {
    github: "https://github.com/Nishikant090",
    // TODO: add your LinkedIn URL
    linkedin: "",
    // TODO: drop a PDF at /public/resume.pdf and set this to "/resume.pdf"
    resume: "",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Clarity"],
  },
  {
    label: "Frontend",
    items: ["React", "Vite", "Three.js / R3F", "Framer Motion", "HTML & CSS"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express", "REST APIs", "WebSockets", "pandas", "Jupyter"],
  },
  {
    label: "AI / ML",
    items: [
      "scikit-learn",
      "Time-Series Forecasting",
      "NLP",
      "RAG / LLMs",
      "LangChain",
      "Multi-Agent RL",
    ],
  },
];

const TS = "#3178c6";
const JS = "#f1e05a";
const NB = "#DA5B0B";

export const projects: ProjectLink[] = [
  {
    name: "MillionMindsMain",
    title: "MillionMinds",
    blurb:
      "A full-stack TypeScript platform for connecting people around shared ideas and collaborative problem-solving — the largest project in my repositories.",
    tags: ["TypeScript", "Full-Stack", "Platform"],
    language: "TypeScript",
    langColor: TS,
    repo: "https://github.com/Nishikant090/MillionMindsMain",
  },
  {
    name: "ASPIRE",
    title: "ASPIRE",
    blurb:
      "A web application for setting goals and tracking progress toward them, built on a JavaScript stack.",
    tags: ["JavaScript", "Web App"],
    language: "JavaScript",
    langColor: JS,
    repo: "https://github.com/Nishikant090/ASPIRE",
  },
  {
    name: "5G_Complete_BigData_MARL",
    title: "5G Big-Data + Multi-Agent RL",
    blurb:
      "A big-data workflow paired with multi-agent reinforcement learning to study and optimise resource decisions in 5G networks.",
    tags: ["Python", "Reinforcement Learning", "5G", "Big Data"],
    language: "Jupyter Notebook",
    langColor: NB,
    repo: "https://github.com/Nishikant090/5G_Complete_BigData_MARL",
  },
  {
    name: "Proactive-Handover-Trigger-Prediction-in-5G-Networks-Using-Time-Series-Forecasting-Models",
    title: "Proactive 5G Handover Prediction",
    blurb:
      "Time-series forecasting models that predict handover triggers in 5G networks before they happen, aiming to cut dropped connections.",
    tags: ["Python", "Time-Series", "5G", "Forecasting"],
    language: "Jupyter Notebook",
    langColor: NB,
    repo: "https://github.com/Nishikant090/Proactive-Handover-Trigger-Prediction-in-5G-Networks-Using-Time-Series-Forecasting-Models",
  },
  {
    name: "customer_churn_prediction_FIXED.ipynb",
    title: "Customer Churn Prediction",
    blurb:
      "An end-to-end ML workflow that predicts which customers are likely to churn and surfaces the factors driving the risk.",
    tags: ["Python", "Machine Learning", "Classification"],
    language: "Jupyter Notebook",
    langColor: NB,
    repo: "https://github.com/Nishikant090/customer_churn_prediction_FIXED.ipynb",
  },
  {
    name: "RAG-Intelligent-Question-Paper-Generator.",
    title: "RAG Question-Paper Generator",
    blurb:
      "A retrieval-augmented generation system that drafts exam question papers from a curriculum knowledge base.",
    tags: ["Python", "RAG", "LLM", "NLP"],
    language: "Jupyter Notebook",
    langColor: NB,
    repo: "https://github.com/Nishikant090/RAG-Intelligent-Question-Paper-Generator.",
  },
  {
    name: "realtime-location-tracker",
    title: "Real-Time Location Tracker",
    blurb:
      "Live location sharing over WebSockets, with the map updating in real time for every connected client.",
    tags: ["JavaScript", "WebSockets", "Maps"],
    language: "JavaScript",
    langColor: JS,
    repo: "https://github.com/Nishikant090/realtime-location-tracker",
  },
  {
    name: "Trader-Performance-vs-Market-Sentiment",
    title: "Trader Performance vs Market Sentiment",
    blurb:
      "Exploratory data analysis connecting trading performance with market-sentiment signals to look for exploitable patterns.",
    tags: ["Python", "Data Analysis", "Finance"],
    language: "Jupyter Notebook",
    langColor: NB,
    repo: "https://github.com/Nishikant090/Trader-Performance-vs-Market-Sentiment",
  },
];
