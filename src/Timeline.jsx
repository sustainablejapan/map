import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import { 
  ArrowRight, ArrowDown, Play, Pause, Volume2, VolumeX, 
  PartyPopper, X, ChevronRight, Award, ExternalLink, Globe, MapPin, Calendar 
} from 'lucide-react';
import { MASTER_DATA, SCHOOL_PAGES } from './data/masterData';
import vcVideo from './assets/video.mp4'; 
import logo100 from './assets/100logo.png'; 

// --- CONFETTI COMPONENT ---
const ConfettiBurst = ({ x, y }) => {
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    angle: Math.random() * 360,
    velocity: 8 + Math.random() * 12,
    color: ['#D7263D', '#FFD700', '#FFFFFF', '#38bdf8', '#a855f7'][Math.floor(Math.random() * 5)],
    size: Math.random() * 8 + 4
  }));

  return (
    <div className="fixed pointer-events-none z-[200]" style={{ left: x, top: y }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-out fade-out zoom-out duration-[1500ms] fill-mode-forwards"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            '--tw-translate-x': `${Math.cos(p.angle * (Math.PI / 180)) * p.velocity * 15}px`,
            '--tw-translate-y': `${Math.sin(p.angle * (Math.PI / 180)) * p.velocity * 15}px`,
            transform: `translate(var(--tw-translate-x), var(--tw-translate-y))`,
          }}
        />
      ))}
    </div>
  );
};

