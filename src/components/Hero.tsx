import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenRegister: () => void;
  onExploreCommittees: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegister, onExploreCommittees }) => {
  const bannerSrc = `${import.meta.env.BASE_URL}images/brand/bodhi-mun-hero-banner.png`.replace('//', '/');

  return (
    <section id="home" className="relative bg-white pt-6 pb-8 border-b border-[#E5E5E5] w-full flex flex-col justify-center">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6">
        
        {/* 3:1 Aspect Ratio Hero Banner Container with High-Contrast Border */}
        <div className="w-full aspect-[3/1] border-2 border-slate-300 shadow-sm bg-white flex items-center justify-center overflow-hidden">
          <img
            src={bannerSrc}
            alt="Bodhi MUN 2026 — Discuss. Debate. Drive Change."
            className="w-full h-full object-contain block"
          />
        </div>

        {/* Action CTAs with Micro-Interactions */}
        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={onOpenRegister}
            className="group w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-extrabold tracking-widest uppercase bg-[#AD3824] text-white border-2 border-[#AD3824] hover:bg-[#111111] hover:border-[#111111] transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
          >
            <span>REGISTER NOW</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreCommittees}
            className="w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-extrabold tracking-widest uppercase bg-white text-[#111111] border-2 border-slate-800 hover:bg-slate-900 hover:text-white transition-all duration-200 shadow-sm hover:shadow-md"
          >
            EXPLORE COMMITTEES
          </button>
        </div>

      </div>
    </section>
  );
};
