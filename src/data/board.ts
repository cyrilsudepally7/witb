export interface BoardMember {
  id: string;
  name: string;
  title: string;
  tagline: string;
  image: string;
  linkedin?: string;
  major: string;
  year: string;
}

export const boardMembers: BoardMember[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "President",
    tagline: "Passionate about building inclusive tech communities",
    image: "/board/placeholder-1.jpg",
    linkedin: "https://linkedin.com",
    major: "Computer Science",
    year: "Senior",
  },
  {
    id: "2",
    name: "Maya Patel",
    title: "Vice President",
    tagline: "Bridging the gap between business strategy and technology",
    image: "/board/placeholder-2.jpg",
    linkedin: "https://linkedin.com",
    major: "Information Technology & Systems",
    year: "Junior",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    title: "Director of Events",
    tagline: "Creating memorable experiences that inspire connection",
    image: "/board/placeholder-3.jpg",
    linkedin: "https://linkedin.com",
    major: "Business Administration",
    year: "Junior",
  },
  {
    id: "4",
    name: "Aisha Johnson",
    title: "Director of Marketing",
    tagline: "Telling stories that resonate and inspire action",
    image: "/board/placeholder-4.jpg",
    linkedin: "https://linkedin.com",
    major: "Marketing",
    year: "Senior",
  },
  {
    id: "5",
    name: "Jessica Kim",
    title: "Director of Corporate Relations",
    tagline: "Building partnerships that open doors for our members",
    image: "/board/placeholder-5.jpg",
    linkedin: "https://linkedin.com",
    major: "Finance",
    year: "Senior",
  },
  {
    id: "6",
    name: "Priya Sharma",
    title: "Director of Professional Development",
    tagline: "Empowering women to achieve their career aspirations",
    image: "/board/placeholder-6.jpg",
    linkedin: "https://linkedin.com",
    major: "Management Information Systems",
    year: "Junior",
  },
  {
    id: "7",
    name: "Rachel Thompson",
    title: "Treasurer",
    tagline: "Ensuring our resources create maximum impact",
    image: "/board/placeholder-7.jpg",
    linkedin: "https://linkedin.com",
    major: "Accounting",
    year: "Senior",
  },
  {
    id: "8",
    name: "Nina Williams",
    title: "Secretary",
    tagline: "Keeping our community organized and connected",
    image: "/board/placeholder-8.jpg",
    linkedin: "https://linkedin.com",
    major: "Software Engineering",
    year: "Sophomore",
  },
];
