"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Arjun Mehta",
    role: "Co-Founder & CEO",
    company: "GrowthBase",
    avatar: "AM",
    color: "from-purple-600 to-blue-600",
    rating: 5,
    content:
      "Sonali completely transformed our content strategy. Within 6 months, our organic traffic grew 8x and we started generating consistent inbound leads. Her data-driven approach and creative execution are unmatched.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Marketing Director",
    company: "TechNova",
    avatar: "PS",
    color: "from-pink-600 to-purple-600",
    rating: 5,
    content:
      "Working with Sonali was a game-changer. She built us a social media presence from scratch that now drives 40% of our new customer acquisitions. Her understanding of audience psychology is exceptional.",
  },
  {
    id: 3,
    name: "Rahul Kapoor",
    role: "Founder",
    company: "Nourish Co.",
    avatar: "RK",
    color: "from-blue-600 to-cyan-600",
    rating: 5,
    content:
      "Sonali's SEO work took us from page 5 to page 1 for our most competitive keywords. The content she created genuinely educates and converts. Best marketing investment we've ever made.",
  },
  {
    id: 4,
    name: "Neha Gupta",
    role: "Head of Growth",
    company: "EduFlow",
    avatar: "NG",
    color: "from-cyan-600 to-teal-600",
    rating: 5,
    content:
      "Sonali doesn't just execute — she thinks strategically. She identified growth opportunities we'd completely missed and turned our blog into a lead generation machine. Our enrollment doubled in 4 months.",
  },
  {
    id: 5,
    name: "Vikram Patel",
    role: "CEO",
    company: "Launchpad Studios",
    avatar: "VP",
    color: "from-orange-600 to-pink-600",
    rating: 5,
    content:
      "The ROI we've seen from Sonali's growth marketing work is remarkable — over 6x in the first quarter. She understands both the creative and analytical sides of marketing perfectly.",
  },
  {
    id: 6,
    name: "Anjali Singh",
    role: "Brand Manager",
    company: "StyleSphere",
    avatar: "AS",
    color: "from-indigo-600 to-purple-600",
    rating: 5,
    content:
      "Sonali's content strategy helped us build genuine brand equity, not just vanity metrics. Our community engagement is through the roof and we have loyal customers who actively advocate for us.",
  },
];

interface CardProps {
  testimonial: typeof testimonials[0];
  isActive: boolean;
}

function TestimonialCard({ testimonial, isActive }: CardProps) {
  return (
    <motion.div
      animate={{
        scale: isActive ? 1 : 0.92,
        opacity: isActive ? 1 : 0.4,
        filter: isActive ? "blur(0px)" : "blur(1px)",
      }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="p-7 rounded-3xl gradient-border bg-[var(--card-bg)] flex flex-col gap-5"
    >
      {/* Quote icon */}
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center`}>
        <Quote className="w-4 h-4 text-white" fill="white" />
      </div>

      {/* Stars */}
      <div className="flex gap-1">
        {[...Array(testimonial.rating)].map((_, i) => (
          <span key={i} className="text-yellow-400 text-sm">★</span>
        ))}
      </div>

      {/* Content */}
      <p className="text-white/70 leading-relaxed text-sm flex-1">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/8">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-xs font-black text-white shrink-0`}>
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-semibold text-white text-sm">{testimonial.name}</p>
          <p className="text-xs text-white/45">{testimonial.role} at {testimonial.company}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const VISIBLE = 3;

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
    setAutoplay(false);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
    setAutoplay(false);
  }, []);

  useEffect(() => {
    if (!autoplay || !isInView) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 4000);
    return () => clearInterval(id);
  }, [autoplay, isInView]);

  const visible = Array.from({ length: VISIBLE }, (_, i) => testimonials[(current + i) % testimonials.length]);

  return (
    <section className="relative w-full py-24 md:py-32 bg-[#080810] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-purple-900/8 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-yellow-500/30 text-sm font-semibold text-yellow-400 mb-6"
          >
            Client Love
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black mb-5"
          >
            What Clients <span className="gradient-text">Say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Don&apos;t take my word for it — hear from the brands and founders I&apos;ve helped grow.
          </motion.p>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            <AnimatePresence mode="popLayout">
              {visible.map((t, i) => (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <TestimonialCard testimonial={t} isActive={i === 1} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setAutoplay(false); }}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? "28px" : "8px",
                    background: i === current
                      ? "linear-gradient(90deg, #a855f7, #3b82f6)"
                      : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          {[
            { value: "50+", label: "Happy Clients" },
            { value: "5.0★", label: "Average Rating" },
            { value: "100%", label: "Satisfaction Rate" },
            { value: "80+", label: "Projects Delivered" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-2xl font-black gradient-text">{value}</p>
              <p className="text-sm text-white/45 mt-0.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
