import React from 'react';

const ImageCard = ({ src, caption, credit }) => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-900 group">
      <img src={src} alt={caption} className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" />
      
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-6 pt-24">
        <div className="border-l-4 border-[#D7263D] pl-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <h4 className="text-white font-black text-xl lg:text-2xl leading-tight tracking-tight">{caption}</h4>
            {credit && <p className="text-[#D7263D] text-[10px] lg:text-xs mt-2 font-bold uppercase tracking-widest">{credit}</p>}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;