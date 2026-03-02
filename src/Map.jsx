import React, { useState, useEffect, useRef, useMemo } from 'react';
// Removed direct imports that caused build errors. We will load Leaflet dynamically.
import { Globe, Users, MapPin, X, Plus, Search, BookOpen, ChevronLeft, GraduationCap, Building2, School, Menu, ChevronRight, Share2, Info, Play, ZoomIn, ZoomOut, Maximize, ArrowRight, Loader2, ChevronDown, List, Filter, Video, UploadCloud, Mic, StopCircle, HelpCircle, CheckCircle } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
// Add these Firebase Storage imports
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import mainLogo from './assets/logo.png';

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyCXf3vrD-_h4etXr3JtlLRA6l4yoiPLTSc",
  authDomain: "reading-map-73f3b.firebaseapp.com",
  projectId: "reading-map-73f3b",
  storageBucket: "reading-map-73f3b.firebasestorage.app",
  messagingSenderId: "853779180742",
  appId: "1:853779180742:web:da4e22013593b83c47fbc7",
  measurementId: "G-ZW902GFX4L"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = 'reading-map-v1';

// --- Branding ---
const COLORS = {
  primary: '#D7263D', // Reading Red
  dark: '#333333',    // Reading Black
  white: '#FFFFFF',
  offWhite: '#F9FAFB',
};

const FONTS = {
  sans: 'Effra, "Open Sans", "Segoe UI", sans-serif',
  serif: '"Lucida Bright", Georgia, serif'
};

const READING_COORDS = [51.4416, -0.9427]; // Reading UK Hub

// --- PRE-LOADED CONNECTIONS (Campuses get Logos) ---
const OFFICIAL_CONNECTIONS = [
  { id: 'campus-uk', name: 'University of Reading', role: 'Main Campus', country: 'United Kingdom', type: 'campus', story: 'The historic Whiteknights and London Road campuses.', lat: 51.4416, lng: -0.9427, locked: true },
  { id: 'campus-my', name: 'UoR Malaysia', role: 'International Campus', country: 'Malaysia', type: 'campus', story: 'Our state-of-the-art campus in EduCity, Iskandar Puteri, Johor.', lat: 1.4285, lng: 103.6236, locked: true },
  { id: 'campus-sa', name: 'Henley Business School', role: 'Business School', country: 'South Africa', type: 'campus', story: 'Building leaders in Africa at our Johannesburg campus.', lat: -26.0366, lng: 28.0163, locked: true }
];

const GLOBAL_PARTNERS = [
  { id: 'p-nuist', name: 'NUIST', role: 'Joint Academy', country: 'China', type: 'partner', story: 'The NUIST-University of Reading Academy.', lat: 32.2072, lng: 118.7179 },
  { id: 'p-oklahoma', name: 'University of Oklahoma', role: 'Exchange Partner', country: 'United States', type: 'partner', story: 'Partnership in Meteorology.', lat: 35.2226, lng: -97.4395 },
  { id: 'p-melbourne', name: 'University of Melbourne', role: 'Study Abroad', country: 'Australia', type: 'partner', story: 'Key partner for student exchange.', lat: -37.7964, lng: 144.9612 },
  { id: 'p-milano', name: 'Politecnico di Milano', role: 'Dual Masters', country: 'Italy', type: 'partner', story: 'Dual Masters programme in International Business.', lat: 45.4782, lng: 9.2270 }
];

const CONNECTION_TYPES = [
  { id: 'campus', label: 'University Campus', color: COLORS.primary, icon: School },
  { id: 'partner', label: 'Global Partner', color: '#2563EB', icon: Building2 },
  { id: 'alumni', label: 'Alumni Network', color: '#EA580C', icon: GraduationCap },
  { id: 'student', label: 'Current Student', color: '#16A34A', icon: BookOpen },
  { id: 'staff', label: 'Staff & Faculty', color: '#4B5563', icon: Users }
];

const MOCK_STORIES = [
    { 
        id: 'm-tunde', 
        name: 'Tunde Okonjo', 
        role: 'Alumni (Development)', 
        country: 'Indonesia', 
        city: 'Jakarta', 
        type: 'alumni', 
        story: 'I came from Nigeria to study International Development at Reading. Now I am leading an NGO initiative in Indonesia helping rural communities.', 
        courseDetails: 'MSc International Development',
        impactDetails: 'The diverse cohort at Reading taught me to look at problems from multiple cultural perspectives.',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-308-large.mp4', 
        lat: -6.2088, 
        lng: 106.8456 
    }
];

const ACADEMIC_SCHOOLS = [
  'Agriculture, Policy & Development', 'Biological Sciences', 'Chemistry, Food & Pharmacy',
  'Maths, Physical & Comp Sciences', 'Psychology & Clinical Language', 'Philosophy, Politics & Economics',
  'Archaeology, Geography & Env.', 'School of Built Environment', 'Arts & Communication Design',
  'School of Humanities', 'Literature and Languages', 'School of Law', 'Henley Business School', 'Corporate Learning'
];

