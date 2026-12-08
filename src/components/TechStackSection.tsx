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
  Briefcase,
  Palette,
  Globe2, 
  ArrowUpRight, 
} from 'lucide-react';

type ExperienceLevel = 'implemented' | 'familiar';

interface TechItem {
  name: string;
  desc?: string;
  isCore?: boolean;
  level: ExperienceLevel;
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
      { name: 'TypeScript', desc: 'Implemented across live React web products', isCore: true, level: 'implemented' },
      { name: 'JavaScript', desc: 'Implemented in dynamic web applications', level: 'implemented' },
      { name: 'SQL', desc: 'Implemented for structured database querying', level: 'implemented' },
      { name: 'HTML5', desc: 'Implemented for semantic web structure', level: 'implemented' },
      { name: 'CSS3', desc: 'Implemented for responsive visual styling', level: 'implemented' },
      { name: 'Python', desc: 'Conceptual familiarity with scripting & AI workflows', level: 'familiar' },
    ],
  },
  {
    id: 'ai-genai',
    num: '02',
    title: 'AI & GENERATIVE AI',
    subtitle: 'Intelligent systems, reasoning & retrieval',
    icon: Cpu,
    items: [
      { name: 'Generative AI', desc: 'Implemented in NEXA & product prototypes', isCore: true, level: 'implemented' },
      { name: 'Large Language Models', desc: 'Implemented via Gemini & prompt workflows', isCore: true, level: 'implemented' },
      { name: 'Prompt Engineering', desc: 'Implemented for structured model outputs', level: 'implemented' },
      { name: 'Retrieval-Augmented Generation (RAG)', isCore: true, desc: 'Implemented for grounded AI knowledge retrieval', level: 'implemented' },
      { name: 'Semantic Search', desc: 'Implemented with vector similarity search', level: 'implemented' },
      { name: 'Vector Embeddings', desc: 'Implemented via pgvector knowledge indexing', level: 'implemented' },
      { name: 'Conversational AI', desc: 'Implemented in copilot & assistant interfaces', level: 'implemented' },
      { name: 'Intelligent Automation', desc: 'Applied in operational workflow concepts', level: 'implemented' },
      { name: 'AI Workflow Design', desc: 'Applied in product & system prototypes', level: 'implemented' },
      { name: 'Predictive Analytics', desc: 'Applied in GSE energy stability interface', level: 'implemented' },
      { name: 'Artificial Intelligence', desc: 'Academic & master’s foundation across AI theory', level: 'familiar' },
      { name: 'AI Agents', desc: 'Conceptual familiarity with agentic patterns', level: 'familiar' },
      { name: 'Machine Learning Fundamentals', desc: 'Academic foundation from MSc in AI', level: 'familiar' },
      { name: 'AI Solution Architecture', desc: 'Conceptual familiarity with end-to-end system design', level: 'familiar' },
    ],
  },
  {
    id: 'ai-platforms',
    num: '03',
    title: 'AI PLATFORMS',
    subtitle: 'Foundation models & developer workspaces',
    icon: Bot,
    items: [
      { name: 'Gemini', isCore: true, desc: 'Implemented for generative AI & multimodal workflows', level: 'implemented' },
      { name: 'Google AI Studio', isCore: true, desc: 'Implemented for prototyping & model prompting', level: 'implemented' },
      { name: 'ChatGPT', desc: 'Applied for research, ideation & workflow assistance', level: 'implemented' },
      { name: 'Claude', desc: 'Applied for synthesis, coding & strategy support', level: 'implemented' },
      { name: 'Cursor', desc: 'Applied in iterative software prototyping', level: 'implemented' },
    ],
  },
  {
    id: 'frontend-product',
    num: '04',
    title: 'FRONTEND & PRODUCT DEVELOPMENT',
    subtitle: 'UI systems, client state & product craft',
    icon: Layout,
    items: [
      { name: 'React', isCore: true, desc: 'Implemented across GSE, HealthScope AI & NEXA', level: 'implemented' },
      { name: 'Vite', desc: 'Implemented for modern frontend bundling', level: 'implemented' },
      { name: 'REST APIs', desc: 'Implemented for client-server integrations', level: 'implemented' },
      { name: 'API Integration', desc: 'Implemented across AI & data services', level: 'implemented' },
      { name: 'Responsive Web Development', desc: 'Implemented across mobile & desktop layouts', level: 'implemented' },
      { name: 'Dashboard Development', desc: 'Implemented in GSE & NEXA interfaces', level: 'implemented' },
      { name: 'UI/UX Prototyping', desc: 'Implemented from concept to interactive build', level: 'implemented' },
      { name: 'Product Prototyping', desc: 'Implemented for rapid validation', level: 'implemented' },
      { name: 'Product Thinking', desc: 'Applied across end-to-end product journeys', level: 'implemented' },
      { name: 'User Experience Design', desc: 'Applied in user-centred product flows', level: 'implemented' },
    ],
  },
  {
    id: 'data-backend',
    num: '05',
    title: 'DATA & BACKEND',
    subtitle: 'Persistence, vectors & business intelligence',
    icon: Database,
    items: [
      { name: 'Supabase', isCore: true, desc: 'Implemented for database, auth & storage', level: 'implemented' },
      { name: 'PostgreSQL', isCore: true, desc: 'Implemented for relational data architecture', level: 'implemented' },
      { name: 'pgvector', isCore: true, desc: 'Implemented for vector similarity search', level: 'implemented' },
      { name: 'Database Design', desc: 'Implemented for structured product schemas', level: 'implemented' },
      { name: 'Data Visualisation', desc: 'Implemented in analytics & monitoring dashboards', level: 'implemented' },
      { name: 'Data Analysis', desc: 'Conceptual & analytical familiarity', level: 'familiar' },
      { name: 'Business Intelligence', desc: 'Conceptual familiarity with KPI & decision systems', level: 'familiar' },
      { name: 'Operational Intelligence', desc: 'Conceptual familiarity with operational metrics', level: 'familiar' },
    ],
  },
  {
    id: 'dev-tools',
    num: '06',
    title: 'DEVELOPMENT TOOLS',
    subtitle: 'Version control, environments & design',
    icon: Code2,
    items: [
      { name: 'Git', desc: 'Implemented for version control workflows', level: 'implemented' },
      { name: 'GitHub', desc: 'Implemented for repository management', level: 'implemented' },
      { name: 'VS Code', desc: 'Primary development environment', level: 'implemented' },
      { name: 'Figma', desc: 'Applied for interface & visual exploration', level: 'implemented' },
    ],
  },
  {
    id: 'creative-ai',
    num: '07',
    title: 'CREATIVE AI TOOLS',
    subtitle: 'Visual generation & multimodal workflows',
    icon: Sparkles,
    items: [
      { name: 'Midjourney', desc: 'Applied for visual concepts & creative direction', level: 'implemented' },
      { name: 'Runway', desc: 'Conceptual & exploratory familiarity with AI video', level: 'familiar' },
      { name: 'Stable Diffusion', desc: 'Conceptual familiarity with diffusion pipelines', level: 'familiar' },
    ],
  },
  {
    id: 'business-strategy',
    num: '08',
    title: 'BUSINESS & STRATEGY',
    subtitle: 'Commercial thinking, ventures & transformation',
    icon: Briefcase,
    items: [
      { name: 'Business Development', desc: 'Applied in opportunity identification & venture framing', level: 'implemented' },
      { name: 'Product Strategy', desc: 'Applied across problem definition & positioning', level: 'implemented' },
      { name: 'Digital Transformation', desc: 'Strategic familiarity with modernization & AI adoption', level: 'familiar' },
      { name: 'Entrepreneurship', desc: 'Applied in venture concepts like HealthScope AI', level: 'implemented' },
      { name: 'Business Research', desc: 'Applied in market, user & domain discovery', level: 'implemented' },
      { name: 'Strategic Planning', desc: 'Applied in roadmap & initiative structuring', level: 'implemented' },
    ],
  },
  {
    id: 'marketing-creative',
    num: '09',
    title: 'MARKETING & CREATIVE',
    subtitle: 'Brand identity, storytelling & visual craft',
    icon: Palette,
    items: [
      { name: 'Brand Positioning', desc: 'Applied in VOID LAB & product identity work', level: 'implemented' },
      { name: 'Creative Strategy', desc: 'Applied across multidisciplinary digital concepts', level: 'implemented' },
      { name: 'Digital Content', desc: 'Applied in visual & product presentation', level: 'implemented' },
      { name: 'Product Storytelling', desc: 'Applied in articulating product value & vision', level: 'implemented' },
      { name: 'Visual Communication', desc: 'Applied across editorial interfaces & branding', level: 'implemented' },
      { name: 'UI/UX Design', desc: 'Applied across web applications & prototypes', level: 'implemented' },
    ],
  },
];

