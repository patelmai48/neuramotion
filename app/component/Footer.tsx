
"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="border-t border-[#E6E5DC] bg-[#F5F3EE] px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="text-center md:text-left">
          <a
            href="#home"
            className="text-2xl font-bold text-[#263A36]"
          >
            Neura<span className="text-[#64877B]">Motion.</span>
          </a>

          <p className="mt-3 max-w-sm text-sm leading-6 text-[#78847E]">
            Exploring meaningful interactions, smooth motion,
            and accessible web experiences.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-[#78847E]">
          <a
            href="#home"
            className="transition-colors hover:text-[#64877B]"
          >
            Home
          </a>

          <a
            href="#animations"
            className="transition-colors hover:text-[#64877B]"
          >
            Animations
          </a>
        </div>

        <motion.a
          href="https://github.com/patelmai48"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my GitHub profile"
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          className="inline-flex items-center gap-3 rounded-full border border-[#E6E5DC] bg-[#FFFEFA] px-5 py-3 text-sm text-[#263A36] shadow-sm transition-colors hover:border-[#64877B] hover:text-[#64877B]"
        >
          <svg
            viewBox="0 0 24 24"
            width="21"
            height="21"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
          </svg>

          <span>GitHub</span>
        </motion.a>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-[#E6E5DC] pt-6 text-center text-xs text-[#78847E]">
        © 2026 NeuraMotion. Built with curiosity and motion.
      </div>
    </footer>
  );
}
