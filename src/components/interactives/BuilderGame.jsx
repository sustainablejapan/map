import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const BuilderGame = ({ title, options, outcomeLabel }) => {
  if (!options) return null;
  
  const [selected, setSelected] = useState([]);

  const toggleOption = (opt) => {
    if (selected.find(s => s.id === opt.id)) {
      setSelected(selected.filter(s => s.id !== opt.id));
    } else {
      if (selected.length < 3) setSelected([...selected, opt]); 
    }
  };

  const score = selected.reduce((acc, curr) => acc + (curr.impact || 0), 0);
  const progress = Math.min(100, Math.max(0, score));

  return (
    <div className="w-full h-full bg-white flex flex-col p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs lg:text-sm border-l-4 border-[#D7263D] pl-3">{title}</h3>
        <button onClick={() => setSelected([])} className="text-slate-400 hover:text-[#D7263D] transition-colors"><RotateCcw size={18}/></button>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-3 mb-6 overflow-y-auto">
        {options.map((opt) => {
          const isSelected = selected.find(s => s.id === opt.id);
          return (
            <button
              key={opt.id}
              onClick={() => toggleOption(opt)}
              className={`p-4 border-2 text-left transition-all ${isSelected ? 'border-[#D7263D] bg-slate-900 text-white shadow-[4px_4px_0px_0px_rgba(215,38,61,1)]' : 'border-slate-200 bg-white hover:border-slate-400'}`}
            >
              <div className="text-2xl lg:text-3xl mb-3">{opt.icon}</div>
              <div className={`text-[10px] lg:text-xs font-bold uppercase tracking-widest ${isSelected ? 'text-white' : 'text-slate-600'}`}>{opt.label}</div>
            </button>
          )
        })}
      </div>

      <div className="bg-slate-50 border border-slate-200 p-5">
        <div className="flex justify-between text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
          <span>{outcomeLabel}</span>
          <span className={progress > 60 ? 'text-[#D7263D]' : ''}>{progress}%</span>
        </div>
        {/* Sharp progress bar */}
        <div className="h-2 w-full bg-slate-200 overflow-hidden">
          <div className="h-full bg-[#D7263D] transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default BuilderGame;