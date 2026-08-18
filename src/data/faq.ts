export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Registration' | 'Conference' | 'Payment';
}

export const FAQ_DATA: FAQItem[] = [
  {
    category: "General",
    question: "What is Bodhi MUN 2026?",
    answer: "Bodhi MUN 2026 is an international-standard Model United Nations conference hosted by Velammal & Ology Tech School. It brings together over 500 delegates across 12 specialized committees to debate pressing global, regional, and fictional agendas."
  },
  {
    category: "General",
    question: "Who is eligible to participate?",
    answer: "Students from Grade 5 to Grade 12 are eligible. Fictional committees (Harry Potter & Marvel) are tailored for Grades 5-8, UN & Regional committees for Grades 8-12, and International Press for Grades 10-12."
  },
  {
    category: "General",
    question: "Is prior MUN experience required?",
    answer: "No prior experience is necessary! Bodhi MUN provides pre-conference study guides, training materials, and supportive executive boards designed to help both first-timers and seasoned delegates excel."
  },
  {
    category: "Registration",
    question: "How do I register for Bodhi MUN 2026?",
    answer: "You can register online directly through our website by clicking the 'REGISTER NOW' button. Complete the 4-step delegate form, select your top committee preferences, submit payment details, and receive your official Registration ID."
  },
  {
    category: "Registration",
    question: "Can I choose my preferred committee?",
    answer: "Yes! During registration, you will select your First Preference and Second Preference committees. Portfolios and countries are allotted on a first-come, first-served basis upon fee confirmation."
  },
  {
    category: "Registration",
    question: "Can I change my committee preference after submitting?",
    answer: "Committee preference modifications can be requested within 3 days of registration by contacting delegate affairs at 73976 82561 or email."
  },
  {
    category: "Payment",
    question: "What is the delegate registration fee and what does it include?",
    answer: "The registration fee is ₹2,000 per delegate. This includes entry to all committee sessions, official delegate kit, pre-conference training, high tea, buffet lunch on both days, social evening, and participation certificates."
  },
  {
    category: "Payment",
    question: "How do I pay the registration fee?",
    answer: "Payment can be made via Bank Transfer (NEFT/IMPS) or UPI directly to beneficiary SKILLGRO EDUCATIONAL PRIVATE LIMITED (UPI ID: skillgro2024@indianbk). Payment proof transaction reference can be uploaded/entered during Step 4 of online registration."
  },
  {
    category: "Conference",
    question: "What is the dress code for the conference?",
    answer: "Western Formal or Indian Ethnic Formal attire is required for all committee sessions on Day 1 and Day 2. Smart casuals are allowed for the Cultural Evening."
  },
  {
    category: "Conference",
    question: "What awards are presented at Bodhi MUN 2026?",
    answer: "Each committee awards Best Delegate, High Commendation, and Special Mention certificates. The overall Top Delegate across the conference will receive the prestigious ₹10,000 Cash Prize trophy."
  }
];
