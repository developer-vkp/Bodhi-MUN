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
  return (
    <div
      onClick={() => onSelect(committee)}
      className="group relative bg-white border-2 border-slate-200 hover:border-[#AD3824] p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl shadow-sm"
      style={{
        animationDelay: `${index * 50}ms`,
        ...(committee.backgroundPath ? {
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.15)), url("${committee.backgroundPath}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        } : {})
      }}
    >
      {/* Top Bodhi Red Accent Line that animates on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#AD3824] transition-colors duration-300" />

      <div>
        {/* Top Header: Prominent Number & Category Badge */}
        <div className="flex items-start justify-between gap-4 mb-4 border-b border-slate-200 pb-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#AD3824] leading-none group-hover:scale-105 transition-transform duration-200">
              {committee.number}
            </span>
            <span className="text-[10px] font-extrabold text-slate-500 tracking-widest uppercase">
              / 12
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] font-extrabold px-2.5 py-1 bg-slate-100 text-[#AD3824] border border-slate-300 uppercase tracking-wider">
              {committee.category}
            </span>
            <span className="text-[10px] font-bold text-slate-600">
              {committee.gradeEligibility}
            </span>
          </div>
        </div>

        {/* Large Committee Code & Name */}
        <div className="mb-4">
          <h3 className="text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight group-hover:text-[#AD3824] transition-colors leading-tight">
            {committee.code}
          </h3>
          <p className="text-xs sm:text-sm font-extrabold text-slate-700 uppercase tracking-wide mt-1">
            {committee.name}
          </p>
        </div>

        {/* Central Question Callout Box with High Contrast */}
        <div className="mb-4 p-3.5 bg-slate-50 border-l-4 border-[#AD3824] group-hover:bg-[#AD3824]/5 transition-colors border-y border-r border-slate-200">
          <p className="text-xs font-bold text-[#111111] italic leading-snug">
            "{committee.question}"
          </p>
        </div>

        {/* Short Agenda Preview */}
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-2 font-medium mb-4">
          {committee.agenda}
        </p>

        {committee.freezeDate && (
          <div className="inline-block text-[10px] font-extrabold text-[#AD3824] uppercase tracking-widest bg-[#AD3824]/10 px-2.5 py-1 border border-[#AD3824]/30 mb-4">
            Freeze Date: {committee.freezeDate}
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4 mt-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(committee);
          }}
          className="text-xs font-extrabold uppercase tracking-wider text-slate-900 group-hover:text-[#AD3824] flex items-center gap-1.5 transition-colors"
        >
          <span>VIEW DETAILS</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRegister(committee.code);
          }}
          className="px-4 py-2 text-xs font-extrabold uppercase tracking-wider bg-[#AD3824] text-white hover:bg-[#111111] transition-all duration-200 flex items-center gap-1 shadow-sm hover:shadow"
        >
          <span>REGISTER</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
