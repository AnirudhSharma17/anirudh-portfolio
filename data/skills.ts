import type { SkillCategory, Stat } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    skills: ["Python", "SQL", "R", "JavaScript", "TypeScript"],
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    skills: [
      "Regression",
      "Classification",
      "Clustering",
      "Neural Networks",
      "Deep Learning",
      "NLP",
      "Feature Engineering",
      "Model Evaluation",
      "Model Optimization",
      "Time Series",
    ],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: "data-science",
    title: "Data Science",
    skills: [
      "EDA",
      "Data Cleaning",
      "Visualization",
      "Predictive Analytics",
      "Statistics",
      "Hypothesis Testing",
    ],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    skills: [
      "LangChain",
      "LangGraph",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Agentic AI",
      "Vector Databases",
    ],
    gradient: "from-fuchsia-500 to-pink-500",
  },
  {
    id: "frameworks",
    title: "Frameworks",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "LightGBM",
      "FastAPI",
      "Flask",
      "Streamlit",
    ],
    gradient: "from-orange-500 to-amber-500",
  },
  {
    id: "mlops",
    title: "MLOps",
    skills: ["Docker", "MLflow", "DVC", "GitHub Actions", "CI/CD", "Monitoring", "Deployment"],
    gradient: "from-rose-500 to-red-500",
  },
  {
    id: "databases",
    title: "Databases",
    skills: ["MongoDB", "Neo4j", "PostgreSQL"],
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    id: "visualization",
    title: "Visualization",
    skills: ["Power BI", "Tableau", "Matplotlib"],
    gradient: "from-lime-500 to-green-500",
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    skills: ["Git", "GitHub", "Linux", "REST APIs", "OOP", "DSA", "SDLC"],
    gradient: "from-indigo-500 to-purple-500",
  },
];

export const stats: Stat[] = [
  { id: "projects", label: "AI Projects", value: 5, suffix: "+" },
  { id: "kaggle", label: "Kaggle Rank", value: 1205 },
  { id: "internship", label: "Internship", value: 1 },
  { id: "paper", label: "Conference Paper", value: 1 },
];
