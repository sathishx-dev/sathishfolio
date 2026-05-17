/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS credentials are not configured');
      }
      
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Sathish"
        },
        publicKey
      );
      
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Failed to send email:', error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container relative">
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }} 
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass-card p-12 md:p-20 border-white/5 relative overflow-hidden"
      >
        {/* Contact Background Glow */}
        <div className="absolute top-[-10%] right-[-10%] w-60 h-60 bg-brand-red/10 blur-[80px] -z-10"></div>

        <div className="flex flex-col lg:flex-row gap-16 relative z-10">
          <div className="lg:w-1/2 space-y-10">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-bold uppercase tracking-widest">
                Available for Freelance Projects
              </div>
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-brand-rose uppercase tracking-wider">Contact Me</h2>
              <h3 className="text-5xl font-bold text-white tracking-tight">
                Let's stay in touch
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                I am looking for freelance projects or internship opportunities where I can apply my skills and grow.
              </p>
            </div>

            <div className="space-y-8">
              <a
                href="mailto:msathish.dev@gmail.com"
                className="flex items-center gap-6 group max-w-fit"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-red/10 transition-all border border-white/5">
                  <Mail size={24} className="text-brand-red" />
                </div>
                <span className="text-xl font-medium text-slate-300 group-hover:text-white transition-colors">
                msathish.dev@gmail.com
                </span>
              </a>
              <div className="flex items-center gap-6 group cursor-default max-w-fit">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5">
                  <Phone size={24} className="text-brand-red" />
                </div>
                <span className="text-xl font-medium text-slate-300">
                  +91 98401 94915
                </span>
              </div>
            </div>

            <div className="flex gap-6 pt-6">
              <a
                href="https://www.linkedin.com/in/sathish-cs/"
                className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center hover:bg-brand-red/10 hover:border-brand-red/30 transition-all group border-white/5"
              >
                <Linkedin size={28} className="text-slate-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://github.com/sathishx-dev"
                className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center hover:bg-brand-rose/10 hover:border-brand-rose/30 transition-all group border-white/5"
              >
                <Github size={28} className="text-slate-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-red focus:bg-white/10 outline-none text-white transition-all"
                    placeholder="Your Name"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-red focus:bg-white/10 outline-none text-white transition-all"
                    placeholder="Email Address"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-red focus:bg-white/10 outline-none text-white transition-all resize-none"
                  placeholder="How can I help you?"
                  disabled={isSubmitting}
                />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn btn-primary py-5 text-xl tracking-wide font-bold flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
