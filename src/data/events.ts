export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: "workshop" | "networking" | "speaker" | "social" | "career";
  isPast: boolean;
}

export const events: Event[] = [
  {
    id: "1",
    title: "Spring Kickoff Mixer",
    date: "January 28, 2026",
    time: "6:00 PM - 8:00 PM",
    location: "JSOM Atrium, UT Dallas",
    description:
      "Join us for the first event of the spring semester! Meet fellow members, learn about upcoming events, and enjoy refreshments as we kick off an exciting semester together.",
    type: "social",
    isPast: false,
  },
  {
    id: "2",
    title: "Resume Workshop with Amazon Recruiters",
    date: "February 12, 2026",
    time: "5:30 PM - 7:30 PM",
    location: "JSOM 1.102",
    description:
      "Get your resume reviewed by Amazon recruiters and learn what top tech companies look for in candidates. Bring your laptop and an updated resume draft.",
    type: "workshop",
    isPast: false,
  },
  {
    id: "3",
    title: "Women in Product Management Panel",
    date: "February 25, 2026",
    time: "6:00 PM - 8:00 PM",
    location: "Virtual via Zoom",
    description:
      "Hear from women product managers at Google, Meta, and Microsoft about their career journeys, breaking into PM, and thriving in tech leadership roles.",
    type: "speaker",
    isPast: false,
  },
  {
    id: "4",
    title: "Technical Interview Prep: Data Structures",
    date: "March 5, 2026",
    time: "5:00 PM - 7:00 PM",
    location: "ECSS 2.312",
    description:
      "Master the fundamentals of data structures with hands-on coding practice. Perfect for students preparing for summer internship interviews.",
    type: "workshop",
    isPast: false,
  },
  {
    id: "5",
    title: "Networking Night with Industry Sponsors",
    date: "March 18, 2026",
    time: "6:30 PM - 9:00 PM",
    location: "Davidson-Gundy Alumni Center",
    description:
      "Connect with representatives from our sponsor companies in a relaxed networking environment. Business casual attire recommended.",
    type: "networking",
    isPast: false,
  },
  {
    id: "6",
    title: "Fall Welcome Social",
    date: "September 10, 2025",
    time: "5:00 PM - 7:00 PM",
    location: "Plinth",
    description:
      "We kicked off the fall semester with snacks, games, and great conversations. Thank you to everyone who attended!",
    type: "social",
    isPast: true,
  },
  {
    id: "7",
    title: "LinkedIn Optimization Workshop",
    date: "October 3, 2025",
    time: "6:00 PM - 7:30 PM",
    location: "JSOM 1.217",
    description:
      "Members learned how to optimize their LinkedIn profiles for recruiter visibility and professional branding.",
    type: "workshop",
    isPast: true,
  },
  {
    id: "8",
    title: "Career Fair Prep Session",
    date: "October 15, 2025",
    time: "5:30 PM - 7:00 PM",
    location: "JSOM Atrium",
    description:
      "Prepared members for the UTD Career Fair with elevator pitch practice and company research strategies.",
    type: "career",
    isPast: true,
  },
];
