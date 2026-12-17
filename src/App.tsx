/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { SceneCanvas } from './components/scenes/SceneCanvas';
import { Button } from './components/ui/Button';
import { PROJECTS, SKILLS, PORTFOLIO_INFO } from './lib/constants';
import { Terminal, Shield, ArrowRight, Zap, Globe, Cpu, Gamepad2, Code2, Database, ExternalLink, MessageSquare, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function App() {
  const frontendSkills = SKILLS.filter(s => s.category === 'core' || s.category === 'graphics');
  const backendSkills = SKILLS.filter(s => s.category === 'backend' || s.category === 'ai');

  // Contact form state with flexible budget
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack 3D Web App',
    budget: '0',
    currency: 'USD ($)',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus('error');
      setErrorMessage('Please complete all required fields before transmitting.');
      return;
    }

    const numericBudget = parseFloat(formData.budget);
    if (isNaN(numericBudget) || numericBudget < 0) {
      setFormStatus('error');
      setErrorMessage('Please enter a valid non-negative budget amount (starting from $0).');
      return;
    }

    // Frontend validation & success simulation
    setFormStatus('success');
    setErrorMessage('');
    setFormData({ name: '', email: '', projectType: 'Full-Stack 3D Web App', budget: '0', currency: 'USD ($)', message: '' });
  };

  return (
    <div id="app-container" className="relative bg-[#050505] text-[#FFFFFF] selection:bg-[#FF2020] selection:text-white">
      {/* Fixed 3D Cinematic Game World & Tactical Character Canvas */}
      <SceneCanvas />

      {/* Fixed Navigation */}
      <Navbar />

      {/* Scrollable Cinematic Narrative Sections */}
      <div className="relative z-10 flex flex-col">
        {/* Section 1: Hero / Cinematic Introduction */}
        <section className="min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 max-w-7xl mx-auto w-full pointer-events-none">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-auto">
            <div className="px-4 py-2 bg-[#111111]/80 backdrop-blur-md border border-[#FF2020]/40 cyber-border glow-red flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF2020] animate-ping"></span>
              <span className="font-mono text-xs text-[#FF2020] tracking-widest">TACTICAL OPERATOR ACTIVE</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-[#777777]">
              <span className="px-3 py-1.5 bg-[#111111]/80 border border-[#777777]/30 flex items-center gap-1.5">
                <Gamepad2 className="w-3.5 h-3.5 text-[#FF2020]" /> CONTROLS: [W A S D]
              </span>
            </div>
          </div>

          <div className="text-center my-auto pointer-events-auto max-w-4xl mx-auto py-12">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#050505]/90 border border-[#777777]/30 font-mono text-xs text-[#777777]">
              <Zap className="w-3.5 h-3.5 text-[#FF2020]" /> FULL STACK DEVELOPER // 3D SYSTEMS ARCHITECT
            </div>

            <h1 className="font-orbitron font-black text-5xl sm:text-7xl md:text-8xl tracking-wider text-white mb-4 uppercase">
              FAIZAN
            </h1>
            <h2 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-[#FF2020] text-glow tracking-widest mb-6 uppercase">
              BEYOND THE CODE.
            </h2>

            <p className="font-rajdhani text-lg sm:text-xl text-[#777777] max-w-xl mx-auto mb-10 tracking-wide">
              Architecting high-performance web applications, 3D spatial simulations, and neural-grade systems.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary">
                ENTER MY WORLD <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline">
                VIEW MY PROJECTS <Terminal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="text-center font-mono text-xs text-[#777777] pointer-events-auto animate-bounce">
            ↓ SCROLL TO EXPLORE SKILLS, PROJECTS & CONTACT
          </div>
        </section>

        {/* Section 2: FAIZAN 3D Skills Zone */}
        <section className="min-h-screen flex flex-col justify-between pt-28 pb-16 px-6 max-w-7xl mx-auto w-full pointer-events-none">
          <div className="flex items-center justify-between pointer-events-auto">
            <div className="px-4 py-2 bg-[#111111]/80 backdrop-blur-md border border-[#FF2020]/40 cyber-border glow-red flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF2020]"></span>
              <span className="font-mono text-xs text-[#FF2020] tracking-widest">STEP 5 — 3D SKILLS ZONE CHAMBER</span>
            </div>
          </div>

          <div className="my-auto pointer-events-auto max-w-5xl mx-auto w-full py-8">
            <div className="text-center mb-12">
              <h2 className="font-orbitron font-black text-3xl sm:text-5xl tracking-wider text-white mb-3 uppercase">
                TECHNOLOGY STACK
              </h2>
              <p className="font-rajdhani text-[#777777] text-lg tracking-wide">
                Holographic interactive display modules across Frontend, Backend, and Core Systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <div className="bg-[#111111]/80 backdrop-blur-md border border-[#777777]/30 p-6 cyber-border">
                <div className="flex items-center gap-2 font-orbitron font-bold text-lg text-white mb-6 border-b border-[#777777]/20 pb-3">
                  <Code2 className="w-5 h-5 text-[#FF2020]" /> CORE & GRAPHICS
                </div>
                <div className="space-y-4">
                  {frontendSkills.map((skill, idx) => (
                    <div key={idx} className="p-3 bg-[#080808] border border-[#777777]/20">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-orbitron font-bold text-sm text-white">{skill.name}</span>
                        <span className="font-mono text-xs text-[#FF2020]">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#111111] overflow-hidden">
                        <div className="h-full bg-[#FF2020]" style={{ width: `${skill.level}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#111111]/80 backdrop-blur-md border border-[#777777]/30 p-6 cyber-border">
                <div className="flex items-center gap-2 font-orbitron font-bold text-lg text-white mb-6 border-b border-[#777777]/20 pb-3">
                  <Database className="w-5 h-5 text-[#FF2020]" /> BACKEND & AI
                </div>
                <div className="space-y-4">
                  {backendSkills.map((skill, idx) => (
                    <div key={idx} className="p-3 bg-[#080808] border border-[#777777]/20">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-orbitron font-bold text-sm text-white">{skill.name}</span>
                        <span className="font-mono text-xs text-[#FF2020]">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#111111] overflow-hidden">
                        <div className="h-full bg-[#FF2020]" style={{ width: `${skill.level}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center font-mono text-xs text-[#777777] pointer-events-auto">
            ↓ SCROLL TO MY DIGITAL UNIVERSE (LIVE PROJECTS)
          </div>
        </section>

        {/* Section 3: STEP 6 — MY DIGITAL UNIVERSE (Live Projects Showcase) */}
        <section className="min-h-screen flex flex-col justify-between pt-28 pb-16 px-6 max-w-7xl mx-auto w-full pointer-events-none">
          <div className="flex items-center justify-between pointer-events-auto">
            <div className="px-4 py-2 bg-[#111111]/80 backdrop-blur-md border border-[#FF2020]/40 cyber-border glow-red flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF2020]"></span>
              <span className="font-mono text-xs text-[#FF2020] tracking-widest">STEP 6 — MY DIGITAL UNIVERSE</span>
            </div>
          </div>

          <div className="my-auto pointer-events-auto max-w-7xl mx-auto w-full py-8">
            <div className="text-center mb-16">
              <h2 className="font-orbitron font-black text-3xl sm:text-5xl tracking-wider text-white mb-3 uppercase">
                MY DIGITAL UNIVERSE
              </h2>
              <p className="font-rajdhani text-[#777777] text-lg tracking-wide max-w-xl mx-auto">
                "Explore the digital experiences I've built."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROJECTS.map((project) => (
                <div key={project.id} className="bg-[#111111]/90 backdrop-blur-md border border-[#777777]/30 p-6 cyber-border flex flex-col justify-between group hover:border-[#FF2020] transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#FF2020] px-2.5 py-1 bg-[#FF2020]/10 border border-[#FF2020]/30">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-[#777777]">{project.metrics}</span>
                    </div>
                    <h3 className="font-orbitron font-bold text-lg text-white mb-2 group-hover:text-[#FF2020] transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-rajdhani text-sm text-[#777777] mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech, idx) => (
                        <span key={idx} className="font-mono text-[11px] px-2 py-0.5 bg-[#080808] border border-[#777777]/30 text-[#777777]">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 bg-[#FF2020] text-white font-orbitron text-xs font-bold uppercase tracking-wider glow-red hover:bg-[#8B0000] transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      VIEW LIVE PROJECT <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center font-mono text-xs text-[#777777] pointer-events-auto">
            ↓ SCROLL TO CONTACT ZONE
          </div>
        </section>

        {/* Section 4: STEP 7 — FINAL CONTACT & SOCIAL MEDIA INTEGRATION */}
        <section className="min-h-screen flex flex-col justify-between pt-28 pb-16 px-6 max-w-7xl mx-auto w-full pointer-events-none">
          <div className="flex items-center justify-between pointer-events-auto">
            <div className="px-4 py-2 bg-[#111111]/80 backdrop-blur-md border border-[#FF2020]/40 cyber-border glow-red flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF2020]"></span>
              <span className="font-mono text-xs text-[#FF2020] tracking-widest">STEP 7 — COMMUNICATION BEACON // CONTACT</span>
            </div>
          </div>

          <div className="my-auto pointer-events-auto max-w-5xl mx-auto w-full py-8">
            <div className="text-center mb-12">
              <h2 className="font-orbitron font-black text-3xl sm:text-5xl tracking-wider text-white mb-3 uppercase">
                INITIATE TRANSMISSION
              </h2>
              <p className="font-rajdhani text-[#777777] text-lg tracking-wide">
                Connect directly with Faizan via secure channels or social networks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Direct Social & Messaging Links */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-[#111111]/90 backdrop-blur-md border border-[#777777]/30 p-6 cyber-border">
                  <h3 className="font-orbitron font-bold text-lg text-white mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#FF2020]" /> DIRECT CHANNELS
                  </h3>

                  <div className="space-y-3 font-rajdhani">
                    {/* WhatsApp */}
                    <a
                      href={PORTFOLIO_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-[#080808] border border-[#777777]/20 hover:border-[#FF2020] transition-all group"
                    >
                      <span className="flex items-center gap-2 text-white group-hover:text-[#FF2020] font-semibold">
                        <MessageSquare className="w-4 h-4 text-[#FF2020]" /> WhatsApp
                      </span>
                      <span className="font-mono text-xs text-[#777777]">{PORTFOLIO_INFO.whatsappNumber}</span>
                    </a>

                    {/* Email */}
                    <a
                      href={`mailto:${PORTFOLIO_INFO.email}`}
                      className="flex items-center justify-between p-3 bg-[#080808] border border-[#777777]/20 hover:border-[#FF2020] transition-all group"
                    >
                      <span className="flex items-center gap-2 text-white group-hover:text-[#FF2020] font-semibold">
                        <Mail className="w-4 h-4 text-[#FF2020]" /> Email
                      </span>
                      <span className="font-mono text-xs text-[#777777] truncate max-w-[140px]">{PORTFOLIO_INFO.email}</span>
                    </a>

                    {/* Fiverr */}
                    <a
                      href={PORTFOLIO_INFO.socials.fiverr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-[#080808] border border-[#777777]/20 hover:border-[#FF2020] transition-all group"
                    >
                      <span className="flex items-center gap-2 text-white group-hover:text-[#FF2020] font-semibold">
                        <ExternalLink className="w-4 h-4 text-[#FF2020]" /> Fiverr Profile
                      </span>
                      <span className="font-mono text-xs text-[#FF2020]">View Gig</span>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={PORTFOLIO_INFO.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-[#080808] border border-[#777777]/20 hover:border-[#FF2020] transition-all group"
                    >
                      <span className="flex items-center gap-2 text-white group-hover:text-[#FF2020] font-semibold">
                        <ExternalLink className="w-4 h-4 text-[#FF2020]" /> LinkedIn
                      </span>
                      <span className="font-mono text-xs text-[#FF2020]">Connect</span>
                    </a>

                    {/* GitHub */}
                    <a
                      href={PORTFOLIO_INFO.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-[#080808] border border-[#777777]/20 hover:border-[#FF2020] transition-all group"
                    >
                      <span className="flex items-center gap-2 text-white group-hover:text-[#FF2020] font-semibold">
                        <ExternalLink className="w-4 h-4 text-[#FF2020]" /> GitHub
                      </span>
                      <span className="font-mono text-xs text-[#FF2020]">Repositories</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Secure Transmission Form with Flexible Budget */}
              <div className="lg:col-span-2">
                <div className="bg-[#111111]/90 backdrop-blur-md border border-[#777777]/30 p-8 cyber-border">
                  <h3 className="font-orbitron font-bold text-xl text-white mb-6 flex items-center gap-2">
                    <Send className="w-5 h-5 text-[#FF2020]" /> SECURE TRANSMISSION FORM
                  </h3>

                  {formStatus === 'success' ? (
                    <div className="p-6 bg-[#FF2020]/10 border border-[#FF2020] text-center space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-[#FF2020] mx-auto" />
                      <h4 className="font-orbitron font-bold text-white text-lg">TRANSMISSION RECEIVED</h4>
                      <p className="font-rajdhani text-[#777777] text-sm">
                        Thank you for reaching out. Faizan will review your project specs and budget ({formData.currency} {formData.budget}) and respond shortly.
                      </p>
                      <Button variant="outline" className="text-xs mt-4" onClick={() => setFormStatus('idle')}>
                        SEND ANOTHER MESSAGE
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4 font-rajdhani">
                      {formStatus === 'error' && (
                        <div className="p-3 bg-[#8B0000]/20 border border-[#8B0000] text-[#FF2020] text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" /> {errorMessage}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-mono text-xs text-[#777777] mb-1 uppercase">Your Name</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            className="w-full bg-[#080808] border border-[#777777]/30 p-3 text-white text-sm focus:border-[#FF2020] outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-xs text-[#777777] mb-1 uppercase">Email Address</label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                            className="w-full bg-[#080808] border border-[#777777]/30 p-3 text-white text-sm focus:border-[#FF2020] outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-mono text-xs text-[#777777] mb-1 uppercase">Project Type</label>
                          <select
                            value={formData.projectType}
                            onChange={e => setFormData({ ...formData, projectType: e.target.value })}
                            className="w-full bg-[#080808] border border-[#777777]/30 p-3 text-white text-sm focus:border-[#FF2020] outline-none transition-all"
                          >
                            <option>Full-Stack 3D Web App</option>
                            <option>Luxury Hotel / E-Commerce Website</option>
                            <option>Photography Portfolio</option>
                            <option>Custom AI / Systems Integration</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-mono text-xs text-[#777777] mb-1 uppercase">Project Budget</label>
                          <div className="flex gap-2">
                            <input
                              type="number"
                              min="0"
                              step="any"
                              value={formData.budget}
                              onChange={e => setFormData({ ...formData, budget: e.target.value })}
                              placeholder="Enter your budget (Starting from $0)"
                              className="w-full bg-[#080808] border border-[#777777]/30 p-3 text-white text-sm focus:border-[#FF2020] outline-none transition-all"
                            />
                            <select
                              value={formData.currency}
                              onChange={e => setFormData({ ...formData, currency: e.target.value })}
                              className="bg-[#080808] border border-[#777777]/30 px-3 py-3 text-white text-xs focus:border-[#FF2020] outline-none transition-all"
                            >
                              <option>USD ($)</option>
                              <option>EUR (€)</option>
                              <option>GBP (£)</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-xs text-[#777777] mb-1 uppercase">Project Message</label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={e => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Describe your project requirements..."
                          className="w-full bg-[#080808] border border-[#777777]/30 p-3 text-white text-sm focus:border-[#FF2020] outline-none transition-all resize-none"
                        ></textarea>
                      </div>

                      <Button variant="primary" type="submit" className="w-full py-4 text-xs">
                        TRANSMIT MESSAGE <Send className="w-4 h-4" />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom HUD info */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-[#777777] pointer-events-auto bg-[#111111]/80 backdrop-blur-md p-4 border border-[#777777]/20">
            <div className="flex items-center gap-3">
              <Cpu className="w-4 h-4 text-[#FF2020]" />
              <span>CONTACT & SOCIAL HUB: SECURE // 60 FPS</span>
            </div>
            <div>
              FAIZAN — BEYOND THE CODE
            </div>
            <div>
              STATUS: <span className="text-[#FF2020]">ONLINE</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
