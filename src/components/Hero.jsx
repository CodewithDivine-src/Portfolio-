"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { site } from "@/data/site";

const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="pb-20 pt-40">
        <motion.div {...rise(0)}>
          <Image
            src={site.avatar}
            alt={site.name}
            width={80}
            height={80}
            priority
            className="h-20 w-20 rounded-full object-cover"
          />
        </motion.div>

        <motion.h1
          {...rise(0.12)}
          className="mt-8 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
        >
          Hey, I&apos;m {site.name}.
          <br />
          {site.title}
        </motion.h1>

        <motion.p {...rise(0.24)} className="mt-5 max-w-md text-neutral-500">
          {site.tagline}
        </motion.p>
      </section>
    </MotionConfig>
  );
}