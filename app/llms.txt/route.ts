import {
  EMAIL,
  HEADLINE,
  LOCATION,
  NAME,
  RESUME_LINK,
  SITE_URL,
  achievements,
  hackathonWins,
  certifications,
  education,
  experiences,
  projects,
  skillCategories,
  socialLinks,
} from "@/lib/data";

export const dynamic = "force-static";

// Plain-text copy of the page for LLMs (https://llmstxt.org), built from the
// same data as the site so the two never drift apart.
export function GET() {
  const lines = [
    `# ${NAME}`,
    "",
    `> ${HEADLINE.replace(" and ", " & ")}. ${education.degree} student at ${education.school}. Based in ${LOCATION}. Open to full-time software engineering roles.`,
    "",
    `Website: ${SITE_URL}`,
    `Email: ${EMAIL}`,
    `Resume: ${RESUME_LINK}`,
    ...socialLinks.filter((l) => l.label !== "Email").map((l) => `${l.label}: ${l.href}`),
    "",
    "## Experience",
    "",
    ...experiences.flatMap((e) => [
      `### ${e.role}, ${e.company} (${e.period})`,
      ...(e.website ? [`- Company website: ${e.website}`] : []),
      ...e.bullets.map((b) => `- ${b}`),
      `- Tech: ${e.tech.join(", ")}`,
      "",
    ]),
    "## Projects",
    "",
    ...projects.flatMap((p) => [
      `### ${p.title} (${p.category}, ${p.year})`,
      `${p.tagline} ${p.description}`,
      ...p.highlights.map((h) => `- ${h}`),
      `- Tech: ${p.technologies.join(", ")}`,
      `- Code: ${p.github}`,
      ...(p.demo ? [`- Demo: ${p.demo}`] : []),
      "",
    ]),
    "## Skills",
    "",
    ...skillCategories.map((c) => `- ${c.title}: ${c.skills.join(", ")}`),
    "",
    "## Achievements",
    "",
    ...hackathonWins.map((w) => `- Hackathon win: ${w.prize}, ${w.event}${w.project ? ` (project: ${w.project})` : ""}`),
    ...achievements.map((a) => `- ${a.title}: ${a.description}`),
    ...certifications.map((c) => `- Certification: ${c.title} (${c.issuer})`),
    "",
    "## Education",
    "",
    `- ${education.degree}, ${education.school} (${education.location}). ${education.status}. ${education.graduation}. CGPA ${education.cgpa}.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
