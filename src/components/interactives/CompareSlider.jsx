import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

const CompareSlider = ({ leftImage, rightImage, leftLabel, rightLabel }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="w-full h-full relative overflow-hidden select-none group bg-slate-900">
      <img src={rightImage} alt={rightLabel} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute top-6 right-6 bg-white text-slate-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-lg z-10">{rightLabel}</div>

      <div 
        className="absolute inset-0 w-full h-full overflow-hidden border-r-4 border-[#D7263D]"
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={leftImage} alt={leftLabel} className="absolute inset-0 w-full h-full object-cover max-w-none" style={{ width: '100vw' }} />
        <div className="absolute top-6 left-6 bg-slate-900 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-lg z-10">{leftLabel}</div>
      </div>

      <input
        type="range" min="0" max="100" value={sliderPosition}
        onChange={(e) => setSliderPosition(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
      
      <div 
        className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-[#D7263D] text-white rounded-full shadow-[0_0_20px_rgba(215,38,61,0.6)] flex items-center justify-center pointer-events-none z-10 transition-transform group-hover:scale-110"
        style={{ left: `calc(${sliderPosition}% - 24px)` }}
      >
        <MoveHorizontal size={24}/>
      </div>
    </div>
  );
};

export default CompareSlider;