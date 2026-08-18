import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventInfoBar } from './components/EventInfoBar';
import { About } from './components/About';
import { WhyBodhi } from './components/WhyBodhi';
import { CommitteeGrid } from './components/CommitteeGrid';
import { CommitteeDetailModal } from './components/CommitteeDetailModal';
import { ConferenceJourney } from './components/ConferenceJourney';
import { Schedule } from './components/Schedule';
import { RegistrationForm } from './components/RegistrationForm';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { LogoIntro } from './components/LogoIntro';
import { EditorialBreak } from './components/EditorialBreak';
import { Committee } from './data/committees';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [registerCommitteeCode, setRegisterCommitteeCode] = useState<string | undefined>(undefined);
  const [viewingAdmin, setViewingAdmin] = useState<boolean>(false);

  useEffect(() => {
    // Check hash for direct route (e.g. #admin)
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'admin') {
        setViewingAdmin(true);
      } else {
        setViewingAdmin(false);
        if (hash) setActiveSection(hash);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'admin') {
      setViewingAdmin(true);
      window.location.hash = 'admin';
      return;
    }

    setViewingAdmin(false);
    setActiveSection(sectionId);
    window.location.hash = sectionId;

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenRegister = (committeeCode?: string) => {
    setViewingAdmin(false);
    if (committeeCode) setRegisterCommitteeCode(committeeCode);
    handleNavigate('register');
  };

  if (viewingAdmin) {
    return (
      <div className="relative min-h-screen bg-brand-darker">
        {/* Simple top back button for Admin */}
        <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-white/10 text-xs">
          <span className="text-slate-400 font-bold">BODHI MUN 2026 SECRETARIAT PORTAL</span>
          <button
            onClick={() => handleNavigate('home')}
            className="px-3 py-1.5 rounded-lg bg-brand-primary text-white font-bold hover:bg-brand-secondary transition-colors"
          >
            ← BACK TO WEBSITE
          </button>
        </div>
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-darker text-slate-100 font-sans selection:bg-brand-primary selection:text-white">
      {/* Full-Screen Logo Intro Video Overlay */}
      <LogoIntro />

      {/* Navigation Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenRegister={() => handleOpenRegister()}
      />

      {/* Hero Section */}
      <Hero
        onOpenRegister={() => handleOpenRegister()}
        onExploreCommittees={() => handleNavigate('committees')}
      />

      {/* Compact Event Info Strip */}
      <EventInfoBar />

      {/* Editorial About Section */}
      <About />

      {/* Core Benefits */}
      <WhyBodhi />

      {/* 12 Committee Arenas */}
      <CommitteeGrid
        onSelectCommittee={(committee) => setSelectedCommittee(committee)}
        onRegisterCommittee={(code) => handleOpenRegister(code)}
      />

      {/* Committee Detail Modal / Drawer */}
      <CommitteeDetailModal
        committee={selectedCommittee}
        onClose={() => setSelectedCommittee(null)}
        onRegister={(code) => handleOpenRegister(code)}
      />

      {/* Visual Editorial Break / Transition */}
      <EditorialBreak />

      {/* Conference Journey Timeline */}
      <ConferenceJourney />

      {/* 2-Day Schedule */}
      <Schedule />

      {/* 4-Step Registration Form */}
      <RegistrationForm initialCommittee={registerCommitteeCode} />

      {/* FAQs */}
      <FAQ />

      {/* Contact Section */}
      <Contact />

      {/* Final Conversion CTA */}
      <FinalCTA onOpenRegister={() => handleOpenRegister()} />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
