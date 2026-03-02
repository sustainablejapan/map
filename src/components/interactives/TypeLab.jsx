import React, { useState } from 'react';
import { Type, Settings2 } from 'lucide-react';

const TypeLab = () => {
  const [text, setText] = useState("University of Reading");
  const [fontStyle, setFontStyle] = useState("serif");
  const [tracking, setTracking] = useState(2);
  const [weight, setWeight] = useState(400);

  const fonts = [
    { id: 'serif', name: 'Academic Serif', css: 'font-serif' },
    { id: 'sans', name: 'Wayfinding Sans', css: 'font-sans' },
    { id: 'mono', name: 'Code Mono', css: 'font-mono' }
  ];

  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
        <Type className="text-[#D7263D]" size={24} />
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#D7263D]">Typography Playground</h3>
      </div>

      <div className="flex-1 flex items-center justify-center bg-white p-8 overflow-hidden relative border-2 border-slate-700">
        <div className="absolute top-4 left-4 text-slate-400 text-[10px] uppercase font-bold tracking-widest">Preview</div>
        <p 
            className={`text-slate-900 text-3xl md:text-5xl text-center break-words w-full ${fonts.find(f => f.id === fontStyle).css}`}
            style={{ letterSpacing: `${tracking}px`, fontWeight: weight }}
        >
            {text || "Type something..."}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Your Text</label>
            <input 
                type="text" value={text} onChange={(e) => setText(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 text-white p-3 text-sm focus:outline-none focus:border-[#D7263D] transition-colors"
                placeholder="Type here..."
            />
        </div>
        <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Typeface (Inspired by Alumni)</label>
            <div className="grid grid-cols-3 gap-2">
                {fonts.map(f => (
                    <button 
                        key={f.id} onClick={() => setFontStyle(f.id)}
                        className={`py-2 text-[10px] font-bold uppercase tracking-wider border ${fontStyle === f.id ? 'bg-[#D7263D] border-[#D7263D]' : 'bg-slate-800 border-slate-600 hover:border-slate-400'}`}
                    >
                        {f.name}
                    </button>
                ))}
            </div>
        </div>
        <div className="md:col-span-2 flex gap-6">
            <div className="flex-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 flex justify-between">
                    <span>Letter Spacing</span><span>{tracking}px</span>
                </label>
                <input type="range" min="-2" max="10" value={tracking} onChange={(e) => setTracking(e.target.value)} className="w-full accent-[#D7263D]"/>
            </div>
            <div className="flex-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 flex justify-between">
                    <span>Weight</span><span>{weight}</span>
                </label>
                <input type="range" min="100" max="900" step="100" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full accent-[#D7263D]"/>
            </div>
        </div>
      </div>
    </div>
  );
};
export default TypeLab;