import React from 'react';

export const WhyBodhi: React.FC = () => {
  const benefits = [
    {
      number: '01',
      title: 'THINK',
      tagline: 'Research beyond the headline.',
      description: 'Analyze complex constitutional treaties, geopolitical conflicts, and economic data before forming positions.',
    },
    {
      number: '02',
      title: 'DEBATE',
      tagline: 'Challenge ideas with clarity.',
      description: 'Engage in moderated caucuses with parliamentary decorum while holding state delegates accountable.',
    },
    {
      number: '03',
      title: 'NEGOTIATE',
      tagline: 'Find common ground.',
      description: 'Bridge ideological divides during unmoderated caucuses to author unified multilateral resolutions.',
    },
    {
      number: '04',
      title: 'LEAD',
      tagline: 'Influence the room.',
      description: 'Present draft resolutions, answer press cross-examinations, and direct committee voting blocs.',
    },
    {
      number: '05',
      title: 'COLLABORATE',
      tagline: 'Work with delegates from different perspectives.',
      description: 'Partner with students across schools, states, and backgrounds in an inclusive diplomatic environment.',
    },
    {
      number: '06',
      title: 'DRIVE CHANGE',
      tagline: 'Turn debate into meaningful resolutions.',
      description: 'Transform intellectual dialogue into actionable policy frameworks and vision paper commitments.',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F8F8F8] border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              CORE PILLARS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              WHY <span className="text-[#AD3824]">BODHI MUN?</span>
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-bold uppercase tracking-wider max-w-sm">
            SIX WAYS THIS CONFERENCE TRANSFORMS YOUNG VISIONARIES INTO GLOBAL LEADERS
          </p>
        </div>

        {/* Numbered Editorial List with Compact Separators */}
        <div className="divide-y divide-[#E5E5E5]">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className="py-4 sm:py-5 grid md:grid-cols-12 gap-3 md:gap-6 items-baseline group hover:bg-white px-3 sm:px-4 transition-colors"
            >
              {/* Red Number Marker */}
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="font-extrabold text-2xl sm:text-3xl text-[#AD3824]">
                  {item.number}
                </span>
                <span className="h-3 w-px bg-[#AD3824] hidden md:block" />
              </div>

              {/* Title */}
              <div className="md:col-span-3">
                <h3 className="font-extrabold text-lg sm:text-xl text-[#111111] tracking-tight uppercase group-hover:text-[#AD3824] transition-colors leading-tight">
                  {item.title}
                </h3>
                <span className="text-[11px] font-bold text-[#AD3824] block mt-0.5 uppercase tracking-wider">
                  {item.tagline}
                </span>
              </div>

              {/* Description */}
              <div className="md:col-span-7">
                <p className="text-xs sm:text-sm text-[#333333] leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
