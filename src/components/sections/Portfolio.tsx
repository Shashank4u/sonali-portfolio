"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Target, Zap, BarChart2 } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Brand 10x Growth",
    category: "Growth Marketing",
    size: "lg",
    color: "from-purple-600/20 to-blue-600/20",
    accent: "#a855f7",
    tags: ["SEO", "Content", "Social Media"],
    challenge: "A D2C beauty brand struggling with low organic traffic and poor conversion rates despite high ad spend.",
    strategy: "Implemented a content-first SEO strategy targeting long-tail buyer-intent keywords, combined with a social media overhaul focusing on UGC and influencer partnerships.",
    execution: "Created 60+ SEO-optimized blog posts, redesigned the social media calendar, set up email nurture sequences, and launched a referral program.",
    results: "Achieved 10x organic traffic growth in 8 months, reduced CAC by 45%, and increased monthly revenue by 320%.",
    metrics: [
      { label: "Traffic Growth", value: "10x" },
      { label: "Revenue Increase", value: "320%" },
      { label: "CAC Reduction", value: "45%" },
    ],
  },
  {
    id: 2,
    title: "SaaS Content Engine",
    category: "Content Strategy",
    size: "sm",
    color: "from-blue-600/20 to-cyan-600/20",
    accent: "#3b82f6",
    tags: ["B2B SaaS", "Content", "SEO"],
    challenge: "A SaaS startup with zero organic presence competing against well-established players.",
    strategy: "Built a topical authority content strategy targeting the full buyer journey, from awareness to decision-stage content.",
    execution: "Deployed 40+ pillar pages and cluster articles, launched a podcast, and created a free tool that attracted backlinks.",
    results: "Grew from 0 to 25K monthly organic visitors in 6 months and generated 180+ qualified leads per month.",
    metrics: [
      { label: "Monthly Visitors", value: "25K+" },
      { label: "Leads/Month", value: "180+" },
      { label: "Time to Results", value: "6 months" },
    ],
  },
  {
    id: 3,
    title: "Personal Brand Authority Build",
    category: "Social Media",
    size: "sm",
    color: "from-pink-600/20 to-purple-600/20",
    accent: "#ec4899",
    tags: ["LinkedIn", "Personal Brand", "Thought Leadership"],
    challenge: "A founder with expertise but no online presence, struggling to attract high-ticket clients.",
    strategy: "Positioned the founder as a thought leader through a consistent LinkedIn content strategy and strategic podcast appearances.",
    execution: "Wrote 5 LinkedIn posts per week, secured 12 podcast guest spots, and created a viral newsletter.",
    results: "Grew LinkedIn following from 300 to 18K in 5 months, generating $200K+ in inbound pipeline.",
    metrics: [
      { label: "Followers Gained", value: "18K" },
      { label: "Pipeline Generated", value: "$200K+" },
      { label: "Inbound Leads", value: "5x" },
    ],
  },
  {
    id: 4,
    title: "Local Business Digital Transformation",
    category: "Digital Marketing",
    size: "md",
    color: "from-cyan-600/20 to-teal-600/20",
    accent: "#06b6d4",
    tags: ["Local SEO", "Google Ads", "Social"],
    challenge: "A local restaurant chain losing customers to delivery apps and struggling with digital discoverability.",
    strategy: "Implemented local SEO, Google Business optimization, and a hyper-local social media strategy with user-generated content.",
    execution: "Optimized all GMB profiles, ran targeted local Google Ads, launched Instagram campaigns with local influencers.",
    results: "Increased foot traffic by 65%, online orders by 280%, and reduced dependency on third-party platforms.",
    metrics: [
      { label: "Foot Traffic", value: "+65%" },
      { label: "Online Orders", value: "+280%" },
      { label: "ROI on Ads", value: "8x" },
    ],
  },
  {
    id: 5,
    title: "EdTech Lead Generation Machine",
    category: "Growth Marketing",
    size: "md",
    color: "from-orange-600/20 to-pink-600/20",
    accent: "#f97316",
    tags: ["Lead Gen", "Email", "Content Marketing"],
    challenge: "An edtech platform with great courses but a leaky funnel and poor email conversion rates.",
    strategy: "Redesigned the entire content funnel with lead magnets, email sequences, and retargeting strategies.",
    execution: "Built 5 high-value lead magnets, set up 8 automated email sequences, and launched a webinar series.",
    results: "Increased email list from 2K to 28K subscribers, boosted course enrollment by 420%, and cut churn by 30%.",
    metrics: [
      { label: "Email Subscribers", value: "28K" },
      { label: "Enrollment Boost", value: "420%" },
      { label: "Churn Reduction", value: "30%" },
    ],
  },
  {
    id: 6,
    title: "Healthcare Brand Trust Campaign",
    category: "Content Marketing",
    size: "sm",
    color: "from-indigo-600/20 to-purple-600/20",
    accent: "#6366f1",
    tags: ["Healthcare", "SEO", "Blog"],
    challenge: "A healthcare startup struggling with trust-building in a regulated, high-stakes industry.",
    strategy: "Built an evidence-based content hub positioning the brand as a trusted resource for patients and professionals.",
    execution: "Created 80+ medically-reviewed articles, developed patient story content, and built an expert contributor network.",
    results: "Achieved Page 1 rankings for 200+ target keywords, gained 40K monthly readers, and increased consultation bookings by 170%.",
    metrics: [
      { label: "Page 1 Rankings", value: "200+" },
      { label: "Monthly Readers", value: "40K" },
      { label: "Booking Increase", value: "170%" },
    ],
  },
];

