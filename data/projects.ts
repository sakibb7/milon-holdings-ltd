export interface ProjectData {
  id: string;
  name: string;
  category: string;
  location: string;
  description: string;
  price: string;
  status: string;
  href: string;
  image: string;
  ctaText?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
}

export const projectsData: ProjectData[] = [
  {
    id: "padma-eco-city",
    name: "Padma Eco City (পদ্মা ইকো সিটি)",
    category: "PROPERTY / LAND",
    location: "Dhaka-Mawa Highway (13 km from Padma Bridge)",
    description: "A modern eco-city featuring lake-surrounded highland, own power and water treatment plants, a 32-Bigha natural forest, 150-Bigha lake, amusement park, and full civic amenities.",
    price: "Contact for Price",
    status: "Available",
    href: "https://pushpodhara.com/padma-eco-city/",
    image: "/images/hero-1.png",
    ctaText: "Explore Project",
    ctaSecondaryText: "Talk to an Advisor",
    ctaSecondaryHref: "#contact",
  },
  {
    id: "dhaka-western-valley",
    name: "Dhaka Western Valley (ঢাকা ওয়েস্টার্ন ভ্যালি)",
    category: "LAND SHARE",
    location: "Mirpur Beribadh, Dhaka",
    description: "মীরপুর বেড়িবাঁধ সংলগ্ন ও ধানমন্ডি ওয়াটার পাম্পের পশ্চিমে অবস্থিত একটি আধুনিক, সুপরিকল্পিত ও পরিবেশবান্ধব আবাসন প্রকল্প। মেট্রো রেল ও ফ্লাইওভারের সংযোগে ঢাকার যেকোনো প্রান্ত থেকে যাতায়াত এখন নিমিষেই।",
    price: "Booking from ৳20,000/Katha",
    status: "Booking Open",
    href: "https://westernvalleybd.com/",
    image: "/images/hero-2.png",
    ctaText: "Explore Land Shares",
  },
  {
    id: "the-bay-icon",
    name: "The Bay Icon Sugandha",
    category: "HOTEL SHARE",
    location: "Sugandha Point, Cox's Bazar",
    description: "A world-class 5-star luxury hotel featuring B+G+13 floors and 522 luxury rooms, located adjacent to Hotel Radisson's plot and opposite Hotel Jaltarang.",
    price: "BDT 40,000 per SFT",
    status: "Under Construction",
    href: "https://www.thebayicon.com/sugandha",
    image: "/images/hero-3.png",
    ctaText: "Explore Hotel Shares",
  },
  {
    id: "the-bay-icon-phase-2",
    name: "The Bay Icon (Phase 2)",
    category: "HOTEL SHARE",
    location: "Cox's Bazar, Bangladesh",
    description: "A premium 5-star luxury resort featuring 662 guest rooms across a 181ft height (tallest resort in its category) with 55% green-space coverage, offering a hands-free management model.",
    price: "BDT 40,000 per SFT",
    status: "Booking Open",
    href: "https://www.thebayicon.com/about",
    image: "/images/hero-4.png",
    ctaText: "Discover More",
  },
];