const Timeline = ({ onNavigate }) => {
  // State
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [activeYear, setActiveYear] = useState(1860);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [showSchoolMenu, setShowSchoolMenu] = useState(false);
  const [bursts, setBursts] = useState([]);

  const idleTimer = useRef(null);
  const videoRef = useRef(null);
  const mainRef = useRef(null);

  // --- 1. CONFETTI HANDLER ---
  const handleCelebrate = (e) => {
    const rect = e.target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Multiple bursts for "all over the page" feel
    [0, 100, 200].forEach((delay, i) => {
        setTimeout(() => {
            const offsetX = (Math.random() - 0.5) * 50;
            const offsetY = (Math.random() - 0.5) * 50;
            const newBurst = { id: Date.now() + i, x: centerX + offsetX, y: centerY + offsetY };
            setBursts(prev => [...prev, newBurst]);
            setTimeout(() => setBursts(prev => prev.filter(b => b.id !== newBurst.id)), 2000);
        }, delay);
    });
  };

  // --- 2. PRELOADER ---
  useEffect(() => {
    const returning = sessionStorage.getItem('uor_intro_seen');
    if (returning) {
      setLoadingProgress(100);
      setIsLoading(false);
      return;
    }
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            sessionStorage.setItem('uor_intro_seen', 'true');
          }, 500);
          return 100;
        }
        return prev + 2; 
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  // --- 3. HERO INTERACTION (Fades text after 5s) ---
  const handleHeroInteraction = () => {
    setIsIdle(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIsIdle(true), 5000);
  };

  useEffect(() => {
    handleHeroInteraction(); // Start timer on mount
    window.addEventListener('mousemove', handleHeroInteraction);
    window.addEventListener('touchstart', handleHeroInteraction);
    window.addEventListener('keydown', handleHeroInteraction);
    return () => {
      window.removeEventListener('mousemove', handleHeroInteraction);
      window.removeEventListener('touchstart', handleHeroInteraction);
      window.removeEventListener('keydown', handleHeroInteraction);
      clearTimeout(idleTimer.current);
    };
  }, []);

  // --- 4. SCROLL LOGIC ---
  const handleScroll = (e) => {
    const el = e.target;
    const scrollPos = el.scrollTop;
    const height = window.innerHeight;
    const totalHeight = el.scrollHeight - el.clientHeight;
    
    setScrollProgress(scrollPos / totalHeight);
    setShowSidebar(scrollPos > height * 0.2);

    const index = Math.round(scrollPos / height) - 1; 
    if (index >= 0 && MASTER_DATA[index]) {
      setActiveYear(MASTER_DATA[index].year);
    } else {
      setActiveYear(1860); 
    }
  };

  // --- 5. NAVIGATION HELPERS ---
  const handleStart = () => {
    const firstItem = document.getElementById('year-1860');
    if(firstItem) firstItem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGoToSchool = (id) => {
    if (mainRef.current) sessionStorage.setItem('uor_scroll_pos', mainRef.current.scrollTop);
    onNavigate(`/school/${id}`);
  };

  const scrollToSection = (year) => {
    const el = document.getElementById(`year-${year}`);
    if(el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isHeroMode = scrollProgress < 0.05;

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-900 font-['Effra']">
      
      {/* RENDER CONFETTI BURSTS */}
      {bursts.map(b => <ConfettiBurst key={b.id} x={b.x} y={b.y} />)}

      {/* LOADING SCREEN */}
      <div className={`fixed inset-0 z-[100] bg-[#D7263D] flex flex-col items-center justify-center text-white transition-transform duration-700 ease-in-out ${isLoading ? 'translate-y-0' : '-translate-y-full pointer-events-none'}`}>
         <div className="text-[20vw] font-black leading-none tracking-tighter animate-pulse">{loadingProgress}</div>
         <div className="text-xl font-bold uppercase tracking-widest mt-4">Years of Excellence</div>
      </div>

      <Navbar activeYear={activeYear} onMapClick={() => onNavigate('/map')} isHero={isHeroMode} />

      {/* SIDEBAR NAV (Clean Vertical Rail) */}
      <div className={`hidden lg:flex fixed left-8 top-32 bottom-12 z-40 flex-col items-center w-8 transition-all duration-500 ${showSidebar ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
         {/* The Vertical Line (Spine) */}
         <div className="absolute top-2 bottom-2 w-0.5 bg-slate-300/20 -z-10" />

         {/* Navigation Dots (Distributed Evenly) */}
         <div className="flex flex-col justify-between h-full w-full items-center">
            {MASTER_DATA.map((item) => {
                const isActive = activeYear === item.year;
                
                return (
                    <button 
                        key={item.year}
                        onClick={() => scrollToSection(item.year)}
                        className="group relative flex items-center justify-center w-4 h-4"
                    >
                        {/* The Dot */}
                        <div 
                            className={`rounded-none transition-all duration-300 border-2 
                            ${isActive 
                                ? 'w-4 h-4 bg-[#D7263D] border-white shadow-[0_0_10px_rgba(215,38,61,0.8)] scale-125 rotate-45' 
                                : 'w-2.5 h-2.5 bg-slate-400 border-white group-hover:bg-slate-600 group-hover:scale-110'
                            }`}
                        />

                        {/* The Label (Appears to the right on Hover/Active) */}
                        <span 
                            className={`absolute left-8 px-3 py-1.5 bg-slate-900 border border-slate-700 text-xs font-bold uppercase tracking-widest shadow-lg whitespace-nowrap transition-all duration-200 pointer-events-none
                            ${isActive 
                                ? 'text-[#D7263D] opacity-100 translate-x-0 scale-100' 
                                : 'text-slate-400 opacity-0 -translate-x-2 scale-90 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 group-hover:text-white'
                            }`}
                        >
                            {item.year}
                        </span>
                    </button>
                );
            })}
         </div>
      </div>

      {/* SCHOOL MENU OVERLAY */}
      {showSchoolMenu && (
        <div className="fixed inset-0 z-[60] bg-slate-900/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 animate-in fade-in duration-300">
            <button onClick={() => setShowSchoolMenu(false)} className="absolute top-8 right-8 bg-white/10 p-3 text-white hover:bg-[#D7263D] transition-colors border border-white/20">
                <X size={24}/>
            </button>
            <h2 className="text-3xl font-black text-white mb-8 tracking-tight uppercase border-b-4 border-[#D7263D] pb-2">Select Your School</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl w-full max-h-[80vh] overflow-y-auto pr-4">
                {Object.values(SCHOOL_PAGES).map((school) => (
                    <button 
                        key={school.id}
                        onClick={() => handleGoToSchool(school.id)}
                        className="flex items-center justify-between p-6 bg-slate-800 border border-slate-700 hover:bg-[#D7263D] hover:border-[#D7263D] group transition-all text-left shadow-lg"
                    >
                        <span className="text-white font-bold text-sm uppercase tracking-widest">{school.title}</span>
                        <ChevronRight className="text-white/50 group-hover:text-white"/>
                    </button>
                ))}
            </div>
        </div>
      )}

      {/* MAIN SCROLL CONTAINER */}
      <main ref={mainRef} onScroll={handleScroll} className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        
        {/* === HERO VIDEO SECTION === */}
        <section className="h-[100dvh] w-full snap-start relative flex items-center justify-center bg-slate-900 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center bg-black">
                <video ref={videoRef} src={vcVideo} muted={isMuted} autoPlay loop playsInline className="w-full h-full object-contain md:object-cover opacity-70"/>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/40"></div>
            </div>

            <div className="absolute bottom-32 lg:bottom-12 right-8 z-50 flex gap-4">
                <button onClick={() => { if(videoRef.current) { isPlaying ? videoRef.current.pause() : videoRef.current.play(); setIsPlaying(!isPlaying); } }} className="bg-black/50 border border-white/20 hover:border-[#D7263D] hover:bg-[#D7263D] p-3 text-white transition-all backdrop-blur-md">
                    {isPlaying ? <Pause size={20}/> : <Play size={20}/>}
                </button>
                <button onClick={() => setIsMuted(!isMuted)} className="bg-black/50 border border-white/20 hover:border-[#D7263D] hover:bg-[#D7263D] p-3 text-white transition-all backdrop-blur-md">
                    {isMuted ? <VolumeX size={20}/> : <Volume2 size={20}/>}
                </button>
            </div>

            <div className={`relative z-10 text-center text-white px-6 max-w-5xl transition-all duration-1000 ${isIdle ? 'opacity-0 translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0 pointer-events-auto'}`}>
                <img src={logo100} alt="100 Years Logo" className="h-24 md:h-40 mx-auto mb-8 drop-shadow-2xl animate-in zoom-in duration-1000" />
                <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none drop-shadow-lg">Limitless Potential</h1>
                <p className="text-xl md:text-2xl font-bold uppercase tracking-widest mb-12 max-w-2xl mx-auto drop-shadow-md text-slate-200">Exploring 100 years of global impact.</p>
                
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
                    <button onClick={handleStart} className="bg-[#D7263D] text-white w-full md:w-auto px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition-all shadow-[0_0_20px_rgba(215,38,61,0.5)] border border-[#D7263D]">
                        Scroll to Start
                    </button>
                    <button onClick={() => setShowSchoolMenu(true)} className="bg-slate-900/80 backdrop-blur-md text-white border border-white/30 w-full md:w-auto px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all shadow-xl">
                        View My School
                    </button>
                </div>
            </div>
            <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce transition-opacity duration-500 ${isIdle ? 'opacity-0' : 'opacity-100'}`}><ArrowDown size={32}/></div>
        </section>

        {/* === TIMELINE SECTIONS === */}
        {MASTER_DATA.map((item) => (
          <section key={item.year} id={`year-${item.year}`} className={`h-screen w-full snap-start flex flex-col justify-center px-6 lg:pl-48 lg:pr-12 relative overflow-hidden ${item.bg}`}>
            <div className={`hidden lg:block absolute top-24 left-40 text-[20vw] font-black leading-none opacity-5 pointer-events-none select-none ${item.text ? 'text-white' : 'text-slate-900'}`}>{item.year}</div>

            {/* --- 1. 2026 CELEBRATION SECTION --- */}
            {item.year === 2026 ? (
                 <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 h-full items-center relative z-10 py-16 lg:py-0">
                    <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-white order-1">
                        <div className="flex items-center gap-4">
                            <span className="text-5xl lg:text-7xl font-black text-[#D7263D]">2026</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">Official Birthday: March 17</h2>
                        <p className="text-lg md:text-xl font-light leading-relaxed opacity-90">{item.desc}</p>
                        <p className="text-sm md:text-base font-bold uppercase tracking-wider border-l-4 border-[#D7263D] pl-4 text-slate-300">{item.details}</p>
                        
                        <div className="flex flex-col sm:flex-row gap-6 pt-6 items-center sm:items-start">
                            <a href="https://www.reading.ac.uk/100" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white border-2 border-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all">
                                <Calendar size={18}/> Event Calendar
                            </a>
                            
                            {/* Confetti Button */}
                            <button 
                                onClick={handleCelebrate}
                                className="w-14 h-14 bg-[#D7263D] text-white flex items-center justify-center shadow-[0_0_20px_rgba(215,38,61,0.6)] hover:scale-110 active:scale-95 transition-all group border border-white/20"
                                title="Celebrate!"
                            >
                                <PartyPopper size={24} className="group-hover:rotate-12 transition-transform"/>
                            </button>
                        </div>
                    </div>
                    <div className="lg:col-span-6 flex items-center justify-center order-2">
                         <img src={logo100} alt="100 Years" className="w-full max-w-md drop-shadow-2xl animate-in fade-in zoom-in duration-1000"/>
                    </div>
                 </div>

            /* --- 2. FUTURE / MAP SECTION --- */
            ) : item.theme === 'footer' ? (
                <div className="w-full h-full flex flex-col justify-center items-center relative z-10 text-center px-4 bg-black text-white">
                    <div className="max-w-4xl space-y-8">
                        <Globe className="w-24 h-24 mx-auto text-[#D7263D] animate-pulse"/>
                        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase">{item.title}</h2>
                        <p className="text-xl md:text-2xl font-light text-slate-400 max-w-2xl mx-auto">
                            Add your story to the global map and connect with 100 years of alumni impact.
                        </p>
                        
                        <div className="pt-12">
                            <button 
                                onClick={() => onNavigate('/map')}
                                className="bg-[#D7263D] text-white px-12 py-6 text-sm font-bold uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_40px_rgba(215,38,61,0.4)] flex items-center gap-4 mx-auto border-2 border-[#D7263D]"
                            >
                                <MapPin size={20}/> Add Yourself to Map
                            </button>
                        </div>
                    </div>
                </div>

            /* --- 3. STANDARD TIMELINE SECTIONS --- */
            ) : (
                <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 h-full items-center relative z-10 py-16 lg:py-0">
                    
                    {/* LEFT: Text Info */}
                    <div className={`lg:col-span-5 flex flex-col justify-center space-y-4 lg:space-y-6 ${item.text || 'text-slate-900'} order-1`}>
                        <span className={`text-4xl lg:text-6xl font-black ${item.theme === 'celebration' ? 'text-amber-400' : 'text-[#D7263D]'}`}>
                            {item.year}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">{item.title}</h2>
                        <p className={`text-lg md:text-xl font-light leading-relaxed ${item.text ? 'opacity-90' : 'text-slate-700'}`}>{item.desc}</p>
                        {item.details && (
                            <p className={`text-xs lg:text-sm font-bold uppercase tracking-wider opacity-80 border-l-4 pl-4 ${item.text ? 'border-[#D7263D] text-slate-300' : 'border-[#D7263D] text-slate-500'}`}>
                                {item.details}
                            </p>
                        )}
                    </div>

                    {/* RIGHT: Interactive + Explore Button */}
                    <div className="lg:col-span-7 flex flex-col h-full justify-center gap-6 order-2">
                        
                        {/* THE INTERACTIVE CONTAINER (Strict Red Border) */}
                        <div className="flex-1 w-full lg:max-w-3xl lg:max-h-[500px] lg:mx-auto relative overflow-hidden bg-slate-900 border-4 border-[#D7263D] shadow-2xl">
                            {item.component ? (
                                <div className="w-full h-full">{item.component}</div>
                            ) : (
                                <div className={`w-full h-full flex items-center justify-center ${item.theme === 'celebration' ? 'bg-black/50' : 'bg-slate-800'}`}>
                                    <div className="opacity-20 transform scale-150 text-white">
                                        {React.cloneElement(item.icon, { size: 100, strokeWidth: 1 })}
                                    </div>
                                    {item.theme === 'celebration' && <Award className="text-amber-400 absolute animate-pulse" size={60}/>}
                                </div>
                            )}
                        </div>

                        {/* SMART BUTTON LOGIC */}
                        {item.schoolId && SCHOOL_PAGES[item.schoolId] ? (
                            <button 
                                onClick={() => handleGoToSchool(item.schoolId)}
                                className="w-full lg:max-w-3xl lg:mx-auto bg-slate-900 text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#D7263D] border-2 border-slate-900 hover:border-[#D7263D] transition-all shadow-lg flex items-center justify-center gap-3 z-20 pointer-events-auto"
                            >
                                Explore Your School: {SCHOOL_PAGES[item.schoolId].title} <ArrowRight size={16}/>
                            </button>
                        ) : item.externalLink ? (
                            <a 
                                href={item.externalLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full lg:max-w-3xl lg:mx-auto bg-white text-slate-900 py-4 text-xs font-bold uppercase tracking-widest hover:bg-slate-100 border-2 border-slate-300 transition-all shadow-lg flex items-center justify-center gap-3 z-20 pointer-events-auto"
                            >
                                Discover More <ExternalLink size={16}/>
                            </a>
                        ) : null}
                    </div>
                </div>
            )}
          </section>
        ))}
      </main>
    </div>
  );
};

export default Timeline;