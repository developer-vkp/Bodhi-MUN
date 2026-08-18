import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Committee } from '../data/committees';

interface CommitteeDetailModalProps {
  committee: Committee | null;
  onClose: () => void;
  onRegister: (committeeCode: string) => void;
}

export const CommitteeDetailModal: React.FC<CommitteeDetailModalProps> = ({
  committee,
  onClose,
  onRegister,
}) => {
  if (!committee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/70">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white border-2 border-[#AD3824] shadow-none overflow-hidden max-h-[90vh] flex flex-col text-[#111111]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E5E5] bg-[#F8F8F8]">
          <div className="flex items-center gap-4">
            <span className="font-black text-3xl text-[#AD3824]">
              {committee.number}
            </span>
            <div>
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#AD3824] block">
                {committee.category} ARENA
              </span>
              <h3 className="font-extrabold text-xl text-[#111111] uppercase tracking-tight">
                {committee.code} — {committee.name}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#111111] hover:text-[#AD3824] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 text-xs sm:text-sm">
          
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4">
            <div>
              <span className="text-[#666666] font-bold uppercase block text-[10px]">ELIGIBILITY</span>
              <strong className="text-[#111111] font-extrabold uppercase">{committee.gradeEligibility}</strong>
            </div>

            {committee.freezeDate && (
              <div>
                <span className="text-[#666666] font-bold uppercase block text-[10px]">HISTORIC FREEZE DATE</span>
                <strong className="text-[#AD3824] font-extrabold uppercase">{committee.freezeDate}</strong>
              </div>
            )}

            <div>
              <span className="text-[#666666] font-bold uppercase block text-[10px]">FEE</span>
              <strong className="text-[#111111] font-extrabold uppercase">₹2,000 INR</strong>
            </div>
          </div>

          {/* Mandate Question */}
          <div className="bg-[#F8F8F8] border-l-4 border-[#AD3824] p-4">
            <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#AD3824] block mb-1">
              THE MANDATE QUESTION
            </span>
            <p className="text-sm font-bold text-[#111111] italic">
              "{committee.question}"
            </p>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-extrabold tracking-widest uppercase text-[#AD3824] mb-2">
              COMMITTEE OVERVIEW
            </h4>
            <p className="text-[#333333] leading-relaxed font-medium">
              {committee.fullDescription}
            </p>
          </div>

          {/* Official Agenda */}
          <div>
            <h4 className="text-xs font-extrabold tracking-widest uppercase text-[#AD3824] mb-2">
              OFFICIAL AGENDA
            </h4>
            <div className="p-4 bg-[#F8F8F8] border border-[#E5E5E5] font-semibold text-[#111111] leading-relaxed">
              {committee.agenda}
            </div>
          </div>

          {/* Key Discussion Points */}
          <div>
            <h4 className="text-xs font-extrabold tracking-widest uppercase text-[#111111] mb-3">
              KEY DISCUSSION & DEBATE AREAS
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {committee.keyDiscussionPoints.map((point, idx) => (
                <div key={idx} className="p-3 border border-[#E5E5E5] flex items-start gap-3">
                  <span className="font-extrabold text-[#AD3824] text-xs shrink-0">{idx + 1}.</span>
                  <p className="text-xs text-[#333333] font-medium">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Delegate Expectations */}
          <div>
            <h4 className="text-xs font-extrabold tracking-widest uppercase text-[#111111] mb-2">
              DELEGATE PREPARATION EXPECTATIONS
            </h4>
            <ul className="space-y-1.5 list-disc list-inside text-xs text-[#333333] font-medium">
              {committee.delegateExpectations.map((exp, idx) => (
                <li key={idx}>{exp}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E5E5E5] bg-[#F8F8F8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[#666666] font-bold uppercase">
            REGISTRATION INCLUDES KIT, LUNCH, & CERTIFICATE
          </span>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-6 py-2.5 text-xs font-bold uppercase text-[#111111] border border-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              CLOSE
            </button>
            <button
              onClick={() => {
                onClose();
                onRegister(committee.code);
              }}
              className="flex-1 sm:flex-none px-8 py-2.5 text-xs font-extrabold tracking-widest uppercase bg-[#AD3824] text-white border border-[#AD3824] hover:bg-white hover:text-[#AD3824] transition-colors flex items-center justify-center gap-2"
            >
              <span>REGISTER FOR {committee.code}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
