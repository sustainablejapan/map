import React from 'react';
import AgriSandbox from '../components/interactives/AgriSandbox';
import TypeLab from '../components/interactives/TypeLab';
import ClimateStripes from '../components/interactives/ClimateStripes';
import SilchesterDig from '../components/interactives/SilchesterDig';
import { Microscope, Brain, Scale, Building, BookOpen } from 'lucide-react';

const IMAGES = {
  agri: "https://images.unsplash.com/photo-1625246333195-58197bd47d72?q=80&w=2070",
  type: "https://images.unsplash.com/photo-1560415755-bd80d7555eee?q=80&w=2070",
  met: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070",
  arch: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?q=80&w=2070",
  arts: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070",
  business: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
  science: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070",
  campus: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070"
};

// Generic Placeholder for missing interactives
const Placeholder = ({ icon: Icon, text }) => (
  <div className="p-10 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
    <Icon className="w-12 h-12 mx-auto mb-4 opacity-50" />
    <p className="font-bold">{text || "Interactive Component Coming Soon"}</p>
  </div>
);

export const schoolData = {
  // 1. Agriculture
  agriculture: {
    title: "Agriculture, Policy & Development",
    tagline: "Feeding the world while protecting the planet.",
    heroImage: IMAGES.agri,
    color: "bg-emerald-900",
    accent: "text-emerald-600",
    interactiveTitle: "Future Food & Land-Use Sandbox",
    interactiveComponent: <AgriSandbox />,
    timeline: [
      { year: 1892, title: "Teaching Begins", desc: "Early agriculture lectures commence." },
      { year: 1947, title: "Whiteknights Move", desc: "School established on 300+ acres of parkland." },
      { year: 1985, title: "Cocoa Protection", desc: "Developing agro-ecological systems in West Africa." },
      { year: 2024, title: "Tanners Farm", desc: "Acquisition of 635-acre site for future farming research." }
    ],
    futureVision: "Lead a UK-wide transition to climate-smart, resilient food systems."
  },

  // 2. Typography
  typography: {
    title: "Typography & Graphic Communication",
    tagline: "People talk about fonts. We talk about typefaces.",
    heroImage: IMAGES.type,
    color: "bg-slate-900",
    accent: "text-slate-600",
    interactiveTitle: "Type & Reading Lab",
    interactiveComponent: <TypeLab />,
    timeline: [
      { year: 1974, title: "Department Founded", desc: "First dedicated typography department in the UK." },
      { year: 2018, title: "Climate Stripes", desc: "Visualizing data for global impact." }
    ],
    futureVision: "Push AI-assisted type design and accessibility."
  },

  // 3. Meteorology / Maths / Phys (Keys: 'met' AND 'maths_phys' just in case)
  met: {
    title: "Meteorology & Climate Science",
    tagline: "Forecasting the future of our planet.",
    heroImage: IMAGES.met,
    color: "bg-sky-900",
    accent: "text-sky-600",
    interactiveTitle: "Climate Warming Stripes",
    interactiveComponent: <ClimateStripes />,
    timeline: [
      { year: 1965, title: "Department Founded", desc: "Establishing a world-class centre for weather." },
      { year: 2007, title: "Nobel Peace Prize", desc: "Reading scientists contribute key evidence to IPCC." }
    ],
    futureVision: "Use AI-augmented simulations to imagine multiple futures."
  },
  maths_phys: { // Alias for 'met'
    title: "Maths, Physical & Comp Sciences",
    tagline: "Modeling complex systems.",
    heroImage: IMAGES.met,
    color: "bg-sky-900",
    accent: "text-sky-600",
    interactiveTitle: "Climate Warming Stripes",
    interactiveComponent: <ClimateStripes />,
    timeline: [
      { year: 1965, title: "Meteorology", desc: "Department founded." },
      { year: 2007, title: "Nobel Prize", desc: "IPCC contribution recognized." }
    ],
    futureVision: "Harnessing AI to predict climate outcomes."
  },

  // 4. Archaeology / Environment
  archaeology: {
    title: "Archaeology",
    tagline: "Digging deep into human history.",
    heroImage: IMAGES.arch,
    color: "bg-stone-800",
    accent: "text-stone-600",
    interactiveTitle: "Silchester Excavation Tool",
    interactiveComponent: <SilchesterDig />,
    timeline: [
      { year: 2000, title: "Silchester Project", desc: "Beginning the long-term Roman town excavation." }
    ],
    futureVision: "Using ancient sites as 'living labs' for teaching climate adaptation."
  },
  environment: { // Alias
    title: "Archaeology, Geography & Env.",
    tagline: "Understanding landscapes and legacies.",
    heroImage: IMAGES.arch,
    color: "bg-stone-800",
    accent: "text-stone-600",
    interactiveTitle: "Silchester Excavation Tool",
    interactiveComponent: <SilchesterDig />,
    timeline: [
      { year: 2000, title: "Silchester", desc: "Town Life Project begins." },
      { year: 2020, title: "Climate Adaptation", desc: "Learning from the past for the future." }
    ],
    futureVision: "Integrating geography and archaeology for sustainability."
  },

  // 5. Arts
  arts: {
    title: "Arts & Creative Industries",
    tagline: "Shaping culture and communication.",
    heroImage: IMAGES.arts,
    color: "bg-rose-900",
    accent: "text-rose-600",
    interactiveTitle: "Creative Production",
    interactiveComponent: <Placeholder icon={BookOpen} text="Film Production Interactive" />,
    timeline: [
      { year: 1860, title: "School of Art", desc: "The creative spark of the university." },
      { year: 2024, title: "Cine Valley", desc: "Film production hub at Shinfield Studios." }
    ],
    futureVision: "Defining the future of creative media and storytelling."
  },

  // 6. Humanities
  humanities: {
    title: "Humanities",
    tagline: "Exploring the human experience.",
    heroImage: IMAGES.campus,
    color: "bg-orange-900",
    accent: "text-orange-600",
    interactiveTitle: "Digital Archives",
    interactiveComponent: <Placeholder icon={BookOpen} text="Archive Explorer" />,
    timeline: [
      { year: 1892, title: "University College", desc: "First cohort studies humanities." },
      { year: 1960, title: "Samuel Beckett", desc: "Archive established." }
    ],
    futureVision: "Preserving heritage while embracing digital humanities."
  },

  // 7. Business / Henley
  business: {
    title: "Henley Business School",
    tagline: "Business for good.",
    heroImage: IMAGES.business,
    color: "bg-indigo-900",
    accent: "text-indigo-600",
    interactiveTitle: "Market Simulation",
    interactiveComponent: <Placeholder icon={Scale} text="Market Trade Simulator" />,
    timeline: [
      { year: 1945, title: "Founded", desc: "Administrative Staff College." },
      { year: 2008, title: "Merger", desc: "Joining forces with Reading." }
    ],
    futureVision: "Championing responsible leadership and sustainable finance."
  },
  henley: { // Alias
    title: "Henley Business School",
    tagline: "Business for good.",
    heroImage: IMAGES.business,
    color: "bg-indigo-900",
    accent: "text-indigo-600",
    interactiveTitle: "Impact Investing",
    interactiveComponent: <Placeholder icon={Scale} text="Impact Investment Dashboard" />,
    timeline: [
      { year: 1945, title: "Founded", desc: "Administrative Staff College." },
      { year: 2008, title: "Merger", desc: "Joining forces with Reading." }
    ],
    futureVision: "Championing responsible leadership."
  },

  // 8. Biological Sciences
  biological: {
    title: "Biological Sciences",
    tagline: "Life, from molecules to ecosystems.",
    heroImage: IMAGES.science,
    color: "bg-green-900",
    accent: "text-green-600",
    interactiveTitle: "Ecosystem Builder",
    interactiveComponent: <Placeholder icon={Microscope} text="Ecosystem Playboard" />,
    timeline: [
      { year: 1906, title: "Cole Museum", desc: "Zoology museum founded." },
      { year: 1982, title: "Biodiversity", desc: "Long-term ecosystem dynamics research." }
    ],
    futureVision: "Restoring global biodiversity through systems biology."
  },

  // 9. Chemistry
  chemistry: {
    title: "Chemistry, Food & Pharmacy",
    tagline: "Molecular solutions for global health.",
    heroImage: IMAGES.science,
    color: "bg-blue-900",
    accent: "text-blue-600",
    interactiveTitle: "Formulation Lab",
    interactiveComponent: <Placeholder icon={Microscope} text="Chemistry Kitchen" />,
    timeline: [
      { year: 1926, title: "Food Science", desc: "Establishing food science discipline." },
      { year: 2010, title: "Green Pharma", desc: "Sustainable synthesis of medicines." }
    ],
    futureVision: "Green chemistry for a sustainable future."
  },

  // 10. Psychology
  psychology: {
    title: "Psychology & Language Sciences",
    tagline: "Understanding the mind.",
    heroImage: IMAGES.campus,
    color: "bg-purple-900",
    accent: "text-purple-600",
    interactiveTitle: "Behaviour Lab",
    interactiveComponent: <Placeholder icon={Brain} text="Nudge Engine" />,
    timeline: [
      { year: 1921, title: "Psychology", desc: "Early roots in philosophy." },
      { year: 2010, title: "CWI", desc: "Charlie Waller Institute for evidence-based treatments." }
    ],
    futureVision: "Improving mental health through evidence-based practice."
  },

  // 11. Built Environment
  built_env: {
    title: "Built Environment",
    tagline: "Designing sustainable cities.",
    heroImage: IMAGES.campus,
    color: "bg-orange-800",
    accent: "text-orange-500",
    interactiveTitle: "Street Design Tool",
    interactiveComponent: <Placeholder icon={Building} text="Street Designer" />,
    timeline: [
      { year: 1972, title: "Planning", desc: "Urban planning formalized." },
      { year: 2020, title: "Reading Malaysia", desc: "Tropical architecture focus." }
    ],
    futureVision: "Climate-adaptive urban environments."
  },
  
  // 12. PPE
  ppe: {
    title: "Philosophy, Politics & Economics",
    tagline: "Critical thinking for complex problems.",
    heroImage: IMAGES.campus,
    color: "bg-indigo-800",
    accent: "text-indigo-500",
    interactiveTitle: "Policy Simulator",
    interactiveComponent: <Placeholder icon={Scale} text="Policy Trade-Off Sim" />,
    timeline: [
      { year: 1960, title: "Politics", desc: "Department established." },
      { year: 2020, title: "Climate Justice", desc: "Focus on equitable transitions." }
    ],
    futureVision: "Evidence-driven policy analysis."
  }
};