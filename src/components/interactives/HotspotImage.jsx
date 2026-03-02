import React, { useState } from 'react';
import { Info, X } from 'lucide-react';

const HotspotImage = ({ src, label, hotspots }) => {
  const [activeSpot, setActiveSpot] = useState(null);

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-900 group">
      <img src={src} alt={label} className="w-full h-full object-cover opacity-80" />
      <div className="absolute top-6 left-6 bg-white text-slate-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-lg z-10">{label}</div>

      {hotspots.map((spot, idx) => (
        <button 
            key={idx}
            className="absolute w-8 h-8 -ml-4 -mt-4 bg-[#D7263D] text-white flex items-center justify-center shadow-[0_0_15px_rgba(215,38,61,0.8)] hover:scale-125 transition-transform z-20 animate-pulse border-2 border-white"
            style={{ left: spot.x, top: spot.y }}
            onClick={() => setActiveSpot(spot)}
        >
            <Info size={16}/>
        </button>
      ))}

      {activeSpot && (
        <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm z-30 flex items-center justify-center p-6 animate-in fade-in duration-200">
            <div className="bg-white p-8 max-w-sm w-full relative shadow-2xl border-l-8 border-[#D7263D]">
                <button onClick={() => setActiveSpot(null)} className="absolute top-4 right-4 text-slate-400 hover:text-[#D7263D] transition-colors"><X size={24}/></button>
                <h4 className="font-black text-2xl text-slate-900 mb-3 tracking-tight">{activeSpot.title}</h4>
                <p className="text-slate-600 text-base leading-relaxed">{activeSpot.content}</p>
            </div>
        </div>
      )}
    </div>
  );
};

export default HotspotImage;