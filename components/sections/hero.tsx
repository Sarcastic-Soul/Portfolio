import { ArrowUpRightIcon, MapPinIcon } from "@phosphor-icons/react/ssr";
import {
  HEADLINE,
  LOCATION,
  NAME,
  RESUME_LINK,
  achievements,
  education,
  hackathonWins,
  internshipNames,
  socialLinks,
} from "@/lib/data";

const highlights = [
  { value: String(hackathonWins.length), label: "hackathon wins, across AWS, Devpost, DEV and college hackathons" },
  {
    value: String(internshipNames.length),
    label: `internships, at ${new Intl.ListFormat("en-GB").format(internshipNames)}`,
  },
  ...achievements
    .filter((a) => /problems solved/i.test(a.title))
    .map((a) => ({ value: a.metric, label: "coding problems solved on LeetCode and Codeforces" })),
];

// "Final-year student" -> "Final-year B.Tech student at ..."
const student = education.status.replace("student", `${education.degree} student`);
const intro = `${student} at ${education.school}. I build backend systems, full-stack apps and AI agents, mostly in Java, TypeScript and Python.`;

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pb-14 pt-7 sm:pb-20 sm:pt-20">
      {/* On phones the avatar sits beside the name, which keeps the numbers
          below on the first screen. */}
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 sm:items-start sm:gap-x-8">
        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-[2rem] font-semibold tracking-tight text-foreground min-[380px]:text-4xl sm:text-6xl">
            {NAME}
          </h1>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPinIcon className="h-4 w-4 text-brand" />
            {LOCATION}
          </p>
        </div>

        {/* Pre-scaled copies of the original photo. Letting the browser shrink the
            1792px original in one step made the art look jagged. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/avatar-256.webp"
          srcSet="/avatar-256.webp 256w, /avatar-512.webp 512w"
          sizes="(min-width: 640px) 160px, 80px"
          width={160}
          height={160}
          alt={`Portrait of ${NAME}`}
          fetchPriority="high"
          className="h-20 w-20 shrink-0 rounded-full border border-border object-cover sm:row-span-2 sm:h-40 sm:w-40"
        />

        <div className="col-span-2 max-w-2xl space-y-3 sm:col-span-1 sm:space-y-5">
          <p className="text-xl text-foreground sm:text-2xl">{HEADLINE}.</p>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
          <p className="border-l-2 border-brand pl-3 font-medium text-foreground">
            Open to full-time roles from {education.graduationDate}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8">
        <a
          href={RESUME_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-md bg-foreground px-4 text-background transition-colors hover:bg-brand"
        >
          View resume
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.label === "Email" ? undefined : "_blank"}
            rel={link.label === "Email" ? undefined : "noopener noreferrer"}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm text-foreground transition-colors hover:border-foreground"
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </a>
        ))}
      </div>

      <ul className="mt-7 grid gap-3 border-t border-border/70 pt-5 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:pt-8">
        {highlights.map((item) => (
          <li key={item.label} className="grid grid-cols-[4.5rem_1fr] items-center gap-3 sm:block sm:space-y-1">
            <p className="text-3xl font-semibold tabular-nums text-brand">{item.value}</p>
            <p className="text-sm leading-snug text-muted-foreground">{item.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
