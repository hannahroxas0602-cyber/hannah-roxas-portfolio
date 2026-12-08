"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import HoleLink from "@/app/components/HoleLink";
import { usePrefersReducedMotion } from "@/app/components/useIsPhone";
import { graphicReel, projects, type Project } from "@/app/data/projects";

// A small picture set inside the headline, like a word. Every few seconds it changes to another project, taking turns
// between product and graphic work. Hover and it holds still and tilts; click to go to the project on show.
const find = (slug: string) => projects.find((p) => p.slug === slug) as Project;
const SLIDES: Project[] = [
  find("learvo"),
  graphicReel,
  find("good-friends-poke"),
  find("boiler-room-cd"),
  find("continuum"),
  find("dear-beloved"),
  find("typography-dictionary"),
];

export default function InlineShot() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const calm = usePrefersReducedMotion();
  useEffect(() => {
    if (hover || calm) return;
    const id = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 2600);
    return () => clearInterval(id);
  }, [hover, calm]);
  const project = SLIDES[i];
  const name = project.title.split(":")[0];

  return (
    <HoleLink
      href={project.href}
      aria-label={`Open ${name}`}
      data-cursor={`Open ${name}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="mx-[0.08em] inline-block h-[0.8em] w-[1.7em] align-[-0.06em]"
    >
      <motion.span animate={{ rotate: hover ? -4 : 0, scale: hover ? 1.06 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 16 }} className="relative block size-full overflow-hidden rounded-[0.22em] bg-panel-2 shadow-[0_10px_26px_-14px_rgba(0,0,0,0.5)] ring-1 ring-black/10">
        <AnimatePresence mode="sync" initial={false}>
          <motion.span key={project.slug} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
            <Image src={project.image} alt="" width={400} height={260} className="size-full object-cover" sizes="12rem" />
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </HoleLink>
  );
}
