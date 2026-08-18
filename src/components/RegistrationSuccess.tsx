import React, { useState } from 'react';
import { EVENT_DATA } from '../data/event';

interface RegistrationSuccessProps {
  registrationData: any;
  onReset: () => void;
}

export const RegistrationSuccess: React.FC<RegistrationSuccessProps> = ({
  registrationData,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    if (registrationData?.registrationId) {
      navigator.clipboard.writeText(registrationData.registrationId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-[#AD3824] p-8 sm:p-12 space-y-8 text-[#111111]">
      
      {/* Top Banner */}
      <div className="border-b-2 border-[#AD3824] pb-6 space-y-2">
        <span className="text-xs font-extrabold tracking-widest text-[#AD3824] uppercase block">
          APPLICATION SUBMITTED SUCCESSFULLY
        </span>
        <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
          REGISTRATION RECEIVED
        </h2>
        <p className="text-xs sm:text-sm text-[#333333] font-medium">
          Your delegate application for <strong>BODHI MUN 2026</strong> has been logged into the Secretariat database.
        </p>
      </div>

      {/* Registration ID Callout */}
      <div className="bg-[#F8F8F8] border border-[#E5E5E5] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#666666] block">
            OFFICIAL REGISTRATION ID
          </span>
          <span className="font-mono font-black text-2xl sm:text-3xl text-[#AD3824]">
            {registrationData?.registrationId || 'BM26-9821'}
          </span>
        </div>

        <button
          onClick={handleCopyId}
          className="px-5 py-2.5 bg-[#111111] text-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#AD3824] transition-colors"
        >
          {copied ? 'COPIED!' : 'COPY ID'}
        </button>
      </div>

      {/* Summary Table */}
      <div className="space-y-3 text-xs">
        <h4 className="font-extrabold text-sm text-[#111111] uppercase border-b border-[#E5E5E5] pb-2">
          DELEGATE RECEIPT SUMMARY
        </h4>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="border-b border-[#E5E5E5] pb-2">
            <span className="text-[#666666] uppercase block text-[10px]">Participant Name</span>
            <strong className="text-[#111111] font-extrabold text-sm">{registrationData?.fullName}</strong>
          </div>

          <div className="border-b border-[#E5E5E5] pb-2">
            <span className="text-[#666666] uppercase block text-[10px]">Email Address</span>
            <strong className="text-[#111111] font-bold">{registrationData?.email}</strong>
          </div>

          <div className="border-b border-[#E5E5E5] pb-2">
            <span className="text-[#666666] uppercase block text-[10px]">School / Institution</span>
            <strong className="text-[#111111] font-bold">{registrationData?.school}</strong>
          </div>

          <div className="border-b border-[#E5E5E5] pb-2">
            <span className="text-[#666666] uppercase block text-[10px]">First Committee Preference</span>
            <strong className="text-[#AD3824] font-extrabold">{registrationData?.committeePref1}</strong>
          </div>
        </div>
      </div>

      {/* Payment Instructions */}
      <div className="p-6 border border-[#AD3824] bg-[#F8F8F8] space-y-3 text-xs">
        <h4 className="font-extrabold text-sm text-[#AD3824] uppercase tracking-wider">
          PAYMENT & NEXT STEPS:
        </h4>
        <ol className="list-decimal list-inside space-y-1.5 text-[#333333] font-medium leading-relaxed">
          <li>
            Transfer registration fee of <strong>₹2,000 INR</strong> via UPI ID: <strong className="text-[#AD3824]">skillgro2024@indianbk</strong> (Beneficiary: SKILLGRO EDUCATIONAL PRIVATE LIMITED).
          </li>
          <li>
            Keep your Registration ID (<strong>{registrationData?.registrationId}</strong>) ready for check-in on Sept 11, 2026 at Ology Tech School.
          </li>
          <li>
            The Secretariat will email your official Country Allotment and Study Guide within 48 hours.
          </li>
        </ol>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-3 border border-[#111111] text-xs font-extrabold uppercase text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
        >
          SUBMIT ANOTHER REGISTRATION
        </button>

        <button
          onClick={() => window.print()}
          className="w-full sm:w-auto px-8 py-3 bg-[#AD3824] border border-[#AD3824] text-xs font-extrabold uppercase text-white hover:bg-white hover:text-[#AD3824] transition-colors"
        >
          PRINT / SAVE RECEIPT
        </button>
      </div>

    </div>
  );
};
