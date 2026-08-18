import React from 'react';

export const EditorialBreak: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 bg-white border-b border-[#E5E5E5] overflow-hidden">
      {/* Subtle Oversized Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.03]">
        <span className="text-[140px] sm:text-[220px] lg:text-[300px] font-black text-[#111111] leading-none tracking-tighter">
          2026
        </span>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-12 h-px bg-[#AD3824]" />
            <span className="text-xs font-extrabold text-[#AD3824] uppercase tracking-widest">
              VELAMMAL & OLOGY TECH SCHOOL
            </span>
            <span className="w-12 h-px bg-[#AD3824]" />
          </div>

          <h3 className="text-2xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight leading-tight">
            "A ROOM WHERE IDEAS COLLIDE AND <br className="hidden sm:inline" />
            <span className="text-[#AD3824]">DIPLOMACY TAKES SHAPE.</span>"
          </h3>

          <p className="text-xs sm:text-sm font-bold text-[#666666] uppercase tracking-wider">
            SEPTEMBER 11TH & 12TH, 2026 • OLOGY TECH SCHOOL, CHENNAI
          </p>
        </div>
      </div>
    </section>
  );
};
