import React, { useState, useEffect } from 'react';
import Timeline from './Timeline';
import SchoolPage from './components/SchoolPage'; // Ensure this path is correct relative to App.jsx
import Map from './Map'; 
import crest from './assets/crest.png'; 

const App = () => {
  // State to track current page path
  const [currentPath, setCurrentPath] = useState(window.location.pathname === '/' ? 'timeline' : window.location.pathname);
  const [isMapLoading, setIsMapLoading] = useState(false);

  // --- 1. HANDLE BROWSER BACK/FORWARD ---
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path === '/' ? 'timeline' : path);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // --- 2. NAVIGATION HANDLER ---
  const handleNavigate = (path) => {
    // Normalize path (ensure it starts with / unless it is 'timeline')
    const cleanPath = path === 'timeline' ? '/' : (path.startsWith('/') ? path : `/${path}`);
    
    // Map Loader Trigger
    if (cleanPath === '/map') {
        setIsMapLoading(true);
        setTimeout(() => setIsMapLoading(false), 1500);
    }

    window.history.pushState({}, '', cleanPath);
    setCurrentPath(cleanPath === '/' ? 'timeline' : cleanPath);
    window.scrollTo(0, 0);
  };

  // --- ROUTER RENDER LOGIC ---

  // A. MAP PAGE
  if (currentPath === '/map') {
    return (
      <>
        {isMapLoading && (
            <div className="fixed inset-0 z-[200] bg-slate-50 flex flex-col items-center justify-center animate-out fade-out duration-500 fill-mode-forwards" style={{ animationDelay: '1.2s' }}>
                <img src={crest} alt="Loading..." className="w-24 h-24 object-contain animate-[spin_3s_linear_infinite]" />
                <div className="mt-8 text-[#D7263D] font-bold uppercase tracking-widest text-sm animate-pulse">Loading Global Impact...</div>
            </div>
        )}
        {!isMapLoading && (
            <div className="animate-in zoom-in-95 duration-700">
                <Map onBack={() => handleNavigate('timeline')} />
                <button 
                    onClick={() => handleNavigate('timeline')}
                    className="fixed top-6 left-6 z-[100] bg-white text-slate-900 px-6 py-3 font-bold uppercase tracking-widest shadow-xl hover:bg-slate-100 transition-all border border-slate-200"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                >
                    Back to Timeline
                </button>
            </div>
        )}
      </>
    );
  }

  // B. SCHOOL PAGE
  if (currentPath.startsWith('/school/')) {
    // EXTRACT ID from the URL (e.g., "/school/chemistry" -> "chemistry")
    const schoolId = currentPath.split('/school/')[1];
    
    // Check if ID exists, otherwise show error or fallback
    if (!schoolId) return <div>Invalid School ID</div>;

    return (
      <SchoolPage 
        // We don't strictly need to pass ID as prop if SchoolPage uses useParams, 
        // but since we are not using standard React Router, we might need to mock it 
        // OR rely on SchoolPage reading the URL itself.
        // The safest bet with this custom router is to let SchoolPage read window.location or use this ID.
        onBack={() => handleNavigate('timeline')} 
        onNavigate={handleNavigate} 
      />
    );
  }

  // C. TIMELINE (Default)
  return (
    <Timeline onNavigate={handleNavigate} />
  );
};

export default App;