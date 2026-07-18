import React from "react";
import { motion } from "motion/react";
import { Trophy, Award, Star, Shield, Sparkles, Milestone } from "lucide-react";
import { PortfolioData } from "../types";

interface AchievementsProps {
  data: PortfolioData;
}

export default function Achievements({ data }: AchievementsProps) {
  // Resolve icon component
  const renderAchievementIcon = (type: "trophy" | "award" | "certificate" | "star") => {
    switch (type) {
      case "trophy":
        return <Trophy className="w-5 h-5 text-brand-gold-deep" />;
      case "award":
        return <Award className="w-5 h-5 text-brand-gold-deep" />;
      case "star":
        return <Star className="w-5 h-5 text-brand-gold-deep" />;
      default:
        return <Sparkles className="w-5 h-5 text-brand-gold-deep" />;
    }
  };

  return (
    <section id="achievements" className="py-20 md:py-28 px-4 sm:px-6 relative bg-brand-cream/10">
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
            <Milestone className="w-3.5 h-3.5 text-brand-gold-deep" />
            <span className="text-[10px] font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
              Milestones
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-brand-nearblack"
          >
            Achievements & Recognition
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-deep mx-auto mt-3 rounded-full" />
        </div>

        {/* Timeline track wrapper */}
        <div className="relative py-8">
          {/* Timeline background vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-gold/15 via-brand-gold/40 to-brand-gold/15 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-gold/15 via-brand-gold/40 to-brand-gold/15 -translate-x-1/2 md:hidden" />

          <div className="space-y-12">
            {data.achievements.map((ach, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={ach.id}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Glowing vertical node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-4 z-10">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1], boxShadow: ["0 0 0 0px rgba(232, 184, 75, 0.2)", "0 0 0 10px rgba(232, 184, 75, 0)", "0 0 0 0px rgba(232, 184, 75, 0.2)"] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                      className="w-4 h-4 rounded-full bg-brand-gold-deep border-4 border-[#FDFBF5] shadow-md shadow-brand-gold-deep/35"
                    />
                  </div>

                  {/* Spacer or Card Container left side */}
                  <div className="w-full md:w-1/2" />

                  {/* Achievements Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? "md:pr-12 md:pl-0" : "md:pl-12"
                    }`}
                  >
                    <div className="glass-panel p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-gold/30 transition-all bg-[#FFFAF3]/40">
                      {/* Card Content Row */}
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0">
                          {renderAchievementIcon(ach.iconType)}
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-bold text-brand-gold-deep tracking-wider block uppercase">
                            {ach.date}
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold text-brand-nearblack">
                            {ach.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                            {ach.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
