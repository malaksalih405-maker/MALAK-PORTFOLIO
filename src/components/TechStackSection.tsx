import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Cpu, 
  Bot, 
  Layout, 
  Database, 
  Code2, 
  Sparkles, 
  Globe2, 
  ArrowUpRight, 
} from 'lucide-react';

interface TechItem {
  name: string;
  desc?: string;
  isCore?: boolean;
}

interface CategoryGroup {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  items: TechItem[];
}

// Current Core Stack definitions with short concise descriptors
const CORE_STACK: { name: string; desc: string; tag: string; accent: string }[] = [
  { name: 'Gemini', desc: 'Generative AI & multimodal models', tag: 'MODELS', accent: '#2D5BFF' },
  { name: 'Google AI Studio', desc: 'Prototyping & model prompting', tag: 'PLATFORM', accent: '#FFD400' },
  { name: 'React', desc: 'Interactive product interfaces', tag: 'FRONTEND', accent: '#2D5BFF' },
  { name: 'TypeScript', desc: 'Type-safe client architecture', tag: 'LANGUAGE', accent: '#2D5BFF' },
  { name: 'Supabase', desc: 'Database, authentication & storage', tag: 'BACKEND', accent: '#79C267' },
  { name: 'PostgreSQL', desc: 'Relational data architecture', tag: 'DATABASE', accent: '#2D5BFF' },
  { name: 'pgvector', desc: 'Vector similarity search', tag: 'EMBEDDINGS', accent: '#FF6A2A' },
  { name: 'RAG', desc: 'Grounded AI knowledge retrieval', tag: 'AI PATTERN', accent: '#FFD400' },
];

const CATEGORIES: CategoryGroup[] = [
  {
    id: 'programming',
    num: '01',
    title: 'PROGRAMMING',
    subtitle: 'Core application logic & data querying',
    icon: Terminal,
    items: [
      { name: 'Python', desc: 'Data handling, scripting & AI orchestration' },
      { name: 'JavaScript', desc: 'Dynamic web applications' },
      { name: 'TypeScript', desc: 'Strictly typed engineering', isCore: true },
      { name: 'SQL', desc: 'Structured database querying' },
      { name: 'HTML5', desc: 'Semantic web standards' },
      { name: 'CSS3', desc: 'Modern responsive styling' },
    ],
  },
  {
    id: 'ai-genai',
    num: '02',
    title: 'AI & GENERATIVE AI',
    subtitle: 'Intelligent systems, reasoning & retrieval',
    icon: Cpu,
    items: [
      { name: 'Artificial Intelligence' },
      { name: 'Generative AI', isCore: true },
      { name: 'Large Language Models', isCore: true },
      { name: 'Prompt Engineering' },
      { name: 'AI Agents' },
      { name: 'Conversational AI' },
      { name: 'Retrieval-Augmented Generation (RAG)', isCore: true, desc: 'Grounded AI knowledge retrieval' },
      { name: 'Semantic Search' },
      { name: 'Vector Embeddings' },
      { name: 'Intelligent Automation' },
      { name: 'AI Workflow Design' },
      { name: 'Predictive Analytics' },
      { name: 'Machine Learning Fundamentals' },
      { name: 'AI Solution Architecture' },
    ],
  },
  {
    id: 'ai-platforms',
    num: '03',
    title: 'AI PLATFORMS',
    subtitle: 'Foundation models & developer workspaces',
    icon: Bot,
    items: [
      { name: 'Gemini', isCore: true, desc: 'Generative AI & multimodal models' },
      { name: 'Google AI Studio', isCore: true, desc: 'Prototyping & model prompting' },
      { name: 'ChatGPT' },
      { name: 'Claude' },
      { name: 'Cursor' },
    ],
  },
  {
    id: 'frontend-product',
    num: '04',
    title: 'FRONTEND & PRODUCT DEVELOPMENT',
    subtitle: 'UI systems, client state & product craft',
    icon: Layout,
    items: [
      { name: 'React', isCore: true, desc: 'Interactive product interfaces' },
      { name: 'Vite' },
      { name: 'REST APIs' },
      { name: 'API Integration' },
      { name: 'Responsive Web Development' },
      { name: 'Dashboard Development' },
      { name: 'UI/UX Prototyping' },
      { name: 'Product Prototyping' },
      { name: 'Product Thinking' },
      { name: 'User Experience Design' },
    ],
  },
  {
    id: 'data-backend',
    num: '05',
    title: 'DATA & BACKEND',
    subtitle: 'Persistence, vectors & business intelligence',
    icon: Database,
    items: [
      { name: 'Supabase', isCore: true, desc: 'Database, authentication & storage' },
      { name: 'PostgreSQL', isCore: true, desc: 'Relational data architecture' },
      { name: 'pgvector', isCore: true, desc: 'Vector similarity search' },
      { name: 'Database Design' },
      { name: 'Data Analysis' },
      { name: 'Data Visualisation' },
      { name: 'Business Intelligence' },
      { name: 'Operational Intelligence' },
    ],
  },
  {
    id: 'dev-tools',
    num: '06',
    title: 'DEVELOPMENT TOOLS',
    subtitle: 'Version control, environments & design',
    icon: Code2,
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Figma' },
    ],
  },
  {
    id: 'creative-ai',
    num: '07',
    title: 'CREATIVE AI TOOLS',
    subtitle: 'Visual generation & multimodal workflows',
    icon: Sparkles,
    items: [
      { name: 'Midjourney' },
      { name: 'Runway' },
      { name: 'Stable Diffusion' },
    ],
  },
];

