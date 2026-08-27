import { placeholder } from "@/lib/placeholder";

export interface Member {
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  github?: string;
  linkedin?: string;
}

export const team: Member[] = [
  {
    name: "Aryan Singh",
    role: "Founder & Co-Founder",
    bio: "Passionate technological leader building full-stack web architectures and scalable systems end-to-end.",
    expertise: ["Next.js", "TypeScript", "System Architecture", "Cloud"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Krishna Singh",
    role: "Founder & Co-Founder",
    bio: "Senior engineer specializing in high-performance web applications, native Android, and backend microservices.",
    expertise: ["React", "Kotlin", "Node.js", "PostgreSQL"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Harsh Burman",
    role: "Founder & Co-Founder",
    bio: "Product strategist and engineer driving product design, user experience, and growth initiatives.",
    expertise: ["UI/UX", "Product Strategy", "Full-Stack", "DevOps"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
];
