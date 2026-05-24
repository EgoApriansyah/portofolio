'use client';

import React, { useState } from 'react';
import { Mail, Github, Linkedin, Instagram, Send, ArrowRight } from 'lucide-react';
import AnimatedContent from '@/components/AnimatedContent';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1500);
  };

  const socialLinks = [
    {
      name: 'Email',
      value: 'apriansyahm38@gmail.com',
      href: 'mailto:apriansyahm38@gmail.com',
      icon: Mail,
      color: 'hover:text-red-500 hover:border-red-500/20',
    },
    {
      name: 'GitHub',
      value: 'EgoApriansyah',
      href: 'https://github.com/EgoApriansyah',
      icon: Github,
      color: 'hover:text-neutral-900 hover:border-neutral-900/20',
    },
    {
      name: 'LinkedIn',
      value: 'M.Ego Apriansyah',
      href: 'https://www.linkedin.com/in/m-ego-apriansyah/',
      icon: Linkedin,
      color: 'hover:text-blue-600 hover:border-blue-600/20',
    },
    {
      name: 'Instagram',
      value: 'ego_aprsy',
      href: 'https://www.instagram.com/ego_aprsy/',
      icon: Instagram,
      color: 'hover:text-pink-600 hover:border-pink-600/20',
    },
  ];

  return (
    <section id="contact" className="contact-wrapper relative min-h-screen bg-gradient-to-b to-[#dadada] from-[#ebebeb] overflow-hidden flex flex-col justify-center py-24">
      {/* Subtle dotted background matching portfolio theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:54px_54px]" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={false}
          duration={1}
          ease="easeOut"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
          delay={0}
        >
          <div className="text-center md:text-left mb-16">
            <span className="text-neutral-500 font-semibold tracking-[0.2em] uppercase text-xs mb-4 block">
              Say Hello
            </span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold text-neutral-900 tracking-tight leading-[0.9]">
              Get In Touch
            </h2>
            <p className="text-neutral-600 mt-6 text-lg font-light max-w-md leading-relaxed">
              Have a project in mind or want to collaborate? I'd love to hear from you.
            </p>
          </div>
        </AnimatedContent>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          {/* Left Column: Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={1}
              ease="easeOut"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={0.1}
            >
              <div className="flex flex-col gap-4">
                {socialLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between p-6 rounded-[1.5rem] bg-white/40 border border-black/5 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm cursor-none ${link.color}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-neutral-900/5 group-hover:bg-current/10 transition-colors">
                        <link.icon className="w-6 h-6 text-neutral-800 group-hover:text-inherit" />
                      </div>
                      <div>
                        <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider block">
                          {link.name}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-neutral-800 group-hover:text-inherit transition-colors">
                          {link.value}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-inherit transition-all duration-300 group-hover:translate-x-1" />
                  </a>
                ))}
              </div>
            </AnimatedContent>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={1}
              ease="easeOut"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={0.2}
            >
              <form
                onSubmit={handleSubmit}
                className="w-full bg-white/40 border border-black/5 rounded-[2rem] p-8 sm:p-10 shadow-2xl backdrop-blur-md space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-5 py-4 rounded-xl bg-white/60 border border-black/5 focus:border-neutral-900 focus:bg-white text-neutral-800 font-medium placeholder-neutral-400 transition-all duration-300 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 rounded-xl bg-white/60 border border-black/5 focus:border-neutral-900 focus:bg-white text-neutral-800 font-medium placeholder-neutral-400 transition-all duration-300 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider block">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Hello there!"
                    className="w-full px-5 py-4 rounded-xl bg-white/60 border border-black/5 focus:border-neutral-900 focus:bg-white text-neutral-800 font-medium placeholder-neutral-400 transition-all duration-300 outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider block">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type your message here..."
                    className="w-full px-5 py-4 rounded-xl bg-white/60 border border-black/5 focus:border-neutral-900 focus:bg-white text-neutral-800 font-medium placeholder-neutral-400 transition-all duration-300 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-8 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white font-semibold flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-75 shadow-lg cursor-none hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <p className="text-green-600 text-sm font-semibold text-center mt-4">
                    Thank you! Your message was sent successfully.
                  </p>
                )}
              </form>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
