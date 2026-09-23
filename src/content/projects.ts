// Language-independent project data. Text lives in the dictionaries (en.ts / fr.ts).

export const featuredSlugs = ["joboola", "fraud-gnn", "fraud-agent"] as const;
export type FeaturedSlug = (typeof featuredSlugs)[number];

export const isFeaturedSlug = (value: string): value is FeaturedSlug =>
  (featuredSlugs as readonly string[]).includes(value);

export const featuredMeta: Record<
  FeaturedSlug,
  { repo?: string; stack: string[]; kind: "client" | "research" | "oss" }
> = {
  joboola: {
    kind: "client",
    stack: ["Python", "PostgreSQL", "pgvector", "BM25", "LLM APIs", "AWS", "CI/CD"],
  },
  "fraud-gnn": {
    kind: "research",
    repo: "https://github.com/Akrem365/TxHeteroSAGE",
    stack: ["PyTorch Geometric", "XGBoost", "NetworkX", "Neo4j", "Streamlit"],
  },
  "fraud-agent": {
    kind: "oss",
    repo: "https://github.com/Akrem365/fraud-investigation-agent",
    stack: ["Python", "LLM tool calling", "Agents", "Evaluation"],
  },
};

export const moreWorkStacks = {
  sports: ["LightGBM", "XGBoost", "Python", "Backtesting"],
  ncaa: ["GraphQL", "AsyncIO", "PostgreSQL", "Python"],
  recommender: ["Flask", "SQL Server", "LLM APIs"],
  euroleague: ["Telegram API", "Python", "Scraping"],
  monitoring: ["WebSockets", "Discord", "Telegram", "Python"],
  iot: ["React", "Node.js", "Express", "MongoDB", "IoT"],
} as const;

export type MoreWorkKey = keyof typeof moreWorkStacks;
