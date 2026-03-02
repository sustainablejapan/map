import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SimpleSlideshow = ({ images }) => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <div className="w-full h-full relative group overflow-hidden bg-slate-900">
      <img 
        key={current}
        src={images[current].url} 
        alt="Slide" 
        className="w-full h-full object-cover opacity-90 animate-in fade-in duration-500"
      />
      
      {/* Sharp Caption Overlay */}
      <div className="absolute bottom-0 inset-x-0 bg-slate-900/90 p-4 lg:p-6 border-t border-white/10 flex justify-between items-end backdrop-blur-md">
        <div className="border-l-4 border-[#D7263D] pl-4">
            <p className="text-[#D7263D] text-[10px] font-bold uppercase tracking-widest mb-1">Archive Gallery</p>
            <p className="text-white text-sm lg:text-base font-bold tracking-wide">{images[current].caption}</p>
        </div>
        <div className="text-white/50 text-xs font-bold tracking-widest">
            {current + 1} / {images.length}
        </div>
      </div>

      {/* Controls */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-[#D7263D] text-white p-3 backdrop-blur-md transition-colors opacity-0 group-hover:opacity-100 border border-white/20 hover:border-[#D7263D]">
        <ChevronLeft size={24}/>
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-[#D7263D] text-white p-3 backdrop-blur-md transition-colors opacity-0 group-hover:opacity-100 border border-white/20 hover:border-[#D7263D]">
        <ChevronRight size={24}/>
      </button>
    </div>
  );
};

export default SimpleSlideshow;