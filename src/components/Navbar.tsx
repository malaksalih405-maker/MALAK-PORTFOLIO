import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'WORK', href: '#work', id: 'work' },
  { label: 'SKILLS', href: '#stack', id: 'stack' },
  { label: 'EDUCATION', href: '#education', id: 'education' },
  { label: 'CONNECT', href: '#connect', id: 'connect' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 80);

      // Section spy
      const sections = ['about', 'work', 'stack', 'education', 'connect'];
      const scrollPosition = scrollY + window.innerHeight * 0.35;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }

      if (scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-6 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-2.5 rounded-full border transition-all duration-300 shadow-2xl backdrop-blur-xl ${
          scrolled
            ? 'bg-[#111111]/90 border-white/15 text-[#f5f5f2] py-2'
            : 'bg-[#151515]/80 border-white/10 text-[#f5f5f2]'
        }`}
      >
        {/* Brand / Initials */}
        <a
          href="#"
          className="flex items-center gap-2.5 pr-2 sm:pr-3 border-r border-white/15 group focus:outline-hidden"
          title="Scroll to Top"
        >
          <span className="w-2 h-2 rounded-full bg-[#ffd400] group-hover:scale-125 transition-transform" />
          <span className="font-mono text-xs font-black tracking-widest text-white uppercase group-hover:text-[#ffd400] transition-colors">
            MALAK
          </span>
        </a>

        {/* Navigation Links */}
        <div className="flex items-center gap-0.5 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-2 sm:px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'text-[#111111] bg-white shadow-xs'
                    : 'text-neutral-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Quick Email Pill (Desktop) */}
        <div className="hidden md:flex items-center pl-2 sm:pl-3 border-l border-white/15">
          <a
            href="mailto:malakmaloum2@hotmail.com"
            className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest uppercase text-neutral-300 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 px-3 py-1 rounded-full transition-all duration-200"
          >
            <span>LET’S TALK</span>
            <ArrowUpRight className="w-3 h-3 text-[#ffd400]" />
          </a>
        </div>
      </motion.nav>
    </header>
  );
};
