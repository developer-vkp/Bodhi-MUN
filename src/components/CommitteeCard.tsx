import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Committee } from '../data/committees';

interface CommitteeCardProps {
  committee: Committee;
  onSelect: (committee: Committee) => void;
  onRegister: (committeeCode: string) => void;
}

export const CommitteeCard: React.FC<CommitteeCardProps> = ({
  committee,
  onSelect,
  onRegister,
}) => {
  return (
    <div className="group border border-[#E5E5E5] hover:border-[#AD3824] p-5 sm:p-6 bg-white transition-colors duration-200 flex flex-col justify-between">
      <div>
        {/* Top Bar: Red Number & Grade Badge */}
        <div className="flex items-center justify-between mb-3 border-b border-[#E5E5E5] pb-2.5">
          <span className="font-extrabold text-2xl sm:text-3xl text-[#AD3824]">
            {committee.number}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-[#F8F8F8] text-[#111111] border border-[#E5E5E5] uppercase">
            {committee.gradeEligibility}
          </span>
        </div>

        {/* Category Tag */}
        <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#AD3824] block mb-0.5">
          {committee.category} ARENA
        </span>

        {/* Code & Name */}
        <h3 className="font-black text-xl sm:text-2xl text-[#111111] uppercase tracking-tight group-hover:text-[#AD3824] transition-colors mb-0.5">
          {committee.code}
        </h3>
        <p className="text-xs font-bold text-[#666666] mb-3 uppercase line-clamp-1">
          {committee.name}
        </p>

        {/* Question Quote Statement */}
        <div className="mb-3 p-2.5 bg-[#F8F8F8] border-l-2 border-[#AD3824]">
          <p className="text-xs font-bold text-[#111111] italic leading-snug">
            "{committee.question}"
          </p>
        </div>

        {/* Agenda */}
        <p className="text-xs text-[#333333] line-clamp-3 leading-relaxed mb-4 font-medium">
          {committee.agenda}
        </p>

        {committee.freezeDate && (
          <div className="text-[10px] font-bold text-[#AD3824] uppercase tracking-wider mb-3">
            Freeze Date: {committee.freezeDate}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
        <button
          onClick={() => onSelect(committee)}
          className="text-xs font-extrabold uppercase tracking-wider text-[#111111] hover:text-[#AD3824] flex items-center gap-1 group/link"
        >
          <span>VIEW DETAILS</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </button>

        <button
          onClick={() => onRegister(committee.code)}
          className="px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#AD3824] text-white hover:bg-[#111111] transition-colors"
        >
          REGISTER
        </button>
      </div>
    </div>
  );
};
