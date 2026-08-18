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
    <section id="faq" className="py-12 sm:py-16 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              QUESTIONS & ANSWERS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              FREQUENTLY ASKED <span className="text-[#AD3824]">QUESTIONS</span>
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-bold uppercase tracking-wider">
            EVERYTHING YOU NEED TO KNOW ABOUT BODHI MUN 2026
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-[#E5E5E5] pb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(0);
              }}
              className={`px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-colors border ${
                activeCategory === cat
                  ? 'bg-[#AD3824] text-white border-[#AD3824]'
                  : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#AD3824]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List with Compact Separators */}
        <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-2.5 sm:py-3">
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left flex items-center justify-between gap-4 focus:outline-none group py-1.5"
                >
                  <span className="font-extrabold text-sm sm:text-base text-[#111111] uppercase tracking-tight group-hover:text-[#AD3824] transition-colors">
                    {faq.question}
                  </span>
                  <span className="font-mono text-lg font-bold text-[#AD3824] shrink-0">
                    {isOpen ? '—' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-1.5 pb-3 text-xs sm:text-sm text-[#333333] font-medium leading-relaxed max-w-3xl">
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
