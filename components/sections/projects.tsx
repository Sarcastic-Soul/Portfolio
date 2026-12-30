import {
  DownloadSimpleIcon,
  GithubLogoIcon,
  GlobeIcon,
  PlayCircleIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { projects, type Project } from "@/lib/data";
import { ProjectPreview, Shot, smallSrc } from "@/components/project-preview";
import { sizeOf } from "@/lib/image-sizes";
import { Section, TechLine, textLink } from "@/components/sections/section";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.download && { label: project.download.label, href: project.download.href, icon: DownloadSimpleIcon },
    project.demo && { label: "Live demo", href: project.demo, icon: GlobeIcon },
    project.video && { label: "Demo video", href: project.video, icon: PlayCircleIcon },
    { label: "Source code", href: project.github, icon: GithubLogoIcon },
  ].filter(Boolean) as { label: string; href: string; icon: Icon }[];

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={textLink}>
            <link.icon className="h-4 w-4 text-brand" />
            {link.label}
          </a>
        ))}
      </div>
      {project.demoNote && <p className="text-xs text-muted-foreground">{project.demoNote}</p>}
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article id={project.slug} className="grid scroll-mt-28 gap-6 lg:scroll-mt-20 lg:grid-cols-[1fr_28rem] lg:gap-10">
      <div className="space-y-3">
        <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
          {project.title}
          <span className="ml-3 text-sm font-normal tabular-nums text-muted-foreground">
            {project.category} · {project.year}
          </span>
        </h3>
        <p className="text-foreground">{project.tagline}</p>
        <p className="leading-relaxed text-muted-foreground">{project.summary ?? project.description}</p>
        {project.highlights.length > 0 && (
          <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/90 marker:text-brand">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <TechLine items={project.technologies} />
        <ProjectLinks project={project} />
      </div>
      <div className="max-w-xl lg:max-w-none lg:pt-1">
        <ProjectPreview preview={project.preview} compact />
      </div>
    </article>
  );
}

// Small picture for the shorter list.
function Thumb({ project }: { project: Project }) {
  const { preview } = project;
  const frame = "w-full shrink-0 self-start rounded-md sm:w-64";

  if (preview.kind === "card") {
    return (
      <Shot
        src={preview.src}
        alt={preview.alt}
        width={1200}
        sizes="(min-width: 640px) 256px, 100vw"
        className={frame}
      />
    );
  }

  const shot = preview.kind === "browser" ? preview : preview.srcs[0];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={smallSrc(shot.src)}
      {...sizeOf(smallSrc(shot.src))}
      alt={shot.alt}
      loading="lazy"
      decoding="async"
      className={`${frame} h-auto border border-border`}
    />
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" title="Projects">
      <div className="space-y-14">
        {featured.map((project) => (
          <FeaturedProject key={project.slug} project={project} />
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-16">
          <h3 className="mb-4 text-lg font-semibold text-foreground">More projects</h3>
          <ul className="divide-y divide-border/70 border-t border-border/70">
            {more.map((project) => (
              <li
                key={project.slug}
                id={project.slug}
                className="flex scroll-mt-28 flex-col-reverse lg:scroll-mt-20 gap-4 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div className="min-w-0 max-w-3xl space-y-2">
                  <p className="text-pretty text-foreground">
                    <span className="font-semibold">{project.title}</span>
                    <span className="text-muted-foreground"> · {project.tagline}</span>
                  </p>
                  <p className="text-pretty text-sm leading-relaxed text-foreground/90">{project.summary ?? project.description}</p>
                  <TechLine items={project.technologies} />
                  <ProjectLinks project={project} />
                </div>
                <Thumb project={project} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
