/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ThreeBackground from './components/ThreeBackground';

export default function App() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative font-sans selection:bg-brand-red/30 selection:text-white">
      {/* Background Layer */}
      <div className="bg-gradient-animate" />
      <ThreeBackground />

      {/* Navigation */}
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 bg-brand-dark text-center relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h4 className="text-xl font-bold text-white tracking-widest uppercase">Sathish M</h4>
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Sathish M. Built with React and Tailwind CSS.
            </p>
          </div>
          <div className="flex gap-10">
            {['LinkedIn', 'GitHub', 'Email'].map((item) => (
              <a key={item} href="#" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-brand-red transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
