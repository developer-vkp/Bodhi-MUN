export interface EventMetadata {
  title: string;
  shortTitle: string;
  tagline: string;
  theme: string;
  dates: string;
  startDate: string;
  endDate: string;
  venue: string;
  venueFull: string;
  location: string;
  registrationFee: number;
  currency: string;
  topDelegatePrize: string;
  expectedDelegates: string;
  committeeCount: number;
  organizer: string;
  parentOrganization: string;
  legacyYears: number;
  contacts: {
    name: string;
    role: string;
    phone: string;
  }[];
  paymentDetails: {
    beneficiaryName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    upiId: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
  };
}

export const EVENT_DATA: EventMetadata = {
  title: "BODHI MUN 2026",
  shortTitle: "BODHIMUN '26",
  tagline: "DISCUSS. DEBATE. DRIVE CHANGE.",
  theme: "Shaping Minds | Leading Change | Inspiring the Future",
  dates: "11th & 12th September, 2026",
  startDate: "2026-09-11",
  endDate: "2026-09-12",
  venue: "OLOGY TECH SCHOOL",
  venueFull: "OLOGY TECH SCHOOL, Mugalivakkam, Chennai",
  location: "Chennai, Tamil Nadu, India",
  registrationFee: 2000,
  currency: "₹",
  topDelegatePrize: "₹10,000 CASH PRIZE",
  expectedDelegates: "500+",
  committeeCount: 12,
  organizer: "Ology Tech School",
  parentOrganization: "Velammal Educational Ecosystem",
  legacyYears: 40,
  contacts: [
    {
      name: "MS. DIVYALAKSHMI",
      role: "Organizing Committee",
      phone: "73976 82561"
    },
    {
      name: "MS. JAQLIN",
      role: "Delegate Affairs",
      phone: "91235 87956"
    }
  ],
  paymentDetails: {
    beneficiaryName: "SKILLGRO EDUCATIONAL PRIVATE LIMITED",
    accountNumber: "6822696362",
    ifscCode: "IDIB000A076",
    bankName: "Indian Bank",
    upiId: "skillgro2024@indianbk"
  },
  socials: {
    instagram: "https://instagram.com/bodhimun2026",
    facebook: "https://facebook.com/bodhimun2026",
    youtube: "https://youtube.com/@bodhimun2026",
    linkedin: "https://linkedin.com/company/bodhimun2026"
  }
};
