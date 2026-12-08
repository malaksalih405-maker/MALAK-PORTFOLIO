import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Cpu, Compass, ArrowDown } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="about" 
      className="w-full min-h-screen bg-[#f4f4f2] text-[#111111] relative py-24 sm:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden font-sans border-t border-neutral-300"
    >
      {/* Precision architectural dot grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #111111 1px, transparent 0)',
          backgroundSize: '36px 36px'
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header / Index Marker */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b-2 border-black pb-4 mb-14 sm:mb-16 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-500">
              02 // SECTION
            </span>
            <span className="h-3 w-px bg-neutral-400"></span>
            <h2 className="font-mono text-xs font-black tracking-[0.35em] uppercase text-black">
              ABOUT ME
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-600 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black inline-block animate-pulse"></span>
            MALAK SALIH &bull; TECHNOLOGY &amp; DIGITAL INNOVATION
          </div>
        </div>

        {/* Large Statement Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 mb-4">
            CORE PHILOSOPHY
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-black max-w-4xl uppercase">
            I turn complex ideas into meaningful digital experiences.
          </h1>
        </motion.div>

        {/* Main 2-Column Editorial Grid: Portrait & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          
          {/* Left Column: Portrait with 3D Paper Shadow effect (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            {/* 3D Cast Shadow Layer */}
            <div 
              className="absolute inset-0 translate-x-3 translate-y-4 bg-black/10 rounded-2xl filter blur-[14px] pointer-events-none"
            />
            
            {/* Editorial Frame */}
            <div className="relative bg-white border border-neutral-300 p-3 sm:p-4 rounded-2xl shadow-xl transition-transform duration-500 hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-neutral-200">
                <img
                  src="https://res.cloudinary.com/dvelzy2i6/image/upload/v1787825889/Malak_-_image_1_inpavx.png"
                  alt="Malak Salih — Technology & Digital Innovation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-all duration-500"
                />
                
                {/* Subtle soft bottom gradient for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Image caption watermark */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono tracking-widest text-white uppercase drop-shadow-sm font-semibold">
                  <span>MALAK SALIH</span>
                  <span>DUBAI, UAE</span>
                </div>
              </div>

              {/* Editorial Plate Beneath Photo */}
              <div className="mt-3 pt-3 border-t border-neutral-200 flex items-center justify-between font-mono text-[10px] uppercase text-neutral-600 tracking-wider">
                <span className="font-bold text-black">TECHNOLOGY &amp; DIGITAL INNOVATION</span>
                <span>EDITION 2026</span>
              </div>
            </div>

            {/* Positioning Pill Badges */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {[
                'Digital Innovation',
                'Product Development',
                'Business Strategy',
                'Applied AI',
                'Creative Technology'
              ].map((pill, i) => (
                <span 
                  key={i}
                  className="px-2.5 py-1 text-[11px] font-mono font-medium tracking-wide uppercase bg-white text-neutral-800 border border-neutral-300 rounded-full shadow-2xs hover:border-black transition-colors"
                >
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Blocks (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            {/* Narrative Block 1 */}
            <div className="border-l-2 border-black pl-6 py-1">
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-neutral-500 uppercase block mb-2">
                01 / MISSION &amp; CAPABILITIES
              </span>
              <p className="text-base sm:text-lg leading-relaxed text-neutral-800 font-normal">
                I’m an <strong className="font-semibold text-black">Artificial Intelligence master’s graduate</strong> and multidisciplinary professional working at the intersection of <strong className="font-semibold text-black">technology, business and creativity</strong>. My work combines digital innovation, strategic thinking and hands-on development to transform ideas into practical solutions.
              </p>
            </div>

            {/* Narrative Block 2 */}
            <div className="border-l-2 border-neutral-400 pl-6 py-1">
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-neutral-500 uppercase block mb-2">
                02 / END-TO-END PRODUCT DEVELOPMENT
              </span>
              <p className="text-base sm:text-lg leading-relaxed text-neutral-700 font-normal">
                I enjoy working across the <strong className="font-semibold text-black">full product journey</strong>, from identifying opportunities and defining business needs to designing user experiences, developing prototypes and integrating emerging technologies.
              </p>
            </div>

            {/* Narrative Block 3 */}
            <div className="border-l-2 border-neutral-400 pl-6 py-1">
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-neutral-500 uppercase block mb-2">
                03 / DOMAIN FOCUS &amp; IMPACT
              </span>
              <p className="text-base sm:text-lg leading-relaxed text-neutral-700 font-normal">
                My projects span <strong className="font-semibold text-black">enterprise technology, healthcare innovation, infrastructure intelligence and creative development</strong>. I’m passionate about building meaningful digital experiences that simplify complexity and create real-world value.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ======================================================== */}
        {/* PROFESSIONAL FACTS / MATRIX (Clean Editorial Columns) */}
        {/* ======================================================== */}
        <div className="mt-16 pt-12 border-t-2 border-neutral-300">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-600">
              SPECIFICATIONS &bull; PROFESSIONAL FACTS
            </span>
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
              INDEX 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Column 1: Location */}
            <div className="bg-white border border-neutral-300 rounded-2xl p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-black hover:shadow-md relative group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-neutral-200 pb-3">
                  <div className="flex items-center gap-2.5 text-black">
                    <MapPin className="w-4 h-4 text-neutral-600" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em]">Based In</h3>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">
                    01 // REGION
                  </span>
                </div>
                <div className="mt-2">
                  <p className="text-xl sm:text-2xl font-black tracking-tight text-black uppercase">
                    Dubai
                  </p>
                  <p className="text-sm font-medium text-neutral-600 mt-1">
                    United Arab Emirates
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                <span>Open to relocation</span>
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
              </div>
            </div>

            {/* Column 2: Focus */}
            <div className="bg-white border border-neutral-300 rounded-2xl p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-black hover:shadow-md relative group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-neutral-200 pb-3">
                  <div className="flex items-center gap-2.5 text-black">
                    <Cpu className="w-4 h-4 text-neutral-600" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em]">Focus</h3>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">
                    02 // SCOPE
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm font-semibold text-neutral-800">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Digital innovation</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Product development</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Business strategy</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Applied AI</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Creative technology</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-200 text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                Multidisciplinary Innovation
              </div>
            </div>

            {/* Column 3: Approach */}
            <div className="bg-white border border-neutral-300 rounded-2xl p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-black hover:shadow-md relative group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-neutral-200 pb-3">
                  <div className="flex items-center gap-2.5 text-black">
                    <Compass className="w-4 h-4 text-neutral-600" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em]">Approach</h3>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">
                    03 // PRACTICE
                  </span>
                </div>
                <ul className="space-y-2 text-sm font-semibold text-neutral-800">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Strategic thinking</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Problem-solving</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>User-centred design</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Rapid prototyping</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-black shrink-0"></span>
                    <span>Research</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-200 text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                Strategy to Execution
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section Signoff & Next Section Link */}
        <div className="mt-16 pt-8 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest gap-4">
          <span>MALAK SALIH &bull; TECHNOLOGY &amp; DIGITAL INNOVATION</span>
          
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-black/15 bg-white hover:bg-black hover:text-white text-black text-[11px] font-mono tracking-widest uppercase transition-all duration-300 hover:scale-105 shadow-sm group"
          >
            <span>EXPLORE // SELECTED WORK</span>
            <span className="text-xs group-hover:translate-y-0.5 transition-transform">&darr;</span>
          </a>

          <span>DUBAI, UAE &bull; 2026</span>
        </div>

      </div>
    </section>
  );
};
