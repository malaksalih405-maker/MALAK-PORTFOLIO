/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioCover } from './components/PortfolioCover';
import { AboutSection } from './components/AboutSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { TechStackSection } from './components/TechStackSection';
import { EducationSection } from './components/EducationSection';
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
          initialDiscipline="TECHNOLOGY • BUSINESS • CREATIVITY" 
        />

        {/* Editorial Text Marquee 1 */}
        <MarqueeBanner 
          text="DIGITAL INNOVATION • TECHNOLOGY & BUSINESS • PRODUCT DEVELOPMENT • APPLIED AI • CREATIVE STRATEGY • MALAK SALIH • 2026 •"
          theme="dark"
        />

        {/* Section 02: About Me */}
        <AboutSection />

        {/* Section 03: Selected Work */}
        <SelectedWorkSection />

        {/* Section 04: Skills & Capabilities */}
        <TechStackSection />

        {/* Section 05: Education & Certifications */}
        <EducationSection />

        {/* Editorial Text Marquee 2 */}
        <MarqueeBanner 
          text="LET’S BUILD SOMETHING MEANINGFUL TOGETHER • MALAK SALIH • DIGITAL INNOVATION & STRATEGY • 2026 •"
          theme="dark"
        />

        {/* Section 06: Connect & Links */}
        <ContactLinksSection />
      </main>
    </div>
  );
}
