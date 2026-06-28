"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail, MapPin, Clock } from "lucide-react";
import { LinkedInIcon, FacebookIcon } from "@/components/common/SocialIcons";

type Status = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  details: string;
}

const services = [
  "Digital Marketing Strategy",
  "Content Marketing",
  "SEO Optimization",
  "Social Media Marketing",
  "Growth Marketing",
  "Marketing Consulting",
  "Content Strategy",
  "Other",
];

const contactInfo = [
  { icon: Mail, label: "Email", value: "sonalimandloi101@gmail.com", href: "mailto:sonalimandloi101@gmail.com" },
  { icon: LinkedInIcon, label: "LinkedIn", value: "linkedin.com/in/sonaligurjar", href: "https://linkedin.com/in/sonaligurjar" },
  { icon: FacebookIcon, label: "Facebook", value: "Sonali Mandloi", href: "https://www.facebook.com/sonali.gurjar.841314/" },
  { icon: MapPin, label: "Location", value: "India (Remote Worldwide)", href: null },
  { icon: Clock, label: "Response Time", value: "Within 24 hours", href: null },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    service: "",
    details: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [botcheck, setBotcheck] = useState("");

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.details.trim()) e.details = "Please describe your project";
    return e;
  };

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setErrorMessage("");
    setStatus("loading");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setErrorMessage("Email service is not configured.");
      setStatus("error");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New project inquiry from ${form.name}`,
          from_name: "Portfolio Contact Form",
          name: form.name,
          email: form.email,
          company: form.company || "—",
          service: form.service || "—",
          message: form.details,
          replyto: form.email,
          botcheck,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to send message.");
      }
      setStatus("success");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3.5 rounded-xl bg-white/5 border text-white text-sm placeholder:text-white/30 transition-all duration-200 outline-none focus:bg-white/8 ${
      errors[field]
        ? "border-red-500/50 focus:border-red-500"
        : "border-white/10 focus:border-purple-500/60"
    }`;

  return (
    <section id="contact" className="relative w-full py-24 md:py-32 bg-[#080810] overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full bg-blue-900/10 blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 text-sm font-semibold text-purple-400 mb-6"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black mb-5"
          >
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Amazing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Ready to grow? Tell me about your project and let&apos;s create a strategy that delivers real results.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="p-6 rounded-2xl gradient-border bg-[var(--card-bg)]">
              <h3 className="text-lg font-bold text-white mb-2">Let&apos;s Talk Growth</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-6">
                Whether you need a full marketing strategy or help with a specific channel,
                I&apos;m here to help your brand reach its next level.
              </p>

              <div className="flex flex-col gap-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-white/6 flex items-center justify-center shrink-0 group-hover:bg-purple-500/20 transition-colors">
                      <Icon size={15} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/35 uppercase tracking-wider">{label}</p>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer"
                          className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-white/70">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-600/15 to-blue-600/15 border border-purple-500/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-semibold text-green-400">Currently Available</span>
              </div>
              <p className="text-xs text-white/45">
                Accepting new projects for Q3 2025. Book a free 30-minute strategy call.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-3xl gradient-border bg-[var(--card-bg)] relative overflow-hidden">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="flex flex-col items-center justify-center text-center gap-5 py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-xl"
                    >
                      <CheckCircle className="w-10 h-10 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2">Message Sent!</h3>
                      <p className="text-white/55">
                        Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                      </p>
                    </div>
                    <motion.button
                      onClick={() => { setStatus("idle"); setErrorMessage(""); setForm({ name: "", email: "", company: "", service: "", details: "" }); }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="px-6 py-3 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/15 transition-colors"
                    >
                      Send Another
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    {/* Honeypot — hidden from real users, catches bots */}
                    <input
                      type="text"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      value={botcheck}
                      onChange={(e) => setBotcheck(e.target.value)}
                      className="absolute left-[-9999px] opacity-0"
                      aria-hidden="true"
                    />
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-white/50 mb-1.5 tracking-wider uppercase">Name *</label>
                        <input
                          type="text"
                          placeholder="Enter your name"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={inputClass("name")}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/50 mb-1.5 tracking-wider uppercase">Email *</label>
                        <input
                          type="email"
                          placeholder="hello@company.com"
                          value={form.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className={inputClass("email")}
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-white/50 mb-1.5 tracking-wider uppercase">Company</label>
                        <input
                          type="text"
                          placeholder="Your Company"
                          value={form.company}
                          onChange={(e) => handleChange("company", e.target.value)}
                          className={inputClass("company")}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/50 mb-1.5 tracking-wider uppercase">Service</label>
                        <select
                          value={form.service}
                          onChange={(e) => handleChange("service", e.target.value)}
                          className={`${inputClass("service")} appearance-none cursor-pointer`}
                        >
                          <option value="" className="bg-[#0d0d1a]">Select a service</option>
                          {services.map((s) => (
                            <option key={s} value={s} className="bg-[#0d0d1a]">{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/50 mb-1.5 tracking-wider uppercase">Project Details *</label>
                      <textarea
                        rows={5}
                        placeholder="Tell me about your project, goals, timeline, and budget..."
                        value={form.details}
                        onChange={(e) => handleChange("details", e.target.value)}
                        className={`${inputClass("details")} resize-none`}
                      />
                      {errors.details && <p className="text-red-400 text-xs mt-1">{errors.details}</p>}
                    </div>

                    {status === "error" && errorMessage && (
                      <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                        {errorMessage}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === "loading"}
                      whileHover={{ scale: status === "loading" ? 1 : 1.02, boxShadow: "0 0 40px rgba(147,51,234,0.4)" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-base flex items-center justify-center gap-3 disabled:opacity-70 transition-opacity shadow-lg"
                    >
                      {status === "loading" ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={18} />
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-xs text-white/30">
                      Your information is safe and will never be shared.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
