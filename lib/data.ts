import { EnvelopeSimpleIcon } from "@phosphor-icons/react/ssr";
import { Github, Linkedin } from "@/components/icons";
import { navItems } from "@/lib/nav";
import type { Profile } from "@/lib/profile-type";
import profileJson from "@/lib/profile.json";

// The facts come from lib/profile.json (see README). Edit them at the source,
// not here.

// Typed by hand, not from the JSON: otherwise the build breaks when an optional
// field, such as a demo link, disappears from the source.
const profile = profileJson as unknown as Profile;

export const SITE_URL = profile.links.portfolio;
export const EMAIL = profile.email;
export const NAME = profile.name;
export const FIRST_NAME = profile.first_name;
export const LAST_NAME = profile.last_name;
export const HEADLINE = profile.headline;
// "Backend and full-stack developer" -> "Backend & Full-Stack Developer"
export const JOB_TITLE = HEADLINE.replace(" and ", " & ").replace(/(^|[\s-])\w/g, (c) => c.toUpperCase());
export const LOCATION = profile.location;
export const CITY = LOCATION.split(",")[0];

export { navItems };

export const RESUME_LINK = profile.resume_link;

export const socialLinks = [
  { icon: Github, href: profile.links.github, label: "GitHub" },
  { icon: Linkedin, href: profile.links.linkedin.replace(/\/?$/, "/"), label: "LinkedIn" },
  { icon: EnvelopeSimpleIcon, href: `mailto:${EMAIL}`, label: "Email" },
];

type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  website?: string;
  certificate?: string;
  certificateImage?: string;
  bullets: string[];
  tech: string[];
};

export const experiences: Experience[] = profile.experience.map((e) => ({
  company: e.company,
  role: e.title,
  location: e.location,
  period: e.period,
  website: e.website,
  certificate: e.certificate,
  certificateImage: e.certificate_image,
  bullets: e.bullets,
  tech: e.tech,
}));

export const internshipNames = profile.experience
  .filter((e) => /intern/i.test(e.title))
  .map((e) => e.short_name);

export const education = {
  degree: profile.education.degree,
  school: profile.education.school,
  website: profile.education.website,
  location: profile.education.location,
  status: profile.education.status,
  graduation: `Graduating ${profile.education.graduation}`,
  graduationDate: profile.education.graduation,
  cgpa: `${profile.education.cgpa} / 10`,
};

export type ProjectCategory = "Systems" | "AI" | "Full Stack" | "Mobile";

export type ProjectPreview =
  // A finished cover image that already carries its own frame.
  | { kind: "card"; src: string; alt: string }
  | { kind: "browser"; src: string; url: string; alt: string }
  | { kind: "phone"; srcs: { src: string; alt: string }[] };

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  // Full write-up, used in llms.txt and structured data.
  description: string;
  // One sentence shown on the page for featured projects. Falls back to description.
  summary?: string;
  // Strongest first: the page shows the first 3, llms.txt shows all.
  highlights: string[];
  technologies: string[];
  github: string;
  demo?: string;
  demoNote?: string;
  download?: { label: string; href: string };
  video?: string;
  featured?: boolean;
  preview: ProjectPreview;
};

export const projects: Project[] = profile.projects.map((p) => ({
  slug: p.slug,
  title: p.name,
  category: p.category as ProjectCategory,
  year: p.year,
  tagline: p.tagline,
  description: p.description,
  summary: p.summary,
  highlights: p.highlights,
  technologies: p.technologies,
  github: p.github,
  demo: p.demo,
  demoNote: p.demo_note,
  download: p.download,
  video: p.video,
  featured: p.featured,
  preview: p.preview as ProjectPreview,
}));

export const skillCategories = Object.entries(profile.skills).map(([title, skills]) => ({ title, skills }));

type HackathonWin = {
  prize: string;
  event: string;
  // The winning project itself (write-up, repo or demo).
  project?: string;
};

export const hackathonWins: HackathonWin[] = profile.wins.map((w) => ({
  prize: w.prize,
  event: `${w.event} · ${w.date}`,
  // Optional in the profile, and no win has one yet.
  project: (w as { project?: string }).project,
}));

export const codingProfiles = [
  { label: "LeetCode", href: profile.links.leetcode },
  { label: "Codeforces", href: profile.links.codeforces },
];

type Achievement = {
  metric: string;
  title: string;
  description: string;
  // Profile links shown under this item.
  links?: { label: string; href: string }[];
};

export const achievements: Achievement[] = profile.achievements.map((a) => ({
  metric: a.metric,
  title: a.title,
  description: a.description,
  links: a.links.length ? a.links : undefined,
}));

// Shown after the issuer's name; the profile does not carry issue dates.
const certificationDates: Record<string, string> = {
  "/certs/postman-badge.webp": "March 2025",
};

export const certifications = profile.certifications.map((c) => ({
  title: c.title,
  issuer: [c.issuer, certificationDates[c.badge]].filter(Boolean).join(", "),
  badgeImage: c.badge,
  verifyUrl: c.verify,
}));
