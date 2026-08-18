import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EVENT_DATA } from '../data/event';

interface FinalCTAProps {
  onOpenRegister: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenRegister }) => {
  return (
    <section className="relative py-14 sm:py-16 bg-white border-t-2 border-[#AD3824] border-b border-[#E5E5E5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        
        {/* Small Eyebrow */}
        <span className="text-[10px] sm:text-xs font-extrabold tracking-widest uppercase text-[#AD3824] block">
          SEPTEMBER 11TH & 12TH, 2026 • OLOGY TECH SCHOOL, CHENNAI
        </span>

        {/* Massive Editorial Headline */}
        <h2 className="text-4xl sm:text-6xl font-black text-[#111111] uppercase tracking-tight leading-tight">
          YOUR VOICE <br />
          <span className="text-[#AD3824]">CAN CHANGE</span> <br />
          THE ROOM.
        </h2>

        {/* Supporting Text */}
        <p className="text-sm sm:text-lg text-[#333333] font-semibold max-w-lg mx-auto">
          Step into the room. Make your argument. Shape the outcome.
        </p>

        {/* Sharp Action CTA */}
        <div className="pt-2 flex items-center justify-center">
          <button
            onClick={onOpenRegister}
            className="px-8 py-4 text-xs sm:text-sm font-extrabold tracking-widest uppercase bg-[#AD3824] text-white border border-[#AD3824] hover:bg-[#111111] hover:border-[#111111] transition-colors flex items-center gap-3"
          >
            <span>REGISTER FOR BODHI MUN 2026</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Fee & Specs note */}
        <p className="text-[11px] sm:text-xs text-[#666666] font-bold uppercase tracking-wider pt-2">
          REGISTRATION FEE: ₹2,000 INR • ₹10,000 TOP DELEGATE CASH PRIZE • 12 COMMITTEES
        </p>

      </div>
    </section>
  );
};
