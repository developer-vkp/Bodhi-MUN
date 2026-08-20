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

  const categories = [
    { id: 'All', label: 'ALL ARENAS', count: COMMITTEES.length },
    { id: 'Regional', label: 'REGIONAL', count: COMMITTEES.filter(c => c.category === 'Regional').length },
    { id: 'International', label: 'INTERNATIONAL', count: COMMITTEES.filter(c => c.category === 'International').length },
    { id: 'Fictional', label: 'FICTIONAL', count: COMMITTEES.filter(c => c.category === 'Fictional').length },
    { id: 'Press', label: 'PRESS CORPS', count: COMMITTEES.filter(c => c.category === 'Press').length },
  ] as const;

  const filteredCommittees = filter === 'All'
    ? COMMITTEES
    : COMMITTEES.filter(c => c.category === filter);

  return (
    <section id="committees" className="py-16 sm:py-20 bg-white border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        
        {/* Editorial Section Introduction */}
        <div className="mb-12 border-b-2 border-[#AD3824] pb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-[#AD3824]" />
                <span className="text-xs font-extrabold text-[#AD3824] tracking-widest uppercase">
                  THE COMMITTEES
                </span>
              </div>

              <h2 className="text-[34px] sm:text-[42px] md:text-6xl lg:text-7xl font-black text-[#111111] uppercase tracking-tight leading-[1.1] md:leading-none break-words">
                12 ARENAS. <br />
                <span className="text-[#AD3824]">12 PERSPECTIVES.</span> <br />
                ONE ROOM.
              </h2>
            </div>

            <div className="max-w-md space-y-2 lg:text-right">
              <p className="text-sm sm:text-base font-bold text-[#111111] uppercase tracking-wide">
                CHOOSE YOUR AREA. RESEARCH YOUR POSITION.{' '}
                <span className="text-[#AD3824] font-black">ENTER THE DEBATE.</span>
              </p>
              <p className="text-[13px] sm:text-sm text-[#666666] leading-relaxed">
                From high-stakes UN crisis chambers to regional legislative assemblies and immersive fictional universes.
              </p>
            </div>
          </div>
        </div>

        {/* Clean Segmented Filter Navigation - Horizontally scrollable on mobile */}
        <div className="flex overflow-x-auto items-center gap-2 mb-8 md:mb-10 pb-2 md:pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {categories.map((cat) => {
            const isActive = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`snap-start flex-shrink-0 whitespace-nowrap px-5 py-2.5 text-[11px] md:text-xs font-extrabold tracking-widest uppercase transition-all duration-200 border active:scale-[0.98] md:active:scale-100 ${
                  isActive
                    ? 'bg-[#AD3824] text-white border-[#AD3824] shadow-sm md:-translate-y-0.5'
                    : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#AD3824] hover:text-[#AD3824]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`ml-2 px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#F8F8F8] text-[#666666]'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Spacious 3-Column Desktop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredCommittees.map((committee, idx) => (
            <CommitteeCard
              key={committee.id}
              committee={committee}
              index={idx}
              onSelect={onSelectCommittee}
              onRegister={onRegisterCommittee}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
