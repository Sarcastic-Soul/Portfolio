// The shape of lib/profile.json, which is written by the private profile repo.
// Fields marked with ? may be missing.

type Link = { label: string; href: string };

export type Profile = {
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  headline: string;
  location: string;
  resume_link: string;
  links: Record<"portfolio" | "github" | "linkedin" | "leetcode" | "codeforces", string>;
  skills: Record<string, string[]>;
  education: Record<"degree" | "school" | "website" | "location" | "status" | "cgpa" | "graduation", string>;
  experience: {
    company: string;
    short_name: string;
    title: string;
    location: string;
    period: string;
    website?: string;
    certificate?: string;
    certificate_image?: string;
    bullets: string[];
    tech: string[];
  }[];
  projects: {
    slug: string;
    name: string;
    category: string;
    year: string;
    tagline: string;
    description: string;
    summary?: string;
    highlights: string[];
    technologies: string[];
    github: string;
    demo?: string;
    demo_note?: string;
    download?: Link;
    video?: string;
    featured?: boolean;
    preview: { kind: string };
  }[];
  wins: { prize: string; event: string; date: string }[];
  achievements: { metric: string; title: string; description: string; links: Link[] }[];
  certifications: { title: string; issuer: string; badge: string; verify: string }[];
};
