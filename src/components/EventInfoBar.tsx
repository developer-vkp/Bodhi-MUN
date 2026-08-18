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
    <section className="bg-[#F8F8F8] border-b border-[#E5E5E5] py-3.5 sm:py-4">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {fields.map((field, idx) => (
            <div
              key={idx}
              className={`${
                idx !== fields.length - 1 ? 'lg:border-r lg:border-[#E5E5E5] lg:pr-4' : ''
              }`}
            >
              <span className="text-[9px] sm:text-[10px] font-extrabold tracking-widest text-[#AD3824] uppercase block mb-0.5">
                {field.label}
              </span>
              <p className="text-xs sm:text-sm font-extrabold text-[#111111] uppercase tracking-tight leading-snug">
                {field.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
