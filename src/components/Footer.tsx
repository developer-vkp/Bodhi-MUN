import React from 'react';
import { EVENT_DATA } from '../data/event';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const logoSrc = `${import.meta.env.BASE_URL}images/brand/bodhi-mun-logo.jpg`.replace('//', '/');

  const links = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'committees', label: 'COMMITTEES' },
    { id: 'conference', label: 'CONFERENCE' },
    { id: 'schedule', label: 'SCHEDULE' },
    { id: 'faq', label: 'FAQS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <footer className="bg-[#F8F8F8] text-[#333333] py-10 sm:py-12 border-t-2 border-[#AD3824] text-xs">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 space-y-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Col 1: Brand & Official Logo */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={logoSrc}
                alt="Bodhi MUN 2026 Official Logo"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </div>

            <p className="text-[#666666] max-w-sm leading-relaxed font-medium">
              Presented by <strong>Velammal & Ology Tech School</strong>. A premier Model United Nations platform fostering youth diplomacy, critical thinking, and decisive international leadership.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-[#111111] uppercase tracking-wider text-xs border-b border-[#E5E5E5] pb-1.5">
              NAVIGATION
            </h4>
            <ul className="space-y-1.5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#AD3824] transition-colors text-[#333333] font-bold text-xs uppercase"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Conference HQ Specs */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-extrabold text-[#111111] uppercase tracking-wider text-xs border-b border-[#E5E5E5] pb-1.5">
              CONFERENCE HEADQUARTERS
            </h4>
            <p className="text-[#333333]">
              <strong className="text-[#111111]">OLOGY TECH SCHOOL</strong><br />
              Mugalivakkam, Chennai, Tamil Nadu, India
            </p>
            <p className="text-[#333333]">
              Dates: <span className="text-[#AD3824] font-extrabold">September 11th & 12th, 2026</span><br />
              Registration Fee: <span className="text-[#111111] font-bold">₹2,000 INR</span>
            </p>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#666666] font-medium">
          <p>© 2026 BODHI MUN. All rights reserved. Velammal & Ology Tech School Ecosystem.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: All registration data is stored securely for conference operations only.'); }} className="hover:text-[#AD3824]">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: Delegate behavior is subject to MUN Rules of Procedure.'); }} className="hover:text-[#AD3824]">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
