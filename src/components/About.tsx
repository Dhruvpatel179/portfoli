import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Terminal, User, Trophy, Calendar, Sparkles } from "lucide-react";
import { PortfolioData } from "../types";

interface AboutProps {
  data: PortfolioData;
}

export default function About({ data }: AboutProps) {
  // Map our stat items to icons
  const getIcon = (label: string) => {
    if (label.toLowerCase().includes("year")) return <GraduationCap className="w-5 h-5 text-brand-gold-deep" />;
    if (label.toLowerCase().includes("roles") || label.toLowerCase().includes("leadership")) return <Trophy className="w-5 h-5 text-brand-gold-deep" />;
    return <Terminal className="w-5 h-5 text-brand-gold-deep" />;
  };

  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 relative">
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
            <User className="w-3.5 h-3.5 text-brand-gold-deep" />
            <span className="text-[10px] font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
              Profile
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-brand-nearblack"
          >
            About Me
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-deep mx-auto mt-3 rounded-full" />
        </div>

        {/* 2-Column Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-panel p-6 sm:p-10 md:p-12 rounded-3xl shadow-xl shadow-brand-gold/5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left: Code Terminal / Mock Avatar Visual */}
          <div className="lg:col-span-5 flex flex-col justify-center h-full">
            <div className="w-full rounded-2xl overflow-hidden shadow-lg border border-brand-gold/25 bg-brand-nearblack text-stone-200 font-mono text-xs md:text-sm">
              {/* Terminal Window Header */}
              <div className="bg-stone-900 px-4 py-3 flex items-center justify-between border-b border-brand-gold/10">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-[10px] text-brand-muted uppercase tracking-wider font-bold">
                  profile.json
                </div>
              </div>
              {/* Terminal Contents */}
              <div className="p-5 md:p-6 space-y-4 leading-relaxed overflow-x-auto select-none">
                <p className="text-brand-muted">// 2nd Year Computer Science Student</p>
                <div className="space-y-1">
                  <span className="text-[#E8B84B]">const</span> <span className="text-white">developer</span> = &#123;
                  <div className="pl-4">
                    <span className="text-stone-400">name:</span> <span className="text-emerald-400">"{data.name}"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-400">university:</span> <span className="text-emerald-400">"MSU Baroda"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-400">roles:</span> <span className="text-sky-300">[</span>
                    <div className="pl-4">
                      <span className="text-emerald-400">"Club President — Dev Infinity"</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-emerald-400">"Web Team Member — Code Vimarsh"</span>
                    </div>
                    <span className="text-sky-300">]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-400">lovesCoding:</span> <span className="text-amber-400">true</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-400">currentTerm:</span> <span className="text-emerald-400">"BE-2"</span>
                  </div>
                  &#125;;
                </div>
                <p className="text-[#E8B84B] animate-pulse">_</p>
              </div>
            </div>
          </div>

          {/* Right: Paragraphs and Mini Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-brand-muted">
              <h3 className="text-xl font-bold text-brand-nearblack flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-brand-gold-deep" />
                <span>Nurturing Ideas Into Beautiful Code</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                {data.aboutText}
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Currently looking for exciting opportunities, internships, and hackathon projects where I can apply my web technology stack, collaborate with brilliant minds, and develop impactful software.
              </p>
            </div>

            {/* Quick-Stat mini cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.aboutStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-brand-cream/40 border border-brand-gold/15 p-4 rounded-2xl flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    {getIcon(stat.label)}
                  </div>
                  <span className="text-sm font-extrabold text-brand-nearblack block">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-brand-muted font-bold uppercase tracking-wider block mt-1">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
