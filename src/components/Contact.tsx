import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Check, Mail, Phone, MapPin, Github, Linkedin, MessageSquare } from "lucide-react";
import { PortfolioData } from "../types";

interface ContactProps {
  data: PortfolioData;
}

export default function Contact({ data }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormStatus("sending");

    // Simulate sending API call
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset to idle after a few seconds
      setTimeout(() => {
        setFormStatus("idle");
      }, 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4"
          >
            <MessageSquare className="w-3.5 h-3.5 text-brand-gold-deep" />
            <span className="text-[10px] font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
              Interact
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-brand-nearblack"
          >
            Contact Me
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-deep mx-auto mt-3 rounded-full" />
        </div>

        {/* Form and Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl shadow-sm bg-[#FFFAF3]/40"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-bold font-mono text-brand-muted uppercase tracking-wider block">
                    Full Name
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={formStatus === "sending"}
                    className="w-full text-sm py-3 px-4 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/40 transition-all text-brand-nearblack"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="form-email" className="text-xs font-bold font-mono text-brand-muted uppercase tracking-wider block">
                    Email Address
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={formStatus === "sending"}
                    className="w-full text-sm py-3 px-4 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/40 transition-all text-brand-nearblack"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-subject" className="text-xs font-bold font-mono text-brand-muted uppercase tracking-wider block">
                  Subject (Optional)
                </label>
                <input
                  id="form-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  disabled={formStatus === "sending"}
                  className="w-full text-sm py-3 px-4 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/40 transition-all text-brand-nearblack"
                  placeholder="Inquiry / Collaboration / Greeting"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-message" className="text-xs font-bold font-mono text-brand-muted uppercase tracking-wider block">
                  Your Message
                </label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  disabled={formStatus === "sending"}
                  className="w-full text-sm py-3 px-4 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/40 transition-all text-brand-nearblack resize-none"
                  placeholder="Describe your project, ideas or query in detail..."
                />
              </div>

              {/* Submit button with multiple states */}
              <button
                type="submit"
                disabled={formStatus !== "idle"}
                className={`w-full py-3.5 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-brand-gold-dark via-brand-gold-deep to-brand-gold hover:from-brand-gold-deep transition-all duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-90 disabled:cursor-not-allowed`}
              >
                {formStatus === "idle" && (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
                {formStatus === "sending" && (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending your inquiry...</span>
                  </>
                )}
                {formStatus === "success" && (
                  <>
                    <Check className="w-4 h-4 text-emerald-300 stroke-[3px]" />
                    <span className="text-emerald-100">Message Sent Successfully!</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Info Cards and Social Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Quick direct details */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm bg-[#FFFAF3]/40 flex-grow flex flex-col justify-center space-y-6">
              <h3 className="text-lg font-bold text-brand-nearblack mb-2">
                Let's Build Something Great Together
              </h3>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Whether you have a full-time position opening, a collaborative project idea, a freelance contract, or just want to chat about tech clubs and web engineering — feel free to drop a message!
              </p>

              <hr className="border-brand-gold/15" />

              <div className="space-y-4">
                <a
                  href={`mailto:${data.email}`}
                  className="flex items-center space-x-3.5 p-3 rounded-2xl bg-brand-gold/5 hover:bg-brand-gold/15 border border-brand-gold/10 transition-all text-brand-nearblack group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/15 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-4.5 h-4.5 text-brand-gold-deep" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-bold font-mono text-brand-muted uppercase tracking-wider block">
                      Email address
                    </span>
                    <span className="text-xs sm:text-sm font-semibold truncate block">
                      {data.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-3.5 p-3 rounded-2xl bg-brand-gold/5 border border-brand-gold/10 text-brand-nearblack">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-brand-gold-deep" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold font-mono text-brand-muted uppercase tracking-wider block">
                      Current Location
                    </span>
                    <span className="text-xs sm:text-sm font-semibold block">
                      Vadodara, Gujarat, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials card */}
            <div className="glass-panel p-6 rounded-3xl shadow-sm bg-[#FFFAF3]/40 flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-brand-muted uppercase tracking-wider">
                Find me on:
              </span>
              <div className="flex items-center space-x-3">
                {data.github && (
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-brand-gold/10 hover:bg-brand-gold-deep hover:text-white border border-brand-gold/20 flex items-center justify-center text-brand-nearblack transition-all hover:scale-110 shadow-sm"
                    title="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {data.linkedin && (
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-brand-gold/10 hover:bg-brand-gold-deep hover:text-white border border-brand-gold/20 flex items-center justify-center text-brand-nearblack transition-all hover:scale-110 shadow-sm"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                <a
                  href={`mailto:${data.email}`}
                  className="w-11 h-11 rounded-full bg-brand-gold/10 hover:bg-brand-gold-deep hover:text-white border border-brand-gold/20 flex items-center justify-center text-brand-nearblack transition-all hover:scale-110 shadow-sm"
                  title="Direct Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
