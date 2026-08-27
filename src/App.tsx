/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioCover } from './components/PortfolioCover';
import { AboutSection } from './components/AboutSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { TechStackSection } from './components/TechStackSection';
import { ContactLinksSection } from './components/ContactLinksSection';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { MarqueeBanner } from './components/MarqueeBanner';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-[#f4f4f2] text-[#111111] selection:bg-[#111111] selection:text-[#ffd400]">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Floating Capsule Navigation Bar */}
      <Navbar />

      <main className="w-full">
        {/* Section 01: 3D Paper-Sculpted Interactive Cover */}
        <PortfolioCover 
          initialName="MALAK" 
          initialYear="2026" 
          initialDiscipline="AI • TECHNOLOGY • PRODUCT" 
        />

        {/* Editorial Text Marquee 1 */}
        <MarqueeBanner 
          text="AI PRODUCT DEVELOPMENT • GENERATIVE AI • AI SYSTEMS • PRODUCT THINKING • INTELLIGENT AUTOMATION • MALAK SALIH • 2026 •"
          theme="dark"
        />

        {/* Section 02: About Me */}
        <AboutSection />

        {/* Section 03: Selected Work */}
        <SelectedWorkSection />

        {/* Section 05: Languages & Technologies (Tech Stack) */}
        <TechStackSection />

        {/* Editorial Text Marquee 2 */}
        <MarqueeBanner 
          text="LET’S BUILD SOMETHING INTELLIGENT • MALAK SALIH • APPLIED AI & SYSTEMS • 2026 •"
          theme="dark"
        />

        {/* Section 06: Connect & Links */}
        <ContactLinksSection />
      </main>
    </div>
  );
}
