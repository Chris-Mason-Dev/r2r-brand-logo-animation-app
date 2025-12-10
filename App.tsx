import React from 'react';
import Header from './components/Header';
import VideoGenerator from './components/VideoGenerator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-white selection:text-black">
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[5] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      <div className="relative z-10 container mx-auto pb-20">
        <Header />
        
        <main className="px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
              <span className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Generator Tool</span>
              <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
            </div>
            
            <VideoGenerator />
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-6 rounded-lg border border-zinc-900 bg-zinc-900/20">
                <h3 className="text-white font-bold uppercase tracking-wider mb-2">Upload</h3>
                <p className="text-zinc-500 text-sm">Start with your high-res logo or tattoo design file.</p>
              </div>
              <div className="p-6 rounded-lg border border-zinc-900 bg-zinc-900/20">
                <h3 className="text-white font-bold uppercase tracking-wider mb-2">Transform</h3>
                <p className="text-zinc-500 text-sm">Veo AI interprets your style and brings the ink to life.</p>
              </div>
              <div className="p-6 rounded-lg border border-zinc-900 bg-zinc-900/20">
                <h3 className="text-white font-bold uppercase tracking-wider mb-2">Deploy</h3>
                <p className="text-zinc-500 text-sm">Use your animated asset on social media or website intros.</p>
              </div>
            </div>
          </div>
        </main>

        <footer className="text-center text-zinc-700 text-xs py-10 uppercase tracking-widest border-t border-zinc-900 mt-10">
          &copy; 2025 Riots & Rumors. All Rights Reserved.
        </footer>
      </div>
    </div>
  );
};

export default App;
