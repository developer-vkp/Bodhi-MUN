import React from 'react';
import { ArrowRight } from 'lucide-react';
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
  // Desktop background positions for visual rhythm
  const bgPositions = ['center center', 'top right', 'center left', 'bottom right'];
  const desktopBgPosition = bgPositions[index % bgPositions.length];
  const bgScale = index % 2 === 0 ? 'md:scale-100' : 'md:scale-110';

  return (
    <div
      onClick={() => onSelect(committee)}
      className="group relative bg-[#FDFBF7] border border-slate-200 hover:border-[#AD3824]/40 rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all duration-300 ease-out md:hover:-translate-y-1.5 hover:shadow-xl shadow-sm active:scale-[0.98] h-auto min-h-[280px] md:min-h-[380px] sm:min-h-[420px] w-full"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Background Illustration (Mobile: Bottom-Right & 6% opacity | Desktop: Varies & 9% opacity) */}
      {committee.backgroundPath && (
        <div className="absolute inset-0 z-0 overflow-hidden mix-blend-multiply opacity-[0.06] md:opacity-[0.09] group-hover:opacity-[0.08] md:group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none flex items-end justify-end md:block">
          <div 
            className={`w-[85%] h-[85%] md:w-full md:h-full bg-no-repeat bg-contain md:bg-cover bg-right-bottom transition-transform duration-700 ease-out group-hover:scale-105 ${bgScale} ${
              desktopBgPosition === 'center center' ? 'md:bg-center' : 
              desktopBgPosition === 'top right' ? 'md:bg-right-top' : 
              desktopBgPosition === 'center left' ? 'md:bg-left' : 
              'md:bg-right-bottom'
            }`}
            style={{ 
              backgroundImage: `url("${committee.backgroundPath}")`
            }}
          />
        </div>
      )}

      {/* Content wrapper - Z-10 to stay above background */}
      <div className="relative z-10 flex flex-col h-full p-5 sm:p-5">
        
        {/* Top: Number / Category (Mobile: Space Between | Desktop: Next to each other) */}
        <div className="flex justify-between md:justify-start items-center md:gap-1.5 mb-auto pb-2 md:pb-4">
          <span className="text-[14px] md:text-[13px] font-extrabold text-[#AD3824] tracking-wider">
            {committee.number}
          </span>
          <span className="hidden md:inline text-slate-300 font-bold">/</span>
          <span className="text-[11px] md:text-[10px] uppercase font-bold text-slate-600 tracking-widest">
            {committee.category}
          </span>
        </div>

        {/* Description Panel (Mobile: Transparent & flowing | Desktop: Isolated panel) */}
        <div className="mt-6 md:mt-8 bg-transparent md:bg-[#FDFBF7]/95 md:backdrop-blur-md border-transparent md:border-slate-200/60 border md:shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-none md:rounded-[14px] p-0 md:p-5 sm:p-6 md:group-hover:border-[#AD3824]/30 transition-colors duration-300 flex flex-col gap-2 md:gap-3">
          
          <div>
            <h3 className="text-[22px] md:text-[20px] font-bold text-[#111111] uppercase tracking-tight group-hover:text-[#AD3824] transition-colors leading-tight">
              {committee.code}
            </h3>
            <p className="text-[13px] md:text-[11px] text-slate-500 italic tracking-wide mt-1">
              {committee.name}
            </p>
          </div>

          <p className="text-[14px] md:text-[11px] leading-[1.55] md:leading-[1.5] text-slate-700 line-clamp-3 md:line-clamp-3 mt-1 md:mt-0">
            {committee.shortDescription || committee.agenda}
          </p>

          <div className="mt-4 md:mt-2 pt-4 border-t border-slate-200 md:border-slate-100 flex items-center justify-between">
            <button
              type="button"
              className="flex items-center gap-1.5 text-[11px] md:text-[10px] font-bold uppercase tracking-widest text-[#111111] group-hover:text-[#AD3824] transition-colors min-h-[44px] md:min-h-0"
            >
              <span>VIEW DETAILS</span>
              <ArrowRight className="w-4 h-4 md:w-3.5 md:h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Subtle register button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRegister(committee.code);
              }}
              className="text-[10px] md:text-[9px] font-bold uppercase tracking-wider text-slate-400 hover:text-[#AD3824] transition-colors min-h-[44px] md:min-h-0 flex items-center"
            >
              REGISTER
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};
