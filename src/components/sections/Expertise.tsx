"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  { name: "Content Creation", level: 95, color: "#a855f7" },
  { name: "SEO Optimization", level: 90, color: "#3b82f6" },
  { name: "Growth Marketing", level: 88, color: "#ec4899" },
  { name: "Social Media Strategy", level: 92, color: "#06b6d4" },
  { name: "AI-Powered Content", level: 85, color: "#8b5cf6" },
  { name: "Brand Building", level: 87, color: "#f59e0b" },
  { name: "Marketing Analytics", level: 83, color: "#10b981" },
  { name: "Audience Research", level: 91, color: "#6366f1" },
];

const tools = [
  "Google Analytics", "SEMrush", "Ahrefs", "HubSpot",
  "Canva", "Notion", "Figma", "Mailchimp",
  "Buffer", "Hootsuite", "ChatGPT", "Jasper AI",
  "WordPress", "Webflow", "Shopify", "Meta Ads",
];

interface RingProps {
  skill: typeof skills[0];
  index: number;
  active: boolean;
}

function SkillRing({ skill, index, active }: RingProps) {
  const [displayed, setDisplayed] = useState(0);
  const size = 120;
  const strokeWidth = 8;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (displayed / 100) * circumference;

  useEffect(() => {
    if (!active) return;
    const delay = index * 100;
    const timer = setTimeout(() => {
      const duration = 1400;
      const start = Date.now();
      const tick = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayed(Math.round(eased * skill.level));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timer);
  }, [active, skill.level, index]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={active ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center gap-3 group"
    >
      <div className="relative" style={{ width: size, height: size }}>
        {/* Track */}
        <svg width={size} height={size} className="rotate-[-90deg]">
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={skill.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              filter: `drop-shadow(0 0 8px ${skill.color}80)`,
              transition: "stroke-dashoffset 0.05s linear",
            }}
          />
        </svg>
        {/* Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="text-2xl font-black text-white">{displayed}</span>
            <span className="text-sm font-bold" style={{ color: skill.color }}>%</span>
          </div>
        </div>
        {/* Glow on hover */}
        <div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
          style={{ background: skill.color }}
        />
      </div>
      <p className="text-sm font-medium text-white/70 text-center group-hover:text-white transition-colors leading-tight">
        {skill.name}
      </p>
    </motion.div>
  );
}

function ProgressBar({ skill, index, active }: RingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={active ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white/80">{skill.name}</span>
        <span className="text-sm font-bold" style={{ color: skill.color }}>{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/6 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})` }}
          initial={{ width: 0 }}
          animate={active ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.06, ease: [0.23, 1, 0.32, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Expertise() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expertise" className="relative w-full py-24 md:py-32 bg-[#080810] overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[600px] h-[400px] rounded-full bg-blue-900/8 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/30 text-sm font-semibold text-blue-400 mb-6"
          >
            My Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black mb-5"
          >
            Skills &amp; <span className="gradient-text">Capabilities</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            A comprehensive toolkit built over years of hands-on experience across industries
            and digital channels.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* Skill rings */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-sm font-semibold text-purple-400 uppercase tracking-widest mb-8"
            >
              Core Proficiencies
            </motion.p>
            <div className="grid grid-cols-4 gap-6">
              {skills.map((skill, i) => (
                <SkillRing key={skill.name} skill={skill} index={i} active={isInView} />
              ))}
            </div>
          </div>

          {/* Progress bars */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-8"
            >
              Skill Levels
            </motion.p>
            <div className="flex flex-col gap-5">
              {skills.map((skill, i) => (
                <ProgressBar key={skill.name} skill={skill} index={i} active={isInView} />
              ))}
            </div>
          </div>
        </div>

        {/* Tools marquee */}
        <div className="mt-24">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-center text-sm font-semibold text-white/40 uppercase tracking-widest mb-8"
          >
            Tools &amp; Platforms I Use
          </motion.p>
          <div className="relative overflow-hidden">
            <div className="flex gap-4 animate-marquee">
              {[...tools, ...tools].map((tool, i) => (
                <span
                  key={i}
                  className="shrink-0 px-5 py-2.5 rounded-xl glass border border-white/8 text-sm font-medium text-white/50 whitespace-nowrap hover:text-white hover:border-purple-500/30 transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#080810] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#080810] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
