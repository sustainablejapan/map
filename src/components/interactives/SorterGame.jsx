import React, { useState } from 'react';

const SorterGame = ({ question, items }) => {
  if (!items || items.length === 0) return null;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const currentItem = items[currentIndex];

  const handleGuess = (guess) => {
    const isCorrect = guess === currentItem.correctCategory;
    setFeedback(isCorrect ? "CORRECT" : "TRY AGAIN");
    
    if (isCorrect) {
      setTimeout(() => {
        setFeedback(null);
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }, 800);
    }
  };

  return (
    <div className="w-full h-full bg-slate-900 text-white flex flex-col items-center justify-center p-8 text-center border-b-4 border-[#D7263D]">
      <h3 className="text-[10px] lg:text-xs font-bold uppercase tracking-widest text-[#D7263D] mb-8">{question}</h3>
      
      <div className="text-5xl lg:text-6xl font-black mb-12 h-24 flex items-center justify-center drop-shadow-lg">
        {currentItem.label}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {currentItem.options.map(opt => (
          <button 
            key={opt}
            onClick={() => handleGuess(opt)}
            className="border-2 border-white/20 bg-white/5 hover:bg-white hover:text-slate-900 py-4 font-bold uppercase tracking-widest text-xs transition-all"
          >
            {opt}
          </button>
        ))}
      </div>

      <div className={`mt-8 h-6 text-[10px] font-bold uppercase tracking-[0.3em] ${feedback === 'CORRECT' ? 'text-emerald-400' : 'text-[#D7263D]'}`}>
        {feedback}
      </div>
    </div>
  );
};

export default SorterGame;