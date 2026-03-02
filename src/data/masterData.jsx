import React from 'react';
import { 
  Palette, Landmark, Briefcase, Award, Tractor, CloudSun, Type, Shovel, 
  PartyPopper, Film, Globe, Building, BookOpen, Microscope, Brain, Gavel, 
  Scale, Beaker, HeartPulse, Code, Leaf, MessageCircle, Users, Zap, Sun, 
  Droplet, Wind, Shield, Monitor, FileText, Pickaxe, Map as MapIcon
} from 'lucide-react'; // ONLY ICONS GO HERE

// --- COMPLEX INTERACTIVES ---
import AgriSandbox from '../components/interactives/AgriSandbox';
import TypeLab from '../components/interactives/TypeLab';
import ClimateStripes from '../components/interactives/ClimateStripes';
import SilchesterDig from '../components/interactives/SilchesterDig';
import NetworkGraph from '../components/interactives/NetworkGraph';
import CompareSlider from '../components/interactives/CompareSlider';
import BuilderGame from '../components/interactives/BuilderGame';
import BalanceSim from '../components/interactives/BalanceSim';
import SorterGame from '../components/interactives/SorterGame';

// --- SIMPLE MEDIA COMPONENTS ---
import SimpleSlideshow from '../components/interactives/SimpleSlideshow';
import VideoPlayer from '../components/interactives/VideoPlayer';
import ImageCard from '../components/interactives/ImageCard';
import HotspotImage from '../components/interactives/HotspotImage';
import TextSimulator from '../components/interactives/TextSimulator'; // <- TEXT SIMULATOR IS IMPORTED HERE
import PolicyGraphSim from '../components/interactives/PolicyGraphSim';
export const QUOTES = [
  { text: "Your research matters in a network of impact.", author: "For Students" },
  { text: "Your work is part of a 100-year conversation.", author: "For Staff" }
];

