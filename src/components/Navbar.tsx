import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenRegister?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenRegister,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoSrc = `${import.meta.env.BASE_URL}images/brand/bodhi-mun-logo.jpg`.replace('//', '/');

  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'committees', label: 'COMMITTEES' },
    { id: 'register', label: 'REGISTER' },
    { id: 'faq', label: 'FAQS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5] h-16 sm:h-[68px] flex items-center">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between">
          
          {/* Official Bodhi MUN Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <img
              src={logoSrc}
              alt="Bodhi MUN 2026 Official Logo"
              className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-xs font-extrabold tracking-wider transition-colors uppercase ${
                    isActive
                      ? 'text-[#AD3824] border-b-2 border-[#AD3824] pb-0.5'
                      : 'text-[#111111] hover:text-[#AD3824]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-3">
            {onOpenRegister && (
              <button
                onClick={onOpenRegister}
                className="px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase bg-[#AD3824] text-white border border-[#AD3824] active:scale-95 transition-transform"
              >
                REGISTER
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#111111] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden bg-white border-b border-[#E5E5E5] px-4 pt-3 pb-5 shadow-lg">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left py-2 text-xs font-extrabold tracking-wider uppercase transition-colors border-b border-[#E5E5E5] ${
                  activeSection === link.id ? 'text-[#AD3824]' : 'text-[#333333]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
