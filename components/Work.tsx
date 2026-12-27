"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pieceCount } from "@/data/showcase";
import { CaseStudy } from "./CaseStudy";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";
import { Showcase } from "./Showcase";

const PREFIX = "#work/";

function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

/**
 * Which case study is open lives in the URL (#work/ek-sur), not in state. That
 * makes every study a link worth sending, and makes the phone's Back button
 * close it instead of leaving the site.
 */
export function Work() {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => "",
  );
  const index = projects.findIndex((p) => PREFIX + p.slug === hash);
  const project = projects[index] ?? null;
  const next = project ? projects[(index + 1) % projects.length] : null;

  // True once a study was opened from this page, so there is history to go
  // back to. Someone who arrived on a shared link has none.
  const openedHere = useRef(false);

  const close = useCallback(() => {
    if (openedHere.current) {
      openedHere.current = false;
      window.history.back();
    } else {
      window.location.replace("#work");
    }
  }, []);

  return (
    <section id="work" className="scroll-mt-16 px-5 py-20 sm:px-6 sm:py-28 md:px-12 md:py-40">
      <SectionHeader
        num="01"
        label="Work"
        heading="Things I’ve spent time making."
        aside={`${pieceCount} selected pieces`}
      />

      {/* The first sentence a visitor reads: what Krish does, before the proof. */}
      <p className="editorial mb-10 max-w-3xl text-[clamp(1.35rem,3vw,2rem)] leading-[1.2] md:mb-14">
        {profile.intro}
      </p>

      <Showcase />

      <div
        className="mt-24 space-y-8 md:mt-32 md:space-y-10"
        onClick={(e) => {
          if (!(e.target as Element).closest("a")) return;
          // Lenis treats every #link as a selector to scroll to, and a slash
          // makes this one invalid. It listens on window, so stop it here.
          e.stopPropagation();
          // A new-tab click leaves this page's history alone.
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey) openedHere.current = true;
        }}
      >
        <p className="meta border-b border-line pb-2">Case studies, the full story</p>
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <CaseStudy
        project={project}
        next={next}
        // Swaps the entry instead of adding one, so Back still closes in one go.
        onNext={(p) => window.location.replace(PREFIX + p.slug)}
        onClose={close}
      />
    </section>
  );
}
