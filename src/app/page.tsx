'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Send, 
  Plane, 
  Utensils, 
  Key, 
  Compass, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';

export default function IndochinePrivateLanding() {
  const [formData, setFormData] = useState({
    name: '',
    phoneOrZalo: '',
    corridor: 'vn-to-europe',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phoneOrZalo) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans selection:bg-[#C5A880] selection:text-black">
      {/* Top Discretion Bar */}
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
            <a href="#corridors" className="hidden md:inline-block text-slate-400 hover:text-[#C5A880] transition-colors">Corridors</a>
            <a href="#palate" className="hidden md:inline-block text-slate-400 hover:text-[#C5A880] transition-colors">The Palate Protocol</a>
            <a href="#dispatch" className="px-4 py-2 rounded-full border border-[#C5A880]/40 bg-[#C5A880]/10 text-[#C5A880] hover:bg-[#C5A880] hover:text-black transition-all font-medium">
              Private Desk
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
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
            Delivering uncompromised privacy, closed-door access, and culturally attuned multi-generational comfort for discerning families and business leaders.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#dispatch"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#C5A880] text-black font-semibold text-xs uppercase tracking-wider hover:bg-[#D4B791] transition-all flex items-center justify-center gap-2"
            >
              Consult Private Desk <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#preview"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 font-medium text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              Explore Sample Journey
            </a>
          </div>
        </div>
      </section>

      {/* Pillars of Distinction */}
      <section id="corridors" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center space-y-2 mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">Distinction in Execution</span>
          <h3 className="text-2xl md:text-3xl font-serif text-white">Why Discerning Families Choose Indochine Private</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-[#0D0F12] border border-white/5 hover:border-[#C5A880]/40 transition-all space-y-4">
            <div className="h-10 w-10 rounded-lg bg-[#16191F] border border-white/10 flex items-center justify-center text-[#C5A880]">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-serif text-white">Guaranteed Discretion & NDAs</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Airside VIP tarmac transfers bypassing public terminal lines. Tinted, unbranded executive fleets, and all chauffeurs and local hosts operating under binding non-disclosure agreements.
            </p>
          </div>

          <div id="palate" className="p-8 rounded-2xl bg-[#0D0F12] border border-white/5 hover:border-[#C5A880]/40 transition-all space-y-4">
            <div className="h-10 w-10 rounded-lg bg-[#16191F] border border-white/10 flex items-center justify-center text-[#C5A880]">
              <Utensils className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-serif text-white">The Palate & Elders Protocol</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Zero dietary fatigue. When traveling through Europe or America, our private culinary staff prepares simmered broths, hot tea services, and comforting palate recoveries for family elders on demand.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#0D0F12] border border-white/5 hover:border-[#C5A880]/40 transition-all space-y-4">
            <div className="h-10 w-10 rounded-lg bg-[#16191F] border border-white/10 flex items-center justify-center text-[#C5A880]">
              <Key className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-serif text-white">Closed-Doors Global Access</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              After-hours private museum tours, reserved luxury timepiece allocations in Place Vendôme, and private Ivy League campus walks guided by Vietnamese alumni and admissions consultants.
            </p>
          </div>
        </div>
      </section>

      {/* Sample Journey Preview */}
      <section id="preview" className="py-20 px-6 bg-[#0B0C0E] border-y border-white/5">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">Exemplary Curation</span>
              <h3 className="text-2xl md:text-3xl font-serif text-white">Curated 10-Day Grand Corridor</h3>
              <p className="text-xs text-slate-400 mt-1">Paris • French Riviera • Monaco</p>
            </div>
            <div className="text-xs text-[#C5A880] font-mono border border-[#C5A880]/30 px-3 py-1.5 rounded-lg bg-[#C5A880]/5">
              Protocol: Multi-Generational Family
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-[#07080A] border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#C5A880]/30 transition-all">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 rounded-lg bg-[#16191F] border border-white/10 text-[#C5A880] mt-1">
                  <Plane className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#C5A880]">Day 01 • Paris Tarmac</span>
                  <h5 className="text-base font-medium text-white">Airside Salon 200 & Mercedes-Maybach Transfer</h5>
                  <p className="text-xs text-slate-400 mt-1">Direct tarmac customs clearance. Escort to Cheval Blanc Paris. Hot herbal broth service prepared in-suite.</p>
                </div>
              </div>
              <span className="text-[11px] font-mono text-slate-500 uppercase">Private Aviation</span>
            </div>

            <div className="p-6 rounded-xl bg-[#07080A] border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#C5A880]/30 transition-all">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 rounded-lg bg-[#16191F] border border-white/10 text-[#C5A880] mt-1">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#C5A880]">Day 03 • Place Vendôme</span>
                  <h5 className="text-base font-medium text-white">Closed-Door Salon & Allocation Access</h5>
                  <p className="text-xs text-slate-400 mt-1">Private after-hours viewing for fine timepieces. Dedicated bilingual personal shopper managing in-lounge tax refunds.</p>
                </div>
              </div>
              <span className="text-[11px] font-mono text-slate-500 uppercase">Exclusive Access</span>
            </div>

            <div className="p-6 rounded-xl bg-[#07080A] border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#C5A880]/30 transition-all">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 rounded-lg bg-[#16191F] border border-white/10 text-[#C5A880] mt-1">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#C5A880]">Day 06 • Cap-Ferrat & Monaco</span>
                  <h5 className="text-base font-medium text-white">Private Yacht Charter & Supercar Corniche Drive</h5>
                  <p className="text-xs text-slate-400 mt-1">Catamaran charter off Île Sainte-Marguerite with private wellness therapist, followed by a pre-staged Ferrari drive.</p>
                </div>
              </div>
              <span className="text-[11px] font-mono text-slate-500 uppercase">Bespoke Touring</span>
            </div>
          </div>
        </div>
      </section>

      {/* Private Consultation Desk */}
      <section id="dispatch" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="p-8 md:p-12 rounded-3xl bg-[#0D0F12] border border-[#C5A880]/30 shadow-2xl relative">
          <div className="space-y-3 text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">Direct Communication</span>
            <h3 className="text-2xl md:text-3xl font-serif text-white">Initiate Private Travel Consultation</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Our Senior Desk Directors in Vietnam and California operate with strict legal discretion. Inquire confidentially below.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-base font-medium text-white">Inquiry Received with Discretion</h4>
              <p className="text-xs text-slate-300">
                A Senior Director will reach out directly through your designated secure line within 4 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Principal Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Mr. Nguyen / Family Office"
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
                <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Travel Corridor of Interest</label>
                <select 
                  value={formData.corridor}
                  onChange={(e) => setFormData({...formData, corridor: e.target.value})}
                  className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                >
                  <option value="vn-to-europe">Vietnam to Europe (France, Switzerland, UK, Italy)</option>
                  <option value="vn-to-us">Vietnam to United States (California, New York, Education Scouting)</option>
                  <option value="us-to-vn">United States / Global to Vietnam Bespoke Inbound</option>
                  <option value="bespoke">Multi-Destination Global Charter</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">Preliminary Scope & Preferences</label>
                <textarea 
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Estimated party size, multi-generational needs, or specific access requests..."
                  className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#C5A880] hover:bg-[#D4B791] text-black font-semibold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Submit Confidential Inquiry
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-500 text-xs space-y-3">
        <p className="tracking-widest uppercase text-[#C5A880] font-serif">Indochine Private Travel Office</p>
        <p className="text-[11px] max-w-md mx-auto">
          Operating out of Los Angeles, California and Ho Chi Minh City, Vietnam. All rights reserved.
        </p>
      </footer>
    </div>
  );
}