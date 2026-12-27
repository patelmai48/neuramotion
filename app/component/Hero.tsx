
"use client";

import { motion } from "motion/react";
import AnimationShowcase from "./AnimationShowcase";
import Navbar from "./Navbar";
import ScrollProgress from "./ScrollProgress";
import FeatureShowcase from "./FeatureShowcase";
import Footer from "./Footer";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.35,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main
        id="home"
        className="flex min-h-screen items-center justify-center bg-[#F5F3EE] px-6"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-center"
        >
          <motion.p
            variants={item}
            className="mb-6 text-sm uppercase tracking-[0.3em] text-[#64877B]"
          >
            Welcome to NeuraMotion
          </motion.p>

          <motion.h1
            variants={item}
            className="text-5xl font-bold tracking-tight text-[#263A36] md:text-7xl"
          >
            Experience the art of{" "}
            <span className="text-[#64877B]">motion.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-lg text-[#78847E]"
          >
            A playground for meaningful interactions,
            smooth transitions and beautiful web experiences.
          </motion.p>

          <motion.a
            href="#animations"
            variants={item}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-10 inline-block cursor-pointer rounded-full bg-[#64877B] px-8 py-4 font-semibold text-white shadow-lg shadow-[#64877B]/15 transition-colors hover:bg-[#527367]"
          >
            Explore Animations →
          </motion.a>
        </motion.div>
      </main>

      <AnimationShowcase />
      <FeatureShowcase />
      <Footer />
    </>
  );
}
