import React, { useState } from 'react';

const PolicyGraphSim = ({ title, options }) => {
  const [selected, setSelected] = useState([]);

  const toggleOption = (opt) => {
    if (selected.find(s => s.id === opt.id)) {
      setSelected(selected.filter(s => s.id !== opt.id));
    } else if (selected.length < 3) {
      setSelected([...selected, opt]);
    }
  };

  const metrics = {
    emissions: Math.max(0, 100 - selected.reduce((acc, curr) => acc + curr.emissions, 0)),
    jobs: Math.min(100, 40 + selected.reduce((acc, curr) => acc + curr.jobs, 0)),
    equity: Math.min(100, 30 + selected.reduce((acc, curr) => acc + curr.equity, 0))
  };

  return (
    <div className="w-full h-full bg-slate-900 text-white p-6 lg:p-8 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs lg:text-sm font-bold uppercase tracking-widest text-[#D7263D]">{title}</h3>
        <span className="text-[10px] uppercase tracking-widest text-slate-500">Pick up to 3</span>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {options.map((opt) => {
            const isActive = selected.find(s => s.id === opt.id);
            return (
                <button 
                    key={opt.id} onClick={() => toggleOption(opt)}
                    className={`text-left p-4 text-xs font-bold uppercase tracking-wider transition-all border ${isActive ? 'bg-[#D7263D] border-[#D7263D] text-white shadow-[0_0_15px_rgba(215,38,61,0.4)]' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'}`}
                >
                    {opt.label}
                </button>
            )
        })}
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6 bg-slate-950 p-6 border-l-2 border-slate-700">
        <GraphBar label="Carbon Emissions" value={metrics.emissions} color="bg-[#D7263D]" inverse />
        <GraphBar label="Job Creation" value={metrics.jobs} color="bg-emerald-500" />
        <GraphBar label="Social Equity" value={metrics.equity} color="bg-blue-500" />
      </div>
    </div>
  );
};

const GraphBar = ({ label, value, color, inverse }) => (
    <div>
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
            <span>{label}</span>
            <span className={inverse && value < 40 ? 'text-emerald-400' : (!inverse && value > 60 ? 'text-emerald-400' : '')}>
                {inverse ? (value < 40 ? 'LOW' : 'HIGH') : (value > 60 ? 'HIGH' : 'LOW')}
            </span>
        </div>
        <div className="w-full h-2 bg-slate-800 overflow-hidden">
            <div className={`h-full ${color} transition-all duration-700 ease-out`} style={{ width: `${value}%` }} />
        </div>
    </div>
);

export default PolicyGraphSim;