// --- MAIN TIMELINE (NO EMOJIS, ADDED EXTERNAL LINKS) ---
export const MASTER_DATA = [
  { year: 1860, title: "School of Art", desc: "The early roots of creativity.", details: "Decades before the Charter, art classes laid the foundation for our renowned creative disciplines.", schoolId: "arts", icon: <Palette/>, bg: "bg-white",
    component: <SorterGame question="Identify the Era" items={[{label:'Portraiture', options:['Victorian','Digital'], correctCategory:'Victorian'}, {label:'CGI', options:['Historical','Modern'], correctCategory:'Modern'}]} /> },
  { year: 1892, title: "University College", desc: "Organised education begins.", details: "The foundation of what would become our global university, starting as an extension of Oxford.", schoolId: "humanities", icon: <Landmark/>, bg: "bg-slate-50",
    component: <CompareSlider leftLabel="1892 Cloisters" rightLabel="2026 Campus" leftImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000" /> },
  { year: 1904, title: "The Palmer Gift", desc: "Establishing independence.", details: "Philanthropic gifts from the Palmer family accelerated our journey to university status.", externalLink: "https://www.reading.ac.uk/about/history", icon: <Briefcase/>, bg: "bg-white",
    component: <ImageCard src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000" caption="The Palmer Building Legacy" credit="University Archives" /> },
  { year: 1906, title: "Cole Museum", desc: "Biological Sciences take root.", details: "Professor Francis Cole founds the museum, beginning over a century of zoological research.", schoolId: "biological", icon: <Microscope/>, bg: "bg-green-50",
    component: <SorterGame question="Classify Specimen" items={[{label:'Elephant Skeleton', options:['Mammalia','Reptilia'], correctCategory:'Mammalia'}, {label:'Moth Collection', options:['Insecta','Aves'], correctCategory:'Insecta'}]} /> },
  { year: 1926, title: "Royal Charter", desc: "The University of Reading is born.", details: "On March 17, 1926, Reading transitions to independent university status.", externalLink: "https://www.reading.ac.uk/about/history", theme: "celebration", icon: <Award/>, bg: "bg-slate-900", text: "text-white" },
  { year: 1947, title: "Whiteknights & Agri", desc: "Agriculture becomes world-leading.", details: "The move to Whiteknights allowed massive expansion for food systems and rural research.", schoolId: "agriculture", icon: <Tractor/>, bg: "bg-white",
    component: <AgriSandbox/> },
  { year: 1950, title: "School of Law", desc: "Formalising legal education.", details: "Law establishes itself as a distinct school, later pioneering environmental regulation.", schoolId: "law", icon: <Scale/>, bg: "bg-red-50",
    component: <BuilderGame title="Build a Case" outcomeLabel="Legal Strength" options={[{id:1, label:'Evidence', icon:<FileText/>, impact:40}, {id:2, label:'Precedent', icon:<Scale/>, impact:30}, {id:3, label:'Argument', icon:<MessageCircle/>, impact:30}]} /> },
  { year: 1965, title: "Meteorology", desc: "Forecasting the future.", details: "Reading founds the department that will become a global pillar of climate modelling.", schoolId: "smpcs", icon: <CloudSun/>, bg: "bg-slate-50",
    component: <ImageCard src="https://images.unsplash.com/photo-1590055531615-f16d36ffe8ec?q=80&w=1000" caption="Early Weather Station" credit="Atmospheric Physics Dept" /> },
  { year: 1972, title: "Built Environment", desc: "Designing sustainable cities.", details: "The School of the Built Environment is formally established, pioneering architectural education.", schoolId: "built_env", icon: <Building/>, bg: "bg-orange-50",
    component: <CompareSlider leftLabel="1970s Concrete" rightLabel="2020s Eco" leftImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1518005052357-e9871951f3a2?q=80&w=1000" /> },
  { year: 1974, title: "Typography", desc: "Design as science.", details: "Establishing typography as information science. Our alumni design fonts used globally.", schoolId: "arts", icon: <Type/>, bg: "bg-white",
    component: <TypeLab/> },
  { year: 1980, title: "Psychology", desc: "Understanding the mind.", details: "Major investments in clinical trials and neuroimaging transform psychological research.", schoolId: "psychology", icon: <Brain/>, bg: "bg-purple-50",
    component: <VideoPlayer thumbnail="https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1000" videoUrl="#" caption="Evolution of Neuroimaging" /> },
  { year: 1990, title: "Languages", desc: "Connecting the world.", details: "Applied linguistics and European studies converge to form modern language disciplines.", schoolId: "languages", icon: <MessageCircle/>, bg: "bg-teal-50",
    component: <ImageCard src="https://images.unsplash.com/photo-1546422904-90eab23c3d7e?q=80&w=1000" caption="Global Linguistics Network" /> },
  { year: 2000, title: "Silchester", desc: "Uncovering the Roman past.", details: "SAGES launches a 25+ year excavation of the Roman town Calleva Atrebatum.", schoolId: "sages", icon: <Shovel/>, bg: "bg-stone-100",
    component: <SilchesterDig/> },
  { year: 2008, title: "Henley Business School", desc: "A powerful merger.", details: "Henley joins Reading, creating a global powerhouse for responsible business education.", schoolId: "henley", icon: <Briefcase/>, bg: "bg-white",
    component: <BalanceSim factors={[{key:'profit', label:'Profit'}, {key:'people', label:'People'}, {key:'planet', label:'Planet'}]} /> },
  { year: 2010, title: "Chemistry & Food", desc: "Molecular solutions.", details: "Research shifts strongly toward green chemistry and sustainable food systems.", schoolId: "chemistry", icon: <Beaker/>, bg: "bg-blue-50",
    component: <BuilderGame title="Formulation Lab" outcomeLabel="Stability Score" options={[{id:1, label:'Bond', icon:<Code/>, impact:40}, {id:2, label:'Heat', icon:<Sun/>, impact:-20}, {id:3, label:'Catalyst', icon:<Zap/>, impact:40}]} /> },
  { year: 2012, title: "Policy Leadership", desc: "Politics, Philosophy & Economics.", details: "PPE expands its role as a key advisor to UK and international policy-making.", schoolId: "ppe", icon: <Gavel/>, bg: "bg-slate-50",
    component: <ImageCard src="https://images.unsplash.com/photo-1555848962-6e79363ec58f?q=80&w=1000" caption="Parliamentary Advisory Group" /> },
  { year: 2015, title: "Corporate Learning", desc: "Leadership for impact.", details: "Executive education operations expand, helping multinationals transition to net-zero.", schoolId: "corp_learning", icon: <Zap/>, bg: "bg-white",
    component: <SimpleSlideshow images={[{url: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000", caption: "Executive Strategy Session"}, {url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1000", caption: "Global Leadership Summit"}]} /> },
  { year: 2024, title: "Cine Valley", desc: "Creative Industries Hub.", details: "Shinfield Studios becomes operational, integrating our arts students into blockbuster productions.", schoolId: "arts", icon: <Film/>, bg: "bg-rose-50",
    component: <VideoPlayer thumbnail="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000" videoUrl="#" caption="Inside Cine Valley Studios" /> },
  { year: 2026, title: "Centenary Year", desc: "A year of celebration and action.", details: "Official Birthday: March 17. We celebrate 100 years of the Royal Charter while looking forward.", theme: "celebration", icon: <PartyPopper/>, bg: "bg-slate-900", text: "text-white" },
  { year: "Future", title: "The Next Century", desc: "Your Impact.", details: "Where will you take Reading next?", theme: "footer", icon: <Globe/>, bg: "bg-black", text: "text-white" },
];

// --- DETAILED SCHOOL PAGES (NO EMOJIS, LUCIDE ICONS) ---
export const SCHOOL_PAGES = {
  agriculture: {
    id: "agriculture", title: "Agriculture, Policy & Development", tagline: "Feeding the world while protecting the planet.", color: "bg-emerald-900", heroImage: "https://images.unsplash.com/photo-1625246333195-58197bd47d72?q=80&w=2070", website: "https://www.reading.ac.uk/apd", futureVision: "Embed Tanners Farm as a living lab for climate-smart agriculture.",
    timeline: [
      { year: 1892, title: "Early Roots", desc: "The foundations of agriculture teaching begin at University College.", icon: <BookOpen/>, bg: "bg-white", component: <CompareSlider leftLabel="1892 Farm" rightLabel="2026 Research" leftImage="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1625246333195-58197bd47d72?q=80&w=1000" /> },
      { year: 1912, title: "Dairy Institute", desc: "Research Institute in Dairying founded.", icon: <Beaker/>, bg: "bg-emerald-50", component: <CompareSlider leftLabel="1912 Hand-Milking" rightLabel="2026 Automated" leftImage="https://images.unsplash.com/photo-1528669826296-dbd6f641707d?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1596634819736-23b0ec71bfba?q=80&w=1000" /> },
      { year: 1947, title: "School Established", desc: "Formal school established alongside the move to Whiteknights.", icon: <Tractor/>, bg: "bg-white", component: <CompareSlider leftLabel="1947 Land" rightLabel="2026 Sensor Plots" leftImage="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?q=80&w=1000" /> },
      { year: 1965, title: "Food Tech Merger", desc: "Nutrition joins Agriculture.", icon: <Building/>, bg: "bg-emerald-50", component: <BuilderGame title="Build a Biscuit" outcomeLabel="Carbon Footprint" options={[ {id:1, label:'Oats', icon:<Leaf/>, impact:40}, {id:2, label:'Sugar', icon:<Droplet/>, impact:-10}, {id:3, label:'Flour', icon:<Code/>, impact:30} ]} /> },
      { year: 2016, title: "Global Pollinators", desc: "Prof. Simon Potts leads UN IPBES assessment.", icon: <Globe/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1587314545367-938b81329c29?q=80&w=1000" caption="Global Pollination Assessment" credit="UN IPBES Policy Framework" /> },
      { year: 2024, title: "Tanners Farm", desc: "Living lab for climate-smart agriculture.", component: <AgriSandbox/>, icon: <Leaf/>, bg: "bg-emerald-50" }
    ]
  },
  biological: {
    id: "biological", title: "Biological Sciences", tagline: "Life, from molecules to ecosystems.", color: "bg-green-900", heroImage: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=2070", website: "https://www.reading.ac.uk/biological-sciences", futureVision: "Global leader in ecosystem restoration and urban-ecology.",
    timeline: [
      { year: 1892, title: "Early Botany", desc: "Foundational teaching in botany and zoology.", icon: <Microscope/>, bg: "bg-white", component: <SorterGame question="Identify Class" items={[ {label: 'Lepidoptera', options: ['Insect', 'Mammal'], correctCategory: 'Insect'}, {label: 'Fungi', options: ['Plant', 'Fungi'], correctCategory: 'Fungi'} ]} /> },
      { year: 1906, title: "Cole Museum", desc: "Cole Museum founded.", icon: <Landmark/>, bg: "bg-green-50", component: <SimpleSlideshow images={[{url: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=1000", caption: "Cole Museum 1900s"}, {url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1000", caption: "Historical Taxidermy"}]} /> },
      { year: 1965, title: "School Formed", desc: "Biological Sciences formally established.", icon: <Award/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000" caption="Early Ecology Fieldwork" /> },
      { year: 1982, title: "Ecosystems", desc: "Long-term biodiversity research begins.", icon: <Globe/>, bg: "bg-green-50", component: <BalanceSim factors={[{key:'pred', label:'Predators'}, {key:'prey', label:'Prey'}, {key:'res', label:'Resources'}]} /> },
      { year: 2022, title: "Health & Life", desc: "New state-of-the-art facility.", icon: <Building/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1579684385180-89020863715d?q=80&w=1000" caption="Modern Life Sciences Lab" /> }
    ]
  },
  chemistry: {
    id: "chemistry", title: "Chemistry, Food & Pharmacy", tagline: "Molecular solutions for global health.", color: "bg-blue-900", heroImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070", website: "https://www.reading.ac.uk/chemistry", futureVision: "Designing safer, cleaner chemical processes.",
    timeline: [
      { year: 1892, title: "Early Labs", desc: "Chemistry taught in the original School of Science.", icon: <Beaker/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=1000" caption="19th Century Lab" /> },
      { year: 1965, title: "Food Tech", desc: "Merger with National College of Food Technology.", icon: <Users/>, bg: "bg-blue-50", component: <BuilderGame title="Formulator" outcomeLabel="Stability" options={[ {id:1, label:'Emulsifier', icon:<Droplet/>, impact:40}, {id:2, label:'Preservative', icon:<Shield/>, impact:30} ]} /> },
      { year: 1995, title: "Microbiome Pioneer", desc: "Prof. Glenn Gibson publishes landmark prebiotics research.", icon: <Microscope/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1000" caption="Prebiotics Research" credit="Top 1% Highly Cited" /> },
      { year: 2010, title: "Green Chem", desc: "Green chemistry focus.", icon: <Leaf/>, bg: "bg-blue-50", component: <BalanceSim factors={[{key:'soil', label:'Soil Quality'}, {key:'atmo', label:'Atmosphere'}, {key:'water', label:'Water'}]} /> },
      { year: 2022, title: "New Facilities", desc: "Biophysical Science Building.", icon: <Building/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000" caption="Drug-Design Labs" /> }
    ]
  },
  smpcs: {
    id: "smpcs", title: "Maths, Physical & Comp Sciences", tagline: "Forecasting the future.", color: "bg-sky-900", heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072", website: "https://www.reading.ac.uk/smpcs", futureVision: "Global leader in AI simulations and climate-modelling.",
    timeline: [
      { year: 1892, title: "Early Maths", desc: "Foundations laid in University College.", icon: <Code/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000" caption="Historical Chalkboards" /> },
      { year: 1965, title: "Meteorology Est.", desc: "Formal department established.", icon: <CloudSun/>, bg: "bg-sky-50", component: <SorterGame question="Measurement Type" items={[ {label: 'Anemometer', options: ['Wind', 'Heat'], correctCategory: 'Wind'} ]} /> },
      { year: 1975, title: "ECMWF", desc: "ECMWF established at Shinfield.", icon: <Globe/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1590055531860-29a287a6c001?q=80&w=1000" caption="ECMWF Forecasting" /> },
      { year: 2007, title: "Nobel Peace Prize", desc: "IPCC contribution.", icon: <Award/>, bg: "bg-sky-50", component: <BuilderGame title="Temp Tracker" outcomeLabel="Data Accuracy" options={[{id:1, label:'Satellites', icon:<Globe/>, impact:50}, {id:2, label:'Buoys', icon:<Droplet/>, impact:40}]} /> },
      { year: 2018, title: "Climate Stripes", desc: "Prof. Ed Hawkins visualises global warming.", component: <ClimateStripes/>, icon: <Sun/>, bg: "bg-white" }
    ]
  },
  psychology: {
    id: "psychology", title: "Psychology & Clinical Language", tagline: "Understanding the mind.", color: "bg-purple-900", heroImage: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=2070", website: "https://www.reading.ac.uk/pcls", futureVision: "Global hub for behaviour-change science.",
    timeline: [
      { year: 1921, title: "First Lecturer", desc: "Roots begin with Albert Wolters.", icon: <Users/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1000" caption="Early Psychology Apparatus" /> },
      { year: 1950, title: "Language Dev", desc: "Child-language and dyslexia research.", icon: <MessageCircle/>, bg: "bg-purple-50", component: <TextSimulator text="Reading University pioneers research into how language develops and how it can break down." /> },
      { year: 2000, title: "Charlie Waller", desc: "Institute founded.", icon: <HeartPulse/>, bg: "bg-white", component: <BuilderGame title="Therapy Plan" outcomeLabel="Efficacy" options={[{id:1, label:'CBT', icon:<Brain/>, impact:50}, {id:2, label:'Mindfulness', icon:<HeartPulse/>, impact:30}]} /> },
      { year: 2025, title: "Centenary", desc: "100 years of psychology.", icon: <PartyPopper/>, bg: "bg-purple-50", component: <VideoPlayer thumbnail="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1000" videoUrl="#" caption="100 Years of Brain Science" /> }
    ]
  },
  ppe: {
    id: "ppe", title: "Philosophy, Politics & Economics", tagline: "Critical thinking about power.", color: "bg-indigo-900", heroImage: "https://images.unsplash.com/photo-1555848962-6e79363ec58f?q=80&w=2070", website: "https://www.reading.ac.uk/ppe", futureVision: "Designing just transitions to net-zero.",
    timeline: [
      { year: 1903, title: "Early Teaching", desc: "Philosophy & Economics begin.", icon: <BookOpen/>, bg: "bg-white", component: <BalanceSim factors={[{key:'price', label:'Price'}, {key:'demand', label:'Demand'}, {key:'supply', label:'Supply'}]} /> },
      { year: 1950, title: "Policy Impact", desc: "Hopkins & Wolfenden Reports.", icon: <Gavel/>, bg: "bg-indigo-50", component: <ImageCard src="https://images.unsplash.com/photo-1555421217-d877c0d3e670?q=80&w=1000" caption="The Wolfenden Report" /> },
      { year: 2012, title: "Trade-offs", desc: "Focus on inequality.", icon: <Scale/>, bg: "bg-white", component: <BalanceSim factors={[{key:'econ', label:'Economy'}, {key:'equity', label:'Equity'}, {key:'env', label:'Environment'}]} /> },
      { year: 2020, title: "Climate Justice", desc: "Political economy of climate.", icon: <Leaf/>, bg: "bg-indigo-50", component: <PolicyGraphSim title="Climate Policy" options={[{id:1, label:'Carbon Tax', emissions:40, jobs:-10, equity:-10}, {id:2, label:'Green Jobs', emissions:10, jobs:40, equity:20}]} /> }
    ]
  },
  sages: {
    id: "sages", title: "Archaeology, Geography & Env.", tagline: "Linking past to present.", color: "bg-stone-800", heroImage: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?q=80&w=2070", website: "https://www.reading.ac.uk/sages", futureVision: "Silchester as a living lab for landscape restoration.",
    timeline: [
      { year: 1892, title: "Early Geography", desc: "Surveying taught.", icon: <Globe/>, bg: "bg-white", component: <SorterGame question="Map Type" items={[{label:'Topographic', options:['Terrain', 'Political'], correctCategory:'Terrain'}]} /> },
      { year: 2000, title: "Silchester Dig", desc: "Excavations begin.", component: <SilchesterDig/>, icon: <Shovel/>, bg: "bg-stone-100" },
      { year: 2019, title: "Environs", desc: "Wider landscape project.", icon: <MapIcon/>, bg: "bg-white", component: <BuilderGame title="Roman Landscape" outcomeLabel="Resource Flow" options={[{id:1, label:'Farms', icon:<Tractor/>, impact:40}, {id:2, label:'Roads', icon:<MapIcon/>, impact:30}]} /> },
      { year: 2020, title: "Climate Systems", desc: "Modern adaptation.", icon: <CloudSun/>, bg: "bg-stone-100", component: <ImageCard src="https://images.unsplash.com/photo-1569107955562-f67341e98d9e?q=80&w=1000" caption="Climate-Land-People Infographic" /> }
    ]
  },
  built_env: {
    id: "built_env", title: "School of Built Environment", tagline: "Designing sustainable cities.", color: "bg-orange-800", heroImage: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070", website: "https://www.reading.ac.uk/built-environment", futureVision: "AI-based simulation tools for urban design.",
    timeline: [
      { year: 1870, title: "Early Planning", desc: "Architecture taught.", icon: <Palette/>, bg: "bg-white", component: <CompareSlider leftLabel="1890s Stone" rightLabel="2026 Timber" leftImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1518005052357-e9871951f3a2?q=80&w=1000" /> },
      { year: 1972, title: "School Founded", desc: "Formally established.", icon: <Building/>, bg: "bg-orange-50", component: <ImageCard src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000" caption="1970s Planning Studio" /> },
      { year: 2010, title: "Sustainable Cities", desc: "Low-carbon focus.", icon: <Leaf/>, bg: "bg-white", component: <BalanceSim factors={[{key:'car', label:'Cars'}, {key:'bike', label:'Bikes'}, {key:'ped', label:'Pedestrians'}]} /> },
      { year: 2020, title: "Malaysia Branch", desc: "Tropical architecture.", icon: <Globe/>, bg: "bg-orange-50", component: <ImageCard src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1000" caption="Reading-SBE Malaysia Campus" /> }
    ]
  },
  arts: {
    id: "arts", title: "Arts & Communication Design", tagline: "Shaping culture.", color: "bg-rose-900", heroImage: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070", website: "https://www.reading.ac.uk/arts", futureVision: "Global hub for immersive storytelling.",
    timeline: [
      { year: 1860, title: "Art Classes", desc: "Earliest roots of creative teaching.", icon: <Palette/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1502691876148-a84978e59af8?q=80&w=1000" caption="Historical Studios" /> },
      { year: 1975, title: "Typography Est.", desc: "First dedicated typography dept in UK.", component: <TypeLab/>, icon: <Type/>, bg: "bg-rose-50" },
      { year: 2024, title: "Cine Valley", desc: "Shinfield Studios links.", icon: <Film/>, bg: "bg-white", component: <SorterGame question="Production Stage" items={[{label:'Render', options:['VFX','Script'], correctCategory:'VFX'}]} /> }
    ]
  },
  humanities: {
    id: "humanities", title: "School of Humanities", tagline: "Exploring the human experience.", color: "bg-yellow-900", heroImage: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=2070", website: "https://www.reading.ac.uk/humanities", futureVision: "Interrogating climate and inequality.",
    timeline: [
      { year: 1892, title: "Early Classics", desc: "Foundations laid.", icon: <BookOpen/>, bg: "bg-white", component: <SorterGame question="Identify Era" items={[{label:'Gladius', options:['Roman','Modern'], correctCategory:'Roman'}]} /> },
      { year: 1906, title: "Ure Museum", desc: "Collections established.", icon: <Landmark/>, bg: "bg-yellow-50", component: <SimpleSlideshow images={[{url: "https://images.unsplash.com/photo-1544365558-35aa4afcf11f?q=80&w=1000", caption: "Greek Antiquities"}]} /> },
      { year: 2020, title: "Climate Ethics", desc: "Ethics in the anthropocene.", icon: <Scale/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000" caption="Ethics Seminar" /> }
    ]
  },
  languages: {
    id: "languages", title: "Literature and Languages", tagline: "Connecting the world.", color: "bg-teal-900", heroImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2073", website: "https://www.reading.ac.uk/literature-languages", futureVision: "Multilingualism and climate-discourse.",
    timeline: [
      { year: 1892, title: "Early English", desc: "Literature teaching begins.", icon: <MessageCircle/>, bg: "bg-white", component: <SorterGame question="Identify Language" items={[{label:'Bonjour', options:['French','German'], correctCategory:'French'}]} /> },
      { year: 1950, title: "Linguistics", desc: "Pioneering methodologies.", icon: <Globe/>, bg: "bg-teal-50", component: <BuilderGame title="Lesson Plan" outcomeLabel="Progress" options={[{id:1, label:'Reading', icon:<BookOpen/>, impact:25}, {id:2, label:'Speaking', icon:<MessageCircle/>, impact:25}]} /> },
      { year: 2020, title: "Discourse", desc: "Climate and migration narratives.", icon: <Leaf/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000" caption="Digital Text Analysis" /> }
    ]
  },
  law: {
    id: "law", title: "School of Law", tagline: "Justice in a changing world.", color: "bg-red-900", heroImage: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2070", website: "https://www.reading.ac.uk/law", futureVision: "Climate-justice-linked law.",
    timeline: [
      { year: 1926, title: "Law Roots", desc: "Early teaching.", icon: <Gavel/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1505664159854-232618df3632?q=80&w=1000" caption="1926 Library" /> },
      { year: 1950, title: "School Established", desc: "Formal school created.", icon: <Building/>, bg: "bg-red-50", component: <CompareSlider leftLabel="1950s Wood" rightLabel="2020s Digital" leftImage="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000" rightImage="https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?q=80&w=1000" /> },
      { year: 1980, title: "Env Law", desc: "Environmental regulation.", icon: <Scale/>, bg: "bg-white", component: <SorterGame question="Match Problem" items={[{label:'Pollution', options:['Environmental', 'Competition'], correctCategory:'Environmental'}]} /> },
      { year: 2020, title: "Climate Law", desc: "Net-zero frameworks.", icon: <Leaf/>, bg: "bg-red-50", component: <PolicyGraphSim title="Regulation" options={[{id:1, label:'Carbon Tax', emissions:40, jobs:-10, equity:-10}, {id:2, label:'Subsidies', emissions:10, jobs:30, equity:30}]} /> }
    ]
  },
  henley: {
    id: "henley", title: "Henley Business School", tagline: "Business for good.", color: "bg-blue-900", heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070", website: "https://www.henley.ac.uk", futureVision: "Global hub for climate-finance.",
    timeline: [
      { year: 1945, title: "Founded", desc: "Henley School of Management founded.", icon: <Briefcase/>, bg: "bg-white", component: <ImageCard src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000" caption="Greenlands Campus" /> },
      { year: 2008, title: "Merger", desc: "Joining University of Reading.", icon: <Award/>, bg: "bg-blue-50", component: <CompareSlider leftLabel="Henley Management" rightLabel="Henley Business School" leftImage="https://placehold.co/600x400/EEE/31343C?text=Henley+Logo" rightImage="https://placehold.co/600x400/EEE/31343C?text=Reading+Henley+Logo" /> },
      { year: 2020, title: "Impact Investing", desc: "Responsible business.", icon: <Globe/>, bg: "bg-white", component: <BalanceSim factors={[{key:'profit', label:'Profit'}, {key:'social', label:'Social'}, {key:'env', label:'Environment'}]} /> },
      { year: 2022, title: "FinTech Leadership", desc: "Prof. Andrew Urquhart named Top 1% Highly Cited for Crypto/FinTech.", icon: <Monitor/>, bg: "bg-blue-50", component: <ImageCard src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1000" caption="FinTech Regulation" credit="Clarivate Highly Cited" /> }
    ]
  },
  corp_learning: {
    id: "corp_learning", title: "Corporate Learning", tagline: "Leadership for a sustainable future.", color: "bg-slate-800", heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070", website: "https://www.henley.ac.uk/executive-education", futureVision: "Climate-action leadership.",
    timeline: [
      { year: 2000, title: "Exec Ed Begins", desc: "Bespoke programmes start.", icon: <Users/>, bg: "bg-white", component: <VideoPlayer thumbnail="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000" videoUrl="#" caption="Alumni Testimonial" /> },
      { year: 2010, title: "Leadership", desc: "ESG-performance programmes.", icon: <Zap/>, bg: "bg-slate-50", component: <BuilderGame title="Leader Builder" outcomeLabel="Impact" options={[{id:1, label:'Innovation', icon:<Zap/>, impact:30}, {id:2, label:'ESG', icon:<Globe/>, impact:50}]} /> },
      { year: 2020, title: "Just Transition", desc: "Climate-action programmes.", icon: <Leaf/>, bg: "bg-white", component: <PolicyGraphSim title="Transition Pathway" options={[{id:1, label:'Mitigation', emissions:50, jobs:10, equity:10}, {id:2, label:'Equity', emissions:0, jobs:10, equity:50}]} /> }
    ]
  }
};