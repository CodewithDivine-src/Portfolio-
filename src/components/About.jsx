"use client";

import { MotionConfig, motion } from "framer-motion";
import { about } from "@/data/about";

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="scroll-mt-24 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-semibold tracking-tight">About</h2>
          <div className="mt-4 space-y-4 text-neutral-600">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mt-10"
        >
          <h3 className="text-sm font-medium text-neutral-500">
            Tools I work with
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-line bg-neutral-50 px-4 py-1.5 text-sm text-neutral-700"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>
    </MotionConfig>
  );
}