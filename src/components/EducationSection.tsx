import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, ArrowUpRight } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="w-full bg-[#f4f4f2] text-[#111111] relative py-24 sm:py-28 px-6 sm:px-12 lg:px-20 overflow-hidden font-sans border-t border-neutral-300"
    >
      {/* Precision architectural dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #111111 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header / Index Marker */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b-2 border-black pb-4 mb-14 sm:mb-16 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-500">
              05 // SECTION
            </span>
            <span className="h-3 w-px bg-neutral-400"></span>
            <h2 className="font-mono text-xs font-black tracking-[0.35em] uppercase text-black">
              EDUCATION &amp; CERTIFICATIONS
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black inline-block animate-pulse"></span>
            ACADEMIC &amp; CREDENTIALS
          </div>
        </div>

        {/* Section Title & Intro */}
        <div className="mb-14 sm:mb-16 max-w-3xl">
          <p className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 mb-3">
            QUALIFICATIONS &amp; CONTINUOUS LEARNING
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-[1.08] text-black mb-4">
            Education &amp; Certifications.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 font-normal leading-relaxed">
            Grounded in postgraduate Artificial Intelligence study and ongoing interdisciplinary upskilling across technology, product strategy, and creative development.
          </p>
        </div>

        {/* Two-Column Editorial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 01: Academic Degree */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-neutral-300 rounded-3xl p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-black hover:shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-200">
                <div className="flex items-center gap-2.5 text-black">
                  <div className="w-9 h-9 rounded-full bg-[#111111] text-[#ffd400] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
                    01 // ACADEMIC DEGREE
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-300 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                  GRADUATE
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black mb-3">
                Master’s Degree in Artificial Intelligence
              </h3>

              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6">
                Postgraduate academic foundation in artificial intelligence systems, machine learning fundamentals, research methodology, and applied intelligent technology.
              </p>

              <ul className="space-y-2.5 text-sm font-semibold text-neutral-800 mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                  <span>Applied Artificial Intelligence &amp; Systems</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                  <span>Machine Learning Fundamentals</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                  <span>Research &amp; Analytical Problem-Solving</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
              <span>POSTGRADUATE QUALIFICATION</span>
              <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
            </div>
          </motion.div>

          {/* Card 02: Certifications & Applied Training */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#111111] text-white border border-neutral-800 rounded-3xl p-7 sm:p-8 shadow-xl transition-all duration-300 hover:shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2.5 text-white">
                  <div className="w-9 h-9 rounded-full bg-neutral-800 border border-neutral-700 text-[#ffd400] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ffd400]">
                    02 // CERTIFICATIONS &amp; TRAINING
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-200">
                  CONTINUOUS
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-3">
                Applied Credentials &amp; Interdisciplinary Upskilling
              </h3>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6">
                Ongoing practical training and professional development bridging emerging generative AI tooling, product strategy, digital innovation, and user-centred design.
              </p>

              <ul className="space-y-2.5 text-sm font-medium text-neutral-200 mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#ffd400] shrink-0"></span>
                  <span>Generative AI, Prompting &amp; RAG Workflows</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#ffd400] shrink-0"></span>
                  <span>Product Strategy &amp; Business Development</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#ffd400] shrink-0"></span>
                  <span>UI/UX Prototyping &amp; Creative Direction</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
              <span className="text-neutral-400">VERIFIED CERTIFICATES UPON REQUEST</span>
              <a
                href="mailto:malakmaloum2@hotmail.com?subject=Malak%20Salih%20%E2%80%94%20Academic%20%26%20Certification%20Details"
                className="inline-flex items-center gap-1 text-[#ffd400] hover:text-white transition-colors font-bold"
              >
                <span>REQUEST</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section Signoff & Next Section Link */}
        <div className="mt-16 pt-8 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest gap-4">
          <span>MALAK SALIH &bull; EDUCATION &amp; CREDENTIALS</span>

          <a
            href="#connect"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-black/15 bg-white hover:bg-black hover:text-white text-black text-[11px] font-mono tracking-widest uppercase transition-all duration-300 hover:scale-105 shadow-sm group"
          >
            <span>EXPLORE // CONNECT &amp; LINKS</span>
            <span className="text-xs group-hover:translate-y-0.5 transition-transform">&darr;</span>
          </a>

          <span>DUBAI, UAE &bull; 2026</span>
        </div>
      </div>
    </section>
  );
};
