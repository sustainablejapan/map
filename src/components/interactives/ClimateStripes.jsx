import React, { useState } from 'react';
import { Download, Info } from 'lucide-react';

const ClimateStripes = () => {
  const [startYear, setStartYear] = useState(2018);
  const [endYear, setEndYear] = useState(2021);
  const [downloading, setDownloading] = useState(false);

  // Generate 100 procedural stripes (simulating 1926-2026 data)
  const stripes = Array.from({ length: 100 }).map((_, i) => {
    const year = 1926 + i;
    // Simple math to make it get redder over time, with some noise
    const heat = (i / 100) + (Math.random() * 0.4 - 0.2); 
    let color = '#08306b'; // Deep blue
    if (heat > 0.8) color = '#67000d'; // Deep red
    else if (heat > 0.6) color = '#cb181d'; // Red
    else if (heat > 0.4) color = '#fb6a4a'; // Light Red
    else if (heat > 0.3) color = '#fcae91'; // Pale Red
    else if (heat > 0.2) color = '#c6dbef'; // Pale Blue
    else if (heat > 0.1) color = '#4292c6'; // Blue
    return { year, color };
  });

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
        alert(`Your personalized stripes for ${startYear}-${endYear} have been saved!`);
        setDownloading(false);
    }, 1500);
  };

  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#D7263D] border-l-4 border-[#D7263D] pl-3">Your Climate Impact</h3>
        <Info className="text-slate-500" size={18} />
      </div>

      {/* The Stripes Graphic */}
      <div className="flex-1 w-full flex items-stretch border-2 border-white/20 mb-6 bg-slate-800">
        {stripes.map(stripe => {
            const isHighlight = stripe.year >= startYear && stripe.year <= endYear;
            return (
                <div 
                    key={stripe.year} 
                    className="flex-1 transition-opacity duration-300 relative group"
                    style={{ backgroundColor: stripe.color, opacity: isHighlight ? 1 : 0.2 }}
                >
                    {isHighlight && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black px-2 py-1 text-[8px] font-bold opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 pointer-events-none">
                            {stripe.year}
                        </div>
                    )}
                </div>
            );
        })}
      </div>

      {/* Controls */}
      <div className="bg-slate-800 border border-slate-700 p-4">
        <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-4 text-center">Highlight your years at Reading</p>
        <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
                <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Start Year</label>
                <input type="number" min="1926" max="2026" value={startYear} onChange={(e)=>setStartYear(e.target.value)} className="w-full bg-slate-900 border border-slate-600 p-2 text-sm text-white focus:outline-none focus:border-[#D7263D]"/>
            </div>
            <div className="flex-1 w-full">
                <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">End Year</label>
                <input type="number" min="1926" max="2026" value={endYear} onChange={(e)=>setEndYear(e.target.value)} className="w-full bg-slate-900 border border-slate-600 p-2 text-sm text-white focus:outline-none focus:border-[#D7263D]"/>
            </div>
            <button 
                onClick={handleDownload}
                className="bg-[#D7263D] text-white px-6 py-2 h-[42px] font-bold text-[10px] uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2 w-full md:w-auto"
            >
                {downloading ? "Generating..." : <><Download size={14}/> Download</>}
            </button>
        </div>
      </div>
    </div>
  );
};
export default ClimateStripes;