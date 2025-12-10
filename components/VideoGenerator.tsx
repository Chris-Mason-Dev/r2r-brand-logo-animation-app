import React, { useState, useRef } from 'react';
import { AspectRatio, VideoState } from '../types';
import { generateVeoVideo } from '../services/geminiService';
import { Upload, Film, Loader2, AlertCircle, Play, Download, X, Droplets, Zap, CloudFog, Waves } from 'lucide-react';

const STYLE_PRESETS = [
  {
    id: 'ink',
    name: 'Ink Bleed',
    icon: <Droplets className="w-4 h-4" />,
    prompt: "Cinematic macro shot, black ink bleeding into textured paper, tattoo art style, organic spreading, dark gritty atmosphere, high contrast, 4k."
  },
  {
    id: 'riot',
    name: 'Riot Noise',
    icon: <Zap className="w-4 h-4" />,
    prompt: "Fast paced glitch art animation, neon colors flashing, chromatic aberration, digital noise, cyberpunk streetwear aesthetic, energetic, distorted VHS effect."
  },
  {
    id: 'rumor',
    name: 'Rumor Haze',
    icon: <CloudFog className="w-4 h-4" />,
    prompt: "Slow motion thick smoke billowing around the subject, volumetric god rays, mysterious noir atmosphere, cinematic reveal, dark background, elegant."
  },
  {
    id: 'metal',
    name: 'Liquid Metal',
    icon: <Waves className="w-4 h-4" />,
    prompt: "Molten liquid metal flowing, chrome reflections, fluid simulation, futuristic 3D render, high fashion streetwear, glossy, silver and black."
  }
];

