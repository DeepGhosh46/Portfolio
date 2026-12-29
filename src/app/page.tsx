'use client';

import React from 'react';
import Navbar from '@/components/navigation/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import CodingJourney from '@/components/sections/CodingJourney';
import Education from '@/components/sections/Education';
import Workspace from '@/components/sections/Workspace';
import BeyondCode from '@/components/sections/BeyondCode';
import Contact from '@/components/sections/Contact';

import LoadingScreen from '@/components/ui/LoadingScreen';
import CustomCursor from '@/components/ui/CustomCursor';
import BackToTop from '@/components/ui/BackToTop';
import ScrollAnimations from '@/components/ui/ScrollAnimations';

export default function Home() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:px-4 focus:py-2 focus:bg-accent-blue focus:text-bg-primary focus:rounded-lg focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>

      <LoadingScreen />
      <CustomCursor />
      <ScrollAnimations />

      {/* Ambient fixed grid layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none -z-10"
      />

      <Navbar />

      <main className="relative z-0 selection:bg-accent-blue/25 selection:text-text-primary">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodingJourney />
        <Education />
        <Workspace />
        <BeyondCode />
        <Contact />
      </main>

      <BackToTop />
    </>
  );
}
