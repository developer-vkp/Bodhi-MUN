import React, { useState } from 'react';
import { COMMITTEES, Committee } from '../data/committees';
import { CommitteeCard } from './CommitteeCard';

interface CommitteeGridProps {
  onSelectCommittee: (committee: Committee) => void;
  onRegisterCommittee: (committeeCode: string) => void;
}

export const CommitteeGrid: React.FC<CommitteeGridProps> = ({
  onSelectCommittee,
  onRegisterCommittee,
}) => {
  const [filter, setFilter] = useState<'All' | 'Regional' | 'International' | 'Fictional' | 'Press'>('All');

  const categories = ['All', 'Regional', 'International', 'Fictional', 'Press'] as const;

  const filteredCommittees = filter === 'All'
    ? COMMITTEES
    : COMMITTEES.filter(c => c.category === filter);

  return (
    <section id="committees" className="py-12 sm:py-16 bg-white border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              CHOOSE YOUR ARENA
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              THE <span className="text-[#AD3824]">COMMITTEES</span>
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-bold uppercase tracking-wider">
            12 SPECIALIZED COMMITTEES ACROSS REGIONAL, INTERNATIONAL & FICTIONAL ARENAS
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-[#E5E5E5] pb-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 text-xs font-extrabold tracking-wider uppercase transition-colors border ${
                filter === cat
                  ? 'bg-[#AD3824] text-white border-[#AD3824]'
                  : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#AD3824] hover:text-[#AD3824]'
              }`}
            >
              {cat} {cat !== 'All' ? 'COMMITTEES' : ''} ({cat === 'All' ? COMMITTEES.length : COMMITTEES.filter(c => c.category === cat).length})
            </button>
          ))}
        </div>

        {/* Committee Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredCommittees.map(committee => (
            <CommitteeCard
              key={committee.id}
              committee={committee}
              onSelect={onSelectCommittee}
              onRegister={onRegisterCommittee}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
