import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, Activity, Zap } from 'lucide-react';

interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  year: string;
  liveUrl: string;
  techLine: string;
  image: string;
  accentIcon: React.ElementType;
  isFeatured?: boolean;
  featuredBadge?: string;
  accentColor: string;
  accentBadgeColor: string;
}

const projects: Project[] = [
  {
    id: 'gse-energy',
    number: '01',
    name: 'GSE — Energy Stability System',
    category: 'AI INFRASTRUCTURE',
    year: '2025—2026',
    liveUrl: 'https://preview--img-craft-engine.lovable.app/',
    techLine: 'AI Systems / Predictive Analytics / React / TypeScript',
    image: 'https://res.cloudinary.com/dvelzy2i6/image/upload/v1787824706/ChatGPT_Image_Aug_27_2026_01_58_04_PM_nqybtz.png',
    accentIcon: Zap,
    accentColor: '#FF6A2A',
    accentBadgeColor: 'bg-[#FF6A2A]/15 text-[#FF6A2A] border-[#FF6A2A]/30',
  },
  {
    id: 'healthscope-ai',
    number: '02',
    name: 'HealthScope AI',
    category: 'AI HEALTH',
    year: '2024—2026',
    liveUrl: 'https://healthscope-ai.vercel.app/',
    techLine: 'AI Product / React / TypeScript / Digital Health',
    image: 'https://res.cloudinary.com/dvelzy2i6/image/upload/v1787825181/ChatGPT_Image_Aug_27_2026_02_05_29_PM_vxiu1i.png',
    accentIcon: Activity,
    accentColor: '#79C267',
    accentBadgeColor: 'bg-[#79C267]/15 text-[#79C267] border-[#79C267]/30',
  },
  {
    id: 'nexa-copilot',
    number: '03',
    name: 'NEXA — AI Operations Copilot',
    category: 'GENERATIVE AI',
    year: '2026',
    liveUrl: 'https://nexa-j8pl.vercel.app/',
    techLine: 'Gemini / RAG / Supabase / React / TypeScript',
    image: 'https://res.cloudinary.com/dvelzy2i6/image/upload/v1787825665/ChatGPT_Image_Aug_27_2026_02_13_57_PM_qljlp3.png',
    accentIcon: Sparkles,
    isFeatured: true,
    featuredBadge: 'LATEST GENERATIVE AI RELEASE',
    accentColor: '#FFD400',
    accentBadgeColor: 'bg-[#FFD400]/15 text-[#FFD400] border-[#FFD400]/30',
  },
];

