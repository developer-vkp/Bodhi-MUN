import React from 'react';

export const ConferenceJourney: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'REGISTER',
      subtitle: 'APPLY ONLINE',
      description: 'Select your preferred committees, complete delegate details, and secure your seat.',
    },
    {
      number: '02',
      title: 'PREPARE',
      subtitle: 'STUDY GUIDES',
      description: 'Access official backgrounders, position paper templates, and rules of procedure.',
    },
    {
      number: '03',
      title: 'ARRIVE',
      subtitle: 'OLOGY TECH SCHOOL',
      description: 'Collect your delegate kit, badge, placard, and attend the Opening Ceremony.',
    },
    {
      number: '04',
      title: 'DEBATE',
      subtitle: 'COMMITTEE SESSIONS',
      description: 'Deliver opening statements, engage in moderated caucuses, and defend positions.',
    },
    {
      number: '05',
      title: 'NEGOTIATE',
      subtitle: 'UNMODERATED CAUCUSES',
      description: 'Form diplomatic blocs, author working papers, and draft multilateral resolutions.',
    },
    {
      number: '06',
      title: 'RESOLVE',
      subtitle: 'VOTE & WIN AWARDS',
      description: 'Vote on resolutions, solve crisis updates, and claim the ₹10,000 Top Delegate Prize.',
    },
  ];

  return (
    <section id="conference" className="py-12 sm:py-16 bg-white border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              THE DELEGATE ROADMAP
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              THE <span className="text-[#AD3824]">CONFERENCE</span>
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-bold uppercase tracking-wider">
            FROM APPLICATION TO RESOLUTION — YOUR 6-STEP JOURNEY TO EXCELLENCE
          </p>
        </div>

        {/* Horizontal Sequence Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="border-t-2 border-[#AD3824] pt-3 flex flex-col justify-between space-y-3"
            >
              <div>
                <span className="font-black text-2xl sm:text-3xl text-[#AD3824] block mb-1">
                  {step.number}
                </span>

                <h3 className="font-extrabold text-base sm:text-lg text-[#111111] uppercase tracking-tight">
                  {step.title}
                </h3>
                <span className="text-[9px] sm:text-[10px] font-extrabold text-[#AD3824] uppercase tracking-widest block mb-1.5">
                  {step.subtitle}
                </span>

                <p className="text-xs text-[#333333] leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>

              <div className="text-[10px] font-bold text-[#666666] uppercase tracking-wider">
                STEP {step.number} / 06
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
