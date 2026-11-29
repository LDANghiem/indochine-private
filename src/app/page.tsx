//File: src/app/page.tsx

'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Send, 
  Utensils, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  GraduationCap,
  Building2,
  TrendingUp,
  MapPin,
  ChevronRight,
  Trophy,
  HeartPulse,
  MountainSnow,
  Watch,
  Loader2,
  AlertCircle
} from 'lucide-react';

interface TourCorridor {
  id: string;
  region: 'vietnam-inbound' | 'west-coast' | 'east-coast' | 'europe';
  title: string;
  subtitle: string;
  objective: string;
  badge: string;
  highlights: string[];
  protocol: string;
}

interface ExoticCollection {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  icon: React.ElementType;
}

export default function IndochinePrivateLanding() {
  const [activeTab, setActiveTab] = useState<'vietnam-inbound' | 'west-coast' | 'east-coast' | 'europe'>('vietnam-inbound');
  const [formData, setFormData] = useState({
    name: '',
    phoneOrZalo: '',
    corridor: 'The Emerald Karsts & Private Fleet Charter (Vietnam Inbound)',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const tours: TourCorridor[] = [
    // Vietnam Inbound (4)
    {
      id: 'vn-1',
      region: 'vietnam-inbound',
      title: 'The Emerald Karsts & Private Fleet Charter',
      subtitle: 'Hanoi • Lan Ha Bay • Ninh Binh',
      objective: 'Private Yachting & Cultural Solitude',
      badge: 'Northern Vietnam',
      highlights: [
        'Airside VIP tarmac arrival at Noi Bai (HAN) with Mercedes-Maybach transfer to Capella Hanoi or Sofitel Metropole',
        'Full-vessel private luxury yacht buyout in secluded Lan Ha Bay with private helicopter aerial tour',
        'Private evening acoustic recital at Hanoi Opera House & Michelin tasting at Hibana by Koki'
      ],
      protocol: 'VIP Fast-Track & Private Aviation'
    },
    {
      id: 'vn-2',
      region: 'vietnam-inbound',
      title: 'The Sovereign Coastline & Cliffside Sanctuary',
      subtitle: 'Ninh Thuận • Phú Yên • Cam Ranh',
      objective: 'Ultra-Luxury Villa Buyout & Wellness',
      badge: 'South-Central Coast',
      highlights: [
        'Private ocean-pool residence buyout at Amanoi and Zannier Hotels Bãi San Hô with dedicated butler',
        'Private speedboat charters to untouched coral coves and cliffside sunset dining with personal sommelier',
        'Bespoke holistic wellness and restorative spa rituals inside private lakeside pavilions'
      ],
      protocol: 'Complete Estate Discretion'
    },
    {
      id: 'vn-3',
      region: 'vietnam-inbound',
      title: 'Imperial Heritage & Royal Citadel Immersion',
      subtitle: 'Huế • Hội An • Mỹ Sơn Sanctuary',
      objective: 'Royal History & Artisanal Ateliers',
      badge: 'Central Heritage',
      highlights: [
        'After-hours private lantern-lit walkthrough of the Imperial City of Huế led by a senior royal historian',
        'Private antique wooden riverboat dinner on the Perfume River with live royal court musicians',
        'Beachfront villa stay at Four Seasons The Nam Hai with private master silk & tailoring studio visits'
      ],
      protocol: 'Curator-Led Private Access'
    },
    {
      id: 'vn-4',
      region: 'vietnam-inbound',
      title: 'Frontier Expedition: Sơn Đoòng & Southern Titans',
      subtitle: 'Quảng Bình • Ho Chi Minh City • Mekong Delta',
      objective: 'Rare Expedition & Commercial Briefings',
      badge: 'Expedition & Commerce',
      highlights: [
        'Priority permit orchestration and private helicopter logistics for Sơn Đoòng Cave (capped at 1,000/yr)',
        'Executive briefings in Ho Chi Minh City paired with private art collector studio visits & Anan Saigon dining',
        'Private luxury river cruiser charter through secluded Mekong Delta waterways'
      ],
      protocol: 'Helicopter & Executive Security'
    },

    // U.S. West Coast (4)
    {
      id: 'west-1',
      region: 'west-coast',
      title: 'Silicon Valley Vanguard & Elite Academics',
      subtitle: 'San Francisco • Palo Alto • Silicon Valley • Napa Valley',
      objective: 'Enterprise Access & Academic Scouting',
      badge: 'Northern California',
      highlights: [
        'Private walkthroughs & AI salons at Nvidia HQ (Voyager) and Google Bay View',
        'Curated private admissions walks at Stanford University & UC Berkeley with Vietnamese alumni',
        'Helicopter transfer to Napa Valley boutique estate buyout with private chef broth service'
      ],
      protocol: 'Discreet Chauffeur & Private Aviation'
    },
    {
      id: 'west-2',
      region: 'west-coast',
      title: 'Southern California Prestige & Entertainment Capital',
      subtitle: 'Los Angeles • Beverly Hills • Westwood • Newport Beach',
      objective: 'Academics & Commercial EB-5 Briefings',
      badge: 'Greater Los Angeles',
      highlights: [
        'Admissions-focused private tours of UCLA and USC engineering and business programs',
        'After-hours closed-door styling and allocations on Rodeo Drive and private studio dining',
        'Executive site inspection of vetted commercial real estate and regional center EB-5 projects in Orange County'
      ],
      protocol: 'Tinted Executive Maybach Fleet'
    },
    {
      id: 'west-3',
      region: 'west-coast',
      title: 'The California Horizon: Pacific Coast Highway Grand Tour',
      subtitle: 'San Francisco • Big Sur • Pebble Beach • Santa Barbara',
      objective: 'Grand Touring & Coastal Solitude',
      badge: 'PCH Coastal',
      highlights: [
        'Supercar fleet (Ferrari / Porsche 911) staged with private luggage chase vehicle',
        'Private estate stays at Post Ranch Inn and The Lodge at Pebble Beach with championship tee times',
        'Dedicated multi-generational pacing with daily elder comfort broths and herbal tea services'
      ],
      protocol: 'Multi-Generational Leisure'
    },
    {
      id: 'west-4',
      region: 'west-coast',
      title: 'Pacific Northwest Frontier & Global Titans',
      subtitle: 'Seattle • Bellevue • San Juan Islands • Oregon',
      objective: 'Global Titans & Wilderness Retreat',
      badge: 'Pacific Northwest',
      highlights: [
        'Executive alumni tours across Microsoft campus, Amazon Spheres, and private Boeing facilities',
        'Private campus scouting at University of Washington (UW) computer science & medical complexes',
        'Floatplane charter from Lake Union to private San Juan Island cove for fresh seafood culinary buyout'
      ],
      protocol: 'Floatplane & Executive Access'
    },

    // U.S. East Coast (4)
    {
      id: 'east-1',
      region: 'east-coast',
      title: 'The Ivy League & Heritage Corridor',
      subtitle: 'Boston • Cambridge • New England Prep Academies',
      objective: 'Ivy League & Boarding School Placement',
      badge: 'New England',
      highlights: [
        'Private student-led campus inspections of Harvard, MIT, and Tufts with collegiate admissions coaches',
        'Chauffeured inspection tours of Phillips Academy Andover, Phillips Exeter, and Groton School',
        'Private classic schooner charter off Cape Cod paired with private dining at The Newbury Boston'
      ],
      protocol: 'Academic Stewardship'
    },
    {
      id: 'east-2',
      region: 'east-coast',
      title: 'Empire Capital & Manhattan Salons',
      subtitle: 'New York City • Hudson Yards • Upper East Side',
      objective: 'High Finance & After-Hours Culture',
      badge: 'New York City',
      highlights: [
        'Penthouse suite base at The Carlyle or Aman New York with 24/7 dedicated bilingual host',
        'After-hours closed-door shopping salon buyouts at Bergdorf Goodman and Place Vendôme watchmakers',
        'Private Columbia and NYU visits paired with Hudson Yards institutional asset and EB-5 briefings'
      ],
      protocol: 'Airside VIP Terminal Bypass'
    },
    {
      id: 'east-3',
      region: 'east-coast',
      title: 'Capital Power & Mid-Atlantic Diplomacy',
      subtitle: 'Washington D.C. • Georgetown • Middleburg, VA',
      objective: 'Diplomatic Access & Renowned Academics',
      badge: 'Mid-Atlantic',
      highlights: [
        'Behind-the-ropes evening access to the Smithsonian institutions, Library of Congress, and Capitol Hill',
        'Private academic tours of Georgetown University and Johns Hopkins University campuses',
        'Equestrian countryside retreat to historic Virginia estates and private vineyard buyouts'
      ],
      protocol: 'Discreet Security & Government Liaison'
    },
    {
      id: 'east-4',
      region: 'east-coast',
      title: 'The Sunshine Sovereign: Finance & Coastal Estates',
      subtitle: 'Miami • Brickell • Palm Beach • Surfside',
      objective: 'Emerging Wealth & Oceanfront Leisure',
      badge: 'South Florida',
      highlights: [
        'Private beachfront villa stay at The Surf Club with day yacht charter through Biscayne Bay to Key West',
        'Curated briefings on Miami’s emerging financial corridor (Brickell) and trophy residential real estate',
        'Worth Avenue private salon access and private dining inside exclusive Palm Beach private member clubs'
      ],
      protocol: 'Yacht Charter & Waterfront Discretion'
    },

    // Europe & Global (4)
    {
      id: 'eu-1',
      region: 'europe',
      title: 'Old World Prestige & Haute Couture',
      subtitle: 'Paris • French Riviera • Monaco',
      objective: 'Curator Access & Haute Horlogerie',
      badge: 'France & Monaco',
      highlights: [
        'Airside VIP tarmac escort (Salon 200) directly to Cheval Blanc Paris with in-suite herbal recovery service',
        'After-hours private walkthrough of the Louvre or Musée d’Orsay led by a senior curator',
        'Supercar coastal rally from Monaco through the Corniches to Saint-Jean-Cap-Ferrat private villa'
      ],
      protocol: 'Closed-Doors European Grand Tour'
    },
    {
      id: 'eu-2',
      region: 'europe',
      title: 'Alpine Sovereignty & Swiss Watchmaking',
      subtitle: 'Geneva • Vallée de Joux • St. Moritz • Zurich',
      objective: 'Haute Horlogerie & Private Banking',
      badge: 'Switzerland',
      highlights: [
        'Private helicopter transfers between Geneva and Vallée de Joux for bench visits with master watchmakers',
        'Confidential wealth management & family office introductory briefings in Zurich',
        'Private lakeside suite buyout at Badrutt’s Palace St. Moritz with private alpine rail car & ski concierge'
      ],
      protocol: 'Helicopter & Swiss Discretion'
    },
    {
      id: 'eu-3',
      region: 'europe',
      title: 'Italian Renaissance, Supercars & Tuscan Estates',
      subtitle: 'Milan • Lake Como • Maranello • Tuscany',
      objective: 'Atelier Craft, Track Testing & Wine Estates',
      badge: 'Italy',
      highlights: [
        'Private vintage Riva Aquarama boat charter on Lake Como with private villa buyout at Villa d’Este',
        'Closed-door factory walkthrough and private track session in Maranello with former test drivers',
        'Medieval Tuscan castle buyout with private white truffle hunting and Michelin chef dining'
      ],
      protocol: 'Private Aviation & Estate Buyout'
    },
    {
      id: 'eu-4',
      region: 'europe',
      title: 'British Heritage, Royal Palaces & Scottish Highlands',
      subtitle: 'London • Oxford • St Andrews • Scottish Highlands',
      objective: 'Royal Access, Academics & Championship Golf',
      badge: 'United Kingdom',
      highlights: [
        'After-hours private viewing of the Crown Jewels at the Tower of London & Mayfair bespoke tailoring',
        'Private alumni-led admissions walks at Oxford University and leading British boarding schools',
        'Private jet to Scotland for St Andrews Old Course tee times, private castle stay & rare whisky cask tasting'
      ],
      protocol: 'Royal Protocol & Private Jet'
    }
  ];

  const exoticCollections: ExoticCollection[] = [
    {
      id: 'trophy-events',
      category: 'Spectacle & Paddock Access',
      title: 'Trophy Events & Paddock Suites',
      subtitle: 'Monaco • Las Vegas • Wimbledon • Augusta',
      description: 'Beyond standard VIP tickets. Private trackside berths, team garage access, and championship suites arranged through private allocations.',
      items: [
        'Formula 1 Monaco Grand Prix superyacht berth in Port Hercule & Paddock Club garage walkthroughs',
        'Wimbledon Debenture center-court hospitality & The Masters (Augusta) private estate buyouts',
        'Paris & Milan Fashion Week front-row invitations with private atelier fittings'
      ],
      icon: Trophy
    },
    {
      id: 'alpine-longevity',
      category: 'Executive Vitality',
      title: 'Swiss Longevity & Medical Sanctuaries',
      subtitle: 'Lake Geneva • St. Moritz • Merano',
      description: 'Restorative cellular longevity, comprehensive preventative diagnostics, and discreet wellness retreats at Europe’s premier medical clinics.',
      items: [
        'Private multi-day cellular revitalization programs at Clinique La Prairie & Chenot Palace',
        'Dedicated bilingual medical liaison & confidential clinical dossier coordination',
        'Private helicopter transfers from Zurich/Geneva directly to alpine lakeside suites'
      ],
      icon: HeartPulse
    },
    {
      id: 'wilderness-arctic',
      category: 'Extreme Solitude',
      title: 'Arctic Expeditions & Wilderness Buyouts',
      subtitle: 'Alaska • Amangiri Utah • Finnish Lapland',
      description: 'Complete buyouts of remote, untouched landscapes with dedicated aviation, expedition vessels, and private culinary teams.',
      items: [
        'Alaska private expedition yacht charter with onboard helicopter for untouched glacier heli-skiing',
        'Private jet into Utah/Wyoming red-rock sanctuaries (Amangiri) with private astronomers',
        'Finnish Lapland private glass-igloo estate & private icebreaker ship charter under the Aurora'
      ],
      icon: MountainSnow
    },
    {
      id: 'collector-pilgrimages',
      category: 'Connoisseur Access',
      title: 'Haute Horlogerie & First-Growth Pilgrimages',
      subtitle: 'Vallée de Joux • Bordeaux • St Andrews',
      description: 'Rare behind-the-scenes access tailored for serious timepiece collectors, fine wine investors, and championship golfers.',
      items: [
        'Helicopter transfers to Vallée de Joux for private bench sessions with independent Swiss master watchmakers',
        'Bordeaux Premier Grand Cru Classé private château harvest dinners & custom barrel blending',
        'Guaranteed tee times at St Andrews Old Course & Pebble Beach with private whisky cask tastings'
      ],
      icon: Watch
    }
  ];

  const filteredTours = tours.filter(tour => tour.region === activeTab);

  const getRegionLabel = (tab: typeof activeTab) => {
    switch (tab) {
      case 'vietnam-inbound': return 'Vietnam Inbound';
      case 'west-coast': return 'U.S. West Coast';
      case 'east-coast': return 'U.S. East Coast';
      case 'europe': return 'Europe & Global';
    }
  };

  const handleSelectToCustomize = (selectionTitle: string, type: 'Corridor' | 'Private Dossier') => {
    setSubmitted(false);
    setErrorMsg('');
    setFormData(prev => ({
      ...prev,
      corridor: type === 'Private Dossier'
        ? `${selectionTitle} (Private Dossier)`
        : `${selectionTitle} (${getRegionLabel(activeTab)})`,
      notes: type === 'Private Dossier'
        ? `Requesting confidential availability and pricing dossier for "${selectionTitle}".`
        : `Inquiry to customize the "${selectionTitle}" corridor for our party.`
    }));
    const element = document.getElementById('dispatch');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phoneOrZalo) return;

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to dispatch inquiry.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Connection error. Please try again.';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans selection:bg-[#C5A880] selection:text-black">
      {/* Navigation Bar */}
      <nav className="w-full border-b border-white/5 bg-[#0D0F12]/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full border border-[#C5A880]/40 flex items-center justify-center bg-[#16191F]">
              <ShieldCheck className="h-4 w-4 text-[#C5A880]" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">Private Travel Office</span>
              <h1 className="text-sm font-serif tracking-wide text-slate-100">INDOCHINE PRIVATE</h1>
            </div>
          </div>
          <div className="flex items-center space-x-6 text-xs">
            <a href="#corridors-section" className="hidden md:inline-block text-slate-400 hover:text-[#C5A880] transition-colors">Regional Corridors</a>
            <a href="#trophy-collections" className="hidden md:inline-block text-slate-400 hover:text-[#C5A880] transition-colors">Trophy & Exotic</a>
            <a href="#dispatch" className="px-4 py-2 rounded-full border border-[#C5A880]/40 bg-[#C5A880]/10 text-[#C5A880] hover:bg-[#C5A880] hover:text-black transition-all font-medium">
              Private Desk
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#C5A880]/10 via-transparent to-transparent opacity-60 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C5A880]/30 bg-[#C5A880]/5 text-[#C5A880] text-xs uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> By Private Invitation & Appointment
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight leading-tight">
            The Bespoke Travel Corridor Between Vietnam, Europe, and the Americas
          </h2>
          
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Uncompromised privacy, closed-doors access, private aviation & yachting, and culturally attuned multi-generational stewardship.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#corridors-section"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#C5A880] text-black font-semibold text-xs uppercase tracking-wider hover:bg-[#D4B791] transition-all flex items-center justify-center gap-2"
            >
              Explore 16 Signature Corridors <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#trophy-collections"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 font-medium text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              View Exotic & Trophy Dossiers
            </a>
          </div>
        </div>
      </section>

      {/* Core Distinctions */}
      <section id="palate" className="py-16 px-6 max-w-6xl mx-auto border-b border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <GraduationCap className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">Academic Placement</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Private alumni tours of Ivy League, Oxford, Stanford, UCLA, and elite boarding schools.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <Building2 className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">Enterprise Salons</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Executive access to Silicon Valley hubs, Swiss watchmakers, and bilateral commerce.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <TrendingUp className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">Commercial & EB-5</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Discreet regional center project tours and prime commercial asset inspections.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <Utensils className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">The Palate Protocol</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Dedicated culinary staff providing hot broths, Michelin dining, and elder dietary comfort.</p>
          </div>
        </div>
      </section>

      {/* Interactive Corridors Section */}
      <section id="corridors-section" className="py-20 px-6 max-w-6xl mx-auto space-y-12 border-b border-white/5">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">Bilateral Foundations</span>
          <h3 className="text-3xl md:text-4xl font-serif text-white">Signature Regional Corridors</h3>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Select a baseline journey—whether visiting Vietnam from abroad or traveling from Vietnam to the U.S. and Europe. Each itinerary is tailored end-to-end by your Senior Director.
          </p>

          {/* Tab Selector */}
          <div className="pt-6 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-xl bg-[#0D0F12] border border-white/10">
              <button
                onClick={() => setActiveTab('vietnam-inbound')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'vietnam-inbound'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Vietnam Inbound (4)
              </button>
              <button
                onClick={() => setActiveTab('west-coast')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'west-coast'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                U.S. West Coast (4)
              </button>
              <button
                onClick={() => setActiveTab('east-coast')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'east-coast'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                U.S. East Coast (4)
              </button>
              <button
                onClick={() => setActiveTab('europe')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'europe'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Europe & Global (4)
              </button>
            </div>
          </div>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTours.map((tour) => (
            <div 
              key={tour.id} 
              className="p-8 rounded-2xl bg-[#0D0F12] border border-white/10 hover:border-[#C5A880]/50 transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#C5A880] bg-[#C5A880]/10 border border-[#C5A880]/20 px-3 py-1 rounded-full uppercase">
                    {tour.badge}
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" /> {tour.protocol}
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-serif text-white group-hover:text-[#C5A880] transition-colors">{tour.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880]/80" /> {tour.subtitle}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#07080A] border border-white/5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Core Objective</span>
                  <p className="text-xs font-medium text-slate-200">{tour.objective}</p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold block">Curated Access Highlights</span>
                  {tour.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                      <ChevronRight className="w-3.5 h-3.5 text-[#C5A880] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <button
                  onClick={() => handleSelectToCustomize(tour.title, 'Corridor')}
                  className="w-full py-3 rounded-lg bg-white/5 hover:bg-[#C5A880] text-slate-200 hover:text-black font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-white/10 hover:border-[#C5A880]"
                >
                  Customize This Corridor <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bespoke Seasonal & Trophy Collections */}
      <section id="trophy-collections" className="py-20 px-6 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">Rare & Money-Can’t-Buy Access</span>
          <h3 className="text-3xl md:text-4xl font-serif text-white">Bespoke Seasonal & Trophy Collections</h3>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
            For milestones, collectors, and families seeking extraordinary global access—from Formula 1 Paddock berths and Swiss longevity clinics to Arctic icebreaker charters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {exoticCollections.map((collection) => {
            const IconComponent = collection.icon;
            return (
              <div 
                key={collection.id}
                className="p-8 rounded-2xl bg-gradient-to-b from-[#0D0F12] to-[#090A0D] border border-[#C5A880]/20 hover:border-[#C5A880]/60 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-lg bg-[#16191F] border border-[#C5A880]/30 text-[#C5A880]">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold block">{collection.category}</span>
                        <h4 className="text-lg font-serif text-white">{collection.title}</h4>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880]" /> {collection.subtitle}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {collection.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {collection.items.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-400">
                        <ChevronRight className="w-3.5 h-3.5 text-[#C5A880] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleSelectToCustomize(collection.title, 'Private Dossier')}
                    className="w-full py-3 rounded-lg bg-[#C5A880]/10 hover:bg-[#C5A880] text-[#C5A880] hover:text-black font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#C5A880]/30"
                  >
                    Request Private Dossier <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Private Consultation Desk */}
      <section id="dispatch" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="p-8 md:p-12 rounded-3xl bg-[#0D0F12] border border-[#C5A880]/30 shadow-2xl relative">
          <div className="space-y-3 text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">Direct Communication</span>
            <h3 className="text-2xl md:text-3xl font-serif text-white">Initiate Private Travel Consultation</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Operated with strict legal confidentiality and NDAs across our desks in Los Angeles and Vietnam.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-base font-medium text-white">Inquiry Dispatched with Complete Discretion</h4>
              <p className="text-xs text-slate-300">
                Our Senior Director has been alerted and will reach out via your designated secure line within 4 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs text-[#C5A880] underline hover:text-white cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Principal / Family Office Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Mr. Nguyen / Family Representative"
                    className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Secure Phone / Zalo / WhatsApp</label>
                  <input 
                    type="text" 
                    required
                    value={formData.phoneOrZalo}
                    onChange={(e) => setFormData({...formData, phoneOrZalo: e.target.value})}
                    placeholder="+84 9... / +1 ..."
                    className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Selected Corridor or Trophy Dossier</label>
                <input 
                  type="text"
                  value={formData.corridor}
                  onChange={(e) => setFormData({...formData, corridor: e.target.value})}
                  className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-[#C5A880] font-medium"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Family Scope, Dietary & Access Specifics</label>
                <textarea 
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Party size, university scouting targets, EB-5 projects of interest, or elder palate requirements..."
                  className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#C5A880] hover:bg-[#D4B791] disabled:opacity-60 text-black font-semibold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Encrypting & Dispatching...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Submit Confidential Inquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-500 text-xs space-y-3">
        <p className="tracking-widest uppercase text-[#C5A880] font-serif">Indochine Private Travel Office</p>
        <p className="text-[11px] max-w-md mx-auto">
          Direct Desks in Los Angeles, California and Ho Chi Minh City, Vietnam. All rights reserved.
        </p>
      </footer>
    </div>
  );
}