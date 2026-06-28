"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowDown, Mail, ExternalLink } from "lucide-react";
import { LinkedInIcon, FacebookIcon } from "@/components/common/SocialIcons";

/* ── Animated particles canvas ──────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;

    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      radius: number;
      color: string;
      alpha: number;
      alphaDir: number;
    }

    const COLORS = ["#a855f7", "#6366f1", "#3b82f6", "#ec4899", "#06b6d4"];
    let particles: Particle[] = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      particles = Array.from({ length: 120 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.6 + 0.2,
        alphaDir: Math.random() > 0.5 ? 0.005 : -0.005,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(147,51,234,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.alpha += p.alphaDir;
        if (p.alpha > 0.8 || p.alpha < 0.1) p.alphaDir *= -1;

        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
        gradient.addColorStop(0, p.color + "cc");
        gradient.addColorStop(1, p.color + "00");
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
      });

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70"
    />
  );
}

/* ── Animated typed words ────────────────────────────────────────────── */
const words = ["Growth", "Results", "Success", "Impact", "Revenue"];

function TypedWord() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 100);
    } else if (!isDeleting && displayed.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length - 1)), 60);
    } else {
      setIsDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, index]);

  return (
    <span className="gradient-text inline-block min-w-[8ch]">
      {displayed}
      <span className="typed-cursor text-purple-400">|</span>
    </span>
  );
}

/* ── Mouse-following gradient ────────────────────────────────────────── */
function MouseGradient() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const gradX = useTransform(mouseX, [0, typeof window !== "undefined" ? window.innerWidth : 1], ["0%", "100%"]);
  const gradY = useTransform(mouseY, [0, typeof window !== "undefined" ? window.innerHeight : 1], ["0%", "100%"]);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="absolute inset-0 opacity-20 pointer-events-none"
      style={{
        background: useTransform(
          [gradX, gradY],
          ([x, y]) =>
            `radial-gradient(600px circle at ${x} ${y}, rgba(147,51,234,0.25), rgba(59,130,246,0.12), transparent 70%)`
        ),
      }}
    />
  );
}

/* ── Hero ────────────────────────────────────────────────────────────── */
const socialLinks = [
  { icon: LinkedInIcon, label: "LinkedIn", href: "https://linkedin.com/in/sonaligurjar" },
  { icon: FacebookIcon, label: "Facebook", href: "https://www.facebook.com/sonali.gurjar.841314/" },
  { icon: Mail, label: "Email", href: "mailto:sonalimandloi101@gmail.com" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] } },
};

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPortfolio = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050508] pt-28 pb-16 lg:py-0">
      {/* Background layers */}
      <ParticleCanvas />
      <MouseGradient />

      {/* Blob accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="blob-2 absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="blob-3 absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-pink-600/8 blur-[80px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          {/* Left — copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center lg:items-start gap-5 sm:gap-6 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-purple-500/30 text-sm font-medium text-purple-300">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                Available for Projects
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]"
            >
              <span className="block text-white">Turning Content</span>
              <span className="block mt-1">
                Into <TypedWord />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-white/50 font-medium tracking-wider"
            >
              Digital Marketing Strategist&ensp;•&ensp;Content Creator&ensp;•&ensp;Growth Consultant
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base sm:text-lg text-white/40 leading-relaxed"
            >
              I help brands amplify their digital presence through data-driven strategies,
              compelling content, and growth-focused marketing that converts audiences into loyal customers.
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-2">
              <motion.button
                onClick={scrollToContact}
                whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(147,51,234,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-base shadow-lg hover:shadow-purple-500/30"
              >
                Hire Me
              </motion.button>
              <motion.button
                onClick={scrollToPortfolio}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-2xl glass border border-white/15 text-white font-semibold text-base flex items-center gap-2 hover:border-white/30 transition-colors"
              >
                View My Work
                <ExternalLink size={16} />
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mt-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-purple-500/50 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.25 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-5 bg-gradient-to-tr from-purple-600/30 via-blue-600/20 to-pink-600/30 blur-3xl rounded-[2.5rem]" />

              {/* Floating accents */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 blur-md"
              />
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 blur-md"
              />

              {/* Frame */}
              <div className="relative w-[230px] sm:w-[300px] lg:w-[360px] aspect-[3/4] rounded-[2rem] overflow-hidden gradient-border bg-[var(--card-bg)] shadow-2xl shadow-purple-900/30">
                <Image
                  src="/sonali-portrait.png"
                  alt="Sonali Mandloi — Digital Marketing Strategist"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 360px"
                  className="object-cover object-top"
                />
                {/* Bottom gradient + caption */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
                  <span className="text-sm font-semibold text-white">Sonali Mandloi</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors group"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
