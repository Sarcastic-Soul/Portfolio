import { ArrowUpRightIcon, SealCheckIcon } from "@phosphor-icons/react/ssr";
import { achievements, certifications, hackathonWins } from "@/lib/data";
import { Section, textLink } from "@/components/sections/section";
import { sizeOf } from "@/lib/image-sizes";

// Results with a field size say the most, so they lead. The sort is stable, so
// each group keeps the order of the data.
const ranked = (prize: string) => (/top \d+ of/i.test(prize) ? 1 : 0);
const wins = [...hackathonWins].sort((a, b) => ranked(b.prize) - ranked(a.prize));

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <h3 className="mb-3 text-lg font-semibold text-foreground">
        <span className="tabular-nums text-brand">{hackathonWins.length}</span> hackathon wins
      </h3>
      <ul className="divide-y divide-border/70 border-t border-border/70">
        {wins.map((win) => (
          <li key={win.prize + win.event} className="grid gap-x-6 py-2.5 sm:grid-cols-[18rem_1fr] sm:items-baseline">
            <p className="font-medium tabular-nums text-foreground">{win.prize}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {win.event}
              {win.project && (
                <a href={win.project} target="_blank" rel="noopener noreferrer" className={`${textLink} ml-3`}>
                  Project
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-brand" />
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>

      <ul className="mt-10 space-y-6">
        {achievements.map((item) => (
          <li key={item.title} className="grid grid-cols-[4.5rem_1fr] gap-4">
            <span className="text-lg font-semibold tabular-nums text-brand">{item.metric}</span>
            <div>
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              {item.links && (
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {item.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {link.label}
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-brand" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mb-3 mt-12 text-lg font-semibold text-foreground">Certifications</h3>
      <ul className="divide-y divide-border/70 border-t border-border/70">
        {certifications.map((cert) => (
          <li key={cert.title} className="flex items-center gap-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cert.badgeImage}
              {...sizeOf(cert.badgeImage)}
              alt=""
              loading="lazy"
              className="h-12 w-16 shrink-0 object-contain"
            />
            <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-sm text-foreground">
                {cert.title} <span className="text-muted-foreground">· {cert.issuer}</span>
              </p>
              <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                <SealCheckIcon className="h-4 w-4 text-brand" />
                Verify
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