export const TechStackSection: React.FC = () => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<'all' | ExperienceLevel>('all');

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
              04 // SECTION
            </span>
            <span className="h-3 w-px bg-neutral-700"></span>
            <h2 className="font-mono text-xs font-black tracking-[0.35em] uppercase text-white">
              SKILLS &amp; CAPABILITIES
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ffd400] inline-block animate-pulse"></span>
            TECHNOLOGY &bull; BUSINESS &bull; CREATIVE
          </div>
        </div>

        {/* Section Title & Intro */}
        <div className="mb-14 sm:mb-16 max-w-4xl">
          <p className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 mb-3">
            SKILLS &amp; CAPABILITIES
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-[1.08] text-white mb-5">
            Tools and capabilities to turn ideas into meaningful digital experiences.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 font-normal leading-relaxed">
            From applied AI and product development to business strategy, brand positioning, and creative execution.
          </p>
        </div>

        {/* Decorative Technology & Capability Ticker */}
        <div className="mb-16 -mx-6 sm:-mx-12 lg:-mx-20 overflow-hidden py-3 border-y border-neutral-800/80 bg-[#14151a]">
          <div className="animate-marquee-slow flex items-center whitespace-nowrap font-mono text-xs font-bold tracking-[0.3em] uppercase text-neutral-400">
            {[
              'DIGITAL INNOVATION', 'PRODUCT STRATEGY', 'GEMINI', 'REACT', 'TYPESCRIPT', 'SUPABASE', 'RAG', 'BRAND POSITIONING', 'UI/UX DESIGN',
              'DIGITAL INNOVATION', 'PRODUCT STRATEGY', 'GEMINI', 'REACT', 'TYPESCRIPT', 'SUPABASE', 'RAG', 'BRAND POSITIONING', 'UI/UX DESIGN',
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
                PRACTICAL TECHNICAL STACK
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
              HANDS-ON IMPLEMENTATION &bull; 2026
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
        {/* MODULAR CATEGORY MATRIX (01 - 09) */}
        {/* ======================================================== */}
        <div className="space-y-10 sm:space-y-12 mb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs font-bold tracking-[0.25em] uppercase text-neutral-400">
                COMPLETE CAPABILITY BREAKDOWN
              </span>
              <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest hidden sm:inline">
                09 DOMAINS
              </span>
            </div>

            {/* Experience Depth Legend & Interactive Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLevelFilter('all')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                  levelFilter === 'all'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#151515] text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-white'
                }`}
              >
                ALL CAPABILITIES
              </button>
              <button
                type="button"
                onClick={() => setLevelFilter('implemented')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors flex items-center gap-1.5 ${
                  levelFilter === 'implemented'
                    ? 'bg-[#ffd400] text-black border-[#ffd400]'
                    : 'bg-[#151515] text-neutral-300 border-neutral-800 hover:border-neutral-600 hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${levelFilter === 'implemented' ? 'bg-black' : 'bg-[#ffd400]'}`} />
                <span>PRACTICAL EXPERIENCE</span>
              </button>
              <button
                type="button"
                onClick={() => setLevelFilter('familiar')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors flex items-center gap-1.5 ${
                  levelFilter === 'familiar'
                    ? 'bg-neutral-200 text-black border-neutral-200'
                    : 'bg-[#151515] text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full border ${levelFilter === 'familiar' ? 'border-black' : 'border-neutral-400'}`} />
                <span>CONCEPTUAL FAMILIARITY</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {CATEGORIES.map((category, catIdx) => {
              const IconComp = category.icon;
              const visibleItems =
                levelFilter === 'all'
                  ? category.items
                  : category.items.filter((item) => item.level === levelFilter);

              if (visibleItems.length === 0) return null;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: catIdx * 0.03 }}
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
                        {visibleItems.length} {visibleItems.length === 1 ? 'CAPABILITY' : 'CAPABILITIES'}
                      </div>
                    </div>

                    {/* Capability Items Column (Right) */}
                    <div className="lg:col-span-8 flex flex-wrap items-center gap-2.5 sm:gap-3 content-center">
                      {visibleItems.map((item) => {
                        const isHovered = activeTooltip === `${category.id}-${item.name}`;
                        const isImplemented = item.level === 'implemented';

                        return (
                          <div
                            key={item.name}
                            onMouseEnter={() => setActiveTooltip(`${category.id}-${item.name}`)}
                            onMouseLeave={() => setActiveTooltip(null)}
                            className="relative"
                          >
                            <div
                              className={`px-3.5 py-2 rounded-xl font-mono text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 cursor-default flex items-center gap-2 border ${
                                isImplemented
                                  ? 'bg-[#1f2129] text-white border-neutral-700 hover:border-white shadow-xs'
                                  : 'bg-[#111216] text-neutral-400 border-neutral-800/90 hover:border-neutral-600 hover:text-neutral-200'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  isImplemented
                                    ? 'bg-[#ffd400]'
                                    : 'border border-neutral-500'
                                }`}
                                title={isImplemented ? 'Practical Experience' : 'Conceptual Familiarity'}
                              />
                              <span>{item.name}</span>
                            </div>

                            {/* Tooltip Descriptor for Experience Level & Details */}
                            <AnimatePresence>
                              {isHovered && item.desc && (
                                <motion.div
                                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                                  transition={{ duration: 0.15 }}
                                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-60 p-2.5 bg-black border border-neutral-700 rounded-lg text-xs font-sans text-neutral-300 shadow-2xl pointer-events-none text-center"
                                >
                                  <div className="font-mono text-[9px] font-bold uppercase tracking-widest mb-1 text-[#ffd400]">
                                    {isImplemented ? 'PRACTICAL EXPERIENCE' : 'CONCEPTUAL FAMILIARITY'}
                                  </div>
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
        {/* CATEGORY 10 — SPOKEN LANGUAGES */}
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
                CATEGORY 10 // SPOKEN LANGUAGES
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
          <span>MALAK SALIH &bull; SKILLS &amp; CAPABILITIES</span>
          
          <a
            href="#education"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-neutral-700 bg-[#16181d] hover:bg-white hover:text-black text-neutral-200 text-[11px] font-mono tracking-widest uppercase backdrop-blur-md transition-all hover:scale-105 shadow-md group"
          >
            <span>EXPLORE // EDUCATION &amp; CERTIFICATIONS</span>
            <span className="text-xs group-hover:translate-y-0.5 transition-transform">&darr;</span>
          </a>

          <span>DUBAI, UAE &bull; 2026</span>
        </div>

      </div>
    </section>
  );
};
