"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Search, Lightbulb, Pencil, BarChart, TrendingUp } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Research",
    description:
      "Deep-dive into your brand, competitors, audience, and market. I analyze what's working, what's not, and where the opportunities are hiding.",
    icon: Search,
    gradient: "from-purple-600 to-blue-600",
    accent: "#a855f7",
    deliverables: ["Competitor audit", "Audience analysis", "Keyword research", "Content gap analysis"],
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "Build a custom, data-backed marketing blueprint tailored to your goals. Clear roadmap, KPIs, and a prioritized action plan with measurable milestones.",
    icon: Lightbulb,
    gradient: "from-blue-600 to-cyan-600",
    accent: "#3b82f6",
    deliverables: ["Marketing roadmap", "Content calendar", "Channel strategy", "KPI framework"],
  },
  {
    step: "03",
    title: "Content Creation",
    description:
      "Produce high-quality, on-brand content across all agreed channels. Every piece is crafted to educate, engage, and convert your specific audience.",
    icon: Pencil,
    gradient: "from-cyan-600 to-teal-600",
    accent: "#06b6d4",
    deliverables: ["Blog articles", "Social content", "Email campaigns", "Video scripts"],
  },
  {
    step: "04",
    title: "Optimization",
    description:
      "Test, measure, and refine. I continuously monitor performance data and iterate on what's working to maximize your ROI and compound results over time.",
    icon: BarChart,
    gradient: "from-pink-600 to-purple-600",
    accent: "#ec4899",
    deliverables: ["A/B testing", "SEO refinement", "Analytics review", "Performance reports"],
  },
  {
    step: "05",
    title: "Growth",
    description:
      "Scale what works. Expand successful channels, launch new experiments, and build sustainable growth systems that work even when you're not watching.",
    icon: TrendingUp,
    gradient: "from-purple-600 to-pink-600",
    accent: "#9333ea",
    deliverables: ["Scaling playbook", "Automation setup", "Retention strategy", "Referral systems"],
  },
];

function StepCard({ step, index, total }: { step: typeof steps[0]; index: number; total: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = step.icon;
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`relative flex items-start gap-8 ${isEven ? "flex-row" : "flex-row-reverse"} max-lg:flex-row`}>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        className="flex-1 p-6 rounded-2xl gradient-border bg-[var(--card-bg)] group hover:scale-[1.02] transition-transform duration-300 max-lg:flex-1"
      >
        {/* Icon & step */}
        <div className="flex items-center gap-4 mb-5">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${step.gradient} shadow-lg group-hover:scale-110 transition-transform`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-widest" style={{ color: step.accent }}>
              STEP {step.step}
            </p>
            <h3 className="text-xl font-black text-white">{step.title}</h3>
          </div>
        </div>

        <p className="text-white/55 leading-relaxed mb-5 text-sm">{step.description}</p>

        <div className="grid grid-cols-2 gap-2">
          {step.deliverables.map((d) => (
            <div key={d} className="flex items-center gap-2 text-xs text-white/45">
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: step.accent }} />
              {d}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Center node */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
        className="shrink-0 relative z-10 hidden lg:flex items-center justify-center"
      >
        <div
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} shadow-xl flex items-center justify-center text-white font-black text-lg`}
          style={{ boxShadow: `0 0 30px ${step.accent}40` }}
        >
          {step.step}
        </div>
        {/* Line down */}
        {index < total - 1 && (
          <div
            className="absolute top-full mt-1 w-0.5 h-16"
            style={{ background: `linear-gradient(to bottom, ${step.accent}60, transparent)` }}
          />
        )}
      </motion.div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden lg:block" />
    </div>
  );
}

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative w-full py-24 md:py-32 bg-[#050508] overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[400px] h-[600px] rounded-full bg-purple-900/8 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 text-sm font-semibold text-cyan-400 mb-6"
          >
            How I Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black mb-5"
          >
            My <span className="gradient-text">Process</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            A proven 5-step framework that takes brands from where they are to where they want to be.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2 hidden lg:block overflow-hidden">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-purple-500 via-blue-500 to-pink-500"
            />
          </div>

          <div className="flex flex-col gap-16">
            {steps.map((step, i) => (
              <StepCard key={step.step} step={step} index={i} total={steps.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
