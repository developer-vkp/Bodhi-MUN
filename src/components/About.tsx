import React from 'react';
import { EVENT_DATA } from '../data/event';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-16 bg-white border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6">
        
        {/* Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Number Marker & Headline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-extrabold text-3xl sm:text-4xl text-[#AD3824]">01</span>
              <span className="text-[11px] font-extrabold tracking-widest text-[#AD3824] uppercase">
                ABOUT THE CONFERENCE
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] leading-tight tracking-tight uppercase">
              A ROOM WHERE <br />
              <span className="text-[#AD3824]">IDEAS COLLIDE.</span>
            </h2>

            <div className="w-12 h-1 bg-[#AD3824]" />

            <p className="text-xs sm:text-sm font-bold text-[#666666] tracking-wider uppercase">
              MORE THAN A DEBATE. A PLATFORM TO DISCUSS, DEBATE & DRIVE CHANGE.
            </p>
          </div>

          {/* Right Column: Narrative Copy & Pillars */}
          <div className="lg:col-span-7 space-y-4 text-[#333333] text-sm sm:text-base leading-relaxed font-normal">
            <p className="text-base sm:text-lg font-medium text-[#111111]">
              With <strong className="text-[#AD3824] font-extrabold">40 years of legacy</strong> in achieving academic excellence and nation-building, <strong className="text-[#111111] font-extrabold">Velammal</strong> stands as a symbol of resilience, vision, and commitment to shaping responsible citizens. More than an institution, it is a movement that empowers young minds to rise above limitations, think independently, and lead with integrity.
            </p>

            <p className="text-xs sm:text-sm text-[#333333]">
              <strong className="text-[#111111] font-bold">Ology Tech School</strong>, the progressive arm of Velammal, brings a future-ready approach to education. Fusing technology with tradition, and creativity with character, Ology is a hub of innovation where students are encouraged to challenge the ordinary and imagine the extraordinary.
            </p>

            <p className="text-xs sm:text-sm text-[#333333]">
              <strong className="text-[#AD3824] font-bold">BODHI MUN 2026</strong> is not merely a conference—it is an arena where ideas converge, perspectives evolve, and voices gain power. Through carefully curated committees and pressing global agendas, delegates negotiate with empathy, defend positions with rigor, and turn debate into meaningful resolutions.
            </p>

            {/* Pillar List separated by thin grey dividers */}
            <div className="pt-4 border-t border-[#E5E5E5] grid sm:grid-cols-2 gap-4">
              <div className="border-l-2 border-[#AD3824] pl-3">
                <h4 className="text-xs font-extrabold uppercase text-[#111111] tracking-wider">
                  DIPLOMACY & NEGOTIATION
                </h4>
                <p className="text-xs text-[#666666] mt-0.5">Build alliances and consensus across regional blocs.</p>
              </div>

              <div className="border-l-2 border-[#AD3824] pl-3">
                <h4 className="text-xs font-extrabold uppercase text-[#111111] tracking-wider">
                  PUBLIC SPEAKING
                </h4>
                <p className="text-xs text-[#666666] mt-0.5">Articulate arguments with confidence and decorum.</p>
              </div>

              <div className="border-l-2 border-[#AD3824] pl-3">
                <h4 className="text-xs font-extrabold uppercase text-[#111111] tracking-wider">
                  CRITICAL THINKING
                </h4>
                <p className="text-xs text-[#666666] mt-0.5">Deconstruct complex global constitutional issues.</p>
              </div>

              <div className="border-l-2 border-[#AD3824] pl-3">
                <h4 className="text-xs font-extrabold uppercase text-[#111111] tracking-wider">
                  GLOBAL AWARENESS
                </h4>
                <p className="text-xs text-[#666666] mt-0.5">Master UN frameworks and international policy.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
