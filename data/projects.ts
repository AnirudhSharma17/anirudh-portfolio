import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "medical-qa",
    title: "Medical Question Answering System",
    description:
      "A retrieval-augmented question answering system that grounds LLM responses in verified medical literature using FAISS vector search, reducing hallucination for clinical queries.",
    tech: ["LangChain", "FAISS", "Python", "LLMs"],
    categories: ["GenAI", "NLP"],
    githubUrl: "https://github.com/AnirudhSharma17",
    gradient: "from-fuchsia-500/30 via-purple-500/20 to-indigo-500/30",
  },
  {
    id: "realtime-search",
    title: "Real-Time Search Engine",
    description:
      "A low-latency search engine that indexes and ranks live data streams, combining classic information retrieval with modern embedding-based re-ranking.",
    tech: ["Python", "Vector Databases", "FastAPI"],
    categories: ["GenAI", "Data Science"],
    githubUrl: "https://github.com/AnirudhSharma17",
    gradient: "from-cyan-500/30 via-sky-500/20 to-blue-500/30",
  },
  {
    id: "machine-failure",
    title: "Machine Failure Prediction",
    description:
      "A predictive maintenance model that flags machine failure risk ahead of time using sensor telemetry, cutting unplanned downtime through early warnings.",
    tech: ["Scikit-learn", "LightGBM", "Python"],
    categories: ["Machine Learning", "Data Science"],
    githubUrl: "https://github.com/AnirudhSharma17",
    gradient: "from-orange-500/30 via-amber-500/20 to-yellow-500/30",
  },
  {
    id: "fertilizer-recommendation",
    title: "Fertilizer Recommendation System",
    description:
      "A recommendation engine that suggests optimal fertilizers from soil composition and crop type, built to support data-driven decisions in precision agriculture.",
    tech: ["Python", "Scikit-learn", "Pandas"],
    categories: ["Machine Learning", "Data Science"],
    githubUrl: "https://github.com/AnirudhSharma17",
    gradient: "from-emerald-500/30 via-green-500/20 to-lime-500/30",
  },
  {
    id: "pinn",
    title: "Physics-Informed Neural Network",
    description:
      "A neural network constrained by governing physical equations, trained to solve differential equations with far fewer labeled samples than a purely data-driven model.",
    tech: ["PyTorch", "Python", "NumPy"],
    categories: ["Deep Learning", "Machine Learning"],
    githubUrl: "https://github.com/AnirudhSharma17",
    gradient: "from-rose-500/30 via-pink-500/20 to-fuchsia-500/30",
  },
];

export const projectCategories = [
  "All",
  "Machine Learning",
  "GenAI",
  "NLP",
  "Data Science",
  "Deep Learning",
] as const;
