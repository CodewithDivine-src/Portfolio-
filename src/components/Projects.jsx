"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { projects } from "@/data/projects";

const dot = "absolute h-1.5 w-1.5 rounded-full bg-neutral-300";

const linkClass =
  "rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink transition hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function Card({ project, hidden }) {
  // The second copy of the row is hidden from keyboards and screen readers,
  // so its links must not be reachable by Tab.
  const tab = hidden ? -1 : undefined;
  return (
    <li className="relative w-72 shrink-0 rounded-2xl border border-line bg-neutral-50 p-4 sm:w-80">
      <span className={`${dot} left-3 top-3`} />
      <span className={`${dot} right-3 top-3`} />
      <span className={`${dot} bottom-3 left-3`} />
      <span className={`${dot} bottom-3 right-3`} />

      <div className="relative mt-3 aspect-16/10 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="320px"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-neutral-100 to-white px-4 text-center text-2xl font-semibold tracking-tight text-neutral-300">
            {project.title}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <h3 className="font-medium">{project.title}</h3>
        <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs text-neutral-500">
          {project.status}
        </span>
      </div>
      <p className="mt-1 px-1 text-sm text-neutral-500">
        {project.description}
      </p>

      {(project.demo || project.code) && (
        <div className="mb-1 mt-4 flex gap-2 px-1">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              tabIndex={tab}
              className={linkClass}
            >
              Live demo
            </a>
          )}
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noreferrer"
              tabIndex={tab}
              className={linkClass}
            >
              GitHub
            </a>
          )}
        </div>
      )}
    </li>
  );
}

function Row({ hidden }) {
  // Each list shows the projects twice so the row is wide enough on big screens.
  const items = [...projects, ...projects];
  return (
    <ul
      className="flex shrink-0 gap-5 pr-5"
      aria-hidden={hidden ? "true" : undefined}
    >
      {items.map((project, i) => (
        <Card key={`${project.slug}-${i}`} project={project} hidden={hidden} />
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="scroll-mt-24 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
          <p className="mt-2 text-neutral-500">
            Things I&apos;ve built and shipped.
          </p>
        </motion.div>

        {/* Breaks out of the narrow column so the cards run edge to edge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="marquee relative left-1/2 mt-10 w-screen -translate-x-1/2 overflow-hidden"
        >
          <div className="marquee-track">
            <Row />
            <Row hidden />
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}