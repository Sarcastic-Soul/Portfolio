import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { experiences } from "@/lib/data";
import { Section, TechLine, textLink } from "@/components/sections/section";

type Entry = {
  key: string;
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
  certificate?: string;
};

const entries: Entry[] = [
  ...experiences.map((exp) => ({
    key: exp.company,
    role: exp.role,
    org: exp.company,
    orgUrl: exp.website,
    period: exp.period,
    location: exp.location,
    bullets: exp.bullets,
    tech: exp.tech,
    certificate: exp.certificate,
  })),
];

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {entries.map((entry, index) => (
          <li key={entry.key} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                {entry.role} <span className="text-muted-foreground">at</span>{" "}
                {entry.orgUrl ? (
                  <a
                    href={entry.orgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                  >
                    {entry.org}
                  </a>
                ) : (
                  entry.org
                )}
              </h3>
              <p className="text-sm tabular-nums text-muted-foreground">{entry.period}</p>
            </div>
            <p className="text-sm text-muted-foreground">{entry.location}</p>
            <div className="max-w-4xl space-y-3">
              <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-foreground/90 marker:text-brand">
                {entry.bullets.slice(0, index < entries.length - 2 ? 2 : 1).map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <TechLine items={entry.tech} />
              {entry.certificate && (
                <a href={entry.certificate} target="_blank" rel="noopener noreferrer" className={textLink}>
                  Certificate
                  <span className="sr-only"> for the {entry.org} internship</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-brand" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
