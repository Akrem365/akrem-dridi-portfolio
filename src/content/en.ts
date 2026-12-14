import type { FeaturedSlug, MoreWorkKey } from "./projects";

export type Metric = { value: string; label: string };
export type FlowStep = string | string[];

export type CaseStudy = {
  title: string;
  kicker: string;
  summary: string;
  metrics: Metric[];
  context: string;
  approach: string[];
  diagram: { caption: string; steps: FlowStep[] };
  evaluation: string[];
  engineering: string[];
  note?: string;
};

const en = {
  meta: {
    title: "Akrem Dridi – Python Backend Developer, Data Scientist & AI Engineer",
    jobTitle: "Python Backend Developer, Data Scientist & AI Engineer",
    description:
      "Python backend developer and data scientist based in Tunisia: FastAPI APIs, data pipelines, machine learning and LLM agents. Top Rated on Upwork, 14 projects.",
    ogAlt: "Akrem Dridi – Python Backend Developer, Data Scientist & AI Engineer",
  },
  nav: {
    work: "Work",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    cv: "CV",
    skip: "Skip to content",
    languageLabel: "Language",
  },
  hero: {
    role: "Python Backend Developer · Data Scientist · Applied AI",
    value:
      "I build Python backends and APIs (FastAPI, Flask), real-time data pipelines, machine learning models and LLM agents, and the evaluation that proves they work.",
    proof: [
      "MSc Data Science, highest honors",
      "Top Rated on Upwork · 100% Job Success",
      "14 client projects · US & EU",
    ],
    availability: "Seeking a work-study (alternance) position in data science · September 2027 · Available for freelance",
    location: "Based in Tunis, Tunisia · Remote freelance work · Open to relocation anywhere in France for a work-study",
    emailCta: "Email me",
    cvCta: "Download CV (French)",
    photoAlt: "Portrait of Akrem Dridi",
  },
  work: {
    title: "Selected work",
    intro:
      "Three projects in depth: a production search engine for a client, my master's research on fraud detection, and an open-source LLM agent.",
    readCase: "Read case study",
    code: "Code",
    kinds: {
      client: "Client project",
      research: "Master's research",
      oss: "Open source",
    },
  },
  moreWork: {
    title: "More client work",
    intro:
      "Delivered through Upwork for US and EU clients. Client names are withheld; details are shared with permission only.",
    items: {
      sports: {
        title: "Multi-sport prediction engine",
        text: "36 classification models across 6 sports and 30+ betting markets, trained on 250,000+ events. A 5-stage pipeline with strict no-leakage discipline, out-of-sample AUC up to 0.776 (0.5 = random), and a filter that drops low-confidence predictions.",
      },
      ncaa: {
        title: "NCAA real-time data pipeline",
        text: "Reverse-engineered an undocumented GraphQL API. Classifies 1,100+ games a day into five phases and captures play-by-play and box-score snapshots every 20 seconds, degrading gracefully when the source misbehaves.",
      },
      recommender: {
        title: "Product recommendation assistant",
        text: "Automotive e-commerce. A Flask API combining parallelized LLM extraction with SQL Server search, tuned for cost and latency over 8 measured iterations and resilient to database deadlocks.",
      },
      euroleague: {
        title: "EuroLeague injury alert bot",
        text: "Telegram bot joining three data sources to find which teammates statistically benefit when an injury is published. Anti-bot-resilient collection and a model fallback so no alert is lost.",
      },
      monitoring: {
        title: "Monitoring & notification platforms",
        text: "Discord and Telegram platforms streaming real-time events over WebSockets into a database, with keyword-targeted notifications, three-layer access control and an audit log.",
      },
      iot: {
        title: "IoT patient monitoring (bachelor's project)",
        text: "Full-stack application for real-time monitoring of bedridden patients, with IoT sensor data collection and automatic alerts on at-risk conditions. Built at SOSEREL, Tunis.",
      },
    } satisfies Record<MoreWorkKey, { title: string; text: string }>,
  },
  feedback: {
    title: "What clients say",
    source: "Upwork client review",
    quotes: [
      "It’s hard to find perfectly skilled ones sometimes. I am happy that I found Akrem. He is handling a few of my projects now. Super happy with him. Skilled and a great person.",
      "We finished the automation project in the quickest time, and it was really a great experience. Gonna hire for the next one soon I guess, haha. Have a great day!",
      "Great work! Developed a bot quickly for me. Very recommended.",
      "Great work! Definitely recommended.",
    ],
  },
  services: {
    title: "What I do",
    items: [
      {
        title: "Applied AI & LLM agents",
        text: "Retrieval (RAG, hybrid BM25 + vector search, reranking), tool-calling agents with memory, guardrails and deterministic fallbacks. Evaluation harnesses (golden datasets, regression tests) show that they work.",
      },
      {
        title: "Machine learning & graph ML",
        text: "Supervised models, gradient boosting and graph neural networks. Leakage-safe feature engineering, class-imbalance handling, backtesting, and metrics chosen for what an error actually costs.",
      },
      {
        title: "Python backend, APIs & data engineering",
        text: "Real-time and batch pipelines, async ingestion, scraping and API reverse engineering, data-quality checks, then FastAPI/Flask services deployed with Docker, CI/CD and AWS.",
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "Python Developer, Applied AI & Data Engineering",
        org: "Freelance on Upwork · Remote",
        period: "Oct 2024 – Present",
        text: "Top Rated, 100% Job Success, 14 projects for US and EU clients, including a 16-month engagement with a US agency. End-to-end design and delivery, from scoping to production, as the client's direct technical contact.",
      },
      {
        role: "Data Scientist, master's thesis internship",
        org: "ARSII · Sousse, Tunisia",
        period: "Jan 2026 – May 2026",
        text: "Bank-card fraud detection with heterogeneous graph neural networks and a near real-time scoring pipeline.",
      },
      {
        role: "Software Development Intern, bachelor's project",
        org: "SOSEREL · Tunis, Tunisia",
        period: "Jan 2024 – Jun 2024",
        text: "Real-time monitoring web app for bedridden patients (React, Node.js/Express, MongoDB), ESP32 IoT sensors programmed in C++ and automatic alerts.",
      },
    ],
    educationTitle: "Education",
    education: [
      {
        degree: "Professional Master's in Data Science, highest honors (Mention Très Bien)",
        org: "Faculty of Sciences of Monastir",
        period: "2024 – 2026",
      },
      {
        degree: "Bachelor's in Software Engineering & Information Systems",
        org: "Faculty of Sciences of Monastir",
        period: "2021 – 2024",
      },
    ],
    languagesTitle: "Languages",
    languages: "French (C1) · English (C1)",
  },
  skills: {
    title: "Toolbox",
    groups: [
      { name: "Languages & data", items: "Python, SQL, C, C++, Pandas, NumPy, scikit-learn" },
      { name: "Machine learning", items: "PyTorch, PyTorch Geometric, XGBoost, LightGBM, Focal Loss, backtesting, PR-AUC / ROC-AUC / Brier / KS" },
      { name: "Applied AI", items: "LLM integration, tool calling, agents, RAG, hybrid search (BM25 + vector, RRF), embeddings, reranking, eval harnesses" },
      { name: "Data engineering", items: "ETL/ELT, real-time collection, AsyncIO, Playwright, Selenium, REST & GraphQL reverse engineering" },
      { name: "Backend", items: "FastAPI, Flask, Django, WebSockets, SQLAlchemy, Pydantic" },
      { name: "Databases", items: "PostgreSQL (pgvector, full-text), SQL Server, MongoDB, Neo4j, Redis" },
      { name: "Cloud & DevOps", items: "AWS, Docker, CI/CD, Git, Linux" },
      { name: "Visualization", items: "Streamlit, Plotly" },
    ],
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a data scientist and Python developer. Since 2024 I've delivered 14 projects for clients in the US and Europe: search engines, prediction models, real-time pipelines and bots, taking each one from a vague problem to a system running in production.",
      "What I care about most is being able to trust a model. For my master's thesis I built a graph neural network for card-fraud detection, and the most useful thing I did was catch a data leak that made validation look far better than reality (0.93 ROC-AUC vs 0.51 on test). I work the same way for clients: baselines, honest metrics, and fallbacks for when things fail.",
      "I'm looking for a work-study (alternance) position in data science or applied AI starting in September 2027, and I keep taking on freelance projects.",
    ],
  },
  contact: {
    title: "Let's talk",
    text: "Have a role, a project or a question about my work? Email is the fastest way to reach me. I usually reply within one business day.",
    copy: "Copy address",
    copied: "Copied",
    gmail: "Gmail",
    mailApp: "Mail app",
  },
  footer: {
    legal: "Legal notice & privacy",
    updated: "Last updated:",
  },
  caseStudy: {
    back: "All work",
    context: "The problem",
    approach: "Approach",
    architecture: "Architecture",
    evaluation: "Evaluation",
    engineering: "Engineering",
    results: "Results",
    stack: "Stack",
    code: "View the code on GitHub",
    confidential: "Client project: the code and data are private, so this page covers the architecture and results only.",
    cta: "Want something like this built?",
    next: "Next case study",
  },
  projects: {
    joboola: {
      title: "Joboola: hybrid AI search over 194,000 jobs",
      kicker: "AI-powered job search engine",
      summary:
        "Hybrid keyword + semantic retrieval that answers in under 100 ms, with LLM reranking that never takes the search down.",
      metrics: [
        { value: "194K", label: "job listings indexed" },
        { value: "<100 ms", label: "hybrid retrieval latency" },
        { value: "BM25 + vector", label: "rankings fused with RRF, then reranked by an LLM" },
      ],
      context:
        "Job search fails in two opposite ways. Keyword search misses listings phrased differently from the query, and pure semantic search returns results that are close in meaning but wrong on specifics like a job title or technology. Joboola needed both kinds of relevance across 194,000 listings, and it had to feel instant.",
      approach: [
        "Run two retrievers in parallel inside PostgreSQL: BM25 full-text search for exact terms and pgvector similarity search over embeddings for meaning.",
        "Merge the two rankings with Reciprocal Rank Fusion (RRF), which combines them by rank position so neither score scale dominates.",
        "Rerank the top candidates with an LLM, behind a deterministic fallback: if the LLM step fails or is too slow, the fused ranking is returned instead of an error.",
        "Deploy on AWS with CI/CD so changes ship through the same tested path every time.",
      ],
      diagram: {
        caption: "Query path: two retrievers, fused, then reranked with a safe fallback.",
        steps: [
          "User query",
          ["BM25 full-text (PostgreSQL)", "Vector search (pgvector)"],
          "RRF fusion",
          "LLM reranking · deterministic fallback",
          "Results in <100 ms",
        ],
      },
      evaluation: [
        "An evaluation harness checks search behavior, so changes are measured before they ship rather than judged by eye.",
      ],
      engineering: [
        "Sub-100 ms retrieval over 194,000 listings.",
        "The LLM is an enhancement, not a single point of failure: search keeps working without it.",
        "AWS deployment with CI/CD.",
      ],
    },
    "fraud-gnn": {
      title: "Catching card fraud rings with a graph neural network",
      kicker: "Bank-card fraud detection · ARSII",
      summary:
        "A heterogeneous GNN that flags fraud with 3× the precision of XGBoost, plus detection of coordinated fraud rings.",
      metrics: [
        { value: "72.2%", label: "precision: about 3 in 4 alerts are real fraud, vs 23.4% for XGBoost at comparable recall (77.8%)" },
        { value: "0.832", label: "PR-AUC with 1 fraud per 845 transactions" },
        { value: "14", label: "coordinated fraud rings found (1,138 cards, 346 merchants)" },
      ],
      context:
        "Card fraud is rare (here, 1 fraudulent transaction for every 845) and increasingly coordinated: rings of cards and merchants act together. Models that score each transaction in isolation miss those relationships, and at this level of imbalance a model can look accurate while flooding analysts with false alerts.",
      approach: [
        "Model the data as a heterogeneous graph of 16.9 million nodes across 4 entity types, so the model sees who transacts with whom.",
        "Train TxHeteroSAGE, a 516K-parameter heterogeneous GraphSAGE model in PyTorch Geometric, with Focal Loss to focus learning on the rare fraud cases. Trained entirely on CPU, without a GPU.",
        "Benchmark every result against an XGBoost baseline.",
        "Project the card–merchant bipartite graph and run Louvain community detection to surface coordinated fraud rings, with lift values up to 4.8×.",
        "Serve it: a near real-time scoring pipeline (25 transactions/s), a Streamlit dashboard and a Neo4j layer for investigating rings.",
      ],
      diagram: {
        caption: "From raw transactions to scored alerts and ring investigation.",
        steps: [
          "Transactions",
          "Heterogeneous graph · 4 entity types · temporal freeze",
          ["TxHeteroSAGE (Focal Loss)", "Louvain ring detection"],
          "Near real-time scoring · 25 tx/s",
          "Streamlit dashboard + Neo4j investigation",
        ],
      },
      evaluation: [
        "PR-AUC is the headline metric, not ROC-AUC or accuracy: with 1 fraud in 845, it reflects how useful the alerts actually are.",
        "Caught a data leak: validation showed 0.93 ROC-AUC but the test set only 0.51. Fixed it with a two-pass freeze of historical statistics, so each split only sees the past, and verified it across all three splits.",
        "Result versus XGBoost: 72.2% vs 23.4% precision at comparable recall (77.8%). About 3 in 4 alerts are real fraud instead of 1 in 4, so analysts spend far less time on false alarms.",
      ],
      engineering: [
        "16.9M-node graph trained on CPU only.",
        "Synthetic data generator in the open-source repo, so the pipeline can be reproduced without the original data.",
        "25 tx/s near real-time scoring with a dashboard and graph database for analysts.",
      ],
      note: "The public repository includes a synthetic data generator; the numbers above are the thesis results.",
    },
    "fraud-agent": {
      title: "An LLM agent that lets fraud analysts question a transaction graph",
      kicker: "Open-source LLM agent",
      summary:
        "Natural-language investigation over a fraud graph through native tool calling, measured by a 20-case evaluation harness.",
      metrics: [
        { value: "4", label: "graph tools the agent can call" },
        { value: "20", label: "evaluation cases scoring tool choice and answer correctness" },
        { value: "Multi-turn", label: "conversation memory with an iteration cap" },
      ],
      context:
        "Once a model flags suspicious activity, an analyst still has to investigate: which merchants does this card share with others, is it part of a ring? Writing graph queries for every question is slow. The goal was to let an analyst ask in plain language and get answers grounded in the graph, not made up by the model.",
      approach: [
        "Give the LLM four tools through native tool calling: card profile, merchant profile, shared-merchant lookup and ring membership.",
        "Keep conversation memory across turns so follow-up questions work naturally.",
        "Cap the number of tool-calling iterations so the agent can't loop indefinitely.",
      ],
      diagram: {
        caption: "The model decides which tool to call; answers are grounded in graph data.",
        steps: [
          "Analyst question",
          "LLM agent · memory · iteration cap",
          ["Card & merchant profiles", "Shared merchants", "Ring membership"],
          "Grounded answer",
        ],
      },
      evaluation: [
        "An evaluation harness of 20 cases checks two things separately: did the agent pick the right tool, and is the final answer correct.",
        "Separating the two shows whether a wrong answer comes from a bad tool choice or from bad reasoning over the right data.",
      ],
      engineering: [
        "Runs entirely on synthetic data, so anyone can clone and run it.",
        "The iteration cap and explicit tools keep behavior bounded and auditable.",
      ],
    },
  } satisfies Record<FeaturedSlug, CaseStudy> as Record<FeaturedSlug, CaseStudy>,
  legal: {
    title: "Legal notice & privacy",
    publisherTitle: "Publisher",
    publisher: "Akrem Dridi, independent data scientist, Tunis, Tunisia.",
    contact: "Contact",
    hostTitle: "Hosting",
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (vercel.com).",
    privacyTitle: "Privacy",
    privacy: [
      "This site does not use advertising or tracking cookies and has no contact form.",
      "Visits are measured with Vercel Web Analytics, which is cookieless: it counts page views from an anonymized request hash that is discarded after 24 hours, and stores only aggregated data.",
      "A small functional cookie remembers your language choice when you use the language switcher.",
      "If you email me, I use your message only to reply and keep it no longer than needed for our exchange. You can ask me to delete it at any time.",
    ],
  },
  notFound: {
    title: "Page not found",
    text: "This page doesn't exist or has moved.",
    back: "Back to the home page",
  },
};

export default en;
export type Dictionary = typeof en;
