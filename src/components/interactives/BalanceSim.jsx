import React, { useState } from 'react';

const BalanceSim = ({ factors }) => {
  if (!factors || factors.length === 0) return null;

  const [values, setValues] = useState(factors.reduce((acc, f) => ({...acc, [f.key]: 50}), {}));

  const handleChange = (key, val) => {
    const diff = val - values[key];
    const others = Object.keys(values).filter(k => k !== key);
    const newValues = { ...values, [key]: parseInt(val) };
    
    if (others.length > 0) {
        others.forEach(k => {
        newValues[k] = Math.max(0, Math.min(100, values[k] - (diff / others.length)));
        });
    }
    setValues(newValues);
  };

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col justify-center p-8 gap-8 border-t-4 border-[#D7263D]">
      {factors.map((f) => (
        <div key={f.key}>
          <div className="flex justify-between text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-600 mb-3">
            <span>{f.label}</span>
            <span className="text-slate-900">{Math.round(values[f.key])}%</span>
          </div>
          <input 
            type="range" min="0" max="100" 
            value={values[f.key]} 
            onChange={(e) => handleChange(f.key, e.target.value)}
            className="w-full h-2 bg-slate-300 rounded-none appearance-none cursor-pointer accent-[#D7263D]"
          />
        </div>
      ))}
      <div className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-4">
        Every Action is a Trade-Off
      </div>
    </div>
  );
};

export default BalanceSim;