// --- Searchable Dropdown ---
const SearchableSelect = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState(value || '');
  const wrapperRef = useRef(null);

  useEffect(() => { setSearch(value || ''); }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));

  const handleSelect = (opt) => {
    setSearch(opt);
    onChange(opt);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <input
          type="text"
          className="w-full p-3 border rounded-none border-gray-300 focus:border-[#D7263D] focus:ring-1 focus:ring-[#D7263D] outline-none pr-10 bg-white text-gray-800"
          placeholder={placeholder}
          value={search}
          onChange={(e) => { setSearch(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          style={{ fontFamily: FONTS.sans }}
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"><ChevronDown size={16} /></div>
      </div>
      {isOpen && filteredOptions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 shadow-lg max-h-60 overflow-y-auto">
          {filteredOptions.map((opt, idx) => (
            <div key={idx} className="p-3 hover:bg-gray-100 cursor-pointer text-sm border-b border-gray-100 last:border-0 text-gray-700" onClick={() => handleSelect(opt)} style={{ fontFamily: FONTS.sans }}>{opt}</div>
          ))}
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [user, setUser] = useState(null);
  const [connections, setConnections] = useState([]);
  
  // UI State
  const [modalOpen, setModalOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false); // New Thank You State
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [countriesList, setCountriesList] = useState([]);
  const [isGeocoding, setIsGeocoding] = useState(false); 
  const [geoError, setGeoError] = useState(null);
const [filterCountry, setFilterCountry] = useState(null); 
  const [filterSchool, setFilterSchool] = useState(null); 
  const [filterType, setFilterType] = useState(null); // <-- Added this
  
  // Video State
  const [isRecording, setIsRecording] = useState(false);
  const [videoBlob, setVideoBlob] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const videoRef = useRef(null);
  
  // Map Refs
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const linesRef = useRef([]);

  // Form State
const [formData, setFormData] = useState({
    name: '', role: '', school: '', city: '', country: '', type: 'alumni', story: '', 
    courseDetails: '', impactDetails: '', 
    videoUrl: '', lat: null, lng: null
  });

  // --- Authentication ---
  useEffect(() => {
    const initAuth = async () => { try { await signInAnonymously(auth); } catch(e) { console.error("Auth Failed", e); } };
    initAuth();
    return onAuthStateChanged(auth, setUser);
  }, []);


  // --- Fetch Countries ---
  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,latlng,cca2')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        setCountriesList(sorted);
      })
      .catch(err => console.error("Failed to load countries", err));
  }, []);

// --- Data Fetching ---
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'artifacts', appId, 'public', 'data', 'connections'), orderBy('timestamp', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const dbConnections = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setConnections([...OFFICIAL_CONNECTIONS, ...GLOBAL_PARTNERS, ...MOCK_STORIES, ...dbConnections]);
    });
  }, [user]); // <-- THIS FIXES THE ERROR. It only needs 'user' here.

  // --- Computed Visible Connections ---
  const visibleConnections = useMemo(() => {
    return connections.filter(c => {
        if (c.id === 'campus-uk') return true; // Always show the main hub
        
        const matchCountry = !filterCountry || (c.country && c.country.toLowerCase().includes(filterCountry.toLowerCase()));
        const matchSchool = !filterSchool || (c.school && c.school === filterSchool);
        const matchType = !filterType || (c.type && c.type === filterType);
        
        return matchCountry && matchSchool && matchType;
    });
  }, [connections, filterCountry, filterSchool, filterType]);

  // --- Helper: Bezier Curves ---
  const getCurvePoints = (start, end) => {
    const lat1 = start[0], lng1 = start[1];
    const lat2 = end[0], lng2 = end[1];
    const midLat = (lat1 + lat2) / 2;
    const midLng = (lng1 + lng2) / 2;
    const dist = Math.sqrt(Math.pow(lat2 - lat1, 2) + Math.pow(lng2 - lng1, 2));
    const controlLat = midLat + (dist * 0.3); 
    const controlLng = midLng + (dist * 0.1); 

    const points = [];
    for (let t = 0; t <= 1; t += 0.05) { 
      const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * controlLat + t * t * lat2;
      const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * controlLng + t * t * lng2;
      points.push([lat, lng]);
    }
    points.push(end);
    return points;
  };

  // --- Initialize Map with Robust Loading ---
  useEffect(() => {
    // 1. Inject CSS if missing (Critical for map to show)
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // 2. Load Script or Detect it
    const loadLeaflet = () => {
        if (window.L && mapContainerRef.current && !mapInstanceRef.current) {
            try {
                const L = window.L;
                const map = L.map(mapContainerRef.current, {
                    center: [30, 0],
                    zoom: 2,
                    zoomControl: false,
                    minZoom: 2,
                    worldCopyJump: true,
                    attributionControl: false,
                    maxBounds: [[-85, -Infinity], [85, Infinity]], // Hard lock vertical
                    maxBoundsViscosity: 1.0 
                });

                L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { 
                    maxZoom: 18,
                    noWrap: false 
                }).addTo(map);

                // --- NEW CLICK HANDLER WITH REVERSE GEOCODING ---
                map.on('click', async (e) => {
                    const { lat, lng } = e.latlng;
                    setModalOpen(true);
                    setGeoError(null);
                    setFormData(prev => ({ 
                        ...prev, 
                        lat, 
                        lng, 
                        city: 'Locating...', 
                        country: 'Locating...' 
                    }));

                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
                        const data = await response.json();
                        
                        if (data && data.address) {
                            const country = data.address.country || '';
                            const city = data.address.city || data.address.town || data.address.village || data.address.municipality || '';
                            setFormData(prev => ({ ...prev, lat, lng, country, city }));
                        } else {
                             setFormData(prev => ({ ...prev, lat, lng, city: '', country: '' }));
                        }
                    } catch (err) {
                        console.error("Reverse geocoding failed", err);
                        setFormData(prev => ({ ...prev, lat, lng, city: '', country: '' }));
                    }
                });

                mapInstanceRef.current = map;
                setMapReady(true); // Flag ready state
                setTimeout(() => { map.invalidateSize(); }, 200); // Force redraw
            } catch (err) {
                console.error("Map Init Error:", err);
            }
        }
    };

    if (!window.L) {
        if (!document.getElementById('leaflet-js')) {
            const script = document.createElement('script');
            script.id = 'leaflet-js';
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.onload = loadLeaflet;
            document.body.appendChild(script);
        } else {
            // Script tag exists but maybe not loaded, poll for it
            const checkL = setInterval(() => {
                if (window.L) {
                    clearInterval(checkL);
                    loadLeaflet();
                }
            }, 100);
        }
    } else {
        loadLeaflet();
    }
  }, []);

