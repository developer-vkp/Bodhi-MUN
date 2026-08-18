import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Committee } from '../data/committees';

interface CommitteeCardProps {
  committee: Committee;
  onSelect: (committee: Committee) => void;
  onRegister: (committeeCode: string) => void;
  index?: number;
}

export const CommitteeCard: React.FC<CommitteeCardProps> = ({
  committee,
  onSelect,
  onRegister,
  index = 0,
}) => {
  // Format poster path if available
  const posterSrc = committee.posterPath
    ? `${import.meta.env.BASE_URL}${committee.posterPath.replace(/^\//, '')}`.replace('//', '/')
    : null;

  return (
    <div
      onClick={() => onSelect(committee)}
      className="group relative bg-white border border-[#E5E5E5] hover:border-[#AD3824] p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-md"
      style={{
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Subtle Top Red Accent Indicator on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#AD3824] transition-colors duration-300" />

      <div>
        {/* Top Header: Prominent Number & Category Badge */}
        <div className="flex items-start justify-between gap-4 mb-4 border-b border-[#E5E5E5] pb-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#AD3824] leading-none group-hover:scale-105 transition-transform">
              {committee.number}
            </span>
            <span className="text-[10px] font-extrabold text-[#666666] tracking-widest uppercase">
              / 12
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] font-extrabold px-2.5 py-1 bg-[#F8F8F8] text-[#AD3824] border border-[#E5E5E5] uppercase tracking-wider">
              {committee.category}
            </span>
            <span className="text-[10px] font-bold text-[#666666]">
              {committee.gradeEligibility}
            </span>
          </div>
        </div>

        {/* Thematic Thumbnail for Fictional / Regional committees where applicable */}
        {committee.category === 'Fictional' && posterSrc && (
          <div className="mb-4 h-28 w-full overflow-hidden border border-[#E5E5E5] bg-[#F8F8F8] relative">
            <img
              src={posterSrc}
              alt={committee.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        )}

        {/* Large Committee Code & Name */}
        <div className="mb-4">
          <h3 className="text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight group-hover:text-[#AD3824] transition-colors leading-tight">
            {committee.code}
          </h3>
          <p className="text-xs sm:text-sm font-extrabold text-[#666666] uppercase tracking-wide mt-1">
            {committee.name}
          </p>
        </div>

        {/* Central Question Callout Box */}
        <div className="mb-4 p-3 bg-[#F8F8F8] border-l-2 border-[#AD3824] group-hover:bg-[#F3EBE9]/40 transition-colors">
          <p className="text-xs font-bold text-[#111111] italic leading-snug">
            "{committee.question}"
          </p>
        </div>

        {/* Short Agenda Preview (Concise, no tiny text spam) */}
        <p className="text-xs sm:text-sm text-[#333333] leading-relaxed line-clamp-2 font-medium mb-4">
          {committee.agenda}
        </p>

        {committee.freezeDate && (
          <div className="inline-block text-[10px] font-extrabold text-[#AD3824] uppercase tracking-widest bg-[#AD3824]/5 px-2 py-0.5 border border-[#AD3824]/20 mb-4">
            Freeze Date: {committee.freezeDate}
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between gap-4 mt-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(committee);
          }}
          className="text-xs font-extrabold uppercase tracking-wider text-[#111111] group-hover:text-[#AD3824] flex items-center gap-1.5 transition-colors"
        >
          <span>VIEW COMMITTEE</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRegister(committee.code);
          }}
          className="px-4 py-2 text-xs font-extrabold uppercase tracking-wider bg-[#AD3824] text-white hover:bg-[#111111] transition-colors flex items-center gap-1"
        >
          <span>REGISTER</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
