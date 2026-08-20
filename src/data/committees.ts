export interface Committee {
  id: string;
  number: string;
  code: string;
  name: string;
  fullName: string;
  category: 'Regional' | 'International' | 'Fictional' | 'Press';
  gradeEligibility: string;
  question: string;
  agenda: string;
  shortDescription: string;
  fullDescription: string;
  freezeDate?: string;
  keyDiscussionPoints: string[];
  delegateExpectations: string[];
  posterPath?: string;
  backgroundPath?: string;
  themeStyle: 'terracotta' | 'crimson' | 'dark' | 'marvel' | 'wizarding';
}

export const COMMITTEES: Committee[] = [
  {
    id: "tnppm",
    number: "01",
    code: "TNPPM",
    name: "Tamil Nadu Political Parties Meet",
    fullName: "Tamil Nadu Political Parties Meet [TNPPM]",
    category: "Regional",
    gradeEligibility: "Grade 8 - 12",
    question: "CAN POLITICAL RIVALS UNITE FOR THE PEOPLE?",
    agenda: "Deliberating the Contemporary Governance & Policy Challenges of Tamil Nadu with Special Emphasis on Development, Social Justice, Federal Relations & Sustainable Administration.",
    shortDescription: "Navigate the complexities of state governance, public policy, and regional development in Tamil Nadu's political arena.",
    fullDescription: "Step into TNPPM and navigate the complexities of governance, public policy, and regional development. Delegates will represent key regional political figures, debate pressingly urgent state reforms, defend core political ideologies, and negotiate across party lines to shape the economic and social future of Tamil Nadu.",
    keyDiscussionPoints: [
      "Federal financial autonomy and GST revenue allocation",
      "Language policy, regional identity, and educational frameworks",
      "Agricultural sustainability, water rights, and industrial growth",
      "Social welfare schemes and democratic accountability"
    ],
    delegateExpectations: [
      "In-depth understanding of Tamil Nadu state assembly proceedings and regional party manifestos.",
      "Ability to articulate persuasive arguments in both English and Tamil.",
      "Strategic negotiation for coalition resolution building."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-07-30 at 1.44.09 PM.jpeg",
    backgroundPath: "/images/refer/Commitee BGs/Tamil Nadu Political Parties Meet.jpg",
    themeStyle: "terracotta"
  },
  {
    id: "aippm",
    number: "02",
    code: "AIPPM",
    name: "All India Political Parties Meet",
    fullName: "All India Political Parties Meet [AIPPM]",
    category: "Regional",
    gradeEligibility: "Grade 8 - 12",
    question: "CAN DEMOCRACY THRIVE WHEN EVERY VOICE DEMANDS TO BE HEARD?",
    agenda: "Deliberating the Contemporary Governance & Policy Challenges of India with Special Emphasis on Development, Federal Relations, Social Justice & Democratic Governance.",
    shortDescription: "Enter the nation's highest political stage to debate national reforms, policies, and democratic balance.",
    fullDescription: "Enter the nation's highest political stage. AIPPM serves as a microcosm of Indian parliamentarian democracy. Delegates will represent national leaders, party chiefs, and independent parliamentarians addressing critical national policy decisions, economic growth strategies, and national unity.",
    keyDiscussionPoints: [
      "Centre-State constitutional relations and legislative jurisdiction",
      "Electoral reforms, anti-defection laws, and campaign financing",
      "Socio-economic inclusion, affirmative action, and employment creation",
      "National security policy vs civil liberties"
    ],
    delegateExpectations: [
      "Rigorous knowledge of the Constitution of India and parliamentary protocol.",
      "Debating with parliamentary decorum while maintaining strong party positions.",
      "Formulating comprehensive consensus papers."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (1).jpeg",
    backgroundPath: "/images/Commitee BG/AIPPM-100.jpg.jpeg",
    themeStyle: "terracotta"
  },
  {
    id: "unhrc",
    number: "03",
    code: "UNHRC",
    name: "United Nations Human Rights Council",
    fullName: "United Nations Human Rights Council [UNHRC]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    freezeDate: "31 January 2025",
    question: "WHO WILL DEFEND HUMAN RIGHTS WHEN CONFLICT KNOWS NO BORDERS?",
    agenda: "Strengthening International Human Rights Protection Mechanisms Amidst Contemporary Geopolitical Conflicts, Humanitarian Emergencies and Democratic Backsliding.",
    shortDescription: "Represent sovereign states in safeguarding human dignity and protecting vulnerable populations worldwide.",
    fullDescription: "Represent nations in protecting dignity, responding to humanitarian crises, and ensuring justice for vulnerable communities worldwide. Operating under a historic Freeze Date of 31 January 2025, delegates must analyze human rights treaties, international humanitarian law, and mechanisms for accountability.",
    keyDiscussionPoints: [
      "Protection of civilians and displaced persons in active warzones",
      "Countering authoritarian suppression of press and civil freedom",
      "Accountability mechanisms for war crimes and systemic abuses",
      "Human rights protection in digital surveillance environments"
    ],
    delegateExpectations: [
      "Firm grasp of the Universal Declaration of Human Rights and Geneva Conventions.",
      "Strict adherence to state foreign policy up to the freeze date.",
      "Drafting action-oriented UN resolutions with clear enforcement mechanisms."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (4).jpeg",
    backgroundPath: "/images/Commitee BG/UNHRC-100.jpg.jpeg",
    themeStyle: "crimson"
  },
  {
    id: "who",
    number: "04",
    code: "WHO",
    name: "World Health Organization",
    fullName: "World Health Organization [WHO]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    question: "CAN GLOBAL HEALTH OVERCOME THE NEXT GLOBAL CRISIS?",
    agenda: "Deliberating the Future of Global Public Health Governance in the Context of Emerging Pandemics, Healthcare Inequality, Pharmaceutical Access, Antimicrobial Resistance and Climate-Driven Health Emergencies.",
    shortDescription: "Lead international global health governance, disease surveillance, and equitable medical access.",
    fullDescription: "Lead international efforts against pandemics, strengthen healthcare systems, and create solutions that protect millions. As global climate shifts accelerate health emergencies and drug resistance threatens medical progress, delegates in WHO must forge international health treaties for equitable vaccine distribution and medical infrastructure resilience.",
    keyDiscussionPoints: [
      "Global Pandemic Treaty enforcement and rapid response networks",
      "Antimicrobial Resistance (AMR) containment strategies",
      "Patents vs TRIPS waivers for life-saving therapeutics",
      "Climate change impacts on vector-borne disease transmission"
    ],
    delegateExpectations: [
      "Evidence-based policy drafting incorporating epidemiological data.",
      "Balancing global health equity with national pharmaceutical interests.",
      "Collaborative multilateral framework building."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (3).jpeg",
    backgroundPath: "/images/Commitee BG/WHO-100.jpg.jpeg",
    themeStyle: "crimson"
  },
  {
    id: "sochum",
    number: "05",
    code: "UNGA (SOCHUM)",
    name: "Social, Humanitarian & Cultural Committee",
    fullName: "UN General Assembly Third Committee [UNGA SOCHUM]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    question: "CAN HUMANITY PREVAIL WHEN CONFLICT DIVIDES THE WORLD?",
    agenda: "Deliberating Emerging Threats to Human Security and Social Stability with Special Emphasis on Displacement, Digital Radicalization, Humanitarian Crises and the Protection of Vulnerable Populations.",
    shortDescription: "Address humanitarian crises, protect displaced populations, and preserve social stability.",
    fullDescription: "Step into SOCHUM to address humanitarian crises, protect displaced communities, and uphold the values of peace, dignity, and human rights. Delegates will evaluate global social structures, refugee integration, and the prevention of digital extremism.",
    keyDiscussionPoints: [
      "Protection of refugees, stateless persons, and internal migrants",
      "Mitigating digital radicalization among vulnerable youth demographics",
      "Preservation of indigenous cultural heritage in conflict zones",
      "Global humanitarian assistance funding shortages"
    ],
    delegateExpectations: [
      "Deep understanding of UN Charter Chapter IX & X.",
      "Diplomatic negotiation across regional blocs (G77, EU, ASEAN, African Union).",
      "Crafting inclusive resolutions targeting systemic social vulnerabilities."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (2).jpeg",
    backgroundPath: "/images/Commitee BG/SOCHUM-100.jpg.jpeg",
    themeStyle: "crimson"
  },
  {
    id: "unsc",
    number: "06",
    code: "UNSC",
    name: "United Nations Security Council",
    fullName: "United Nations Security Council [UNSC]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    question: "WILL DIPLOMACY SUCCEED BEFORE CONFLICT ESCALATES?",
    agenda: "Deliberating Threats to International Peace and Security Arising from Contemporary Armed Conflicts, Proxy Warfare, Terrorism and Geopolitical Instability.",
    shortDescription: "The premier organ for global security, peace enforcement, and crisis mitigation.",
    fullDescription: "Negotiate peace, respond to global security threats, and make decisions that could change the course of history. As the sole body capable of authorizing binding sanctions and peacekeeping missions, UNSC delegates must balance P5 veto dynamics with elected member advocacy under high-pressure crisis simulations.",
    keyDiscussionPoints: [
      "De-escalation of active proxy wars and territorial disputes",
      "Veto power reform and crisis decision deadlock",
      "UN Peacekeeping mission mandates and rules of engagement",
      "Cyber-warfare as a threat to national sovereignty"
    ],
    delegateExpectations: [
      "Mastery of UN Security Council Voting Procedure and P5 Dynamics.",
      "Rapid crisis resolution writing and emergency directive response.",
      "High-stakes tactical diplomacy."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (7).jpeg",
    backgroundPath: "/images/Commitee BG/UNSC-100.jpg.jpeg",
    themeStyle: "dark"
  },
  {
    id: "ecosoc",
    number: "07",
    code: "ECOSOC",
    name: "Economic and Social Council",
    fullName: "Economic and Social Council [ECOSOC]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    question: "CAN DEVELOPMENT BE TRULY SUSTAINABLE WITHOUT EQUALITY?",
    agenda: "Deliberating Global Economic and Social Inequalities in the Context of Sustainable Development, Technological Transformation, Climate Vulnerability and Equitable Resource Governance.",
    shortDescription: "Drive global economic restructuring, sustainable development goals (SDGs), and fair resource governance.",
    fullDescription: "Debate economic policies, reduce inequalities, and create innovative solutions for a more inclusive world. ECOSOC leads international cooperation on economic development, trade equity, and climate financing for developing economies.",
    keyDiscussionPoints: [
      "Sovereign debt restructuring for climate-vulnerable nations",
      "Artificial Intelligence automation impact on global labor markets",
      "Financing the 2030 Sustainable Development Goals agenda",
      "Green energy transition supply chain equity"
    ],
    delegateExpectations: [
      "Analytical understanding of global trade, IMF/World Bank frameworks, and SDG targets.",
      "Economically sound resolution drafting.",
      "Balancing industrial nation priorities with Global South requirements."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (6).jpeg",
    backgroundPath: "/images/Commitee BG/ECOSOC-100.jpg.jpeg",
    themeStyle: "dark"
  },
  {
    id: "uncsw",
    number: "08",
    code: "UNCSW",
    name: "Commission on the Status of Women",
    fullName: "United Nations Commission on the Status of Women [UNCSW]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    question: "WHO WILL CHAMPION EQUALITY WHEN THE WORLD NEEDS CHANGE?",
    agenda: "Deliberating Contemporary Challenges to Gender Equality and Women's Empowerment with Special Emphasis on Economic Participation, Digital Safety, Conflict-Affected Populations and Institutional Representation.",
    shortDescription: "Champion gender equality, legal protections, economic empowerment, and leadership inclusion.",
    fullDescription: "Promote women's rights, strengthen representation, and build policies that create lasting social progress. UNCSW evaluates institutional barriers, economic gender gaps, and digital violence targeting women across global jurisdictions.",
    keyDiscussionPoints: [
      "Economic wage parity and formal labor market inclusion",
      "Protection of women and girls in active conflict zones",
      "Combating cyber-harassment, deepfakes, and digital gender abuse",
      "Increasing female representation in legislative and executive governance"
    ],
    delegateExpectations: [
      "Knowledge of CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women).",
      "Sensitised, policy-driven debate backed by verifiable statistics.",
      "Constructive policy proposals for national legislative implementation."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM.jpeg",
    backgroundPath: "/images/Commitee BG/UNCSW-100.jpg.jpeg",
    themeStyle: "terracotta"
  },
  {
    id: "unodc",
    number: "09",
    code: "UNODC",
    name: "United Nations Office on Drugs and Crime",
    fullName: "United Nations Office on Drugs and Crime [UNODC]",
    category: "International",
    gradeEligibility: "Grade 8 - 12",
    question: "CAN JUSTICE OUTPACE ORGANIZED CRIME?",
    agenda: "Deliberating Emerging Challenges to International Security & Rule of Law with Special Emphasis on Transnational Organized Crime, Cybercrime, Illicit Trafficking & Terror Financing.",
    shortDescription: "Combat transnational criminal cartels, money laundering networks, and cybercrime empires.",
    fullDescription: "Combat cybercrime, trafficking, terrorism, and transnational crime through international cooperation and strategic policy. UNODC delegates coordinate cross-border law enforcement protocols, financial intelligence sharing, and drug enforcement reform.",
    keyDiscussionPoints: [
      "Dismantling darknet narcotics markets and synthetic drug cartels",
      "Combating human trafficking networks in refugee migration corridors",
      "Cross-border anti-money-laundering (AML) & cryptocurrency tracing",
      "Counter-terrorism financing and intelligence sharing protocols"
    ],
    delegateExpectations: [
      "Understanding of INTERPOL protocols, UN Convention against Transnational Organized Crime (UNTOC).",
      "Legal accuracy in criminal jurisdiction drafting.",
      "Strategic multilateral law enforcement cooperation."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM (5).jpeg",
    backgroundPath: "/images/Commitee BG/UNODC-100.jpg.jpeg",
    themeStyle: "crimson"
  },
  {
    id: "harrypotter",
    number: "10",
    code: "HARRY POTTER",
    name: "Wizarding World Security Council",
    fullName: "Harry Potter — Fictional Committee",
    category: "Fictional",
    gradeEligibility: "Grade 5 - 8",
    question: "CAN WIZARDING STABILITY PREVAIL AGAINST RISING DARKNESS?",
    agenda: "Deliberating the Preservation of Wizarding Stability Amidst Rising Dark Influence, Institutional Distrust, Magical Extremism and Inter-Species Tensions within the Wizarding World.",
    shortDescription: "Step into the Ministry of Magic and Wizengamot to navigate dark arts threats and magical diplomacy.",
    fullDescription: "Deliberating the preservation of wizarding stability amidst rising dark influence, institutional distrust, magical extremism and inter-species tensions within the Wizarding World. Designed specifically for junior delegates (Grades 5-8) to build fundamental debate and critical thinking skills within a rich lore universe.",
    keyDiscussionPoints: [
      "Regulation of Dark Artifacts and Unforgivable Curses",
      "Inter-species rights (Goblins, Centaurs, House-Elves, Merpeople)",
      "Statute of Secrecy preservation in the modern Muggle digital age",
      "Restructuring the Ministry of Magic and Wizengamot oversight"
    ],
    delegateExpectations: [
      "Creative problem solving anchored in Harry Potter canon lore.",
      "Engaging debate with character-driven diplomatic stances.",
      "Collaborative resolution writing for magical legislation."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM.jpeg",
    backgroundPath: "/images/Commitee BG/Harry Pottor-100.jpg.jpeg",
    themeStyle: "wizarding"
  },
  {
    id: "marvel",
    number: "11",
    code: "MARVEL",
    name: "Sokovia Accords Executive Committee",
    fullName: "Marvel — Fictional Committee",
    category: "Fictional",
    gradeEligibility: "Grade 5 - 8",
    question: "CAN GLOBAL STABILITY BE MAINTAINED AMIDST SUPERHUMAN CONFLICT?",
    agenda: "Deliberating the Preservation of Global Stability Amidst Superhuman Conflict, Multiversal Threats, Advanced Technologies and the Regulation of Enhanced Individuals.",
    shortDescription: "Deliberate superhuman regulation, planetary defense, and global security in the Marvel universe.",
    fullDescription: "Deliberating the preservation of global stability amidst superhuman conflict, multiversal threats, advanced technologies and the regulation of enhanced individuals. Junior delegates (Grades 5-8) step into the boots of global leaders, S.H.I.E.L.D. directors, and enhanced representatives to decide the fate of planetary defense.",
    keyDiscussionPoints: [
      "The Sokovia Accords vs individual heroic autonomy",
      "Regulation of extraterrestrial technologies and Vibranium distribution",
      "Preventative measures against multiversal and cosmic anomalies",
      "Public safety vs civil rights for enhanced individuals"
    ],
    delegateExpectations: [
      "Strategic crisis management and worldbuilding analysis.",
      "Character representation with ideological conviction.",
      "Drafting planetary security protocols."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM.jpeg",
    backgroundPath: "/images/Commitee BG/Marvel-100.jpg.jpeg",
    themeStyle: "marvel"
  },
  {
    id: "ip",
    number: "12",
    code: "IP",
    name: "International Press",
    fullName: "International Press Corps [IP]",
    category: "Press",
    gradeEligibility: "Grade 10 - 12",
    question: "WHO WILL REPORT THE TRUTH BEHIND THE CLOSED DOORS?",
    agenda: "Investigative Journalism, Press Conference Cross-Examination, Photojournalism & Real-Time Conference Gazette Publishing.",
    shortDescription: "Capture the spirit of debate through press releases, investigative articles, photos, and live coverage.",
    fullDescription: "Step into the shoes of investigative journalists and photojournalists to cover committee proceedings, publish press releases, conduct press conferences, and hold delegates accountable throughout BODHI MUN 2026.",
    keyDiscussionPoints: [
      "Uncovering secret bloc negotiations and diplomatic contradictions",
      "Publishing daily conference gazettes and breaking news bulletins",
      "Photojournalism capturing high-intensity committee moments",
      "Media ethics, bias mitigation, and objective reporting"
    ],
    delegateExpectations: [
      "Writing sharp, journalistic articles under tight conference deadlines.",
      "Conducting incisive interviews during committee press conferences.",
      "Submitting a final news portfolio for evaluation."
    ],
    posterPath: "/images/refer/Commitee details/WhatsApp Image 2026-08-05 at 3.48.12 PM.jpeg",
    backgroundPath: "/images/Commitee BG/International Press-100.jpg.jpeg",
    themeStyle: "dark"
  }
];
