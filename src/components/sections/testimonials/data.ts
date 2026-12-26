export type Testimonial = {
  id: string;
  /** Star rating out of 5, shown as filled vs. empty stars on the card. */
  rating: number;
  quote: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  companySuffix?: string;
  wordmarkClassName: string;
  avatarClassName: string;
};

/**
 * Customer stories used by the testimonials carousel.
 * The companies match the fictional customer universe from the logo cloud
 * and the avatar palette is shared with the hero and product previews.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "maya-chen",
    rating: 5,
    quote:
      "We replaced three tools with Clover and cut our first-response time from four hours to under six minutes. It's the first support tool our team actually enjoys opening.",
    name: "Maya Chen",
    initials: "MC",
    role: "Head of Customer Experience",
    company: "Northwind",
    wordmarkClassName: "text-[13.5px] font-semibold tracking-[-0.02em]",
    avatarClassName:
      "bg-[#FCE3D2] text-[#8A4A24] dark:bg-[#4A2E1F] dark:text-[#FFD2B3]",
  },
  {
    id: "daniel-reyes",
    rating: 5,
    quote:
      "Copilot drafts replies that actually sound like us. I review, tweak a word or two, and hit send. It has changed the pace of our whole day.",
    name: "Daniel Reyes",
    initials: "DR",
    role: "Support Lead",
    company: "lumio",
    wordmarkClassName: "text-[15px] font-extrabold tracking-[-0.035em]",
    avatarClassName:
      "bg-[#DCE7FF] text-[#34528A] dark:bg-[#243352] dark:text-[#BDD3FF]",
  },
  {
    id: "sofia-martinez",
    rating: 4,
    quote:
      "We connected email, live chat and social in one afternoon. By Friday, every customer conversation lived in one calm place.",
    name: "Sofia Martinez",
    initials: "SM",
    role: "Customer Ops Manager",
    company: "Kestrel",
    wordmarkClassName:
      "text-[11.5px] font-bold tracking-[0.16em] uppercase",
    avatarClassName:
      "bg-[#E9E0FF] text-[#5B3C99] dark:bg-[#33284F] dark:text-[#D9C8FF]",
  },
  {
    id: "james-park",
    rating: 5,
    quote:
      "Insights show us what to fix before a customer has to complain twice. Our weekly review went from guessing to knowing — it's our favorite meeting now.",
    name: "James Park",
    initials: "JP",
    role: "Director of Support",
    company: "Orbit",
    companySuffix: "Labs",
    wordmarkClassName: "text-[13.5px] font-bold tracking-[-0.025em]",
    avatarClassName:
      "bg-[#D7F2E2] text-[#1F6A4A] dark:bg-[#1E3D30] dark:text-[#B4ECCF]",
  },
  {
    id: "amara-okafor",
    rating: 4,
    quote:
      "Onboarding a new agent used to take two weeks. With suggested replies, they are confident and resolving tickets on their own in two days.",
    name: "Amara Okafor",
    initials: "AO",
    role: "Support Team Lead",
    company: "fathom",
    wordmarkClassName: "text-[13.5px] font-semibold tracking-[0.01em]",
    avatarClassName:
      "bg-[#FFE9B8] text-[#7A5410] dark:bg-[#4A3A1C] dark:text-[#FFE0A3]",
  },
  {
    id: "liam-foster",
    rating: 5,
    quote:
      "Our CSAT is up nine points since we switched, and our team finally has time for the tricky conversations that actually matter.",
    name: "Liam Foster",
    initials: "LF",
    role: "Head of Customer Care",
    company: "Fern",
    companySuffix: "& Co.",
    wordmarkClassName: "text-[13.5px] font-bold tracking-[-0.02em]",
    avatarClassName:
      "bg-[#CDEFEA] text-[#0F5F5A] dark:bg-[#173C39] dark:text-[#A9EFE8]",
  },
  {
    id: "nina-patel",
    rating: 4,
    quote:
      "Clover gives us a single view of every account. We spot at-risk customers weeks earlier, and renewals have never felt this calm.",
    name: "Nina Patel",
    initials: "NP",
    role: "VP of Customer Success",
    company: "Vertex",
    wordmarkClassName: "text-[15px] font-extrabold tracking-[-0.04em]",
    avatarClassName:
      "bg-[#FAD9E4] text-[#8A3156] dark:bg-[#4A2234] dark:text-[#FFC2D6]",
  },
  {
    id: "ravi-kapoor",
    rating: 3,
    quote:
      "Routing used to be a spreadsheet and a prayer. Now every ticket lands with the right specialist, and nothing slips through the cracks.",
    name: "Ravi Kapoor",
    initials: "RK",
    role: "Support Operations Manager",
    company: "Halcyon",
    wordmarkClassName:
      "text-[14.5px] font-medium tracking-[0.015em]",
    avatarClassName:
      "bg-[#DDE3F0] text-[#3A4664] dark:bg-[#293247] dark:text-[#C8D5F2]",
  },
  {
    id: "elena-ward",
    rating: 5,
    quote:
      "Every Monday I can see exactly where we're slow and what to fix next. Clover turned our support data into decisions we actually act on.",
    name: "Elena Ward",
    initials: "EW",
    role: "Customer Experience Lead",
    company: "Arcadia",
    wordmarkClassName: "text-[13.5px] font-bold tracking-[-0.025em]",
    avatarClassName:
      "bg-[#DBF0C9] text-[#3F6416] dark:bg-[#2C4020] dark:text-[#C8F0A0]",
  },
];
