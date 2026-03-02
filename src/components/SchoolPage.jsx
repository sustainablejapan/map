import React, { useEffect, useRef } from 'react';
// REMOVE: import { useParams } from 'react-router-dom'; 
import { ChevronLeft, Globe, ArrowDown, ExternalLink } from 'lucide-react';
import { SCHOOL_PAGES } from '../data/masterData'; 
import logoBlank from '../assets/logo.png'; 

const SchoolPage = ({ onBack, onNavigate }) => {
  // MANUALLY GET ID FROM URL
  const id = window.location.pathname.split('/school/')[1];
  
  const data = SCHOOL_PAGES[id];
  const mainRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBack = () => {
    sessionStorage.setItem('uor_return_flag', 'true');
    onBack();
  };

  if (!data) return <div className="p-10">School Not Found</div>;

  return (
    <div className="h-screen w-screen bg-white font-['Effra'] overflow-hidden">
      
      {/* --- SCHOOL NAVBAR --- */}
      <nav className="fixed top-0 inset-x-0 h-24 z-50 flex items-center justify-between px-4 lg:px-8 bg-gradient-to-b from-slate-900/90 to-transparent pointer-events-none">
        
        {/* LEFT: Back Button */}
<button 
    onClick={handleBack} 
    className="pointer-events-auto bg-slate-800 hover:bg-[#D7263D] backdrop-blur-md px-4 py-2 lg:px-6 lg:py-3 text-white font-bold uppercase tracking-widest text-[10px] lg:text-xs flex items-center gap-2 border border-slate-700 hover:border-[#D7263D] transition-all shadow-lg"
>
    <ChevronLeft size={16}/> <span className="hidden sm:inline">Timeline</span>
</button>

        {/* RIGHT: School Logo Lockup */}
        <div className="flex items-center gap-3 lg:gap-4 pointer-events-auto">
            {/* School Name (Right Aligned) */}
            <div className="flex flex-col text-right">
                <span className="text-[10px] lg:text-xs font-bold uppercase tracking-widest text-white/60">University of Reading</span>
                <span className="text-sm lg:text-lg font-black uppercase tracking-tight text-white leading-none max-w-[200px] lg:max-w-md truncate">
                    {data.title}
                </span>
            </div>
            
            {/* Shield Logo */}
            <img 
                src={logoBlank} 
                alt="University Shield" 
                className="h-10 lg:h-12 w-auto object-contain drop-shadow-md brightness-0 invert opacity-90"
            />
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main ref={mainRef} className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        
        {/* 1. HERO SECTION */}
        <section className="h-screen w-full snap-start relative flex flex-col justify-center items-center text-center px-6 overflow-hidden">
            <div className="absolute inset-0">
                <img src={data.heroImage} alt={data.title} className="w-full h-full object-cover" />
                <div className={`absolute inset-0 opacity-90 ${data.color}`}></div>
            </div>
            
            <div className="relative z-10 max-w-5xl space-y-6 lg:space-y-8 animate-in slide-in-from-bottom duration-700">
                <div className="inline-block border-2 border-white/30 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white/80 mb-4">
                    Est. {data.timeline[0].year}
                </div>
                <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight drop-shadow-lg">
                    {data.title}
                </h1>
                <p className="text-lg md:text-2xl lg:text-3xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                    {data.tagline}
                </p>
            </div>
            
            <div className="absolute bottom-12 text-white/70 animate-bounce">
                <ArrowDown size={32} className="lg:w-10 lg:h-10"/>
            </div>
        </section>

        {/* 2. TIMELINE SECTIONS */}
        {data.timeline.map((item, idx) => (
            <section key={idx} className={`h-screen w-full snap-start flex flex-col lg:flex-row items-center justify-center p-6 lg:px-24 relative overflow-hidden ${item.bg}`}>
                
                {/* Background Year Number */}
                <div className="hidden lg:block absolute top-20 left-10 lg:left-40 text-[20vw] font-black leading-none opacity-5 pointer-events-none text-slate-900 select-none">
                    {item.year}
                </div>

                <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-8 lg:gap-24 h-full items-center relative z-10 py-16 lg:py-0">
                    {/* Text Content */}
                    <div className="space-y-6 lg:space-y-8 order-1">
                        <div className="flex items-center gap-4">
                            <span className="text-xl lg:text-2xl font-black px-4 py-2 bg-[#D7263D] text-white inline-block shadow-lg" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}>
                                {item.year}
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">{item.title}</h2>
                        <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed">{item.desc}</p>
                    </div>

                    {/* Interactive/Image Area */}
                    <div className="lg:h-[60vh] w-full flex items-center justify-center order-2">
                        {item.component ? (
                            <div className="w-full h-full lg:max-h-[500px] border border-slate-200 bg-slate-50 relative overflow-hidden shadow-sm">
                                {item.component}
                            </div>
                        ) : (
                            <div className="w-full aspect-square max-w-sm bg-white border-4 border-slate-100 flex flex-col items-center justify-center gap-6 p-10 shadow-sm group hover:border-[#D7263D] transition-colors">
                                <div className="text-slate-300 transform scale-150 group-hover:text-[#D7263D] transition-colors duration-500">
                                    {React.cloneElement(item.icon, { size: 80, strokeWidth: 1 })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        ))}

        {/* 3. VISION & LINKS */}
        <section className={`h-screen w-full snap-start relative flex flex-col justify-center items-center text-center px-6 ${data.color}`}>
            <div className="max-w-4xl relative z-10 text-white space-y-12">
                <Globe className="w-24 h-24 mx-auto opacity-50" />
                
                <div className="space-y-6">
                    <h2 className="text-5xl md:text-7xl font-black">Vision 2035</h2>
                    <p className="text-xl md:text-3xl font-light leading-relaxed max-w-3xl mx-auto border-l-4 border-white/30 pl-6">
                        "{data.futureVision}"
                    </p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                    {/* External Website Link */}
                    {data.website && (
                        <a 
                            href={data.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-transparent border-2 border-white text-white px-8 py-4 lg:px-10 lg:py-5 font-bold text-sm lg:text-lg uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center gap-3"
                            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                        >
                            Visit School Website <ExternalLink size={20}/>
                        </a>
                    )}

                    {/* Map Link */}
                    <button 
                        onClick={() => onNavigate('map')}
                        className="bg-white text-slate-900 px-8 py-4 lg:px-12 lg:py-5 font-bold text-sm lg:text-lg uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                    >
                        View Global Impact Map
                    </button>
                </div>
            </div>
        </section>

      </main>
    </div>
  );
};

export default SchoolPage;