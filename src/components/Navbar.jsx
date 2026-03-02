import React from 'react';
import { Globe } from 'lucide-react';
import logoBlank from '../assets/no-date-logo.png'; 
import logo100 from '../assets/100logo.png'; 
import logoStandard from '../assets/logo.png';

const Navbar = ({ activeYear, onMapClick, isHero }) => {
  return (
    <nav className={`fixed top-0 inset-x-0 h-24 z-50 flex items-center justify-between px-4 lg:px-8 transition-all duration-500 pointer-events-none ${isHero ? 'bg-transparent' : 'bg-white/90 backdrop-blur-sm border-b border-slate-200'}`}>
      
      {/* LEFT: Dynamic Date Logo */}
      <div className="relative h-10 lg:h-12 w-40 md:w-48 flex items-center pointer-events-auto">
        
        {/* --- STANDARD LOGO --- */}
        {/* Displays on Mobile ALWAYS. Displays on Desktop ONLY when at the top (isHero) */}
        <img 
            src={logoStandard} 
            alt="University of Reading" 
            className={`h-full w-auto object-contain drop-shadow-md transition-all duration-500 ${isHero ? 'brightness-0 invert' : ''} ${!isHero ? 'md:hidden' : 'block'}`}
        />

        {/* --- BLANK LOGO --- */}
        {/* Hidden on Mobile. Displays on Desktop ONLY when user scrolls down (!isHero) */}
        <img 
            src={logoBlank} 
            alt="Shield" 
            className={`hidden h-full w-auto object-contain drop-shadow-md transition-all duration-500 ${!isHero ? 'md:block' : ''}`}
        />
        
{/* TEXT CONTAINER (Desktop Only & Scrolled Only) */}
        {!isHero && (
            <div className="hidden md:flex absolute left-[5.2rem] top-0 bottom-[14px] flex-col justify-center text-left animate-in fade-in duration-500">
              
              {/* Top Number: 1926 */}
              {/* Changed from text-lg to text-xl */}
              <div className="font-bold text-xl leading-none tracking-tighter px-1 text-slate-900">
                1926
              </div>
              
              {/* Bottom Number: Active Year */}
              {/* Changed from text-lg to text-xl */}
              <div className="font-bold text-xl leading-none -mt-1 tracking-tighter px-1 text-[#D7263D]">
                {activeYear}
              </div>
            </div>
        )}
      </div>

      {/* CENTER: 100 Logo (Desktop Only) */}
      <div className={`pointer-events-auto absolute left-1/2 top-4 -translate-x-1/2 hidden md:block transition-opacity duration-500 ${isHero ? 'opacity-0' : 'opacity-100'}`}>
        <img 
            src={logo100} 
            alt="100 Years" 
            className="h-16 w-auto drop-shadow-2xl hover:scale-105 transition-transform cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </div>

      {/* RIGHT: Global Map Button */}
      <button 
        onClick={onMapClick} 
        className={`pointer-events-auto flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-3 font-bold text-xs lg:text-sm uppercase tracking-widest shadow-sm transition-all border ${isHero ? 'bg-transparent text-white border-white hover:bg-white hover:text-slate-900' : 'bg-[#D7263D] text-white border-[#D7263D] hover:bg-red-700'}`}
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      >
        <Globe size={16} />
        <span className="hidden sm:inline">Global Map</span>
      </button>
    </nav>
  );
};

export default Navbar;