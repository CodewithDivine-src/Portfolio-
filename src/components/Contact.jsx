"use client";

import { MotionConfig, motion } from "framer-motion";
import { contact } from "@/data/contact";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="scroll-mt-24 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-semibold tracking-tight">
            {contact.heading}
          </h2>
          <p className="mt-3 max-w-md text-neutral-500">{contact.text}</p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Send an email
          </a>
          <p className="mt-4 text-sm text-neutral-400">{contact.email}</p>
        </motion.div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-8 text-sm text-neutral-400">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-ink"
        >
          GitHub
        </a>
      </footer>
    </MotionConfig>
  );
}