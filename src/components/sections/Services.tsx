"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart3, FileText, BookOpen, Hash,
  TrendingUp, Rocket, Brain, Search,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Digital Marketing Strategy",
    description: "End-to-end digital marketing blueprints tailored to your brand's goals, audience, and competitive landscape.",
    gradient: "from-purple-600 to-blue-600",
    glow: "purple",
  },
  {
    icon: FileText,
    title: "Content Marketing",
    description: "High-performing content that educates, engages, and converts — from blog posts to video scripts and email campaigns.",
    gradient: "from-blue-600 to-cyan-600",
    glow: "blue",
  },
  {
    icon: Hash,
    title: "Content Strategy",
    description: "Data-backed content calendars, topical authority building, and multi-channel distribution frameworks.",
    gradient: "from-cyan-600 to-teal-600",
    glow: "cyan",
  },
  {
    icon: BookOpen,
    title: "Blogging",
    description: "SEO-optimized, long-form blog content that establishes thought leadership and drives organic traffic.",
    gradient: "from-pink-600 to-purple-600",
    glow: "pink",
  },
  {
    icon: BarChart3,
    title: "Social Media Marketing",
    description: "Platform-native strategies that grow your following, boost engagement, and build a loyal community.",
    gradient: "from-orange-500 to-pink-600",
    glow: "pink",
  },
  {
    icon: Rocket,
    title: "Growth Marketing",
    description: "Full-funnel growth experiments — from acquisition to retention — powered by rapid testing and iteration.",
    gradient: "from-purple-600 to-pink-600",
    glow: "purple",
  },
  {
    icon: Brain,
    title: "Marketing Consulting",
    description: "Strategic guidance for startups and established brands looking to scale their marketing efficiently.",
    gradient: "from-indigo-600 to-purple-600",
    glow: "purple",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Technical SEO, on-page optimization, and link-building strategies that rank your content and drive qualified traffic.",
    gradient: "from-blue-600 to-indigo-600",
    glow: "blue",
  },
];

interface CardProps {
  service: typeof services[0];
  index: number;
}

function ServiceCard({ service, index }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    setTilt({ x, y });
  };

  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) translateZ(10px)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
        transition: "transform 0.3s cubic-bezier(0.23,1,0.32,1)",
      }}
      className="group relative p-6 rounded-2xl gradient-border bg-[var(--card-bg)] cursor-default overflow-hidden"
    >
      {/* Hover glow */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${service.gradient}`}
        style={{ opacity: hovered ? 0.06 : 0 }}
      />

      {/* Icon */}
      <div className={`relative z-10 inline-flex p-3 rounded-xl bg-gradient-to-br ${service.gradient} mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-5 h-5 text-white" />
      </div>

      <h3 className="relative z-10 font-bold text-white text-lg mb-3 group-hover:gradient-text transition-all">
        {service.title}
      </h3>
      <p className="relative z-10 text-sm text-white/50 leading-relaxed mb-5">
        {service.description}
      </p>

      <button className="relative z-10 flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors group/btn">
        Learn More
        <motion.span
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-lg"
        >
          →
        </motion.span>
      </button>

      {/* Corner accent */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-3xl bg-gradient-to-bl ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative w-full py-24 md:py-32 bg-[#050508] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-purple-900/8 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 text-sm font-semibold text-purple-400 mb-6"
          >
            What I Offer
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black mb-5"
          >
            Premium <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            From strategy to execution — everything you need to dominate your digital presence
            and turn content into measurable business growth.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 p-8 rounded-3xl gradient-border bg-[var(--card-bg)] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <div>
            <p className="text-xl font-bold text-white mb-2">Ready to scale your brand?</p>
            <p className="text-white/50">Let&apos;s build a strategy that drives real results.</p>
          </div>
          <motion.button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(147,51,234,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="shrink-0 px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold shadow-lg"
          >
            Get in Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
