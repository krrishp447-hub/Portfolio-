import Image from "next/image";
import type { Project } from "@/data/projects";
import { Reveal } from "./Reveal";

/**
 * One case study, as a single glanceable row: picture, name, the result. The
 * whole story lives in the case study behind it, so nothing is repeated here.
 *
 * A real link rather than a button, so it can be copied, shared and opened in a
 * new tab. Work reads the hash and opens the matching study.
 */
export function ProjectCard({ project }: { project: Project }) {
  const cover = project.assets.find((a) => a.span) ?? project.assets[0];

  return (
    <Reveal>
      <a
        href={`#work/${project.slug}`}
        data-cursor="view"
        className="group grid overflow-hidden rounded-2xl border-[3px] border-ink bg-paper-raised shadow-[6px_6px_0_0_var(--ink)] md:grid-cols-2"
      >
        {cover && (
          <span className="relative block aspect-[1.9/1] overflow-hidden border-b-[3px] border-ink bg-paper-sunk md:aspect-auto md:min-h-80 md:border-b-0 md:border-r-[3px]">
            <Image
              src={cover.src}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </span>
        )}

        <div className="flex flex-col justify-center p-6 md:p-10">
          <span className="meta">{project.year}</span>
          <h3 className="display mt-2 text-[clamp(1.75rem,4vw,3rem)] uppercase [overflow-wrap:anywhere]">
            {project.title}
          </h3>
          {/* The first outcome is the headline: order them strongest first. */}
          <span className="mt-4 block text-lg font-medium leading-snug text-accent-ink">
            {project.outcomes[0]}
          </span>
          <span className="mt-3 block leading-relaxed text-ink-muted">{project.description}</span>
          <span className="meta mt-6 text-ink">
            <span className="border-b border-ink pb-0.5 group-hover:border-accent-ink group-hover:text-accent-ink">
              Read the case study
            </span>{" "}
            →
          </span>
        </div>
      </a>
    </Reveal>
  );
}
