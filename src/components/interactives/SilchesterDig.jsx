import React, { useState } from 'react';
import { Shovel, Eye } from 'lucide-react';

const SilchesterDig = () => {
  // 5x5 Grid of dirt
  const [dirtBlocks, setDirtBlocks] = useState(Array.from({ length: 25 }).map((_, i) => ({ id: i, dug: false })));
  const [foundItems, setFoundItems] = useState(0);

  const dig = (id) => {
    setDirtBlocks(prev => prev.map(block => {
        if (block.id === id && !block.dug) {
            // 20% chance to find an artefact
            if (Math.random() > 0.8) setFoundItems(f => f + 1);
            return { ...block, dug: true };
        }
        return block;
    }));
  };

  const progress = (dirtBlocks.filter(b => b.dug).length / 25) * 100;

  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col p-6 lg:p-8">
      <div className="flex justify-between items-end mb-6">
        <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D7263D] border-l-4 border-[#D7263D] pl-3 mb-1">Silchester Excavation</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Click dirt to excavate Calleva Atrebatum</p>
        </div>
        <div className="text-right">
            <span className="text-2xl font-black text-[#D7263D]">{foundItems}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">Artefacts</span>
        </div>
      </div>

      {/* The Dig Site */}
      <div className="flex-1 relative bg-slate-800 border-2 border-slate-700 overflow-hidden">
        {/* The Roman Mosaic (Background) */}
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 opacity-40">
            {Array.from({length: 25}).map((_, i) => (
                <div key={i} className={`border border-white/5 ${i % 2 === 0 ? 'bg-[#D7263D]/20' : 'bg-orange-500/20'}`} />
            ))}
        </div>
        
        {/* The Dirt (Foreground) */}
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-0.5">
            {dirtBlocks.map(block => (
                <button 
                    key={block.id}
                    onClick={() => dig(block.id)}
                    className={`transition-all duration-500 w-full h-full ${block.dug ? 'bg-transparent cursor-default scale-90 opacity-0' : 'bg-[#5c4033] hover:bg-[#7b5c4d] border-t-2 border-[#7b5c4d] cursor-pointer'}`}
                />
            ))}
        </div>

        {progress === 100 && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center animate-in fade-in">
                <Eye className="text-[#D7263D] mb-4" size={32}/>
                <h4 className="font-black text-2xl mb-2">Foundation Revealed</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 leading-relaxed">
                    By removing the topsoil, you've uncovered the structural grid of a 2,000-year-old Roman bathhouse, mirroring decades of Reading's archaeological mapping.
                </p>
            </div>
        )}
      </div>
    </div>
  );
};
export default SilchesterDig;