"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, ArrowUp } from "lucide-react";
import { LinkedInIcon, FacebookIcon, TwitterXIcon } from "@/components/common/SocialIcons";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Expertise", href: "#expertise" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Digital Marketing Strategy",
  "Content Marketing",
  "SEO Optimization",
  "Social Media Marketing",
  "Growth Marketing",
  "Marketing Consulting",
];

const socials = [
  { icon: LinkedInIcon, href: "https://linkedin.com/in/sonaligurjar", label: "LinkedIn" },
  { icon: FacebookIcon, href: "https://www.facebook.com/sonali.gurjar.841314/", label: "Facebook" },
  { icon: TwitterXIcon, href: "https://twitter.com/sonaligurjar", label: "Twitter" },
  { icon: Mail, href: "mailto:sonalimandloi101@gmail.com", label: "Email" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const handleNav = (href: string) => {
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#030306] border-t border-white/6 overflow-hidden">
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      {/* Background blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[300px] rounded-full bg-purple-900/8 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="inline-flex items-center gap-3 mb-5">
              <Image
                src="/sonali.png"
                alt="Sonali Mandloi"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/40"
              />
              <span className="text-lg font-bold text-white">Sonali Mandloi</span>
            </a>
            <p className="text-sm text-white/45 leading-relaxed mb-6">
              Helping brands grow through data-driven marketing, engaging content, and
              growth strategies that convert audiences into loyal customers.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-purple-500/40 transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/40 uppercase mb-5">Navigation</p>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    className="text-sm text-white/55 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-purple-500 group-hover:w-3 transition-all duration-200" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/40 uppercase mb-5">Services</p>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleNav("#services")}
                    className="text-sm text-white/55 hover:text-white transition-colors flex items-center gap-2 group text-left"
                  >
                    <span className="w-0 h-px bg-blue-500 group-hover:w-3 transition-all duration-200" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-xs font-bold tracking-widest text-white/40 uppercase mb-5">Stay Updated</p>
            <p className="text-sm text-white/45 leading-relaxed mb-4">
              Get weekly marketing tips, growth strategies, and industry insights directly to your inbox.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 outline-none focus:border-purple-500/50 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Sonali Mandloi. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <span>Built with Next.js 15</span>
            <span>·</span>
            <span>Privacy Policy</span>
            <span>·</span>
            <span>Terms</span>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="absolute bottom-8 right-6 w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-purple-500/40 transition-colors"
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
      </motion.button>
    </footer>
  );
}
