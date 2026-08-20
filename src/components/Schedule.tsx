import React, { useState } from 'react';
import { SCHEDULE_DATA, INCLUSIONS_LIST } from '../data/schedule';

export const Schedule: React.FC = () => {
  const [activeDay, setActiveDay] = useState<number>(1);

  const currentSchedule = SCHEDULE_DATA.find((s) => s.dayNumber === activeDay) || SCHEDULE_DATA[0];

  return (
    <section id="schedule" className="py-12 sm:py-16 bg-[#F8F8F8] border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              CONFERENCE PROGRAMME
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              THE <span className="text-[#AD3824]">SCHEDULE</span>
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-bold uppercase tracking-wider">
            SEPTEMBER 11TH & 12TH, 2026 • OLOGY TECH SCHOOL, CHENNAI
          </p>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8 border-b border-[#E5E5E5] pb-3">
          {SCHEDULE_DATA.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => setActiveDay(day.dayNumber)}
              className={`px-6 py-2.5 text-xs font-extrabold uppercase tracking-widest transition-colors border ${
                activeDay === day.dayNumber
                  ? 'bg-[#AD3824] text-white border-[#AD3824]'
                  : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#AD3824]'
              }`}
            >
              DAY 0{day.dayNumber} — {day.dayNumber === 1 ? 'SEPT 11' : 'SEPT 12'}
            </button>
          ))}
        </div>

        {/* Programme Timetable */}
        <div className="bg-white border border-[#E5E5E5] p-5 sm:p-8 mb-8 sm:mb-10">
          <div className="border-b-2 border-[#111111] pb-3 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] uppercase tracking-widest block">
                OFFICIAL ITINERARY
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#111111] uppercase">
                {currentSchedule.date}
              </h3>
            </div>
            <span className="text-xs font-bold text-[#666666] uppercase">
              {currentSchedule.title}
            </span>
          </div>

          {/* Timetable Rows */}
          <div className="divide-y divide-[#E5E5E5]">
            {currentSchedule.items.map((item, idx) => (
              <div key={idx} className="py-3 sm:py-3.5 grid md:grid-cols-12 gap-2 md:gap-4 items-baseline">
                <div className="md:col-span-3">
                  <span className="font-mono text-xs font-bold text-[#AD3824] uppercase">
                    {item.time}
                  </span>
                </div>

                <div className="md:col-span-6">
                  <h4 className="font-extrabold text-sm sm:text-base text-[#111111] uppercase">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#333333] font-medium mt-0.5">
                    {item.description}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  {item.location && (
                    <span className="text-[10px] sm:text-[11px] font-bold text-[#666666] uppercase tracking-wider">
                      {item.location}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delegate Inclusions List */}
        <div className="border-t-2 border-[#AD3824] pt-6">
          <h3 className="text-lg sm:text-xl font-black text-[#111111] uppercase tracking-tight mb-4">
            CONFERENCE INCLUSIONS (INCLUDED IN ₹2,000 REGISTRATION FEE)
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INCLUSIONS_LIST.map((inc, idx) => (
              <div key={idx} className="border-l-2 border-[#AD3824] pl-3 space-y-0.5">
                <h4 className="text-xs sm:text-sm font-extrabold text-[#111111] uppercase">{inc.title}</h4>
                <p className="text-xs text-[#666666] font-medium">{inc.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
