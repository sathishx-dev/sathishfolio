/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';
import VanillaTilt from 'vanilla-tilt';

import neerzaImg from '../assets/projects/neerza.png';
import fitsyncImg from '../assets/projects/fitsync.png';
import menzoImg from '../assets/projects/menzo.png';

const projects = [
  {
    title: 'Neerza',
    desc: 'A smart water supply management system with real-time order tracking, admin dashboard, and automated invoice generation.',
    tech: ['React.js', 'Node.js', 'Express', 'Tailwind CSS'],
    image: neerzaImg,
    live: 'https://neerza.vercel.app/',
    github: 'https://github.com/sathishx-dev/neerza'
  },
  {
    title: 'FitSync',
    desc: 'An AI-powered fitness tracker with workout logging, progress analytics, and personalized fitness recommendations.',
    tech: ['React.js', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
    image: fitsyncImg,
    live: 'https://fitsync-portotype.vercel.app/',
    github: 'https://github.com/sathishx-dev/Fitsync-portotype'
  },
  {
    title: 'MENZO',
    desc: 'A modern fashion e-commerce website with responsive shopping UI, cart features, and smooth user experience.',
    tech: ['React.js', 'Tailwind CSS', 'State Management'],
    image: menzoImg,
    live: 'https://menzo-fashion.netlify.app/',
    github: 'https://github.com/sathishx-dev/MENZO'
  }
];

const ProjectCard: React.FC<{ project: typeof projects[0], idx: number }> = ({ project, idx }) => {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tiltRef.current) {
        VanillaTilt.init(tiltRef.current, {
            max: 10,
            speed: 400,
            glare: true,
            'max-glare': 0.1,
            scale: 1.02
        });
    }
  }, []);

  return (
    <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        viewport={{ once: true }}
        className="h-full"
    >
        <div 
            ref={tiltRef} 
            className="glass-card p-6 flex flex-col h-full hover:border-brand-red/30 transition-all duration-300 border-white/5"
        >
            <div className="aspect-video rounded-xl overflow-hidden mb-8 bg-white/5 relative group">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="flex-grow space-y-4">
                <h4 className="text-2xl font-bold text-white group-hover:text-brand-red transition-colors">
                    {project.title}
                </h4>
                <p className="text-slate-400 text-base leading-relaxed">
                    {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-bold text-slate-500 border border-white/5 px-3 py-1 rounded-full uppercase tracking-widest bg-white/5">
                        {t}
                    </span>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-8 pt-8 mt-8 border-t border-white/5">
                <a
                    href={project.live}
                    className="flex items-center gap-2 text-sm font-bold text-brand-red hover:text-white transition-colors"
                >
                    <ExternalLink size={16} /> Live Demo
                </a>
                <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-white transition-colors"
                >
                    <Github size={16} /> GitHub
                </a>
            </div>
        </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section-container relative">
      {/* Background Glow */}
      <div className="bg-blur-circle w-[600px] h-[600px] bg-brand-red/5 top-[20%] left-[-20%]"></div>

      <div className="text-center mb-20 space-y-4">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-brand-rose uppercase tracking-wider">My Work</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Explore a selection of my favorite projects, where I combine modern web technologies with clean aesthetics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} idx={idx} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