const VideoGenerator: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Initialize with the first preset
  const [activeStyle, setActiveStyle] = useState<string>(STYLE_PRESETS[0].id);
  const [prompt, setPrompt] = useState<string>(STYLE_PRESETS[0].prompt);
  
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.LANDSCAPE);
  
  const [videoState, setVideoState] = useState<VideoState>({
    isLoading: false,
    videoUrl: null,
    error: null,
    statusMessage: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      
      // Reset video state on new file
      setVideoState({
        isLoading: false,
        videoUrl: null,
        error: null,
        statusMessage: '',
      });
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreviewUrl(null);
    setVideoState({ isLoading: false, videoUrl: null, error: null, statusMessage: '' });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStyleSelect = (styleId: string) => {
    const style = STYLE_PRESETS.find(s => s.id === styleId);
    if (style) {
      setActiveStyle(style.id);
      setPrompt(style.prompt);
    }
  };

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPrompt(e.target.value);
    setActiveStyle(''); // Clear active style if user manually edits
  };

  const handleGenerate = async () => {
    if (!file || !previewUrl) return;

    setVideoState({
      isLoading: true,
      videoUrl: null,
      error: null,
      statusMessage: 'Initializing...',
    });

    try {
      // Extract base64 data (remove "data:image/png;base64," prefix)
      const base64Data = previewUrl.split(',')[1];
      const mimeType = file.type;

      const videoUrl = await generateVeoVideo(
        {
          imageBase64: base64Data,
          mimeType,
          prompt,
          aspectRatio,
        },
        (status) => setVideoState(prev => ({ ...prev, statusMessage: status }))
      );

      setVideoState({
        isLoading: false,
        videoUrl,
        error: null,
        statusMessage: 'Complete!',
      });
    } catch (err: any) {
      setVideoState({
        isLoading: false,
        videoUrl: null,
        error: err.message || "An unexpected error occurred",
        statusMessage: '',
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Column: Controls */}
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white tracking-wider uppercase font-sans">
              1. Upload Art
            </h2>
            <p className="text-zinc-400 text-sm">Select your logo or tattoo design.</p>
            
            {!previewUrl ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-zinc-700 hover:border-zinc-500 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer transition-colors h-48 bg-zinc-950/50"
              >
                <Upload className="w-10 h-10 text-zinc-500 mb-3" />
                <span className="text-zinc-400 font-medium">Click to upload image</span>
                <span className="text-zinc-600 text-xs mt-1">PNG, JPG up to 10MB</span>
              </div>
            ) : (
              <div className="relative group rounded-lg overflow-hidden border border-zinc-700 h-48 bg-black flex items-center justify-center">
                <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain opacity-80" />
                <button 
                  onClick={clearFile}
                  className="absolute top-2 right-2 bg-black/70 p-2 rounded-full text-white hover:bg-red-900/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white tracking-wider uppercase font-sans">
              2. Configure
            </h2>
            
            {/* Animation Styles */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Animation Style</label>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_PRESETS.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => handleStyleSelect(style.id)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all flex items-center gap-3 text-left ${
                      activeStyle === style.id
                        ? 'bg-zinc-100 text-black border-white ring-1 ring-white'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-zinc-200'
                    }`}
                  >
                    <div className={activeStyle === style.id ? 'text-black' : 'text-zinc-500'}>
                      {style.icon}
                    </div>
                    <span>{style.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Prompt Detail</label>
              <textarea
                value={prompt}
                onChange={handlePromptChange}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-300 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-xs leading-relaxed h-20 resize-none font-mono"
                placeholder="Describe how the logo should animate..."
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Aspect Ratio</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAspectRatio(AspectRatio.LANDSCAPE)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                    aspectRatio === AspectRatio.LANDSCAPE
                      ? 'bg-zinc-100 text-black border-white'
                      : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  <div className="w-4 h-2.5 border-2 border-current rounded-sm"></div>
                  16:9 Landscape
                </button>
                <button
                  onClick={() => setAspectRatio(AspectRatio.PORTRAIT)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                    aspectRatio === AspectRatio.PORTRAIT
                      ? 'bg-zinc-100 text-black border-white'
                      : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  <div className="w-2.5 h-4 border-2 border-current rounded-sm"></div>
                  9:16 Portrait
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!file || videoState.isLoading}
            className={`w-full py-4 rounded-lg font-bold text-lg uppercase tracking-widest transition-all transform flex items-center justify-center gap-3 ${
              !file || videoState.isLoading
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.1)]'
            }`}
          >
            {videoState.isLoading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Processing
              </>
            ) : (
              <>
                <Film className="w-6 h-6" />
                Generate Animation
              </>
            )}
          </button>
          
          {videoState.isLoading && (
            <div className="text-center text-zinc-400 text-sm animate-pulse">
              {videoState.statusMessage}
            </div>
          )}
          
          {videoState.error && (
            <div className="bg-red-950/30 border border-red-900/50 rounded-lg p-4 flex items-start gap-3 text-red-200 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p>{videoState.error}</p>
            </div>
          )}
        </div>

        {/* Right Column: Result */}
        <div className="flex-1">
          <h2 className="text-xl font-bold text-white tracking-wider uppercase font-sans mb-4 md:mb-6">
            3. Result
          </h2>
          
          <div className="relative w-full aspect-video bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex items-center justify-center shadow-inner group">
            {videoState.videoUrl ? (
              <div className="relative w-full h-full">
                <video 
                  src={videoState.videoUrl} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="text-center p-8 space-y-4 opacity-50">
                <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mx-auto border border-zinc-800">
                  <Play className="w-8 h-8 text-zinc-600 pl-1" />
                </div>
                <p className="text-zinc-500 text-sm font-medium">
                  Your generated animation will appear here.
                </p>
              </div>
            )}
          </div>

          {videoState.videoUrl && (
             <a
              href={videoState.videoUrl}
              download="riots-rumors-animation.mp4"
              className="mt-4 w-full flex items-center justify-center gap-2 py-3 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white rounded-lg transition-all text-sm font-medium uppercase tracking-wide bg-zinc-900"
            >
              <Download className="w-4 h-4" />
              Download Video
            </a>
          )}
          
          {/* Aesthetic Decor */}
          <div className="mt-8 pt-8 border-t border-zinc-800/50">
             <div className="flex justify-between items-center text-zinc-600 text-[10px] uppercase tracking-[0.2em]">
                <span>Est. 2025</span>
                <span>Veo Powered</span>
                <span>R&R Studios</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;