// --- Update Map Layers ---
  useEffect(() => {
    if (!mapInstanceRef.current || visibleConnections.length === 0 || !window.L) return;
    const L = window.L;
    const map = mapInstanceRef.current;

    markersRef.current.forEach(m => map.removeLayer(m));
    linesRef.current.forEach(l => map.removeLayer(l));
    markersRef.current = [];
    linesRef.current = [];

    const bounds = L.latLngBounds();
    const canvasRenderer = L.canvas();

    visibleConnections.forEach(conn => {
      if (!conn.lat || !conn.lng) return;
      
      const isHub = conn.id === 'campus-uk';
      if (!isHub) bounds.extend([conn.lat, conn.lng]);

      const typeInfo = CONNECTION_TYPES.find(t => t.id === conn.type) || CONNECTION_TYPES[0];
      const isCampus = conn.type === 'campus';
      
      // Highlight selected connection
      const isSelected = selectedConnection && selectedConnection.id === conn.id;
      const highlightStyle = isSelected ? 'border-color: #D7263D; transform: scale(1.4); z-index: 9999;' : 'border-color: white;';

      let size = 12;
      let markerHtml = '';

      if (isCampus) {
         size = isHub ? 36 : 24; 
         markerHtml = `<div style="
           width: ${size}px; height: ${size}px;
           display: flex; align-items: center; justify-content: center;
           filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
           ${isSelected ? 'transform: scale(1.3);' : ''}
           transition: transform 0.3s ease;
         ">
             <img src="https://upload.wikimedia.org/wikipedia/commons/f/f6/University_of_Reading_arms.svg" alt="UoR" style="width: 100%; height: 100%; object-fit: contain;" />
         </div>`;
      } else {
         markerHtml = `<div style="background-color: ${typeInfo.color}; width: ${size}px; height: ${size}px; border-radius: 0; border: 2px solid; ${highlightStyle} box-shadow: 4px 4px 0px rgba(0,0,0,0.15); transition: all 0.3s ease;"></div>`;
      }

      const icon = L.divIcon({
        className: 'custom-marker',
        html: markerHtml,
        iconSize: [size, size],
        iconAnchor: [size/2, size/2]
      });

      const marker = L.marker([conn.lat, conn.lng], { icon, zIndexOffset: isSelected ? 3000 : (isHub ? 2000 : 1000) })
        .addTo(map)
        .on('click', (e) => {
          L.DomEvent.stopPropagation(e); 
          flyToConnection(conn);
        });
      
      marker.bindTooltip(`<b>${conn.name}</b><br/>${conn.role}`, { direction: 'top', offset: [0, -12], opacity: 1 });
      markersRef.current.push(marker);

   if (!isHub) {
        const curvePoints = getCurvePoints(READING_COORDS, [conn.lat, conn.lng]);
        
        // 1. The VISIBLE line (Always thin and elegant)
        const polyline = L.polyline(curvePoints, {
          color: typeInfo.color, 
          weight: 1.5, // Back to elegant thin lines
          opacity: 0.6,
          lineCap: 'round',
          smoothFactor: 1, 
          className: 'connection-line',
          interactive: false // Ignore clicks directly on this thin line to prevent conflicts
        }).addTo(map);
        
        // 2. The INVISIBLE "Hitbox" line (Massive clickable area for mobile thumbs)
        const hitBox = L.polyline(curvePoints, {
          color: 'transparent',
          weight: 25, // 25 pixels wide to easily catch imprecise clicks!
          opacity: 0,
          lineCap: 'round',
          smoothFactor: 1,
          className: 'connection-hitbox'
        }).addTo(map);
        
        // Attach all interactions to the invisible thick line
        hitBox.on('click', (e) => {
           L.DomEvent.stopPropagation(e);
           flyToConnection(conn);
        });
        
        // When you hover the invisible hitbox, make the thin line glow
        hitBox.on('mouseover', () => { polyline.setStyle({ weight: 4, opacity: 1 }); });
        hitBox.on('mouseout', () => { polyline.setStyle({ weight: 1.5, opacity: 0.6 }); });

        // Keep track of both so they are cleared out on re-renders
        linesRef.current.push(polyline);
        linesRef.current.push(hitBox);
      }
    });

    if (filterCountry && bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 6 });
    }
  }, [visibleConnections, mapReady, filterCountry, selectedConnection]);

  // --- Handlers ---
