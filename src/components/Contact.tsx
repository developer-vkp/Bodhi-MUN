import React from 'react';
import { EVENT_DATA } from '../data/event';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 bg-[#F8F8F8] border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              LET'S <span className="text-[#AD3824]">TALK.</span>
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-bold uppercase tracking-wider">
            SECRETARIAT CONTACTS & VENUE INFORMATION
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Contacts & Bank Details */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Contacts */}
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold tracking-widest text-[#AD3824] uppercase border-b border-[#E5E5E5] pb-1.5">
                ORGANIZING COMMITTEE CONTACTS
              </h3>

              <div className="space-y-2.5">
                {EVENT_DATA.contacts.map((contact, idx) => (
                  <div key={idx} className="bg-white p-4 border border-[#E5E5E5] flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold text-[#666666] uppercase block">
                        {contact.role}
                      </span>
                      <h4 className="font-extrabold text-sm sm:text-base text-[#111111] uppercase">
                        {contact.name}
                      </h4>
                    </div>

                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      className="px-3.5 py-1.5 bg-[#AD3824] text-white text-xs font-extrabold tracking-wider uppercase hover:bg-[#111111] transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Venue Specs */}
            <div className="bg-white p-5 border border-[#E5E5E5] space-y-1.5">
              <span className="text-[10px] font-extrabold tracking-widest text-[#AD3824] uppercase block">
                CONFERENCE VENUE
              </span>
              <h4 className="font-extrabold text-base text-[#111111] uppercase">
                {EVENT_DATA.venueFull}
              </h4>
              <p className="text-xs text-[#666666] font-medium">
                Conveniently located in Mugalivakkam, Chennai with state-of-the-art committee auditoriums.
              </p>
            </div>

            {/* Beneficiary Details */}
            <div className="bg-white p-5 border border-[#AD3824] space-y-2.5 text-xs">
              <h4 className="font-extrabold text-[#AD3824] uppercase tracking-wider border-b border-[#E5E5E5] pb-1.5">
                REGISTRATION PAYMENT DETAILS
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5 text-[#111111]">
                <div>
                  <span className="text-[#666666] block font-bold uppercase text-[10px]">Beneficiary Name</span>
                  <strong className="font-bold">{EVENT_DATA.paymentDetails.beneficiaryName}</strong>
                </div>

                <div>
                  <span className="text-[#666666] block font-bold uppercase text-[10px]">UPI ID</span>
                  <strong className="text-[#AD3824] font-mono font-extrabold">{EVENT_DATA.paymentDetails.upiId}</strong>
                </div>

                <div>
                  <span className="text-[#666666] block font-bold uppercase text-[10px]">Account Number</span>
                  <strong className="font-mono">{EVENT_DATA.paymentDetails.accountNumber}</strong>
                </div>

                <div>
                  <span className="text-[#666666] block font-bold uppercase text-[10px]">IFSC Code & Bank</span>
                  <strong>{EVENT_DATA.paymentDetails.ifscCode} ({EVENT_DATA.paymentDetails.bankName})</strong>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-7 border border-[#E5E5E5] space-y-4">
            <h3 className="text-lg font-black text-[#111111] uppercase tracking-tight border-b border-[#E5E5E5] pb-2">
              DIRECT SECRETARIAT INQUIRY
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for contacting Bodhi MUN 2026 Secretariat! We will respond shortly.');
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="delegate@example.com"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Mobile Phone"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-1">
                  Inquiry Details *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="State your question or delegation inquiry..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] focus:outline-none font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-xs font-extrabold tracking-widest uppercase bg-[#AD3824] text-white border border-[#AD3824] hover:bg-[#111111] transition-colors"
              >
                SEND INQUIRY
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
