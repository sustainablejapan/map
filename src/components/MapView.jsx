import React from 'react';
import { ChevronLeft, MapPin, Globe } from 'lucide-react';

const MapView = ({ onBack }) => {
  return (
    <div className="h-screen w-screen bg-slate-900 text-white relative flex flex-col overflow-hidden animate-in zoom-in duration-300">
      
      {/* 1. Header Overlay */}
      <div className="absolute top-0 inset-x-0 p-6 z-20 flex justify-between items-start pointer-events-none">
        <button 
            onClick={onBack} 
            className="pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 font-bold text-sm transition-all border border-white/10"
        >
            <ChevronLeft size={16}/> Back to Timeline
        </button>
        
        <div className="bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-right">
            <h1 className="text-xl font-black font-['Effra']">Global Impact</h1>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">30+ Countries • 6 Continents</p>
        </div>
      </div>

      {/* 2. Map Visual (Stylized Placeholder) */}
      <div className="flex-1 relative bg-slate-800 flex items-center justify-center">
        {/* Abstract Grid Background */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:40px_40px]"></div>
        
        {/* World Map Silhouette (SVG or Image) */}
        <div className="opacity-10 scale-150">
             <Globe size={400} />
        </div>

        {/* Floating Pins (Animation) */}
        <div className="absolute inset-0">
            {/* Example Pins */}
            <div className="absolute top-[30%] left-[25%] animate-bounce delay-100 group cursor-pointer">
                <MapPin className="text-[#D7263D] fill-[#D7263D]" size={32} />
                <div className="absolute top-full mt-2 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Reading USA</div>
            </div>
            <div className="absolute top-[45%] right-[20%] animate-bounce delay-700 group cursor-pointer">
                <MapPin className="text-[#D7263D] fill-[#D7263D]" size={32} />
                <div className="absolute top-full mt-2 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Reading Malaysia</div>
            </div>
             <div className="absolute top-[35%] right-[45%] animate-bounce delay-300 group cursor-pointer">
                <MapPin className="text-[#D7263D] fill-[#D7263D]" size={32} />
                <div className="absolute top-full mt-2 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Henley South Africa</div>
            </div>
        </div>

        {/* Center Content */}
        <div className="relative z-10 text-center max-w-md">
            <h2 className="text-3xl font-bold mb-4">Interactive Map Module</h2>
            <p className="text-slate-400 mb-8">
                This component is ready for Google Maps or Mapbox integration. 
                Currently visualizing global partnerships in Malaysia, South Africa, and the USA.
            </p>
            <button className="bg-[#D7263D] text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-red-900/40 hover:scale-105 transition-transform">
                Load Full Map Data
            </button>
        </div>
      </div>
    </div>
  );
};

export default MapView;