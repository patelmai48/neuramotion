
"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Animations", href: "#animations" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.nav
      initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
      aria-label="Main navigation"
      className="fixed left-0 top-0 z-50 w-full px-6 py-5"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#E6E5DC] bg-[#FFFEFA]/90 px-6 py-4 shadow-sm backdrop-blur-xl">
        <a
          href="#home"
          className="rounded-sm text-xl font-bold text-[#263A36] outline-none focus-visible:ring-2 focus-visible:ring-[#64877B]"
        >
          Neura<span className="text-[#64877B]">Motion.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              whileHover={
                shouldReduceMotion ? undefined : { color: "#64877B" }
              }
              className="rounded-sm text-sm font-medium text-[#78847E] outline-none focus-visible:ring-2 focus-visible:ring-[#64877B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFEFA]"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="rounded-lg p-2 text-2xl text-[#263A36] outline-none focus-visible:ring-2 focus-visible:ring-[#64877B] md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#E6E5DC] bg-[#FFFEFA] p-5 shadow-md md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md py-3 text-[#78847E] outline-none transition-colors hover:text-[#64877B] focus-visible:ring-2 focus-visible:ring-[#64877B]"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
