
"use client";

import { useState } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "motion/react";

import type { MouseEvent, KeyboardEvent } from "react";

const animations = [
  {
    number: "01",
    title: "Hover Lift",
    description: "A moving light and shadow follow your mouse across the card.",
    effect: "lift",
  },
  {
    number: "02",
    title: "Glow Effect",
    description: "Click the card to activate its glowing sage border.",
    effect: "glow",
  },
  {
    number: "03",
    title: "3D Tilt",
    description: "Move your mouse to tilt the card in different directions.",
    effect: "tilt",
  },
] as const;

function AnimationCard({
  animation,
  index,
  shouldReduceMotion,
}: {
  animation: (typeof animations)[number];
  index: number;
  shouldReduceMotion: boolean;
}) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const [spotlightActive, setSpotlightActive] = useState(false);
  const [glowActive, setGlowActive] = useState(false);

  const rotateX = useSpring(rawX, {
    stiffness: 180,
    damping: 18,
  });

  const rotateY = useSpring(rawY, {
    stiffness: 180,
    damping: 18,
  });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (animation.effect === "lift") {
      setMousePosition({ x, y });
      setSpotlightActive(true);
    }

    if (animation.effect === "tilt" && !shouldReduceMotion) {
      const normalizedX = x / rect.width - 0.5;
      const normalizedY = y / rect.height - 0.5;

      rawX.set(-normalizedY * 18);
      rawY.set(normalizedX * 18);
    }
  }

  function handleMouseLeave() {
    setSpotlightActive(false);
    rawX.set(0);
    rawY.set(0);
  }

  function toggleGlow() {
    if (animation.effect === "glow") {
      setGlowActive((current) => !current);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      animation.effect === "glow" &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      toggleGlow();
    }
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : animation.effect === "lift"
            ? { y: -12 }
            : undefined
      }
      onMouseMove={
        animation.effect !== "glow" ? handleMouseMove : undefined
      }
      onMouseLeave={handleMouseLeave}
      onClick={animation.effect === "glow" ? toggleGlow : undefined}
      onKeyDown={handleKeyDown}
      role={animation.effect === "glow" ? "button" : undefined}
      tabIndex={animation.effect === "glow" ? 0 : undefined}
      aria-pressed={
        animation.effect === "glow" ? glowActive : undefined
      }
      style={{
        transformPerspective: 1000,
        rotateX: animation.effect === "tilt" ? rotateX : 0,
        rotateY: animation.effect === "tilt" ? rotateY : 0,
        transformStyle: "preserve-3d",
        borderColor:
          animation.effect === "glow" && glowActive
            ? "#64877B"
            : undefined,
        boxShadow:
          animation.effect === "glow" && glowActive
            ? "0 0 12px rgba(100,135,123,0.25), 0 0 35px rgba(100,135,123,0.18)"
            : undefined,
      }}
      className={`relative min-h-64 overflow-hidden rounded-2xl border bg-[#FFFEFA] p-8 shadow-sm transition-[border-color,box-shadow] duration-300 ${
        animation.effect === "glow"
          ? "cursor-pointer border-[#E6E5DC] outline-none focus-visible:ring-2 focus-visible:ring-[#64877B]"
          : "border-[#E6E5DC]"
      }`}
    >
      {/* Moving light and shadow */}
      {animation.effect === "lift" && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: spotlightActive ? 1 : 0,
            background: `radial-gradient(
              220px circle at ${mousePosition.x}px ${mousePosition.y}px,
              rgba(100, 135, 123, 0.25),
              rgba(38, 58, 54, 0.08) 45%,
              transparent 75%
            )`,
          }}
        />
      )}

      <p className="relative z-10 mb-10 text-sm font-medium text-[#64877B]">
        {animation.number}
      </p>

      <h3 className="relative z-10 mb-3 text-2xl font-semibold text-[#263A36]">
        {animation.title}
      </h3>

      <p className="relative z-10 text-sm leading-7 text-[#78847E]">
        {animation.description}
      </p>

      <div className="relative z-10 mt-8 h-1 w-12 rounded-full bg-[#64877B]" />

      {animation.effect === "glow" && (
        <p className="relative z-10 mt-5 text-xs text-[#64877B]">
          {glowActive ? "Glow activated · Click to reset" : "Click to activate glow"}
        </p>
      )}
    </motion.div>
  );
}

export default function AnimationShowcase() {
  const reducedMotion = useReducedMotion();
  const shouldReduceMotion = reducedMotion ?? false;

  return (
    <section
      id="animations"
      className="scroll-mt-10 bg-[#F5F3EE] px-6 pb-28 pt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#64877B]">
            Interactive Playground
          </p>

          <h2 className="text-3xl font-bold text-[#263A36] md:text-5xl">
            Explore the <span className="text-[#64877B]">effects.</span>
          </h2>

          <p className="mt-4 text-[#78847E]">
            Small interactions. Big differences.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {animations.map((animation, index) => (
            <AnimationCard
              key={animation.number}
              animation={animation}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
