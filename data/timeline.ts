import type {
  TimelineItem,
  ExperienceItem,
  Certification,
  Achievement,
} from "@/types";

export const education: TimelineItem[] = [
  {
    id: "vit",
    title: "MSc Data Science",
    subtitle: "VIT Amaravati",
    period: "2024 – Present",
  },
  {
    id: "rajasthan",
    title: "Bachelor of Science in Mathematics",
    subtitle: "University of Rajasthan",
    period: "2021 – 2023",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "evoastra",
    role: "AI/ML Engineer Intern",
    company: "EVOASTRA Ventures Pvt. Ltd.",
    period: "January 2026 – Present",
    points: [
      "Building AI-powered business applications end to end",
      "Designing and training Machine Learning models for production use cases",
      "Developing RAG systems for domain-specific knowledge retrieval",
      "Architecting AI pipelines for scalable, automated workflows",
    ],
    certificateUrl:
      "https://drive.google.com/file/d/1U_uHJQdPtMVhRJuvRvshKKX14HCRsTGK/view",
  },
];

export const certifications: Certification[] = [
  { id: "python-scaler", title: "Python for Beginners", issuer: "Scaler", year: "2025" },
  { id: "ai-bootcamp", title: "AI Engineer Bootcamp 2026", issuer: "2026", year: "2026" },
];

export const achievements: Achievement[] = [
  {
    id: "conference-paper",
    title: "Conference Paper",
    description: "Authored and presented a research paper at an academic conference.",
  },
  {
    id: "kaggle-rank",
    title: "Kaggle Rank 1205",
    description: "Ranked 1205 globally on Kaggle across competitions and notebooks.",
  },
  {
    id: "ai-internship",
    title: "AI Internship",
    description: "Working as an AI/ML Engineer Intern at EVOASTRA Ventures Pvt. Ltd.",
  },
  {
    id: "ai-projects",
    title: "Multiple AI Projects",
    description: "Shipped several end-to-end Machine Learning and Generative AI projects.",
  },
];