export const TechStackSection: React.FC = () => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  return (
    <section
      id="stack"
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
              05 // SECTION
            </span>
            <span className="h-3 w-px bg-neutral-700"></span>
            <h2 className="font-mono text-xs font-black tracking-[0.35em] uppercase text-white">
              LANGUAGES &amp; TECHNOLOGIES
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ffd400] inline-block animate-pulse"></span>
            TECH STACK / CAPABILITIES
          </div>
        </div>

        {/* Section Title & Intro */}
        <div className="mb-14 sm:mb-16 max-w-4xl">
          <p className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 mb-3">
            TECH STACK / CAPABILITIES
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-[1.08] text-white mb-5">
            Tools I use to turn ideas into working AI products.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 font-normal leading-relaxed">
            From AI models and data systems to product interfaces and rapid prototyping.
          </p>
        </div>

        {/* Decorative Technology Ticker */}
        <div className="mb-16 -mx-6 sm:-mx-12 lg:-mx-20 overflow-hidden py-3 border-y border-neutral-800/80 bg-[#14151a]">
          <div className="animate-marquee-slow flex items-center whitespace-nowrap font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-400">
            {[
              'GEMINI', 'PYTHON', 'REACT', 'TYPESCRIPT', 'SUPABASE', 'POSTGRESQL', 'PGVECTOR', 'RAG', 'GENERATIVE AI',
              'GEMINI', 'PYTHON', 'REACT', 'TYPESCRIPT', 'SUPABASE', 'POSTGRESQL', 'PGVECTOR', 'RAG', 'GENERATIVE AI',
            ].map((tech, idx) => (
              <span key={idx} className="flex items-center gap-4 px-4">
                <span className="hover:text-white transition-colors">{tech}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffd400]" />
              </span>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* FEATURED: CURRENT CORE STACK */}
        {/* ======================================================== */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-3 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#ffd400]"></span>
              <h3 className="font-mono text-xs font-black uppercase tracking-[0.25em] text-white">
                CURRENT CORE STACK
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
              PRIMARY ARCHITECTURE &bull; 2026
            </span>
          </div>

          {/* Grid of prominent core stack cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_STACK.map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group relative bg-[#151515] hover:bg-[#1a1c23] border border-neutral-800 hover:border-neutral-500 rounded-2xl p-5 transition-all duration-300 shadow-md hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span 
                      className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: `${tech.accent}15`,
                        color: tech.accent,
                        borderColor: `${tech.accent}30`
                      }}
                    >
                      {tech.tag}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-lg font-bold tracking-tight text-white uppercase group-hover:text-white">
                    {tech.name}
                  </h4>
                </div>
                <p className="mt-3 pt-3 border-t border-neutral-800 text-xs text-neutral-400 font-medium leading-snug">
                  {tech.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* MODULAR CATEGORY MATRIX (01 - 07) */}
        {/* ======================================================== */}
        <div className="space-y-10 sm:space-y-12 mb-20">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <span className="font-mono text-xs font-bold tracking-[0.25em] uppercase text-neutral-400">
              COMPLETE CAPABILITY BREAKDOWN
            </span>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
              07 DOMAINS
            </span>
          </div>

          <div className="space-y-6">
            {CATEGORIES.map((category, catIdx) => {
              const IconComp = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: catIdx * 0.04 }}
                  className="bg-[#151515] border border-neutral-800/90 rounded-2xl p-6 sm:p-7 transition-all hover:border-neutral-700"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                    
                    {/* Category Label Column (Left) */}
                    <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-neutral-800/80 pb-4 lg:pb-0 lg:pr-6">
                      <div>
                        <div className="flex items-center gap-2 text-neutral-500 font-mono text-xs font-bold tracking-widest uppercase mb-2">
                          <IconComp className="w-4 h-4 text-neutral-400" />
                          <span>CATEGORY {category.num}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs font-mono text-neutral-500 mt-2 uppercase tracking-wide">
                          {category.subtitle}
                        </p>
                      </div>
                      <div className="hidden lg:block pt-4 font-mono text-[10.5px] text-neutral-600 uppercase">
                        {category.items.length} {category.items.length === 1 ? 'ITEM' : 'TECHNOLOGIES'}
                      </div>
                    </div>

                    {/* Technology Items Column (Right) */}
                    <div className="lg:col-span-8 flex flex-wrap items-center gap-2.5 sm:gap-3 content-center">
                      {category.items.map((item) => {
                        const isHovered = activeTooltip === `${category.id}-${item.name}`;

                        return (
                          <div
                            key={item.name}
                            onMouseEnter={() => setActiveTooltip(`${category.id}-${item.name}`)}
                            onMouseLeave={() => setActiveTooltip(null)}
                            className="relative"
                          >
                            <div
                              className={`px-3.5 py-2 rounded-xl font-mono text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 cursor-default flex items-center gap-1.5 border ${
                                item.isCore
                                  ? 'bg-[#20222b] text-white border-neutral-600 hover:border-white shadow-xs'
                                  : 'bg-[#111216] text-neutral-300 border-neutral-800 hover:border-neutral-600 hover:text-white'
                              }`}
                            >
                              <span>{item.name}</span>
                              <span className="text-[10px] text-neutral-500 transition-transform group-hover:translate-x-0.5">
                                ↗
                              </span>
                            </div>

                            {/* Optional Tooltip Descriptor for important items */}
                            <AnimatePresence>
                              {isHovered && item.desc && (
                                <motion.div
                                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                                  transition={{ duration: 0.15 }}
                                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-56 p-2.5 bg-black border border-neutral-700 rounded-lg text-xs font-sans text-neutral-300 shadow-2xl pointer-events-none text-center"
                                >
                                  <div className="font-mono text-[10px] font-bold text-white uppercase mb-0.5">
                                    {item.name}
                                  </div>
                                  <div className="text-[11px] text-neutral-400 leading-tight">
                                    {item.desc}
                                  </div>
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* CATEGORY 08 — SPOKEN LANGUAGES */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="bg-[#151515] border border-neutral-800 rounded-2xl p-6 sm:p-8 mb-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <Globe2 className="w-4 h-4 text-neutral-400" />
              <span className="font-mono text-xs font-bold tracking-[0.25em] uppercase text-neutral-400">
                CATEGORY 08 // SPOKEN LANGUAGES
              </span>
            </div>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
              COMMUNICATION
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* English */}
            <div className="bg-[#111216] border border-neutral-800/80 rounded-xl p-5 sm:p-6 transition-all hover:border-neutral-600 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-neutral-500">
                  PRIMARY / GLOBAL
                </span>
                <span className="w-2 h-2 rounded-full bg-[#79C267]" />
              </div>
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tight text-white mb-1">
                  English
                </h4>
                <p className="text-sm font-mono text-neutral-400 uppercase tracking-wider">
                  Professional / Fluent
                </p>
              </div>
            </div>

            {/* Arabic */}
            <div className="bg-[#111216] border border-neutral-800/80 rounded-xl p-5 sm:p-6 transition-all hover:border-neutral-600 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-neutral-500">
                  NATIVE / REGIONAL
                </span>
                <span className="w-2 h-2 rounded-full bg-[#79C267]" />
              </div>
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tight text-white mb-1">
                  Arabic
                </h4>
                <p className="text-sm font-mono text-neutral-400 uppercase tracking-wider">
                  Fluent
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section Footer Signoff & Next Section Link */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest gap-4">
          <span>MALAK SALIH &bull; ARCHITECTURE &amp; CAPABILITIES</span>
          
          <a
            href="#connect"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-neutral-700 bg-[#16181d] hover:bg-white hover:text-black text-neutral-200 text-[11px] font-mono tracking-widest uppercase backdrop-blur-md transition-all hover:scale-105 shadow-md group"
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
