/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import Typed from 'typed.js';

const Hero: React.FC = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Frontend Developer', 'AI Website Creator', 'React Developer', 'B.Sc CS Graduate'],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      backDelay: 1500,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="bg-blur-circle w-[500px] h-[500px] bg-brand-red/10 top-[-10%] left-[-10%]"></div>
      <div className="bg-blur-circle w-[400px] h-[300px] bg-brand-rose/10 bottom-[-5%] right-[-5%]"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl space-y-12"
      >
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-brand-red/20 bg-brand-red/5 text-brand-red text-xs font-bold uppercase tracking-widest"
          >
            Available for Freelance Projects
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-rose">Sathish M</span>
          </h1>
          
          <div className="h-12 md:h-16 flex items-center justify-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-slate-300">
              <span ref={el}></span>
            </h2>
          </div>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            Crafting high-performance digital experiences by blending <span className="text-white font-medium">AI intelligence</span> with <span className="text-white font-medium">modern web engineering</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-6">
          <a href="#projects" className="btn btn-primary min-w-[200px] py-4 text-lg">
            Explore My Work
          </a>
          <a href="#contact" className="btn btn-secondary min-w-[200px] py-4 text-lg">
            Let's Collaborate
          </a>
        </div>
      </motion.div>

      {/* Hero 3D floating element suggestion */}
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 opacity-30"
      >
        <div className="w-8 h-14 border-2 border-slate-500 rounded-full flex justify-center pt-2">
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-1 h-2 bg-slate-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
