import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-12 px-6 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-white/[0.02] blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-center gap-3 text-zinc-500 text-xs font-mono uppercase tracking-[0.3em] mb-2">
          <span className="w-8 h-[1px] bg-zinc-700"></span>
          <span>Streetwear Collective</span>
          <span className="w-8 h-[1px] bg-zinc-700"></span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase font-sans drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          Riots <span className="text-zinc-600">&</span> Rumors
        </h1>
        
        <p className="text-zinc-400 max-w-lg mx-auto font-light tracking-wide text-sm md:text-base">
          High quality, unique, tattoo inspired art and clothing. <br/>
          <span className="text-zinc-500 mt-2 block font-mono text-xs">Forged in Ink. Animated by AI.</span>
        </p>
      </div>

      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-md text-xs font-medium text-zinc-400">
        <Sparkles className="w-3 h-3 text-yellow-500" />
        <span>Powered by Gemini Veo 3.1</span>
      </div>
    </header>
  );
};

export default Header;
