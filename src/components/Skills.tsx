/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Code, Database, Globe, Layers, Layout, Cpu, Terminal } from 'lucide-react';

const skills = [
  { name: 'HTML5', icon: <Globe className="text-brand-red" /> },
  { name: 'CSS3', icon: <Layers className="text-brand-rose" /> },
  { name: 'JavaScript', icon: <Terminal className="text-brand-red" /> },
  { name: 'React.js', icon: <Layout className="text-brand-rose" /> },
  { name: 'MongoDB', icon: <Database className="text-brand-red" /> },
  { name: 'Python', icon: <Cpu className="text-brand-rose" /> },
  { name: 'AI Tools', icon: <Code className="text-brand-red" /> },
];

const Skills: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev - (360 / skills.length));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="skills" className="section-container relative py-32 overflow-hidden">
      <div className="text-center mb-24 space-y-4 relative z-10">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-brand-rose uppercase tracking-wider">Technical Mastery</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          A carousel of cutting-edge technologies I use to architect digital excellence.
        </p>
      </div>

      <div className="skills-carousel-container relative z-10">
        <div 
          className="skills-carousel"
          style={{ 
            transform: `rotateY(${rotation}deg)`,
            transition: 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {skills.map((skill, idx) => {
            const angle = (idx * 360) / skills.length;
            return (
              <div
                key={skill.name}
                className="skill-card-3d"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(350px)`,
                }}
              >
                <div className="mb-6 scale-150">
                  {skill.icon}
                </div>
                <span>{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats/Bottom Section */}
      <div className="mt-32 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {[
          { label: 'Productivity Boost', value: '10x', detail: 'Using AI Workflows' },
          { label: 'Responsive Design', value: '100%', detail: 'Mobile First' },
          { label: 'Code Quality', value: 'Clean', detail: 'Modern Standards' }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 text-center border-white/5"
          >
            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-sm font-bold text-brand-red uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-slate-500 text-xs">{stat.detail}</div>
          </motion.div>
        ))}
      </div>

      {/* Decorative Blur Circles */}
      <div className="bg-blur-circle w-[600px] h-[600px] bg-brand-red/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
    </section>
  );
};

export default Skills;
