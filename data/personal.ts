import type { SocialLink, NavItem } from "@/types";

export const personal = {
  name: "Anirudh Sharma",
  firstName: "Anirudh",
  title:
    "Machine Learning Engineer | Data Scientist | Data Analyst | Generative AI Engineer",
  roles: [
    "Machine Learning Engineer",
    "Data Scientist",
    "Data Analyst",
    "Generative AI Engineer",
    "AI Engineer",
  ],
  location: "India",
  email: "1712anirudh@gmail.com",
  phone: "+91 6367623636",
  github: "https://github.com/AnirudhSharma17",
  linkedin: "https://www.linkedin.com/in/anirudh-sharma-21360b261",
  kaggle: "https://www.kaggle.com/anirudhsharmaml",
  resumeUrl: "/resume.pdf",
  subtitle:
    "I build intelligent AI systems, predictive machine learning models, scalable data platforms, and Generative AI applications that solve real-world business problems.",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: personal.github, icon: "github" },
  { label: "LinkedIn", href: personal.linkedin, icon: "linkedin" },
  { label: "Kaggle", href: personal.kaggle, icon: "kaggle" },
  { label: "Email", href: `mailto:${personal.email}`, icon: "email" },
];

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