interface ModalProps {
  project: typeof projects[0];
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl gradient-border bg-[#0d0d1a] p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl glass text-white/60 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold glass border border-white/10 text-white/60">
                {t}
              </span>
            ))}
          </div>
          <h3 className="text-2xl font-black text-white mb-2">{project.title}</h3>
          <p className="text-sm font-semibold" style={{ color: project.accent }}>{project.category}</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {project.metrics.map((m) => (
            <div key={m.label} className={`p-4 rounded-xl bg-gradient-to-br ${project.color} text-center`}>
              <p className="text-xl font-black text-white">{m.value}</p>
              <p className="text-xs text-white/60 mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Case study blocks */}
        {[
          { icon: Target, label: "Challenge", content: project.challenge },
          { icon: Zap, label: "Strategy", content: project.strategy },
          { icon: BarChart2, label: "Execution", content: project.execution },
          { icon: TrendingUp, label: "Results", content: project.results },
        ].map(({ icon: Icon, label, content }) => (
          <div key={label} className="flex gap-4 mb-6 last:mb-0">
            <div className="shrink-0 w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center mt-0.5">
              <Icon size={14} style={{ color: project.accent }} />
            </div>
            <div>
              <p className="text-sm font-bold text-white/90 mb-1">{label}</p>
              <p className="text-sm text-white/55 leading-relaxed">{content}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

interface CardProps {
  project: typeof projects[0];
  onOpen: () => void;
}

function ProjectCard({ project, onOpen }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="masonry-item group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        className="relative rounded-2xl overflow-hidden gradient-border bg-[var(--card-bg)] p-6"
      >
        {/* Gradient bg */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.color} transition-opacity duration-500`}
          style={{ opacity: hovered ? 0.3 : 0.1 }}
        />

        {/* Category badge */}
        <div className="relative z-10 flex items-center justify-between mb-5">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{ color: project.accent, background: `${project.accent}18`, border: `1px solid ${project.accent}30` }}
          >
            {project.category}
          </span>
          <motion.div
            animate={{ rotate: hovered ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-8 h-8 rounded-xl glass border border-white/10 flex items-center justify-center text-white/50 text-lg"
          >
            +
          </motion.div>
        </div>

        {/* Metrics preview */}
        <div className="relative z-10 flex gap-2 mb-5">
          {project.metrics.slice(0, 2).map((m) => (
            <div key={m.label} className="px-3 py-2 rounded-xl bg-white/5 flex-1 text-center">
              <p className="text-lg font-black text-white leading-none">{m.value}</p>
              <p className="text-[10px] text-white/40 mt-0.5 leading-tight">{m.label}</p>
            </div>
          ))}
        </div>

        <h3 className="relative z-10 font-bold text-white text-base mb-2 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="relative z-10 text-xs text-white/45 leading-relaxed line-clamp-2">
          {project.challenge}
        </p>

        {/* Tags */}
        <div className="relative z-10 flex flex-wrap gap-1.5 mt-4">
          {project.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-md bg-white/6 text-[10px] text-white/50 font-medium">
              {t}
            </span>
          ))}
        </div>

        {/* Hover bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 rounded-b-2xl"
          style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </motion.div>
    </div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="relative w-full py-24 md:py-32 bg-[#050508] overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] rounded-full bg-pink-900/8 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-pink-500/30 text-sm font-semibold text-pink-400 mb-6"
          >
            Case Studies
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black mb-5"
          >
            Real Results,{" "}
            <span className="gradient-text-2">Real Growth</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Click any project to explore the full case study — challenge, strategy, execution, and results.
          </motion.p>
        </div>

        {/* Masonry grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="masonry-grid"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
