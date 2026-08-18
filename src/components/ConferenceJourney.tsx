import React from 'react';

export const ConferenceJourney: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'REGISTER',
      subtitle: 'SELECT COMMITTEE',
      description: 'Choose your committee preferences, fill your delegate profile, and submit your registration.',
    },
    {
      number: '02',
      title: 'PREPARE',
      subtitle: 'STUDY BACKGROUNDERS',
      description: 'Examine official background guides, country profiles, and formulate your position papers.',
    },
    {
      number: '03',
      title: 'ARRIVE',
      subtitle: 'DAY 01 OPENING',
      description: 'Collect your delegate kit, badge, and official committee placard at Ology Tech School.',
    },
    {
      number: '04',
      title: 'DEBATE',
      subtitle: 'MODERATED CAUCUS',
      description: 'Deliver powerful opening statements, defend national policies, and challenge opposing blocs.',
    },
    {
      number: '05',
      title: 'NEGOTIATE',
      subtitle: 'UNMODERATED SESSIONS',
      description: 'Engage in diplomatic back-channel negotiations, author working papers, and form coalitions.',
    },
    {
      number: '06',
      title: 'RESOLVE',
      subtitle: 'PASS RESOLUTIONS',
      description: 'Vote on landmark resolutions, tackle live crisis updates, and contest for the ₹10,000 cash prize.',
    },
  ];

  return (
    <section id="conference" className="py-16 sm:py-20 bg-[#F8F8F8] border-b border-[#E5E5E5] relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 border-b-2 border-[#AD3824] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#AD3824]" />
              <span className="text-xs font-extrabold text-[#AD3824] tracking-widest uppercase">
                THE DELEGATE EXPERIENCE
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#111111] uppercase tracking-tight leading-none">
              CONFERENCE <span className="text-[#AD3824]">JOURNEY</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#666666] font-bold uppercase tracking-wider max-w-md">
            SIX DISTINCT PHASES FROM REGISTRATION TO DIPLOMATIC RESOLUTION
          </p>
        </div>

        {/* Immersive Connected Horizontal Timeline on Desktop */}
        <div className="relative pt-4">
          
          {/* Connecting Red Accent Line behind nodes (Desktop only) */}
          <div className="hidden lg:block absolute top-[42px] left-8 right-8 h-0.5 bg-[#E5E5E5] z-0">
            <div className="h-full bg-[#AD3824] w-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="group bg-white border border-[#E5E5E5] hover:border-[#AD3824] p-6 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-md cursor-default"
              >
                <div>
                  {/* Step Node Marker */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#AD3824] group-hover:scale-110 transition-transform">
                      {step.number}
                    </span>
                    <span className="w-3 h-3 border-2 border-[#AD3824] bg-white group-hover:bg-[#AD3824] transition-colors" />
                  </div>

                  <span className="text-[10px] font-extrabold text-[#AD3824] uppercase tracking-widest block mb-1">
                    {step.subtitle}
                  </span>

                  <h3 className="text-xl font-black text-[#111111] uppercase tracking-tight mb-2 group-hover:text-[#AD3824] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#333333] leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E5E5E5] flex items-center justify-between text-[10px] font-extrabold text-[#666666] uppercase">
                  <span>STAGE 0{idx + 1}</span>
                  <span className="text-[#AD3824] group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