export const SelectedWorkSection: React.FC = () => {
  return (
    <section
      id="work"
      className="w-full min-h-screen bg-[#111111] text-white relative py-24 sm:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden font-sans border-t border-neutral-800"
    >
      {/* Precision Background Dot Matrix Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header / Index Marker */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b-2 border-neutral-800 pb-4 mb-14 sm:mb-16 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-500">
              03 // SECTION
            </span>
            <span className="h-3 w-px bg-neutral-700"></span>
            <h2 className="font-mono text-xs font-black tracking-[0.35em] uppercase text-white">
              SELECTED WORK
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ffd400] inline-block animate-pulse"></span>
            PROJECTS / 2024—2026
          </div>
        </div>

        {/* Section Title & Intro */}
        <div className="mb-14 sm:mb-16 max-w-3xl">
          <p className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 mb-3">
            PORTFOLIO HIGHLIGHTS
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-[1.08] text-white mb-4">
            Selected Work
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 font-normal leading-relaxed">
            A selection of AI products spanning infrastructure intelligence, digital health and enterprise generative AI.
          </p>
        </div>

        {/* Editorial Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          
          {/* Row 1 - Project 01: GSE Energy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <ProjectCard project={projects[0]} />
          </motion.div>

          {/* Row 1 - Project 02: HealthScope AI */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-1"
          >
            <ProjectCard project={projects[1]} />
          </motion.div>

          {/* Row 2 - Project 03: NEXA (Visually Prominent Full-Width Showcase) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-2"
          >
            <ProjectCard project={projects[2]} isWide />
          </motion.div>

        </div>

        {/* Section Footer Signoff & Next Section Link */}
        <div className="mt-20 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest gap-4">
          <span>MALAK SALIH &bull; AI SYSTEMS &amp; PRODUCTS</span>
          
          <a
            href="#stack"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-neutral-700 bg-[#16181d] hover:bg-white hover:text-black text-neutral-200 text-[11px] font-mono tracking-widest uppercase backdrop-blur-md transition-all hover:scale-105 shadow-md group"
          >
            <span>EXPLORE // TECH STACK</span>
            <span className="text-xs group-hover:translate-y-0.5 transition-transform">&darr;</span>
          </a>

          <span>CLICK CARD TO LAUNCH LIVE PRODUCT</span>
        </div>

      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  isWide?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, isWide = false }) => {
  const IconComponent = project.accentIcon;

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open live project: ${project.name}`}
      data-cursor="view"
      data-cursor-text="VIEW ↗"
      className="group block relative w-full focus:outline-hidden rounded-3xl"
    >
      {/* 3D Cast Elevation Glow & Shadow */}
      <div 
        className="absolute inset-0 rounded-3xl filter blur-xl translate-y-3 opacity-60 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${project.accentColor}25 0%, transparent 70%)`
        }}
      />

      {/* Card Container */}
      <div className="relative bg-[#151515] border border-neutral-800 group-hover:border-neutral-600 rounded-3xl p-4 sm:p-5 transition-all duration-500 group-hover:-translate-y-1.5 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Large Media Display Frame */}
        <div 
          className={`relative w-full ${
            isWide ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[16/10]'
          } rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/80`}
        >
          {/* Main Screenshot / Preview Image */}
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          />

          {/* Vignette & Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-500 pointer-events-none" />

          {/* Top Left: Category & Live Indicator Pill */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 text-[10.5px] font-mono font-bold tracking-wider uppercase bg-black/80 backdrop-blur-md text-neutral-200 border border-neutral-700/80 rounded-full flex items-center gap-2 shadow-sm">
              <span 
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: project.accentColor }}
              />
              {project.category}
            </span>

            {project.featuredBadge && (
              <span className="hidden sm:inline-flex px-3 py-1 text-[10px] font-mono font-bold tracking-wider uppercase bg-white text-black rounded-full shadow-sm">
                {project.featuredBadge}
              </span>
            )}
          </div>

          {/* Top Right: Project Number Badge & External Action Indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="font-mono text-xs font-black text-white/70 px-2 py-1 bg-black/80 backdrop-blur-md rounded-full border border-neutral-700/80">
              {project.number}
            </span>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/80 backdrop-blur-md border border-neutral-700/80 text-white flex items-center justify-center shadow-sm group-hover:bg-white group-hover:text-black transition-all duration-300">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Center Hover Reveal: "VIEW LIVE PROJECT ↗" */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs font-black uppercase tracking-widest shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <span>VIEW LIVE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Bottom Information Row */}
        <div className="pt-4 sm:pt-5 px-1 sm:px-2">
          {/* Title and Category/Year Header */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4 pb-2">
            <div className="flex items-center gap-2 min-w-0">
              <IconComponent 
                className="w-4 h-4 shrink-0 transition-colors"
                style={{ color: project.accentColor }}
              />
              <h3 className="text-base sm:text-xl font-bold tracking-tight text-white uppercase group-hover:text-white truncate">
                {project.name}
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0 font-mono text-xs text-neutral-400">
              <span className="font-semibold text-neutral-300 uppercase tracking-wider">{project.category}</span>
              <span className="text-neutral-600">&bull;</span>
              <span className="text-neutral-400 tracking-wider">{project.year}</span>
            </div>
          </div>

          {/* Technology Line */}
          <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between">
            <p className="font-mono text-[11px] sm:text-xs text-neutral-400 uppercase tracking-wider truncate">
              {project.techLine}
            </p>
            <span className="hidden sm:inline-block font-mono text-[10px] font-bold text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              LAUNCH ↗
            </span>
          </div>
        </div>

      </div>
    </a>
  );
};
