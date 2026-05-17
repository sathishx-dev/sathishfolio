/**
  * @license
  * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Layout, Rocket, Palette, Bot, Briefcase, Code, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Website Development',
    desc: 'Building fast and reliable websites that work on all devices with pixel-perfect precision.',
    icon: <Code className="text-brand-red" />,
    gradient: 'from-brand-red/20 to-transparent'
  },
  {
    title: 'Landing Page Design',
    desc: 'Creating simple and effective pages to promote your products and drive conversions.',
    icon: <Rocket className="text-brand-rose" />,
    gradient: 'from-brand-rose/20 to-transparent'
  },
  {
    title: 'Responsive Design',
    desc: 'Ensuring your website looks perfect on phones, tablets, and computers alike.',
    icon: <Palette className="text-brand-red" />,
    gradient: 'from-brand-red/20 to-transparent'
  },
  {
    title: 'Small Business Sites',
    desc: 'Helping small businesses grow their digital presence and reach more customers.',
    icon: <Briefcase className="text-brand-rose" />,
    gradient: 'from-brand-rose/20 to-transparent'
  },
  {
    title: 'Web Applications',
    desc: 'Building dynamic and fast web apps using modern frameworks like React and Vite.',
    icon: <Layout className="text-brand-red" />,
    gradient: 'from-brand-red/20 to-transparent'
  },
  {
    title: 'AI Solutions',
    desc: 'Leveraging AI tools to build and improve modern websites quickly and intelligently.',
    icon: <Bot className="text-brand-rose" />,
    gradient: 'from-brand-rose/20 to-transparent'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="bg-blur-circle w-[500px] h-[500px] bg-brand-rose/5 top-0 right-[-10%]"></div>
      
      <div className="section-container relative z-10">
        <div className="mb-20 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-bold uppercase tracking-widest">
            Expertise & Solutions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Elevating your brand with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-rose">premium web services</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative glass-card p-10 hover:border-brand-red/30 transition-all duration-500 overflow-hidden border-white/5"
            >
              {/* Card Gradient Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-red/10 transition-all duration-500 mb-8 border border-white/10">
                  {React.cloneElement(service.icon as React.ReactElement, { size: 32 })}
                </div>
                
                <div className="space-y-4 mb-8">
                  <h4 className="text-2xl font-bold text-white group-hover:text-brand-red transition-colors duration-300">{service.title}</h4>
                  <p className="text-slate-400 leading-relaxed text-base">{service.desc}</p>
                </div>

                <div className="mt-auto flex items-center gap-2 text-sm font-bold text-slate-500 group-hover:text-white transition-colors cursor-pointer">
                  Learn More <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
