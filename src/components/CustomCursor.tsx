import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'link' | 'view' | 'accent'>('default');
  const [cursorText, setCursorText] = useState<string>('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on fine pointer (desktop with mouse) and not reduced motion
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check hovered element
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        const text = cursorTarget.getAttribute('data-cursor-text') || 'VIEW ↗';
        if (type === 'view') {
          setCursorType('view');
          setCursorText(text);
          return;
        }
        if (type === 'accent') {
          setCursorType('accent');
          setCursorText(text);
          return;
        }
        if (type === 'link') {
          setCursorType('link');
          setCursorText('');
          return;
        }
      }

      // Check standard links / buttons
      if (target.closest('a, button, [role="button"], input, select, textarea')) {
        setCursorType('link');
        setCursorText('');
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
      >
        {cursorType === 'view' ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-24 h-24 rounded-full bg-[#111111] text-[#f5f5f2] border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md px-3 text-center"
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest leading-none">
              {cursorText || 'VIEW ↗'}
            </span>
          </motion.div>
        ) : cursorType === 'link' ? (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1.5 }}
            transition={{ duration: 0.15 }}
            className="w-8 h-8 rounded-full bg-[#111111]/20 border border-[#111111]/40 backdrop-blur-xs"
          />
        ) : (
          <div className="w-3.5 h-3.5 rounded-full bg-[#111111] shadow-xs" />
        )}
      </motion.div>
    </div>
  );
};
