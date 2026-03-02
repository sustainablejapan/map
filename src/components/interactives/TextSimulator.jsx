import React, { useState } from 'react';

const TextSimulator = ({ text }) => {
  const [severity, setSeverity] = useState(0); 

  const blurAmount = (severity / 100) * 4; 

  return (
    <div className="w-full h-full bg-slate-50 p-8 flex flex-col justify-center gap-8 border border-slate-200">
      <div className="flex-1 overflow-hidden relative">
        <p 
            className="text-lg md:text-2xl text-slate-900 font-serif leading-relaxed transition-all duration-75"
            style={{ filter: `blur(${blurAmount}px)` }}
        >
            {text}
        </p>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent to-slate-50" />
      </div>

      <div className="bg-white p-6 border-t-4 border-[#D7263D] shadow-sm">
        <div className="flex justify-between text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
            <span>Clear Reading</span>
            <span className="text-[#D7263D]">Simulation Intensity</span>
            <span>Severe Impairment</span>
        </div>
        <input 
            type="range" min="0" max="100" value={severity} 
            onChange={(e) => setSeverity(e.target.value)}
            className="w-full h-2 bg-slate-200 rounded-none appearance-none cursor-pointer accent-[#D7263D]"
        />
      </div>
    </div>
  );
};

export default TextSimulator;