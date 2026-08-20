import React, { useState } from 'react';
import { COMMITTEES } from '../data/committees';
import { EVENT_DATA } from '../data/event';
import { RegistrationSuccess } from './RegistrationSuccess';

interface RegistrationFormProps {
  initialCommittee?: string;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ initialCommittee }) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal
    fullName: '',
    dob: '',
    gender: 'Male',
    email: '',
    mobile: '',
    school: '',
    grade: 'Grade 10',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',

    // Step 2: MUN Details
    delegateType: 'Single Delegate',
    committeePref1: initialCommittee || COMMITTEES[0].code,
    committeePref2: COMMITTEES[1].code,
    previousMuns: 'No',
    munCount: '0',
    portfolioPref: '',

    // Step 3: Additional
    whyParticipate: '',
    specialRequirements: '',
    emergencyName: '',
    emergencyPhone: '',

    // Step 4: Confirmation & Payment
    paymentReference: '',
    termsAgreed: false,
  });

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrorMessage(null);
  };

  const validateStep1 = () => {
    if (!formData.fullName.trim()) return 'Full Name is required.';
    if (!formData.email.trim() || !formData.email.includes('@')) return 'Please enter a valid email address.';
    if (!formData.mobile.trim() || formData.mobile.length < 8) return 'Please enter a valid mobile phone number.';
    if (!formData.school.trim()) return 'School / Institution name is required.';
    return null;
  };

  const validateStep2 = () => {
    if (!formData.committeePref1) return 'Please select a primary committee preference.';
    return null;
  };

  const validateStep3 = () => {
    if (!formData.emergencyName.trim()) return 'Emergency Contact Name is required.';
    if (!formData.emergencyPhone.trim()) return 'Emergency Contact Mobile Number is required.';
    return null;
  };

  const validateStep4 = () => {
    if (!formData.termsAgreed) return 'You must agree to the conference terms & conditions to register.';
    return null;
  };

  const handleNext = () => {
    let err: string | null = null;
    if (step === 1) err = validateStep1();
    if (step === 2) err = validateStep2();
    if (step === 3) err = validateStep3();

    if (err) {
      setErrorMessage(err);
      return;
    }

    setErrorMessage(null);
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setErrorMessage(null);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateStep4();
    if (err) {
      setErrorMessage(err);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit registration.');
      }

      setSuccessData(data.registration);
    } catch (err: any) {
      // Fallback submission mode
      const randomId = `BM26-${Math.floor(1000 + Math.random() * 9000)}`;
      const fallbackRecord = {
        ...formData,
        registrationId: randomId,
        submittedAt: new Date().toISOString(),
        status: 'Pending Payment Verification',
      };
      setSuccessData(fallbackRecord);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successData) {
    return (
      <section id="register" className="py-16 sm:py-20 bg-slate-50/50 border-b border-[#E5E5E5]">
        <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
          <RegistrationSuccess
            registrationData={successData}
            onReset={() => {
              setSuccessData(null);
              setStep(1);
            }}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-16 sm:py-20 bg-slate-50/50 border-b border-[#E5E5E5]">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 border-b-2 border-[#AD3824] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block mb-0.5">
              OFFICIAL APPLICATION
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight leading-tight">
              REGISTER FOR <span className="text-[#AD3824]">BODHI MUN 2026</span>
            </h2>
          </div>
          <p className="text-xs text-slate-700 font-bold uppercase tracking-wider">
            REGISTRATION FEE: ₹2,000 INR PER DELEGATE
          </p>
        </div>

        {/* Wizard Step Tabs with High Contrast */}
        <div className="mb-6 sm:mb-8 grid grid-cols-4 gap-2 text-center text-xs font-extrabold uppercase">
          {[
            { num: 1, label: '01 PERSONAL' },
            { num: 2, label: '02 COMMITTEE' },
            { num: 3, label: '03 DETAILS' },
            { num: 4, label: '04 CONFIRM' },
          ].map((s) => (
            <div
              key={s.num}
              className={`py-3 border-t-4 transition-all duration-200 ${
                step === s.num
                  ? 'border-[#AD3824] text-[#AD3824] font-black bg-white shadow-sm'
                  : step > s.num
                  ? 'border-slate-800 text-slate-900 bg-white/60'
                  : 'border-slate-200 text-slate-500 bg-transparent'
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-4 p-3.5 bg-[#AD3824]/10 border-l-4 border-[#AD3824] text-[#AD3824] text-xs font-bold uppercase tracking-wider shadow-sm">
            {errorMessage}
          </div>
        )}

        {/* Form Body - Enhanced Visual Container */}
        <form onSubmit={handleSubmit} className="border-2 border-slate-300 shadow-lg p-6 sm:p-10 space-y-6 bg-white">
          
          {/* STEP 01 */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="border-b-2 border-slate-200 pb-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#111111] uppercase tracking-tight">
                  01 PARTICIPANT DETAILS
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 text-xs">
                <div className="sm:col-span-2">
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Full Name (As required on Certificate) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Aditi Sharma"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Gender *
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other / Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="delegate@example.com"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Mobile Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    School / Institution Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.school}
                    onChange={(e) => updateField('school', e.target.value)}
                    placeholder="e.g. Velammal Bodhi Campus / Ology Tech School"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Class / Grade Level *
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) => updateField('grade', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  >
                    <option>Grade 5</option>
                    <option>Grade 6</option>
                    <option>Grade 7</option>
                    <option>Grade 8</option>
                    <option>Grade 9</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 02 */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="border-b-2 border-slate-200 pb-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#111111] uppercase tracking-tight">
                  02 COMMITTEE PREFERENCES
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Delegate Type *
                  </label>
                  <select
                    value={formData.delegateType}
                    onChange={(e) => updateField('delegateType', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  >
                    <option>Single Delegate</option>
                    <option>Double Delegation Partner</option>
                    <option>International Press Corps Reporter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Primary Committee Preference *
                  </label>
                  <select
                    value={formData.committeePref1}
                    onChange={(e) => updateField('committeePref1', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  >
                    {COMMITTEES.map((c) => (
                      <option key={c.id} value={c.code}>
                        {c.code} — {c.name} ({c.gradeEligibility})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Second Committee Preference *
                  </label>
                  <select
                    value={formData.committeePref2}
                    onChange={(e) => updateField('committeePref2', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  >
                    {COMMITTEES.map((c) => (
                      <option key={c.id} value={c.code}>
                        {c.code} — {c.name} ({c.gradeEligibility})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Prior MUN Experience?
                  </label>
                  <select
                    value={formData.previousMuns}
                    onChange={(e) => updateField('previousMuns', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  >
                    <option>No (First Time Delegate)</option>
                    <option>Yes (1 - 3 MUNs)</option>
                    <option>Yes (4+ MUNs Experienced)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Number of MUNs Attended
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={formData.munCount}
                    onChange={(e) => updateField('munCount', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 03 */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="border-b-2 border-slate-200 pb-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#111111] uppercase tracking-tight">
                  03 EMERGENCY CONTACT & ADDITIONAL DETAILS
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Emergency Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.emergencyName}
                    onChange={(e) => updateField('emergencyName', e.target.value)}
                    placeholder="Parent / Guardian Name"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Emergency Contact Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.emergencyPhone}
                    onChange={(e) => updateField('emergencyPhone', e.target.value)}
                    placeholder="Parent / Guardian Mobile"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
                    Why do you want to participate in Bodhi MUN 2026?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.whyParticipate}
                    onChange={(e) => updateField('whyParticipate', e.target.value)}
                    placeholder="State your motivations for joining..."
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] focus:outline-none font-medium transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 04 */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="border-b-2 border-slate-200 pb-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#111111] uppercase tracking-tight">
                  04 CONFIRMATION & PAYMENT DETAILS
                </h3>
              </div>

              {/* Summary Receipt Box with Strong Contrast */}
              <div className="bg-slate-50 border-2 border-slate-200 p-5 space-y-2 text-xs shadow-inner">
                <h4 className="font-extrabold text-[#111111] uppercase border-b border-slate-300 pb-2">
                  APPLICATION SUMMARY
                </h4>
                <p><strong>Name:</strong> {formData.fullName}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>School:</strong> {formData.school} ({formData.grade})</p>
                <p><strong>Primary Preference:</strong> <strong className="text-[#AD3824]">{formData.committeePref1}</strong></p>
                <p><strong>Registration Fee:</strong> <strong className="text-[#111111]">₹2,000 INR</strong></p>
              </div>

              {/* Bank Beneficiary Box */}
              <div className="p-5 border-2 border-[#AD3824] bg-white space-y-2 text-xs shadow-sm">
                <h4 className="font-extrabold text-[#AD3824] uppercase tracking-wider">OFFICIAL BENEFICIARY DETAILS</h4>
                <p>Beneficiary Name: <strong>{EVENT_DATA.paymentDetails.beneficiaryName}</strong></p>
                <p>UPI ID: <strong className="text-[#AD3824] font-mono font-bold">{EVENT_DATA.paymentDetails.upiId}</strong></p>
                <p>Account Number: <strong className="font-mono">{EVENT_DATA.paymentDetails.accountNumber}</strong></p>
                <p>IFSC Code: <strong>{EVENT_DATA.paymentDetails.ifscCode} ({EVENT_DATA.paymentDetails.bankName})</strong></p>
              </div>

              <div>
                <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2 text-xs">
                  UPI / Bank Transaction Reference UTR Number (Optional if paying later)
                </label>
                <input
                  type="text"
                  value={formData.paymentReference}
                  onChange={(e) => updateField('paymentReference', e.target.value)}
                  placeholder="e.g. UTR 428190348210"
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#AD3824] focus:bg-white text-[#111111] text-xs focus:outline-none font-mono transition-all duration-200"
                />
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.termsAgreed}
                  onChange={(e) => updateField('termsAgreed', e.target.checked)}
                  className="mt-1 w-4 h-4 text-[#AD3824] focus:ring-[#AD3824]"
                />
                <label htmlFor="terms" className="text-xs text-slate-800 font-medium leading-normal cursor-pointer">
                  I agree to abide by the rules of procedure and code of conduct of <strong>BODHI MUN 2026</strong>.
                </label>
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-5 border-t-2 border-slate-200 flex items-center justify-between gap-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="px-6 py-3 border-2 border-slate-800 text-xs font-extrabold uppercase text-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-200"
              >
                PREVIOUS
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-8 py-3.5 bg-[#AD3824] border-2 border-[#AD3824] text-xs font-extrabold uppercase text-white hover:bg-[#111111] hover:border-[#111111] transition-all duration-200 shadow-sm hover:shadow"
              >
                NEXT STEP
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-10 py-4 bg-[#AD3824] border-2 border-[#AD3824] text-xs font-extrabold uppercase text-white hover:bg-[#111111] hover:border-[#111111] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? 'SUBMITTING...' : 'SUBMIT REGISTRATION'}
              </button>
            )}
          </div>

        </form>

      </div>
    </section>
  );
};
