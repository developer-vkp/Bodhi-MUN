import React, { useState } from 'react';
import { FAQ_DATA } from '../data/faq';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Registration', 'Conference', 'Payment'];

  const filteredFaqs = activeCategory === 'All'
    ? FAQ_DATA
    : FAQ_DATA.filter((f) => f.category === activeCategory);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        
        {/* Section Header */}
        <div className="mb-8 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              QUESTIONS & ANSWERS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              FREQUENTLY ASKED <span className="text-[#AD3824]">QUESTIONS</span>
            </h2>
          </div>
          <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">
            EVERYTHING YOU NEED TO KNOW ABOUT BODHI MUN 2026
          </p>
        </div>

        {/* Category Filters with Clear Borders */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 pb-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(0);
                }}
                className={`px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 border-2 ${
                  isActive
                    ? 'bg-[#AD3824] text-white border-[#AD3824] shadow-sm -translate-y-0.5'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-[#AD3824] hover:text-[#AD3824]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Distinct Card-Based Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border-2 transition-all duration-200 ${
                  isOpen
                    ? 'border-[#AD3824] bg-white shadow-md'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-400 hover:bg-white'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left flex items-center justify-between gap-4 p-4 sm:p-5 focus:outline-none group"
                >
                  <span className="font-black text-sm sm:text-base text-[#111111] uppercase tracking-tight group-hover:text-[#AD3824] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={`font-mono text-xl font-bold transition-transform duration-200 ${
                      isOpen ? 'text-[#AD3824] rotate-180' : 'text-slate-500'
                    }`}
                  >
                    {isOpen ? '—' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
