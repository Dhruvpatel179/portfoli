import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle, Sparkles } from "lucide-react";
import { PortfolioData } from "../types";

interface ExperienceProps {
  data: PortfolioData;
}

export default function Experience({ data }: ExperienceProps) {
  return (
    <section id="experience" className="py-20 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4"
          >
            <Briefcase className="w-3.5 h-3.5 text-brand-gold-deep" />
            <span className="text-[10px] font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
              Journey
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-brand-nearblack"
          >
            Leadership & Experience
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-deep mx-auto mt-3 rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-brand-gold/30 ml-4 md:ml-32 py-4 space-y-12">
          {data.experience.map((exp, idx) => (
            <div key={exp.id} className="relative pl-8 md:pl-10">
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="absolute -left-[9px] top-1 w-4.5 h-4.5 rounded-full bg-gradient-to-tr from-brand-gold-dark to-brand-gold-deep border-4 border-[#FDFBF5] shadow-sm z-10"
              />

              {/* Left-side date badge on Desktop only */}
              <div className="hidden md:block absolute right-full mr-10 top-0.5 text-right w-24">
                <span className="text-xs font-bold font-mono text-brand-gold-deep block whitespace-nowrap">
                  {exp.duration.split(" - ")[0]}
                </span>
                <span className="text-[10px] text-brand-muted block mt-0.5 whitespace-nowrap">
                  {exp.duration.split(" - ")[1]}
                </span>
              </div>

              {/* Experience Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-gold/30 transition-all border-l-4 border-l-brand-gold-deep bg-[#FFFAF3]/40"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-1">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-brand-nearblack">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-brand-gold-deep">
                      {exp.company}
                    </p>
                  </div>
                  {/* Mobile date display */}
                  <div className="flex items-center space-x-1 text-[11px] font-mono font-bold text-brand-muted md:hidden">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Description bullet list */}
                <ul className="space-y-2.5">
                  {exp.description.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start space-x-2 text-xs sm:text-sm text-brand-muted leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-brand-gold-deep shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
