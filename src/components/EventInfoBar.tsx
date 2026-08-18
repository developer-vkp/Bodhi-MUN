import React from 'react';
import { EVENT_DATA } from '../data/event';

export const EventInfoBar: React.FC = () => {
  const fields = [
    { label: 'DATE', value: EVENT_DATA.dates },
    { label: 'VENUE', value: EVENT_DATA.venue },
    { label: 'LOCATION', value: EVENT_DATA.location },
    { label: 'DELEGATES', value: EVENT_DATA.expectedDelegates },
    { label: 'COMMITTEES', value: `${EVENT_DATA.committeeCount} ARENAS` },
    { label: 'REGISTRATION FEE', value: `${EVENT_DATA.currency}${EVENT_DATA.registrationFee}` },
  ];

  return (
    <section className="bg-[#F8F8F8] border-b border-[#E5E5E5] py-4">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {fields.map((field, idx) => (
            <div
              key={idx}
              className={`group cursor-default ${
                idx !== fields.length - 1 ? 'lg:border-r lg:border-[#E5E5E5] lg:pr-4' : ''
              }`}
            >
              <span className="text-[10px] font-extrabold tracking-widest text-[#AD3824] uppercase block mb-1">
                {field.label}
              </span>
              <p className="text-xs sm:text-sm font-black text-[#111111] uppercase tracking-tight leading-snug group-hover:-translate-y-0.5 group-hover:text-[#AD3824] transition-all duration-200">
                {field.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
