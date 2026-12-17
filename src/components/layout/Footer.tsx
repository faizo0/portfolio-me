import { PORTFOLIO_INFO } from '../../lib/constants';
import { Terminal, Github, Linkedin, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-10 bg-[#050505] border-t border-[#777777]/20 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-[#FF2020]" />
          <span className="font-orbitron font-bold tracking-wider text-sm">
            {PORTFOLIO_INFO.name} — {PORTFOLIO_INFO.title}
          </span>
        </div>

        <div className="flex items-center gap-6 text-[#777777]">
          <a href={PORTFOLIO_INFO.socials.github} target="_blank" rel="noreferrer" className="hover:text-[#FF2020] transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href={PORTFOLIO_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#FF2020] transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href={PORTFOLIO_INFO.socials.fiverr} target="_blank" rel="noreferrer" className="hover:text-[#FF2020] transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>

        <div className="font-mono text-xs text-[#777777] text-center md:text-right">
          © {new Date().getFullYear()} ALL RIGHTS RESERVED. <span className="text-[#FF2020]">SECURE KERNEL V1.0</span>
        </div>
      </div>
    </footer>
  );
}
