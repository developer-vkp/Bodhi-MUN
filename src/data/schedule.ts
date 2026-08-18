export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  location?: string;
  category: 'Ceremony' | 'Session' | 'Break' | 'Social' | 'Awards';
}

export interface DaySchedule {
  dayNumber: number;
  date: string;
  title: string;
  items: ScheduleItem[];
}

export const SCHEDULE_DATA: DaySchedule[] = [
  {
    dayNumber: 1,
    date: "Friday, September 11, 2026",
    title: "DAY 01 — INAUGURATION & DEBATE INITIATION",
    items: [
      {
        time: "08:00 AM - 09:30 AM",
        title: "Delegate Registration & Kit Collection",
        description: "Check-in at main registration desk, receive delegate kit, badge, and committee handbook.",
        location: "Main Auditorium Foyer",
        category: "Ceremony"
      },
      {
        time: "09:30 AM - 11:00 AM",
        title: "Grand Opening Ceremony",
        description: "Keynote address by Secretary-General and Guest Dignitaries. Official gavel strike.",
        location: "Main Auditorium",
        category: "Ceremony"
      },
      {
        time: "11:00 AM - 11:15 AM",
        title: "High Tea & Networking",
        description: "Refreshment break and preliminary caucusing with committee delegates.",
        location: "Dining Pavilion",
        category: "Break"
      },
      {
        time: "11:15 AM - 01:30 PM",
        title: "Committee Session I",
        description: "Roll call, Agenda adoption, Opening statements, and Speaker's List establishment.",
        location: "Respective Committee Halls",
        category: "Session"
      },
      {
        time: "01:30 PM - 02:30 PM",
        title: "Delegate Lunch Break",
        description: "Full buffet lunch for all registered delegates and executive board members.",
        location: "Dining Pavilion",
        category: "Break"
      },
      {
        time: "02:30 PM - 05:00 PM",
        title: "Committee Session II",
        description: "Moderated & Unmoderated Caucuses, Working Paper drafting, and bloc formation.",
        location: "Respective Committee Halls",
        category: "Session"
      },
      {
        time: "05:00 PM - 06:30 PM",
        title: "Socials & Cultural Evening",
        description: "Music, cultural performances, delegate interactions, and relaxation.",
        location: "Open Air Amphitheatre",
        category: "Social"
      }
    ]
  },
  {
    dayNumber: 2,
    date: "Saturday, September 12, 2026",
    title: "DAY 02 — CRISIS, RESOLUTION & AWARDS",
    items: [
      {
        time: "08:30 AM - 09:00 AM",
        title: "Delegate Arrival & Briefing",
        description: "Morning roll call and executive board announcements.",
        location: "Respective Committee Halls",
        category: "Session"
      },
      {
        time: "09:00 AM - 11:30 AM",
        title: "Committee Session III & Crisis Simulation",
        description: "Breaking crisis updates, fast-paced directive writing, and emergency negotiations.",
        location: "Respective Committee Halls",
        category: "Session"
      },
      {
        time: "11:30 AM - 11:45 AM",
        title: "Morning Refreshment Break",
        description: "High tea and final resolution negotiations.",
        location: "Dining Pavilion",
        category: "Break"
      },
      {
        time: "11:45 AM - 01:30 PM",
        title: "Committee Session IV — Draft Resolution Voting",
        description: "Presentation of Draft Resolutions, amendments, and final voting procedure.",
        location: "Respective Committee Halls",
        category: "Session"
      },
      {
        time: "01:30 PM - 02:30 PM",
        title: "Delegate Lunch Break",
        description: "Buffet lunch & group photos with executive boards.",
        location: "Dining Pavilion",
        category: "Break"
      },
      {
        time: "02:30 PM - 04:30 PM",
        title: "Closing Ceremony & Award Presentation",
        description: "Presentation of Best Delegate, High Commendation, Special Mention awards, and ₹10,000 Cash Prize.",
        location: "Main Auditorium",
        category: "Awards"
      }
    ]
  }
];

export const INCLUSIONS_LIST = [
  {
    title: "Delegate Kits",
    description: "Custom conference notebook, pen, delegate ID badge, committee placard, and folder."
  },
  {
    title: "Pre-Conference Training",
    description: "Comprehensive study guides, rules of procedure webinars, and resolution writing workshops."
  },
  {
    title: "Awards & Certificates",
    description: "Official Certificate of Participation for all delegates + Trophies & Cash Prizes for winners."
  },
  {
    title: "Lunch & High Tea",
    description: "Complimentary gourmet lunch and high tea snacks on both conference days."
  }
];
