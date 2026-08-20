import React from 'react';
import { EVENT_DATA } from '../data/event';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        
        {/* Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Number Marker & Headline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono font-black text-3xl sm:text-4xl text-[#AD3824]">01</span>
              <span className="text-[11px] font-extrabold tracking-widest text-[#AD3824] uppercase">
                ABOUT THE CONFERENCE
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] leading-tight tracking-tight uppercase">
              A ROOM WHERE <br />
              <span className="text-[#AD3824]">IDEAS COLLIDE.</span>
            </h2>

            <div className="w-16 h-1.5 bg-[#AD3824]" />

            <p className="text-xs sm:text-sm font-bold text-slate-600 tracking-wider uppercase">
              MORE THAN A DEBATE. A PLATFORM TO DISCUSS, DEBATE & DRIVE CHANGE.
            </p>
          </div>

          {/* Right Column: Narrative Copy & Distinct Pillar Cards */}
          <div className="lg:col-span-7 space-y-5 text-slate-800 text-sm sm:text-base leading-relaxed font-normal">
            <p className="text-base sm:text-lg font-medium text-[#111111] bg-slate-50/70 p-4 border-l-4 border-[#AD3824] border-y border-r border-slate-200">
              With <strong className="text-[#AD3824] font-black">40 years of legacy</strong> in achieving academic excellence and nation-building, <strong className="text-[#111111] font-black">Velammal</strong> stands as a symbol of resilience, vision, and commitment to shaping responsible citizens. More than an institution, it is a movement that empowers young minds to rise above limitations, think independently, and lead with integrity.
            </p>

            <p className="text-xs sm:text-sm text-slate-700">
              <strong className="text-[#111111] font-bold">Ology Tech School</strong>, the progressive arm of Velammal, brings a future-ready approach to education. Fusing technology with tradition, and creativity with character, Ology is a hub of innovation where students are encouraged to challenge the ordinary and imagine the extraordinary.
            </p>

            <p className="text-xs sm:text-sm text-slate-700">
              <strong className="text-[#AD3824] font-bold">BODHI MUN 2026</strong> is not merely a conference—it is an arena where ideas converge, perspectives evolve, and voices gain power. Through carefully curated committees and pressing global agendas, delegates negotiate with empathy, defend positions with rigor, and turn debate into meaningful resolutions.
            </p>

            {/* Clearly Defined Pillar Cards */}
            <div className="pt-3 grid sm:grid-cols-2 gap-4">
              <div className="border-2 border-slate-200 bg-slate-50/60 p-4 border-l-4 border-l-[#AD3824] hover:border-[#AD3824] hover:bg-white transition-all duration-200 shadow-sm">
                <h4 className="text-xs font-black uppercase text-[#111111] tracking-wider">
                  DIPLOMACY & NEGOTIATION
                </h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">Build alliances and consensus across regional blocs.</p>
              </div>

              <div className="border-2 border-slate-200 bg-slate-50/60 p-4 border-l-4 border-l-[#AD3824] hover:border-[#AD3824] hover:bg-white transition-all duration-200 shadow-sm">
                <h4 className="text-xs font-black uppercase text-[#111111] tracking-wider">
                  PUBLIC SPEAKING
                </h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">Articulate arguments with confidence and decorum.</p>
              </div>

              <div className="border-2 border-slate-200 bg-slate-50/60 p-4 border-l-4 border-l-[#AD3824] hover:border-[#AD3824] hover:bg-white transition-all duration-200 shadow-sm">
                <h4 className="text-xs font-black uppercase text-[#111111] tracking-wider">
                  CRITICAL THINKING
                </h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">Deconstruct complex global constitutional issues.</p>
              </div>

              <div className="border-2 border-slate-200 bg-slate-50/60 p-4 border-l-4 border-l-[#AD3824] hover:border-[#AD3824] hover:bg-white transition-all duration-200 shadow-sm">
                <h4 className="text-xs font-black uppercase text-[#111111] tracking-wider">
                  GLOBAL AWARENESS
                </h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">Master UN frameworks and international policy.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
