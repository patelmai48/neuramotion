
"use client";

import { motion, useReducedMotion } from "motion/react";

const features = [
  {
    number: "01",
    icon: "✦",
    title: "Smooth Motion",
    description:
      "Fluid transitions powered by spring physics for natural interactions.",
    tag: "Motion Design",
  },
  {
    number: "02",
    icon: "◎",
    title: "Interactive Design",
    description:
      "Responsive visual effects that react naturally to user interactions.",
    tag: "User Experience",
  },
  {
    number: "03",
    icon: "◇",
    title: "Accessible Experience",
    description:
      "Thoughtful motion preferences and keyboard-friendly navigation.",
    tag: "Accessibility",
  },
];

export default function FeatureShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F5F3EE] px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#64877B]">
            Why NeuraMotion
          </p>

          <h2 className="text-3xl font-bold text-[#263A36] md:text-5xl">
            Designed beyond{" "}
            <span className="text-[#64877B]">the ordinary.</span>
          </h2>

          <p className="mt-4 text-[#78847E]">
            Every interaction has a purpose.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.number}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 30 }
              }
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : index * 0.15,
              }}
              whileHover={
                shouldReduceMotion ? undefined : { y: -8 }
              }
              className="group rounded-2xl border border-[#E6E5DC] bg-[#FFFEFA] p-8 shadow-sm transition-colors hover:border-[#9BB7AA] hover:shadow-md"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-medium text-[#64877B]">
                  {feature.number}
                </span>

                <span className="text-3xl text-[#64877B] transition-transform group-hover:scale-110">
                  {feature.icon}
                </span>
              </div>

              <p className="mb-3 text-xs uppercase tracking-widest text-[#78847E]">
                {feature.tag}
              </p>

              <h3 className="mb-4 text-2xl font-semibold text-[#263A36]">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-[#78847E]">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
