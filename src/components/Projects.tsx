import React from "react";
import { motion } from "motion/react";
import { Github, ExternalLink, Code, Layers, Sparkles, Trophy } from "lucide-react";
import { PortfolioData, ProjectItem } from "../types";

interface ProjectsProps {
  data: PortfolioData;
}

export default function Projects({ data }: ProjectsProps) {
  // Mini code mockups representing the projects
  const renderProjectMockup = (projectId: string) => {
    if (projectId === "proj-1") {
      // EVM Simulator Mockup
      return (
        <div className="w-full h-40 bg-[#25201A] border-b border-brand-gold/15 p-4 flex flex-col justify-between font-mono text-[10px] text-brand-cream/80 relative overflow-hidden group-hover:border-brand-gold/40 transition-colors">
          <div className="flex items-center justify-between border-b border-brand-gold/10 pb-1.5">
            <span className="text-brand-gold font-bold">● EVM_SIMULATOR_CORE</span>
            <span className="px-1.5 py-0.5 rounded bg-brand-gold/15 text-brand-gold text-[8px] font-bold">ADMIN_PIN_GATED</span>
          </div>
          <div className="space-y-1.5 my-2">
            <div className="flex items-center justify-between text-emerald-400">
              <span>Candidate A (Tech-Vote):</span>
              <span className="font-bold">142 Votes (54%)</span>
            </div>
            <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full w-[54%]" />
            </div>
            <div className="flex items-center justify-between text-brand-gold-dark">
              <span>Candidate B (Design-Vote):</span>
              <span className="font-bold">121 Votes (46%)</span>
            </div>
            <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-gold-dark h-full w-[46%]" />
            </div>
          </div>
          <div className="text-[8px] text-brand-muted flex items-center justify-between">
            <span>STATUS: SECURE_POLLING</span>
            <span>PIN: ****</span>
          </div>
        </div>
      );
    }

    if (projectId === "proj-2") {
      // Portfolio Website Mockup
      return (
        <div className="w-full h-40 bg-[#1D1A16] border-b border-brand-gold/15 p-4 flex flex-col justify-between relative overflow-hidden group-hover:border-brand-gold/40 transition-colors">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="w-32 h-32 rounded-full border-4 border-brand-gold-dark animate-spin" />
          </div>
          <div className="flex items-center justify-between border-b border-brand-gold/10 pb-1.5 font-mono text-[9px] text-brand-muted">
            <span>index.css & theme.ts</span>
            <span className="text-brand-gold-dark">Active</span>
          </div>
          <div className="space-y-1 my-2 text-center z-10">
            <span className="text-xs font-serif font-black text-white block">Rose White Style</span>
            <div className="flex justify-center gap-1.5 mt-2">
              <div className="w-4 h-4 rounded-full bg-[#FCF8F7] border border-brand-gold/35" title="Rose White" />
              <div className="w-4 h-4 rounded-full bg-[#F5E8E4]" title="Soft Blush" />
              <div className="w-4 h-4 rounded-full bg-[#E06D6D]" title="Crimson" />
              <div className="w-4 h-4 rounded-full bg-[#302321]" title="Deep Rose" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[8px] text-brand-muted font-mono">
            <span>Framer Motion 12</span>
            <span>Tailwind 4</span>
          </div>
        </div>
      );
    }

    // Default or Proj-3 Mockup
    return (
      <div className="w-full h-40 bg-[#2B2620] border-b border-brand-gold/15 p-4 flex flex-col justify-between font-mono text-[10px] text-stone-300 relative overflow-hidden group-hover:border-brand-gold/40 transition-colors">
        <div className="flex items-center justify-between border-b border-brand-gold/10 pb-1.5">
          <span className="text-sky-300">GET /api/events/msu</span>
          <span className="text-emerald-400 font-bold">200 OK</span>
        </div>
        <div className="grid grid-cols-2 gap-2 my-2">
          <div className="p-1.5 bg-stone-800 rounded border border-brand-gold/10">
            <span className="block text-brand-gold-dark font-bold text-[8px]">HACKATHON-26</span>
            <span className="text-[7px] text-stone-400 block mt-0.5">MSU Campus</span>
          </div>
          <div className="p-1.5 bg-stone-800 rounded border border-brand-gold/10">
            <span className="block text-emerald-400 font-bold text-[8px]">WEB_DEV_SPRINT</span>
            <span className="text-[7px] text-stone-400 block mt-0.5">Dev Infinity</span>
          </div>
        </div>
        <div className="text-[8px] text-brand-muted flex items-center justify-between">
          <span>COMPASS PORTAL ACTIVE</span>
          <span>MONGO_DB</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-20 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4"
          >
            <Code className="w-3.5 h-3.5 text-brand-gold-deep" />
            <span className="text-[10px] font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
              Works
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-brand-nearblack"
          >
            Featured Projects
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-deep mx-auto mt-3 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{
                y: -10,
                rotateX: 1,
                rotateY: 1,
                boxShadow: "0 20px 30px -10px rgba(184, 134, 11, 0.15)"
              }}
              className="glass-panel rounded-3xl overflow-hidden shadow-sm hover:border-brand-gold/40 transition-all flex flex-col h-full bg-[#FFFAF3]/40 group"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Top: Mockup graphic representation instead of raw image placeholders */}
              {renderProjectMockup(project.id)}

              {/* Bottom: Information & CTAs */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider font-mono bg-brand-gold/10 text-brand-gold-deep border border-brand-gold/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-base sm:text-lg font-bold text-brand-nearblack mb-2 group-hover:text-brand-gold-deep transition-colors">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Card CTAs */}
                <div className="flex items-center space-x-3 pt-4 border-t border-brand-gold/10">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl text-xs font-bold text-brand-nearblack bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/20 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-gold-dark to-brand-gold-deep hover:from-brand-gold-deep transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
