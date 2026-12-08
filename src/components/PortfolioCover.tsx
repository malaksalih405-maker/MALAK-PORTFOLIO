import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface PortfolioCoverProps {
  initialName?: string;
  initialYear?: string;
  initialDiscipline?: string;
}

export const PortfolioCover: React.FC<PortfolioCoverProps> = ({
  initialName = 'MALAK',
  initialYear = '2026',
  initialDiscipline = 'TECHNOLOGY • BUSINESS • CREATIVITY',
}) => {
  const name = initialName;
  const year = initialYear;
  const discipline = initialDiscipline;
  
  const containerRef = useRef<HTMLDivElement>(null);
  const coverCardRef = useRef<HTMLDivElement>(null);

  // Mouse tilt & light physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 26, stiffness: 130 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // High contrast monochrome palette with warm off-white highlights
  const themeStyles = {
    bg: 'bg-[#111111]',
    cardBg: '#111111',
    letterColor: '#f5f5f2',
    subtextColor: '#d4d4d8',
    paperFold: '#24272f',
    paperShadow: 'rgba(0,0,0,0.95)',
    paperShadowLong: 'rgba(0,0,0,0.85)',
    tagBorder: '#ffffff',
    tagBg: 'transparent',
    tagText: '#ffffff',
    ambientGlow: 'radial-gradient(circle at 50% 45%, rgba(35,38,46,0.65) 0%, rgba(10,10,12,0.95) 100%)',
  };

  const shadowDepth = 1.1;
  const peelIntensity = 1;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`min-h-screen w-full ${themeStyles.bg} flex flex-col items-center justify-between relative overflow-hidden select-none font-sans text-white pt-24 pb-8 px-6`}
      style={{ perspective: 1200 }}
    >
      {/* Background Subtle Architectural Grid / Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{ background: themeStyles.ambientGlow }}
      />
      
      <div 
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Floating Minimal Status Header at Top */}
      <div className="w-full max-w-6xl flex items-center justify-between z-20 pointer-events-auto">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#ffd400] animate-pulse"></span>
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 font-mono">
            PORTFOLIO / 2026
          </span>
          <span className="h-3 w-px bg-neutral-600 opacity-60"></span>
          <span className="text-[11px] tracking-wider uppercase font-semibold text-neutral-200 font-mono">
            MALAK SALIH
          </span>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 hidden sm:block">
          TECHNOLOGY &amp; DIGITAL INNOVATION &bull; DUBAI, UAE
        </div>
      </div>

      {/* Centerpiece 3D Stage Card */}
      <motion.div
        ref={coverCardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full max-w-5xl px-2 sm:px-8 py-4 flex flex-col items-center justify-center relative cursor-default z-20 my-auto"
      >
        {/* Main SVG Vector Composition */}
        <div className="w-full aspect-[16/10] max-h-[68vh] flex items-center justify-center relative">
          <svg
            viewBox="0 0 1200 750"
            className="w-full h-full drop-shadow-2xl overflow-visible"
            style={{
              filter: `drop-shadow(0 25px 50px ${themeStyles.paperShadowLong})`,
            }}
          >
            <defs>
              {/* Marble / Cardboard Grain Texture Filter */}
              <filter id="paper-texture" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.95
                          0 0 0 0 0.95
                          0 0 0 0 0.95
                          0 0 0 0 0.12 0"
                  result="coloredNoise"
                />
                <feComposite operator="in" in2="SourceGraphic" />
              </filter>

              {/* Soft Studio Directional Shadow Filter */}
              <filter id="soft-cast-shadow" x="-50%" y="-50%" width="220%" height="220%">
                <feGaussianBlur in="SourceAlpha" stdDeviation={14 * shadowDepth} result="blur1" />
                <feOffset dx={-18 * shadowDepth} dy={26 * shadowDepth} result="offset1" />
                <feComponentTransfer in="offset1" result="darkShadow">
                  <feFuncA type="linear" slope={0.45 * shadowDepth} />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode in="darkShadow" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Diagonal Deep Shadow Filter for Flaps */}
              <filter id="diagonal-flap-shadow" x="-60%" y="-40%" width="220%" height="220%">
                <feGaussianBlur in="SourceAlpha" stdDeviation={10 * shadowDepth} result="blur" />
                <feOffset dx={-16 * shadowDepth} dy={22 * shadowDepth} result="offset" />
                <feComponentTransfer in="offset" result="shadowAlpha">
                  <feFuncA type="linear" slope={0.55 * shadowDepth} />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode in="shadowAlpha" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Long Diagonal Slit Shadows */}
              <filter id="rayShadowFilter" x="-100%" y="-50%" width="300%" height="300%">
                <feGaussianBlur stdDeviation={16 * shadowDepth} />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0
                          0 0 0 0 0
                          0 0 0 0 0
                          0 0 0 0 0.28 0"
                />
              </filter>

              {/* Gradients for 3D paper curl realism */}
              <linearGradient id="paperFoldGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#e8e9ec" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#cfd2d6" stopOpacity="0.88" />
              </linearGradient>

              <linearGradient id="paperFoldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                <stop offset="45%" stopColor="#ebecee" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#c5c8cc" stopOpacity="0.90" />
              </linearGradient>

              <linearGradient id="paperCurlHorizontal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#c2c6ca" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#eef0f2" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="marbleTextureWash" x1="0%" y1="0%" x2="100%" y2="80%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="30%" stopColor="#999999" stopOpacity="0.15" />
                <stop offset="70%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#888888" stopOpacity="0.2" />
              </linearGradient>

              {/* Ambient Long Cast Shadows across the background behind the letters */}
              <linearGradient id="diagonalFade" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* 1. TOP SUBTITLE: AI • TECHNOLOGY • PRODUCT */}
            <g id="top-discipline-group" className="transition-all duration-300">
              <text
                x="600"
                y="265"
                textAnchor="middle"
                fill={themeStyles.subtextColor}
                style={{
                  fontFamily: "'Montserrat', 'Space Grotesk', sans-serif",
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '0.45em',
                }}
              >
                {discipline}
              </text>
            </g>

            {/* 2. TOP HORIZONTAL BAR OVER 'O' (Macron Bar) */}
            <g id="top-macron-bar">
              <rect
                x="336"
                y="267"
                width="68"
                height="10"
                rx="1"
                fill="rgba(0,0,0,0.18)"
                transform={`translate(${-4 * shadowDepth}, ${6 * shadowDepth})`}
              />
              <rect
                x="336"
                y="267"
                width="68"
                height="10"
                rx="1"
                fill={themeStyles.letterColor}
              />
            </g>

            {/* 3. LONG DIAGONAL CAST SHADOW RAYS */}
            <g id="architectural-cast-shadows" opacity={0.85 * shadowDepth}>
              <path
                d="M 285 360 L 210 490 L 320 490 L 375 360 Z"
                fill="url(#diagonalFade)"
                filter="url(#rayShadowFilter)"
                opacity="0.32"
              />
              <path
                d="M 445 350 L 350 510 L 490 510 L 540 350 Z"
                fill="url(#diagonalFade)"
                opacity="0.38"
              />
              <path
                d="M 570 330 L 460 520 L 610 520 L 670 330 Z"
                fill="url(#diagonalFade)"
                opacity="0.35"
              />
              <path
                d="M 720 350 L 610 520 L 760 520 L 830 350 Z"
                fill="url(#diagonalFade)"
                opacity="0.35"
              />
              <path
                d="M 870 340 L 770 510 L 920 510 L 990 340 Z"
                fill="url(#diagonalFade)"
                opacity="0.35"
              />
            </g>

            {/* 4. MAIN LETTERFORMS: "P O R T F O L I O" */}
            {/* LETTER 'P' */}
            <g id="letter-p">
              <text
                x="250"
                y="415"
                fill="rgba(0,0,0,0.12)"
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
                transform={`translate(${-6 * shadowDepth}, ${8 * shadowDepth})`}
              >
                P
              </text>
              <text
                x="250"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                P
              </text>
              <path
                d="M 252 340 L 274 340 L 274 415 L 252 415 Z"
                fill="url(#marbleTextureWash)"
                opacity="0.25"
              />
            </g>

            {/* LETTER 'O' 1 */}
            <g id="letter-o-1">
              <text
                x="330"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                O
              </text>
              <path
                d="M 334 350 C 334 350, 310 405, 340 435 C 370 455, 415 440, 420 380 C 400 415, 360 415, 334 350 Z"
                fill={themeStyles.paperShadow}
                filter="url(#diagonal-flap-shadow)"
                opacity={0.65 * shadowDepth}
                transform={`translate(${-12 * shadowDepth * peelIntensity}, ${16 * shadowDepth * peelIntensity})`}
              />
              <g transform={`translate(${-3 * peelIntensity}, ${2 * peelIntensity})`}>
                <path
                  d="M 334 348 C 334 348, 322 385, 344 412 C 366 430, 404 425, 414 378 C 398 395, 362 396, 348 358 C 342 346, 334 348, 334 348 Z"
                  fill="url(#paperFoldGrad1)"
                  stroke="rgba(0,0,0,0.15)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 334 348 C 334 348, 322 385, 344 412 C 366 430, 404 425, 414 378 C 398 395, 362 396, 348 358 C 342 346, 334 348, 334 348 Z"
                  fill="url(#marbleTextureWash)"
                  opacity="0.45"
                />
              </g>
            </g>

            {/* LETTER 'R' */}
            <g id="letter-r">
              <text
                x="420"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                R
              </text>
              <path
                d="M 422 340 C 410 375, 420 425, 470 440 C 445 425, 435 390, 450 355 Z"
                fill={themeStyles.paperShadow}
                filter="url(#diagonal-flap-shadow)"
                opacity={0.7 * shadowDepth}
                transform={`translate(${-14 * shadowDepth * peelIntensity}, ${18 * shadowDepth * peelIntensity})`}
              />
              <g transform={`translate(${-4 * peelIntensity}, ${-2 * peelIntensity})`}>
                <path
                  d="M 425 338 C 414 365, 422 410, 465 418 C 442 405, 435 378, 452 348 Z"
                  fill="url(#paperFoldGrad2)"
                  stroke="rgba(0,0,0,0.12)"
                  strokeWidth="1"
                />
                <path
                  d="M 425 338 C 414 365, 422 410, 465 418 C 442 405, 435 378, 452 348 Z"
                  fill="url(#marbleTextureWash)"
                  opacity="0.4"
                />
                <path
                  d="M 425 338 C 414 365, 422 410, 465 418"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  opacity="0.8"
                />
              </g>
            </g>

            {/* LETTER 'T' */}
            <g id="letter-t">
              <text
                x="500"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                T
              </text>
              <path
                d="M 495 315 L 575 315 L 560 348 L 485 348 Z"
                fill={themeStyles.paperShadow}
                filter="url(#diagonal-flap-shadow)"
                opacity={0.6 * shadowDepth}
                transform={`translate(${-10 * shadowDepth * peelIntensity}, ${14 * shadowDepth * peelIntensity})`}
              />
              <g transform={`translate(${-2 * peelIntensity}, ${-3 * peelIntensity})`}>
                <path
                  d="M 498 312 L 576 312 L 565 344 L 490 344 Z"
                  fill="url(#paperCurlHorizontal)"
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="1"
                />
                <path
                  d="M 498 312 L 576 312 L 565 344 L 490 344 Z"
                  fill="url(#marbleTextureWash)"
                  opacity="0.35"
                />
              </g>
            </g>

            {/* LETTER 'F' */}
            <g id="letter-f">
              <text
                x="580"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                F
              </text>
            </g>

            {/* LETTER 'O' 2 */}
            <g id="letter-o-2">
              <text
                x="650"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                O
              </text>
              <path
                d="M 655 350 C 655 350, 640 395, 665 425 C 690 445, 730 435, 735 385 C 715 415, 680 410, 665 365 Z"
                fill={themeStyles.paperShadow}
                filter="url(#diagonal-flap-shadow)"
                opacity={0.65 * shadowDepth}
                transform={`translate(${-12 * shadowDepth * peelIntensity}, ${18 * shadowDepth * peelIntensity})`}
              />
              <g transform={`translate(${-3 * peelIntensity}, ${2 * peelIntensity})`}>
                <path
                  d="M 658 350 C 658 350, 648 385, 668 412 C 688 428, 722 422, 730 380 C 714 400, 682 398, 670 362 Z"
                  fill="url(#paperFoldGrad1)"
                  stroke="rgba(0,0,0,0.12)"
                  strokeWidth="1"
                />
                <path
                  d="M 658 350 C 658 350, 648 385, 668 412 C 688 428, 722 422, 730 380 C 714 400, 682 398, 670 362 Z"
                  fill="url(#marbleTextureWash)"
                  opacity="0.4"
                />
              </g>
            </g>

            {/* LETTER 'L' */}
            <g id="letter-l">
              <text
                x="740"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                L
              </text>
            </g>

            {/* LETTER 'I' */}
            <g id="letter-i">
              <text
                x="815"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                I
              </text>
            </g>

            {/* LETTER 'O' 3 */}
            <g id="letter-o-3">
              <text
                x="855"
                y="415"
                fill={themeStyles.letterColor}
                style={{
                  fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                  fontSize: '155px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                O
              </text>
              <path
                d="M 885 340 C 925 340, 955 375, 945 425 C 925 390, 895 385, 875 385 Z"
                fill={themeStyles.paperShadow}
                filter="url(#diagonal-flap-shadow)"
                opacity={0.65 * shadowDepth}
                transform={`translate(${-12 * shadowDepth * peelIntensity}, ${16 * shadowDepth * peelIntensity})`}
              />
              <g transform={`translate(${4 * peelIntensity}, ${-2 * peelIntensity})`}>
                <path
                  d="M 885 340 C 920 340, 946 368, 938 412 C 920 380, 892 375, 875 375 Z"
                  fill="url(#paperFoldGrad2)"
                  stroke="rgba(0,0,0,0.12)"
                  strokeWidth="1"
                />
                <path
                  d="M 885 340 C 920 340, 946 368, 938 412 C 920 380, 892 375, 875 375 Z"
                  fill="url(#marbleTextureWash)"
                  opacity="0.4"
                />
                <path
                  d="M 885 340 C 920 340, 946 368, 938 412"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
              </g>
            </g>

            {/* 5. BOTTOM SECTION: "2026" & "MALAK" BOX */}
            <g id="bottom-metadata-group">
              <text
                x="570"
                y="452"
                textAnchor="end"
                fill={themeStyles.subtextColor}
                style={{
                  fontFamily: "'Space Grotesk', 'Montserrat', sans-serif",
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                }}
              >
                {year}
              </text>

              <rect
                x="585"
                y="435"
                width={Math.max(120, name.length * 15 + 36)}
                height="24"
                fill={themeStyles.tagBg}
                stroke={themeStyles.tagBorder}
                strokeWidth="2.2"
                rx="0"
              />

              <text
                x={585 + Math.max(120, name.length * 15 + 36) / 2}
                y="452"
                textAnchor="middle"
                fill={themeStyles.tagText}
                style={{
                  fontFamily: "'Space Grotesk', 'Montserrat', sans-serif",
                  fontSize: '14px',
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                }}
              >
                {name}
              </text>
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Understated Animated Scroll Indicator at Bottom */}
      <div className="w-full max-w-6xl flex flex-col sm:flex-row items-center justify-between z-20 gap-4 pt-4 border-t border-white/10">
        <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
          <span>MALAK SALIH &bull; DIGITAL INNOVATION</span>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-[#181a20] hover:bg-white hover:text-black text-white text-[11px] font-mono tracking-widest uppercase transition-all duration-300 shadow-xl group hover:scale-105"
        >
          <span>SCROLL</span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="text-xs group-hover:text-black"
          >
            &darr;
          </motion.span>
        </a>

        <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest hidden sm:block">
          DUBAI &bull; 2026
        </div>
      </div>
    </div>
  );
};
