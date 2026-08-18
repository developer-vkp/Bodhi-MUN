import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenRegister: () => void;
  onExploreCommittees: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegister, onExploreCommittees }) => {
  const bannerSrc = `${import.meta.env.BASE_URL}images/brand/bodhi-mun-hero-banner.png`.replace('//', '/');

  return (
    <section id="home" className="relative bg-white pt-5 sm:pt-6 pb-6 sm:pb-8 border-b border-[#E5E5E5] w-full flex flex-col justify-center">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3:1 Aspect Ratio Hero Banner Container (1200 × 400 proportional) */}
        <div className="w-full aspect-[3/1] border border-[#E5E5E5] bg-white flex items-center justify-center">
          <img
            src={bannerSrc}
            alt="Bodhi MUN 2026 — Discuss. Debate. Drive Change."
            className="w-full h-full object-contain block"
          />
        </div>

        {/* Compact Action CTAs: Register Now & Explore Committees */}
        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={onOpenRegister}
            className="w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-extrabold tracking-widest uppercase bg-[#AD3824] text-white border border-[#AD3824] hover:bg-white hover:text-[#AD3824] transition-colors flex items-center justify-center gap-2"
          >
            <span>REGISTER NOW</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExploreCommittees}
            className="w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-extrabold tracking-widest uppercase bg-white text-[#111111] border border-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            EXPLORE COMMITTEES
          </button>
        </div>

      </div>
    </section>
  );
};
