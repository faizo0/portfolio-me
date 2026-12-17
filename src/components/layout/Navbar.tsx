import { Terminal, Shield, Cpu, Code2 } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-[#777777]/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FF2020]/20 border border-[#FF2020] flex items-center justify-center glow-red">
            <Terminal className="w-5 h-5 text-[#FF2020]" />
          </div>
          <div>
            <span className="font-orbitron font-black text-lg tracking-wider text-white">FAIZAN</span>
            <span className="block font-mono text-xs text-[#777777] tracking-widest">BEYOND THE CODE</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-rajdhani font-semibold text-sm tracking-widest text-[#777777]">
          <a href="#hero" className="hover:text-[#FF2020] transition-colors flex items-center gap-1.5">
            <Cpu className="w-4 h-4" /> CORE
          </a>
          <a href="#projects" className="hover:text-[#FF2020] transition-colors flex items-center gap-1.5">
            <Code2 className="w-4 h-4" /> SYSTEMS
          </a>
          <a href="#security" className="hover:text-[#FF2020] transition-colors flex items-center gap-1.5">
            <Shield className="w-4 h-4" /> SECURITY
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#111111] border border-[#777777]/30 font-mono text-xs text-[#FF2020]">
            <span className="w-2 h-2 rounded-full bg-[#FF2020] animate-pulse"></span>
            SYS.ONLINE // 60 FPS
          </div>
          <Button variant="outline" className="text-xs py-2 px-4">
            INITIATE
          </Button>
        </div>
      </div>
    </header>
  );
}
