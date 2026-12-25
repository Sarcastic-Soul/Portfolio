import { education } from "@/lib/data";
import { Section } from "@/components/sections/section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            {education.degree} <span className="text-muted-foreground">at</span>{" "}
            <a
              href={education.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
            >
              {education.school}
            </a>
          </h3>
          <p className="text-sm tabular-nums text-muted-foreground">{education.graduation}</p>
        </div>
        <p className="text-sm text-muted-foreground">{education.location}</p>
        <p className="flex items-baseline gap-2.5 text-foreground/90">
          <span className="text-lg font-semibold tabular-nums text-brand">{education.cgpa}</span>
          CGPA · {education.status}
        </p>
      </div>
    </Section>
  );
}
