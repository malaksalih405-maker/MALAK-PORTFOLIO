import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Layers, 
  User, 
  Github, 
  Linkedin, 
  Mail, 
  Copy, 
  Check,
  Send,
  X,
} from 'lucide-react';

export const ContactLinksSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const email = 'malakmaloum2@hotmail.com';

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section
      id="connect"
      className="w-full min-h-screen bg-[#f4f4f2] text-[#111111] relative py-24 sm:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden font-sans border-t border-neutral-300"
    >
      {/* Precision architectural dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #111111 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* ======================================================== */}
      {/* DECORATIVE OVERSIZED BLURRED BACKGROUND TYPOGRAPHY LAYER */}
      {/* ======================================================== */}
      <div 
        className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center overflow-hidden opacity-[0.06] select-none z-0"
        aria-hidden="true"
      >
        <div className="font-black text-[15vw] sm:text-[18vw] leading-none tracking-tighter text-black uppercase blur-[6px] whitespace-nowrap">
          MALAK SALIH
        </div>
        <div className="font-black text-[11vw] sm:text-[14vw] leading-none tracking-tighter text-black uppercase blur-[8px] whitespace-nowrap -mt-6 sm:-mt-12">
          LET’S BUILD SOMETHING
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header / Index Marker */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b-2 border-black pb-4 mb-14 sm:mb-16 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-500">
              06 // SECTION
            </span>
            <span className="h-3 w-px bg-neutral-400"></span>
            <h2 className="font-mono text-xs font-black tracking-[0.35em] uppercase text-black">
              CONNECT &amp; LINKS
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black inline-block animate-pulse"></span>
            INDEX / 2026
          </div>
        </div>

        {/* Section Title & Intro */}
        <div className="mb-14 sm:mb-16 max-w-3xl">
          <p className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 mb-3">
            GET IN TOUCH / COLLABORATION
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-[1.08] text-black mb-4">
            Let’s build something meaningful together.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 font-normal leading-relaxed">
            Open to opportunities in technology, business, digital innovation, consulting, product development and creative strategy.
          </p>
        </div>

        {/* ======================================================== */}
        {/* ASYMMETRIC EDITORIAL TILE GRID */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          
          {/* TILE 01: WORK / SELECTED PROJECTS */}
          <motion.a
            href="#work"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative bg-white border border-neutral-300 rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:border-black hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
                01 // PORTFOLIO
              </span>
              <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
                <Layers className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-1 group-hover:text-black">
                Work
              </h3>
              <p className="text-xs font-mono text-neutral-600 uppercase tracking-wider">
                Explore digital products, AI &amp; creative lab work
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 group-hover:text-black">
              <span>EXPLORE WORK</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* TILE 02: ABOUT ME */}
          <motion.a
            href="#about"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="group relative bg-white border border-neutral-300 rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:border-black hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
                02 // BACKGROUND
              </span>
              <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
                <User className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-1 group-hover:text-black">
                About
              </h3>
              <p className="text-xs font-mono text-neutral-600 uppercase tracking-wider">
                Philosophy, capabilities &amp; multidisciplinary story
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 group-hover:text-black">
              <span>READ STORY</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* TILE 03: GITHUB */}
          <motion.a
            href="https://github.com/MalakMaloum"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative bg-white border border-neutral-300 rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:border-black hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
                03 // CODE &amp; REPOS
              </span>
              <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-1 group-hover:text-black">
                GitHub
              </h3>
              <p className="text-xs font-mono text-neutral-600 uppercase tracking-wider">
                @MalakMaloum &bull; Repositories &amp; code
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 group-hover:text-black">
              <span>VIEW PROFILE</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* TILE 04: LINKEDIN */}
          <motion.a
            href="https://linkedin.com/in/malaksalih"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative bg-white border border-neutral-300 rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:border-black hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
                04 // NETWORK
              </span>
              <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-1 group-hover:text-black">
                LinkedIn
              </h3>
              <p className="text-xs font-mono text-neutral-600 uppercase tracking-wider">
                Professional network &amp; updates
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 group-hover:text-black">
              <span>CONNECT</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* TILE 05: CONTACT / EMAIL (Prominent Dark Action Tile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => setIsModalOpen(true)}
            className="group relative bg-[#111111] text-white border border-neutral-800 rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer md:col-span-2 lg:col-span-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#ffd400] uppercase tracking-widest">
                05 // DIRECT INBOX
              </span>
              <div className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                <Mail className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-1">
                Contact
              </h3>
              <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider break-all">
                {email}
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-300 group-hover:text-white">
                SEND MESSAGE
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors flex items-center gap-1 text-[11px] font-mono"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Understated Bottom Signature */}
        <div className="pt-12 border-t-2 border-black flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black"></span>
            <span>MALAK SALIH &bull; TECHNOLOGY &amp; DIGITAL INNOVATION</span>
          </div>
          <div>
            <span>DUBAI, UAE &bull; EDITION 2026</span>
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* DIRECT CONTACT MODAL */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#151515] text-white border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-800">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#ffd400]" />
                  <h3 className="font-mono text-sm font-black uppercase tracking-widest text-white">
                    SEND A MESSAGE
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-tight text-white mb-2">
                    Message Sent
                  </h4>
                  <p className="text-sm font-mono text-neutral-400">
                    Thank you! I will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Smith"
                      className="w-full bg-[#1c1d24] border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-hidden focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full bg-[#1c1d24] border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-hidden focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, idea or inquiry..."
                      className="w-full bg-[#1c1d24] border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-hidden focus:border-white transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <a
                      href={`mailto:${email}`}
                      className="font-mono text-xs text-neutral-400 hover:text-white underline underline-offset-4"
                    >
                      Or open mail client directly
                    </a>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-white text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ffd400] transition-colors flex items-center gap-2"
                    >
                      <span>SEND</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
