import React, { useState } from 'react';
import { Tractor, RefreshCw } from 'lucide-react';

const AgriSandbox = () => {
  const [grid, setGrid] = useState(Array(6).fill('empty'));
  const [stats, setStats] = useState({ yield: 20, bio: 20 });

  const TYPES = {
    empty: { icon: '', label: "Empty", bg: 'bg-slate-100' },
    wheat: { icon: '🌾', label: "Wheat", bg: 'bg-amber-100', yield: 25, bio: -5 },
    forest: { icon: '🌳', label: "Forest", bg: 'bg-emerald-100', yield: 0, bio: 30 },
    tech: { icon: '🤖', label: "AgriTech", bg: 'bg-blue-100', yield: 40, bio: -10 },
  };

  const cycle = (i) => {
    const keys = Object.keys(TYPES);
    const nextKey = keys[(keys.indexOf(grid[i]) + 1) % keys.length];
    const newGrid = [...grid];
    newGrid[i] = nextKey;
    setGrid(newGrid);
    
    // Stats logic
    let y = 0, b = 0;
    newGrid.forEach(k => { y += TYPES[k].yield || 0; b += TYPES[k].bio || 0; });
    setStats({ yield: Math.min(100, Math.max(0, y)), bio: Math.min(100, Math.max(0, b)) });
  };

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-[#D7263D] text-white">
        <h4 className="font-bold uppercase tracking-widest text-sm flex gap-2"><Tractor size={16}/> Farm 2035</h4>
        <button onClick={() => setGrid(Array(6).fill('empty'))}><RefreshCw size={16}/></button>
      </div>

      {/* Main Game Area - Full Height */}
      <div className="flex-1 grid grid-cols-3 gap-1 p-1 bg-slate-200">
        {grid.map((cell, i) => (
          <button 
            key={i} 
            onClick={() => cycle(i)}
            className={`relative flex flex-col items-center justify-center transition-colors ${TYPES[cell].bg} hover:brightness-95 active:scale-95`}
          >
            <span className="text-4xl lg:text-6xl">{TYPES[cell].icon}</span>
            <span className="text-[10px] font-bold uppercase mt-2 opacity-50">{TYPES[cell].label}</span>
          </button>
        ))}
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 text-center text-white">
        <div className="bg-amber-500 p-2">
            <div className="text-xs font-bold uppercase opacity-80">Yield</div>
            <div className="text-2xl font-black">{stats.yield}%</div>
        </div>
        <div className="bg-emerald-500 p-2">
            <div className="text-xs font-bold uppercase opacity-80">Nature</div>
            <div className="text-2xl font-black">{stats.bio}%</div>
        </div>
      </div>
    </div>
  );
};
export default AgriSandbox;