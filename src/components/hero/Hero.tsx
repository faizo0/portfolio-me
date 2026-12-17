import { PORTFOLIO_INFO } from '../../lib/constants';
import { Button } from '../ui/Button';
import { ArrowRight, Terminal, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111]/90 border border-[#FF2020]/40 font-mono text-xs text-[#FF2020] mb-8 cyber-border glow-red">
          <Sparkles className="w-4 h-4" /> STEP 1 FOUNDATION COMPLETE — READY FOR CINEMATIC 3D WORLDS
        </div>

        <h1 className="font-orbitron font-black text-4xl sm:text-6xl md:text-7xl tracking-wider text-white mb-6 uppercase">
          {PORTFOLIO_INFO.name} <br />
          <span className="text-[#FF2020] text-glow">{PORTFOLIO_INFO.title}</span>
        </h1>

        <p className="font-rajdhani text-lg sm:text-xl text-[#777777] max-w-2xl mx-auto mb-10 tracking-wide">
          {PORTFOLIO_INFO.tagline}. Architecting high-performance web experiences, 3D spatial simulations, and neural-grade systems.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary">
            EXPLORE SYSTEMS <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="outline">
            <Terminal className="w-4 h-4" /> ACCESS TERMINAL
          </Button>
        </div>
      </div>
    </section>
  );
}