const flyToConnection = (conn) => {
    if (mapInstanceRef.current && conn.lat && conn.lng) {
      mapInstanceRef.current.flyTo([conn.lat, conn.lng], 6, { duration: 1.5 });
      setSelectedConnection(conn);
      setIsSidebarOpen(true); // Always open/keep open the sidebar to show details
    }
  };

  const handleCountryChange = (countryName) => {
    setFormData(prev => ({ ...prev, country: countryName, city: '', lat: null, lng: null }));
    const countryObj = countriesList.find(c => c.name.common === countryName);
    // We do NOT auto-set lat/lng here anymore per request. User must type city or click map.
  };

  // --- VIDEO RECORDING LOGIC ---
  const startRecording = async () => {
    setVideoBlob(null); 
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks = [];
      
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        setVideoBlob(blob);
        setVideoPreviewUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) { alert("Could not access camera."); }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoBlob(file); 
      setVideoPreviewUrl(URL.createObjectURL(file));
    }
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    setGeoError(null);
    if (!formData.name || !formData.country) return;

    setIsGeocoding(true);
    let finalLat = formData.lat;
    let finalLng = formData.lng;

    // --- Geocoding Logic ---
    if (!finalLat && formData.city) {
        try {
            const queryStr = `${formData.city}, ${formData.country}`;
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(queryStr)}`);
            const data = await response.json();
            if (data && data.length > 0) {
                finalLat = parseFloat(data[0].lat);
                finalLng = parseFloat(data[0].lon);
            }
        } catch (err) { console.error(err); }
    }

    if (!finalLat || !finalLng) {
       setGeoError("Could not locate city. Please click on the map to set location.");
       setIsGeocoding(false);
       return;
    }

    const displayLocation = formData.city ? `${formData.city}, ${formData.country}` : formData.country;
    
    // --- REAL VIDEO UPLOAD LOGIC ---
    let finalVideoUrl = "";
    if (videoBlob) {
        try {
            const storage = getStorage(app);
            const videoFileName = `videos/${Date.now()}_${formData.name.replace(/\s+/g, '_')}.webm`;
            const storageRef = ref(storage, videoFileName);
            
            await uploadBytes(storageRef, videoBlob);
            finalVideoUrl = await getDownloadURL(storageRef);
        } catch (error) {
            console.error("Video upload failed:", error);
            alert("Video upload failed, but we will save your text story.");
        }
    }

    // Save everything to Firestore
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'connections'), {
      ...formData,
      country: displayLocation,
      lat: finalLat,
      lng: finalLng,
      videoUrl: finalVideoUrl,
      approved: false, 
      timestamp: serverTimestamp(),
      userId: user.uid
    });

    setIsGeocoding(false);
    setModalOpen(false);
    setShowThankYou(true);
    setVideoBlob(null);
    setVideoPreviewUrl(null);
    setFormData({ name: '', role: '', school: '', city: '', country: '', type: 'alumni', story: '', courseDetails: '', impactDetails: '', videoUrl: '', lat: null, lng: null });
  };

  const handleFilterByCountry = (countryName) => {
      if (countryName === "All Countries") {
          setFilterCountry(null);
          if(mapInstanceRef.current) mapInstanceRef.current.setView([30, 0], 2);
      } else {
          setFilterCountry(countryName);
      }
  };

  const availableCountries = useMemo(() => {
      const set = new Set(connections.map(c => {
          if (!c.country) return "";
          if (c.country.includes(',')) return c.country.split(',').pop().trim();
          return c.country;
      }));
      return Array.from(set).filter(Boolean).sort();
  }, [connections]);

  return (
    <div className="h-screen w-screen bg-white text-gray-900 flex flex-col font-sans selection:bg-red-100 selection:text-red-900 overflow-hidden" style={{ fontFamily: FONTS.sans }}>
      
      <main className="flex-1 relative w-full h-full">
        
        {/* Map Container */}
        <div className="absolute inset-0 z-0 bg-[#E6F4F1]">
             <style>{`
                  .custom-marker { pointer-events: auto; } 
                  .custom-marker:hover { z-index: 5000 !important; }
                  .leaflet-tooltip { border: none; box-shadow: 0 4px 12px rgba(0,0,0,0.15); font-family: ${FONTS.sans}; font-size: 13px; padding: 8px 12px; border-radius: 4px; }
                  .leaflet-control-zoom { border: none !important; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important; }
             `}</style>
             <div ref={mapContainerRef} className="w-full h-full" id="map" style={{ height: '100vh', width: '100vw' }}></div>
        </div>

        {/* --- BRANDING OVERLAY (Top Left) --- */}
        <div className="absolute top-6 left-6 z-[500] pointer-events-none max-w-[calc(100%-60px)] md:max-w-sm">
            <div className="bg-white/95 backdrop-blur-md p-5 rounded-none shadow-xl border-l-8 border-[#D7263D] pointer-events-auto">
                <div className="flex items-center gap-4 mb-2">
                     <div className="w-12 h-12 flex items-center justify-center shrink-0">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/f/f6/University_of_Reading_arms.svg" alt="UoR" className="w-full h-full object-contain" />
                     </div>
                     <div>
                        <h1 className="text-xl font-bold uppercase leading-none tracking-tight text-[#111]">University of Reading</h1>
                       <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mt-1">100 Years of Global Impact</p>
                     </div>
                </div>
                <div className="mt-4 flex gap-3">
                   <button onClick={() => { setFormData(prev => ({...prev, lat: null, lng: null, city: '', country: ''})); setModalOpen(true); }} 
  className="bg-[#D7263D] text-white px-6 py-3 text-[10px] font-bold hover:bg-slate-900 transition-colors flex items-center gap-2 uppercase tracking-widest border border-[#D7263D] shadow-lg rounded-none">
                        <Plus size={16} /> Add Story
                    </button>
                    <div className="flex flex-col justify-center px-3 border-l border-gray-200">
                        <span className="text-xl font-extrabold text-gray-900 leading-none">{visibleConnections.length}</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Stories</span>
                    </div>
                </div>
            </div>
        </div>

        {/* --- INFO / FEEDBACK BUTTON (Top Right) --- */}
        <div className="absolute top-6 right-6 z-[500] pointer-events-auto">
          <button onClick={() => setInfoOpen(!infoOpen)} className="bg-white p-3 border-2 border-slate-200 shadow-lg text-slate-900 hover:border-[#D7263D] hover:text-[#D7263D] transition-all rounded-none">
                <Info size={24} />
             </button>
             {infoOpen && (
                 <div className="absolute top-14 right-0 bg-white p-4 rounded-lg shadow-xl w-72 border border-gray-200">
                     <h3 className="font-bold text-gray-900 mb-2">About this Map</h3>
                     <p className="text-xs text-gray-600 mb-3">Celebrating 100 years of global connections. This map visualizes our alumni, research, and campus network.</p>
                     <div className="border-t border-gray-100 pt-3">
                         <p className="text-xs font-bold text-gray-500 uppercase">Design Feedback</p>
                         <a href="mailto:design@reading.ac.uk" className="text-[#D7263D] text-sm hover:underline">design@reading.ac.uk</a>
                     </div>
                 </div>
             )}
        </div>

        {/* --- FLOATING MAP CONTROLS (Bottom Left) --- */}
        <div className="absolute bottom-24 md:bottom-8 left-8 z-[500] flex flex-col gap-2 pointer-events-auto">
             <div className="bg-white shadow-xl border-2 border-slate-200 p-0 flex flex-col rounded-none">
                 <button onClick={() => mapInstanceRef.current?.zoomIn()} className="p-2 hover:bg-gray-100 text-gray-600"><ZoomIn size={20}/></button>
                 <div className="h-px bg-gray-200 mx-2"></div>
                 <button onClick={() => mapInstanceRef.current?.zoomOut()} className="p-2 hover:bg-gray-100 text-gray-600"><ZoomOut size={20}/></button>
                 <div className="h-px bg-gray-200 mx-2"></div>
                 <button onClick={() => { setFilterCountry(null); mapInstanceRef.current?.setView([30, 0], 2); }} className="p-2 hover:bg-gray-100 text-gray-600"><Maximize size={16}/></button>
            </div>
        </div>

{/* --- FLOATING MENU BUTTON (Opens Sidebar) --- */}
        {!isSidebarOpen && (
            <button 
                onClick={() => setIsSidebarOpen(true)} 
                className="absolute bottom-6 right-6 z-[600] bg-slate-900 text-white p-4 shadow-[0_0_20px_rgba(0,0,0,0.3)] flex items-center justify-center gap-3 hover:bg-[#D7263D] transition-colors rounded-none border-2 border-slate-700 hover:border-[#D7263D]"
            >
                <Menu size={24} />
                <span className="text-[10px] font-bold uppercase tracking-widest hidden md:inline">Open Feed</span>
            </button>
        )}

{/* --- SIDEBAR (Right, Default Closed) --- */}
        <div className={`absolute top-0 bottom-0 right-0 z-[600] w-full md:w-96 bg-white shadow-2xl transition-transform duration-300 border-l-4 border-[#D7263D] flex flex-col ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            
            {selectedConnection ? (
                // --- DETAIL VIEW (Inside Sidebar) ---
                <div className="flex flex-col h-full bg-white animate-in fade-in slide-in-from-right-8 duration-300">
                    <div className="p-4 border-b-2 border-slate-200 flex justify-between items-center bg-slate-50 shrink-0">
                       <button onClick={() => setSelectedConnection(null)} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-[#D7263D] transition-colors">
                         <ChevronLeft size={16}/> Back to Feed
                       </button>
                       <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-[#D7263D] transition-colors"><X size={20}/></button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto custom-scrollbar pb-8">
                        <div className="shrink-0 relative bg-slate-900 border-b-4 border-[#D7263D]">
                            {selectedConnection.videoUrl ? (
                                <div className="relative bg-black h-48 md:h-56 flex items-center justify-center">
                                    <video src={selectedConnection.videoUrl} controls className="w-full h-full object-contain" />
                                </div>
                            ) : (
                                <div className="h-24 md:h-32 relative bg-slate-900">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#D7263D] to-slate-900 opacity-90"></div>
                                </div>
                            )}
                        </div>
                        
                        <div className="p-6 md:p-8 relative">
                            <div className="absolute -top-10 left-6 w-16 h-16 border-4 border-white flex items-center justify-center text-white text-2xl font-bold shadow-lg rounded-none" style={{backgroundColor: CONNECTION_TYPES.find(t=>t.id===selectedConnection.type)?.color}}>
                                   {selectedConnection.type === 'campus' ? <School size={24}/> : selectedConnection.name.charAt(0)}
                            </div>
                            
                            <div className="pt-8">
                                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 tracking-tight">{selectedConnection.name}</h3>
                                <div className="flex flex-col gap-1 mb-8 border-l-2 border-[#D7263D] pl-3">
                                    <div className="text-[#D7263D] font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                                      {selectedConnection.role} 
                                      <span className="text-slate-300">|</span> 
                                      <MapPin size={12} className="inline"/> {selectedConnection.country}
                                    </div>
                                    {selectedConnection.school && (
                                        <div className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                                            {selectedConnection.school}
                                        </div>
                                    )}
                                </div>

                                {selectedConnection.courseDetails && (
                                    <div className="mb-6">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Course</p>
                                        <p className="text-sm text-slate-800 font-medium">{selectedConnection.courseDetails}</p>
                                    </div>
                                )}

                                {selectedConnection.impactDetails && (
                                    <div className="mb-6">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reading's Impact</p>
                                        <p className="text-sm text-slate-800 leading-relaxed">{selectedConnection.impactDetails}</p>
                                    </div>
                                )}

                                <div className="text-slate-700 italic border-l-4 border-slate-200 pl-4 py-3 leading-relaxed mb-8 bg-slate-50 text-sm">
                                  "{selectedConnection.story}"
                                </div>
                                
<div className="flex flex-col gap-3">
    <button 
        onClick={() => setIsSidebarOpen(false)}
        className="w-full py-4 bg-slate-900 border-2 border-slate-900 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#D7263D] hover:border-[#D7263D] transition-all rounded-none flex items-center justify-center gap-2 shadow-lg"
    >
        <MapPin size={14} /> See on Map
    </button>
    
    <button 
      onClick={() => {
          const country = selectedConnection.country.includes(',') ? selectedConnection.country.split(',').pop().trim() : selectedConnection.country;
          setFilterCountry(country);
          setSelectedConnection(null);
      }}
      className="w-full py-4 border-2 border-slate-200 hover:border-[#D7263D] hover:bg-slate-50 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-[#D7263D] transition-all rounded-none"
    >
      See more from {selectedConnection.country}
    </button>
</div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // --- FEED VIEW ---
                <div className="flex flex-col h-full animate-in fade-in slide-in-from-left-4 duration-300">
                    <div className="p-6 border-b-2 border-slate-200 bg-white shrink-0">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-bold text-slate-900 flex items-center gap-3 text-sm uppercase tracking-widest"><Globe size={18} className="text-[#D7263D]"/> Community Feed</h2>
                            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400 hover:text-[#D7263D] transition-colors border-2 border-transparent hover:border-[#D7263D] rounded-none"><X size={20}/></button>
                        </div>
                        
                        <div className="space-y-3">
                            <div className="relative">
                                <select 
                                    className="w-full p-3 border-2 border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-600 bg-white focus:border-[#D7263D] outline-none appearance-none rounded-none"
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setFilterCountry(val === "All Countries" ? null : val);
                                        if (val === "All Countries" && mapInstanceRef.current) mapInstanceRef.current.setView([30, 0], 2);
                                    }}
                                    value={filterCountry || "All Countries"}
                                >
                                    <option value="All Countries">All Countries</option>
                                    {availableCountries.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"><Filter size={14} /></div>
                            </div>

                            <div className="relative">
                                <select 
                                    className="w-full p-3 border-2 border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-600 bg-white focus:border-[#D7263D] outline-none appearance-none rounded-none"
                                    onChange={(e) => setFilterSchool(e.target.value === "All Schools" ? null : e.target.value)}
                                    value={filterSchool || "All Schools"}
                                >
                                    <option value="All Schools">All Schools</option>
                                    {ACADEMIC_SCHOOLS.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none"><School size={14} /></div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-3 border-b-2 border-slate-200 flex gap-2 overflow-x-auto no-scrollbar bg-slate-50 shrink-0">
                         <div onClick={() => setFilterType(null)} className={`flex-shrink-0 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer px-4 py-2 border-2 transition-all ${!filterType ? 'bg-[#D7263D] text-white border-[#D7263D]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#D7263D]'}`}>
                             All
                         </div>
                         {CONNECTION_TYPES.map(t => (
                             <div key={t.id} onClick={() => setFilterType(t.id)} className={`flex-shrink-0 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer px-4 py-2 border-2 transition-all ${filterType === t.id ? 'bg-[#D7263D] text-white border-[#D7263D]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#D7263D]'}`}>
                                 <div className="w-2 h-2 rounded-none" style={{backgroundColor: filterType === t.id ? 'white' : t.color}}></div>{t.label}
                             </div>
                         ))}
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                        {visibleConnections.length === 0 ? (
                            <div className="text-center text-slate-500 font-bold uppercase tracking-widest text-[10px] py-10">No stories found.</div>
                        ) : (
                            visibleConnections.map((conn, i) => (
                               <div key={i} onClick={() => flyToConnection(conn)} className={`bg-white p-5 rounded-none border-2 shadow-sm hover:shadow-md transition-all cursor-pointer group ${selectedConnection?.id === conn.id ? 'border-[#D7263D]' : 'border-slate-200 hover:border-[#D7263D]'}`}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-none flex items-center justify-center text-sm text-white font-bold flex-shrink-0 shadow-sm" style={{backgroundColor: CONNECTION_TYPES.find(t=>t.id===conn.type)?.color}}>
                                            {conn.type === 'campus' ? <School size={16}/> : conn.name.charAt(0)}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-bold text-slate-900 text-sm truncate">{conn.name}</h4>
                                                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest border border-slate-200 px-1.5 py-0.5 rounded-none">{conn.type}</span>
                                            </div>
                                            <div className="text-[10px] text-[#D7263D] font-bold uppercase tracking-widest truncate flex items-center gap-1"><MapPin size={10} /> {conn.country}</div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-slate-600 line-clamp-2 pl-13 border-l-2 border-transparent group-hover:border-[#D7263D] transition-all">"{conn.story}"</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
      </main>

      {/* --- ADD STORY MODAL --- */}
      {modalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm transition-all">
            <div className="bg-white w-[95%] md:w-full max-w-lg shadow-[0_0_50px_rgba(0,0,0,0.3)] rounded-none overflow-hidden animate-in fade-in zoom-in duration-300 border-4 border-[#D7263D] flex flex-col max-h-[90vh]">
                <div className="p-6 bg-white border-b border-gray-100 flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="font-bold text-xl uppercase tracking-wide text-gray-900">Add Connection</h2>
                        <p className="text-[#D7263D] text-xs mt-1 font-bold uppercase tracking-widest">{formData.lat ? 'Location Set' : 'Select location to pin'}</p>
                    </div>
                    <button onClick={() => setModalOpen(false)}><X size={24} className="text-gray-400 hover:text-gray-900"/></button>
                </div>
                <form onSubmit={handleSubmit} className="p-4 md:p-8 space-y-6 bg-gray-50 overflow-y-auto">
                    <div className="space-y-4">
                        <input required placeholder="Your Name" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full p-3 bg-white border border-gray-300 rounded focus:ring-1 focus:ring-[#D7263D] focus:border-[#D7263D] outline-none" />
                        
                        <div className="grid grid-cols-2 gap-4">
                            <SearchableSelect placeholder="Select Country..." options={countriesList.map(c => c.name.common)} value={formData.country} onChange={handleCountryChange} />
                            <input required placeholder="City (e.g. London)" value={formData.city} onChange={e=>setFormData({...formData, city: e.target.value})} className="w-full p-3 bg-white border border-gray-300 rounded focus:ring-1 focus:ring-[#D7263D] focus:border-[#D7263D] outline-none" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input required placeholder="Role / Job Title" value={formData.role} onChange={e=>setFormData({...formData, role: e.target.value})} className="w-full p-3 bg-white border-2 border-slate-200 rounded-none focus:border-[#D7263D] outline-none text-sm text-slate-900" />
                            
                            <select 
                                required
                                value={formData.school} 
                                onChange={e=>setFormData({...formData, school: e.target.value})} 
                                className="w-full p-3 bg-white border-2 border-slate-200 rounded-none focus:border-[#D7263D] outline-none text-sm text-slate-900 appearance-none"
                            >
                                <option value="" disabled>Select Your School...</option>
                                {ACADEMIC_SCHOOLS.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4 border-t border-gray-200 pt-4">
                        <textarea required placeholder="What course did you study?" value={formData.courseDetails} onChange={e=>setFormData({...formData, courseDetails: e.target.value})} className="w-full p-3 bg-white border border-gray-300 rounded h-20 focus:ring-1 focus:ring-[#D7263D] outline-none" />
                        <textarea required placeholder="How did Reading shape you?" value={formData.impactDetails} onChange={e=>setFormData({...formData, impactDetails: e.target.value})} className="w-full p-3 bg-white border border-gray-300 rounded h-20 focus:ring-1 focus:ring-[#D7263D] outline-none" />
                        <textarea required placeholder="Your Story (Short Summary)" value={formData.story} onChange={e=>setFormData({...formData, story: e.target.value})} className="w-full p-3 bg-white border border-gray-300 rounded h-20 focus:ring-1 focus:ring-[#D7263D] outline-none" />
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                        {CONNECTION_TYPES.filter(t=>t.id!=='campus').map(t => (
                            <label key={t.id} className="flex items-center gap-2 p-3 border border-gray-300 bg-white rounded cursor-pointer hover:border-[#D7263D] transition-colors">
                                <input type="radio" name="type" value={t.id} checked={formData.type===t.id} onChange={e=>setFormData({...formData, type: e.target.value})} className="accent-[#D7263D]" />
                                <span className="text-xs font-bold uppercase text-gray-600">{t.label}</span>
                            </label>
                        ))}
                    </div>

                    <div className="border border-gray-200 p-4 rounded bg-white">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-3 flex items-center gap-2"><Video size={14}/> Add Video Story (Optional)</label>
                        {!videoPreviewUrl ? (
                            <div className="flex gap-3">
                                {!isRecording ? (
                                    <button type="button" onClick={startRecording} className="flex-1 py-3 border border-[#D7263D] text-[#D7263D] font-bold text-xs uppercase tracking-wide hover:bg-red-50 flex items-center justify-center gap-2">
                                        <Mic size={16}/> Record
                                    </button>
                                ) : (
                                    <button type="button" onClick={stopRecording} className="flex-1 py-3 bg-red-600 text-white font-bold text-xs uppercase tracking-wide animate-pulse flex items-center justify-center gap-2">
                                        <StopCircle size={16}/> Stop
                                    </button>
                                )}
                                <label className="flex-1 py-3 border border-gray-300 text-gray-600 font-bold text-xs uppercase tracking-wide hover:bg-gray-100 flex items-center justify-center gap-2 cursor-pointer">
                                    <UploadCloud size={16}/> Upload
                                    <input type="file" accept="video/*" className="hidden" onChange={handleFileUpload}/>
                                </label>
                            </div>
                        ) : (
                            <div className="relative bg-black rounded overflow-hidden">
                                <video src={videoPreviewUrl} controls className="w-full h-40 object-cover" />
                                <button type="button" onClick={() => { setVideoBlob(null); setVideoPreviewUrl(null); }} className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white text-red-600"><X size={16}/></button>
                            </div>
                        )}
                        <video ref={videoRef} autoPlay muted className={`w-full h-40 object-cover bg-black mt-2 ${isRecording ? 'block' : 'hidden'}`} />
                    </div>
                    
                    {geoError && <div className="text-xs text-red-600 font-bold bg-red-50 p-2 border border-red-200">{geoError}</div>}
                    {!formData.lat && !formData.city && <div className="text-xs text-gray-500 font-bold bg-white p-2 border border-gray-200 flex items-center gap-2"><Info size={14}/> Click map or type a city to set location</div>}
                    
                   <button type="submit" disabled={isGeocoding} className="w-full py-4 bg-slate-900 text-white font-bold rounded-none hover:bg-[#D7263D] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest shadow-lg border-2 border-slate-900 hover:border-[#D7263D]">
                        {isGeocoding ? <><Loader2 className="animate-spin" size={18}/> Locating...</> : 'Pin to Global Map'}
                    </button>
                </form>
            </div>
        </div>
      )}

      {/* THANK YOU MODAL */}
      {showThankYou && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm">
            <div className="bg-white w-[95%] md:w-full max-w-md shadow-2xl rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300 border-t-8 border-[#D7263D]">
                <div className="flex justify-center mb-4 text-green-500">
                    <CheckCircle size={64} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
                <p className="text-gray-600 mb-6">
                    Your story has been added to the University of Reading global map. It will help inspire the next generation of students.
                </p>
                <button 
                    onClick={() => setShowThankYou(false)}
                    className="px-6 py-3 bg-[#D7263D] text-white font-bold rounded shadow hover:bg-[#B91C2D] transition-colors uppercase tracking-wide text-sm"
                >
                    Return to Map
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;