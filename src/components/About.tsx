/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import profileImg from '../assets/portfolio img 3.jpg';

const About: React.FC = () => {
  return (
    <section id="about" className="section-container relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass-card p-12 md:p-16 flex flex-col lg:flex-row gap-16 items-center border-white/5"
      >
        <div className="lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-brand-rose uppercase tracking-wider">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">
              Designing the future <br /> 
              <span className="text-slate-400">one pixel at a time.</span>
            </h3>
          </div>
          
          <p className="text-xl text-slate-400 leading-relaxed">
            I am a Frontend Developer and a final year B.Sc Computer Science student. 
            I build clean, responsive, and modern websites using HTML, CSS, JavaScript, and React. 
            I also use AI tools to create websites faster and smarter. 
            I have basic knowledge of Python and MongoDB. 
            I am interested in building small business websites and improving user experience.
          </p>
          
          <div className="pt-4 flex gap-6">
            <div className="bg-white/5 border border-white/10 px-8 py-5 rounded-2xl">
              <div className="font-bold text-brand-red text-3xl">B.Sc</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mt-1">CS Student</div>
            </div>
            <div className="bg-white/5 border border-white/10 px-8 py-5 rounded-2xl">
              <div className="font-bold text-brand-rose text-3xl">React</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mt-1">Developer</div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 relative group">
          <div className="relative z-10 rounded-2xl overflow-hidden aspect-square border border-white/10 group-hover:border-brand-red/30 transition-all duration-500">
            <img
              src={profileImg}
              alt="Sathish M"
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Subtle 3D background elements */}
          <div className="absolute -top-6 -right-6 w-full h-full border border-brand-red/20 rounded-2xl -z-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
          <div className="absolute -bottom-6 -left-6 w-full h-full border border-brand-rose/20 rounded-2xl -z-10 group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
        </div>
      </motion.div>
    </section>
  );
};

export default About;
