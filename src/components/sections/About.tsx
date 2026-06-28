"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Sparkles, TrendingUp, Users, Award } from "lucide-react";
import type { Stat } from "@/types";

const stats: Stat[] = [
  { value: 5, suffix: "+", label: "Years of Experience", color: "from-purple-500 to-blue-500" },
  { value: 80, suffix: "+", label: "Projects Completed", color: "from-blue-500 to-cyan-500" },
  { value: 50, suffix: "+", label: "Clients Served", color: "from-pink-500 to-purple-500" },
  { value: 3, suffix: "x", label: "Average Growth ROI", color: "from-cyan-500 to-blue-500" },
];

const statIcons = [Award, TrendingUp, Users, Sparkles];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 2000;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] },
  }),
};

export default function About() {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  return (
    <section id="about" ref={ref} className="relative w-full py-24 md:py-32 overflow-hidden bg-[#080810]">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-900/10 blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          custom={0} variants={fadeUp} initial="hidden" animate={isInView ? "show" : "hidden"}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-gradient-to-r from-purple-500 to-transparent" />
          <span className="text-sm font-semibold tracking-widest uppercase text-purple-400">About Me</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.h2
              custom={1} variants={fadeUp} initial="hidden" animate={isInView ? "show" : "hidden"}
              className="text-4xl sm:text-5xl font-black leading-tight mb-8"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Sonali Mandloi</span>
            </motion.h2>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" animate={isInView ? "show" : "hidden"}
              className="text-lg text-white/60 leading-relaxed mb-6"
            >
              A Digital Marketing Strategist and Content Creator helping brands grow through
              data-driven marketing, engaging content, SEO optimization, and growth strategies.
            </motion.p>

            <motion.p
              custom={3} variants={fadeUp} initial="hidden" animate={isInView ? "show" : "hidden"}
              className="text-base text-white/45 leading-relaxed mb-10"
            >
              I help businesses improve their online visibility, increase engagement, and
              convert audiences into loyal customers. My approach blends creativity with
              analytics to craft strategies that actually move the needle.
            </motion.p>

            {/* Feature tags */}
            <motion.div
              custom={4} variants={fadeUp} initial="hidden" animate={isInView ? "show" : "hidden"}
              className="flex flex-wrap gap-3"
            >
              {[
                "Data-Driven",
                "SEO Expert",
                "Growth-Focused",
                "Content Strategy",
                "AI-Powered",
                "ROI-Obsessed",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-xl glass border border-purple-500/20 text-sm font-medium text-purple-300 hover:border-purple-500/50 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — visual card */}
          <motion.div
            custom={2} variants={fadeUp} initial="hidden" animate={isInView ? "show" : "hidden"}
            className="relative"
          >
            {/* Card */}
            <div className="relative rounded-3xl gradient-border p-8 bg-[var(--card-bg)] overflow-hidden">
              {/* Shimmer */}
              <div className="absolute inset-0 animate-shimmer opacity-50 pointer-events-none rounded-3xl" />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg ring-2 ring-purple-500/40">
                    <Image
                      src="/sonali.png"
                      alt="Sonali Mandloi"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">Sonali Mandloi</p>
                    <p className="text-sm text-white/50">Digital Marketing Strategist</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-xs">★</span>
                      ))}
                      <span className="text-xs text-white/40 ml-1">5.0 rating</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Content Strategy", value: "95%" },
                    { label: "SEO", value: "90%" },
                    { label: "Social Media", value: "92%" },
                    { label: "Growth Marketing", value: "88%" },
                  ].map(({ label, value }) => (
                    <div key={label} className="p-3 rounded-xl bg-white/5">
                      <p className="text-xs text-white/50 mb-1">{label}</p>
                      <p className="font-bold text-white text-sm">{value}</p>
                      <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: value } : { width: 0 }}
                          transition={{ duration: 1.2, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm text-white/40">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Available for new projects
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 px-4 py-2 rounded-2xl glass border border-pink-500/30 text-sm font-semibold text-pink-300 shadow-lg"
            >
              ✦ Growth Expert
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-5 -left-5 px-4 py-2 rounded-2xl glass border border-cyan-500/30 text-sm font-semibold text-cyan-300 shadow-lg"
            >
              ✦ SEO Certified
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <motion.div
                key={stat.label}
                custom={i} variants={fadeUp} initial="hidden" animate={statsInView ? "show" : "hidden"}
                className="relative p-6 rounded-2xl gradient-border bg-[var(--card-bg)] text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className={`text-4xl font-black gradient-text mb-1`}>
                  <CountUp target={stat.value} suffix={stat.suffix} active={statsInView} />
                </p>
                <p className="text-sm text-white/50 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
