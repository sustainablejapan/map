import React from 'react';
import { Play } from 'lucide-react';

const VideoPlayer = ({ thumbnail, videoUrl, caption }) => {
  return (
    <div className="w-full h-full relative group bg-slate-900 cursor-pointer overflow-hidden">
      <img src={thumbnail} alt="Video Thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-[#D7263D]/90 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(215,38,61,0.4)]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}>
            <Play fill="white" className="text-white ml-2" size={36}/>
        </div>
      </div>

      <div className="absolute top-6 left-6">
        <span className="bg-white text-slate-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-sm">Watch Video</span>
      </div>
      
      <div className="absolute bottom-6 left-6 right-6 border-l-4 border-[#D7263D] pl-4">
        <p className="text-white text-lg lg:text-xl font-black tracking-tight drop-shadow-md">{caption}</p>
      </div>
    </div>
  );
};

export default VideoPlayer;