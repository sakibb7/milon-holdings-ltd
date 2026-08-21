export interface ProjectGalleryPhoto {
  src: string;
  alt: string;
}

export interface ProjectVideo {
  youtubeId: string;
  title: string;
}

export interface ProjectData {
  id: string;
  name: string;
  category: string;
  location: string;
  description: string;
  longDescription: string;
  price: string;
  status: string;
  href: string;
  image: string;
  ctaText?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
  features: string[];
  gallery?: ProjectGalleryPhoto[];
  videos?: ProjectVideo[];
}

export const getProjects = (language: "en" | "bn"): ProjectData[] => {
  const isBn = language === "bn";

  return [
    {
      id: "pushpodhara",
      name: isBn ? "পদ্মা ইকো সিটি" : "Padma Eco City",
      category: isBn ? "আবাসিক প্রকল্প" : "RESIDENTIAL PROJECT",
      location: isBn ? "ঢাকা-মাওয়া মহাসড়ক" : "Dhaka-Mawa Highway",
      description: isBn ? "ঢাকা জিরো পয়েন্ট থেকে ২২ কিলোমিটার এবং পদ্মাসেতু হতে ১৩ কিলোমিটারের মধ্যে ৩০০ ফুট প্রশস্ত ঢাকা-মাওয়া মহাসড়কের দু’পাশে অবস্থিত একটি আধুনিক আবাসিক প্রকল্প।" : "A modern residential project located on both sides of the 300-feet wide Dhaka-Mawa highway, 22 km from Dhaka Zero Point and 13 km from Padma Bridge.",
      longDescription: isBn ? "ঢাকা জিরো পয়েন্ট থেকে ২২ কিলোমিটার এবং পদ্মাসেতু হতে ১৩ কিলোমিটারের মধ্যে অবস্থিত এবং ৩০০ ফুট প্রশস্ত ঢাকা-মাওয়া মহাসড়কের দু’পাশে প্রকল্পের অবস্থান। প্রকল্প এলাকা প্রাকৃতিক সবুজের মাঝে লেকবেষ্টিত উঁচুভূমি। পদ্মা ইকো সিটিতে রয়েছে ৩,৪,৫,৬ ,১০ কাঠা ও ১ বিঘা প্লট এবং রয়েছে ডুপ্লেক্স, ট্রিপ্লেক্স, ভিলা ও কন্ডোমিনিয়াম জোন।" : "The project is located on both sides of the 300-feet wide Dhaka-Mawa highway, 22 km from Dhaka Zero Point and 13 km from the Padma Bridge. The project area is a highland surrounded by lakes amidst natural greenery. Padma Eco City features 3, 4, 5, 6, 10 katha and 1 bigha plots, along with a duplex, triplex, villa, and condominium zone.",
      price: isBn ? "মূল্যের জন্য যোগাযোগ করুন" : "Contact for Price",
      status: isBn ? "চলমান" : "Ongoing",
      href: "/project/pushpodhara",
      image: "/images/pushpodhara.jpg",
      ctaText: isBn ? "বিস্তারিত দেখুন" : "View Details",
      ctaSecondaryText: isBn ? "পরামর্শকের সাথে কথা বলুন" : "Talk to an Advisor",
      ctaSecondaryHref: "/contact",
      features: isBn ? [
        "সর্বাধুনিক শিশু পার্ক ও কমিউনিটি সেন্টার",
        "স্কুল, কলেজ ও বিশ্ববিদ্যালয়",
        "নিজস্ব বিদ্যুৎ উৎপাদন ও পানি বিশােধন কেন্দ্র",
        "৩২ বিঘা জমির উপর প্রাকৃতিক জঙ্গল",
        "১৫০ বিঘা জমিতে মনােরম লেক",
        "মেডিক্যাল কলেজ ও হাসপাতাল",
      ] : [
        "Modern children's park & community center",
        "School, college & university",
        "Own power plant & water treatment",
        "Natural forest on 32 bigha land",
        "Scenic lake on 150 bigha land",
        "Medical college & hospital",
      ],
      gallery: [
        { src: "/images/pushpodhara.jpg", alt: "Padma Eco City" },
      ],
      videos: [],
    },
    {
      id: "dhaka-western-valley",
      name: isBn ? "ঢাকা ওয়েস্টার্ন ভ্যালি" : "Dhaka Western Valley",
      category: isBn ? "জমি উন্নয়ন" : "LAND DEVELOPMENT",
      location: isBn ? "মীরপুর বেড়িবাঁধ সংলগ্ন, ঢাকা" : "Mirpur Beribadh, Dhaka",
      description: isBn ? "মীরপুর বেড়িবাঁধ সংলগ্ন ও ধানমন্ডি ওয়াটার পাম্পের পশ্চিমে অবস্থিত একটি আধুনিক, সুপরিকল্পিত ও পরিবেশবান্ধব আবাসন প্রকল্প। মেট্রো রেল ও ফ্লাইওভারের সংযোগে ঢাকার যেকোনো প্রান্ত থেকে যাতায়াত এখন নিমিষেই।" : "A modern, well-planned and eco-friendly housing project located adjacent to Mirpur Beribadh. With metro rail and flyover connections, commuting is a breeze.",
      longDescription: isBn ? "ঢাকা ওয়েস্টার্ন ভ্যালি মীরপুর বেড়িবাঁধ সংলগ্ন ও ধানমন্ডি ওয়াটার পাম্পের পশ্চিমে অবস্থিত একটি আধুনিক, সুপরিকল্পিত ও পরিবেশবান্ধব আবাসন প্রকল্প। মেট্রো রেল ও ফ্লাইওভারের সংযোগে ঢাকার যেকোনো প্রান্ত থেকে যাতায়াত এখন নিমিষেই।" : "Dhaka Western Valley is a modern, well-planned and eco-friendly housing project located adjacent to Mirpur Beribadh. With metro rail and flyover connections, commuting is a breeze.",
      price: isBn ? "বুকিং শুরু ২০,০০০ টাকা/কাঠা থেকে" : "Booking from ৳20,000/Katha",
      status: isBn ? "চলমান" : "Ongoing",
      href: "/project/dhaka-western-valley",
      image: "/images/western-valley.jpg",
      ctaText: isBn ? "বিস্তারিত দেখুন" : "View Details",
      features: isBn ? [
        "মীরপুর বেড়িবাঁধ সংলগ্ন",
        "মেট্রো রেল এবং ফ্লাইওভার সংযোগ",
        "পরিবেশবান্ধব আবাসন প্রকল্প",
        "সুপরিকল্পিত আবাসিক এলাকা",
      ] : [
        "Adjacent to Mirpur Beribadh",
        "Metro rail & flyover connectivity",
        "Eco-friendly housing project",
        "Well-planned residential area",
      ],
      gallery: [
        { src: "/images/western-valley.jpg", alt: "Dhaka Western Valley" },
      ],
      videos: [],
    },
    {
      id: "bay-icon-kolatoli",
      name: isBn ? "দ্য বে আইকন (কলাতলী)" : "The Bay Icon (Kolatoli)",
      category: isBn ? "হোটেল ও রিসোর্ট বিনিয়োগ" : "HOTEL & RESORT INVESTMENT",
      location: isBn ? "কলাতলী, কক্সবাজার" : "Kolatoli, Cox's Bazar",
      description: isBn ? "কক্সবাজারে ৫-তারকা আন্তর্জাতিক হোটেল ও রিসোর্ট। নিরাপদ, হালাল ও লাভজনক বিনিয়োগের সুযোগ।" : "5-star international hotel and resort in Cox's Bazar. Safe, halal, and profitable investment opportunity.",
      longDescription: isBn ? "দ্য বে আইকন (কলাতলী) কক্সবাজারে ৫-তারকা আন্তর্জাতিক হোটেল ও রিসোর্ট। এটি নিরাপদ, হালাল ও লাভজনক বিনিয়োগের সুযোগ।" : "The Bay Icon (Kolatoli) is a 5-star international hotel and resort in Cox's Bazar. It offers a safe, halal, and profitable investment opportunity.",
      price: isBn ? "প্রতি বর্গফুট ৪০,০০০ টাকা" : "BDT 40,000 per SFT",
      status: isBn ? "চলমান" : "Ongoing",
      href: "/project/bay-icon-kolatoli",
      image: "/images/bay-icon-kolatoli.jpeg",
      ctaText: isBn ? "বিস্তারিত দেখুন" : "View Details",
      features: isBn ? [
        "৫-তারকা আন্তর্জাতিক হোটেল",
        "নিরাপদ বিনিয়োগ",
        "হালাল বিনিয়োগ",
        "লাভজনক সুযোগ",
      ] : [
        "5-star international hotel",
        "Safe investment",
        "Halal investment",
        "Profitable opportunity",
      ],
      gallery: [
        { src: "/images/bay-icon-kolatoli.jpeg", alt: "The Bay Icon (Kolatoli)" },
      ],
      videos: [],
    },
    {
      id: "bay-icon-sugandha",
      name: isBn ? "দ্য বে আইকন (সুগন্ধা)" : "The Bay Icon (Sugandha)",
      category: isBn ? "হোটেল ও রিসোর্ট বিনিয়োগ" : "HOTEL & RESORT INVESTMENT",
      location: isBn ? "সুগন্ধা পয়েন্ট, কক্সবাজার" : "Sugandha Point, Cox's Bazar",
      description: isBn ? "কক্সবাজারের সুগন্ধা পয়েন্টে ৫-তারকা আন্তর্জাতিক মানের হোটেল ও রিসোর্ট। নিরাপদ ও লাভজনক বিনিয়োগের সুযোগ।" : "5-star international standard hotel and resort at Sugandha Point, Cox's Bazar. Safe and profitable investment opportunity.",
      longDescription: isBn ? "দ্য বে আইকন (সুগন্ধা) কক্সবাজারের সুগন্ধা পয়েন্টে ৫-তারকা আন্তর্জাতিক মানের হোটেল ও রিসোর্ট। এটি নিরাপদ ও লাভজনক বিনিয়োগের সুযোগ।" : "The Bay Icon (Sugandha) is a 5-star international standard hotel and resort at Sugandha Point, Cox's Bazar. It offers a safe and profitable investment opportunity.",
      price: isBn ? "প্রতি বর্গফুট ৪০,০০০ টাকা" : "BDT 40,000 per SFT",
      status: isBn ? "চলমান" : "Ongoing",
      href: "/project/bay-icon-sugandha",
      image: "/images/bay-icon-sugandha.png",
      ctaText: isBn ? "বিস্তারিত দেখুন" : "View Details",
      features: isBn ? [
        "৫-তারকা আন্তর্জাতিক মানের রিসোর্ট",
        "সুগন্ধা পয়েন্ট অবস্থান",
        "নিরাপদ বিনিয়োগ",
        "লাভজনক সুযোগ",
      ] : [
        "5-star international standard resort",
        "Sugandha Point location",
        "Safe investment",
        "Profitable opportunity",
      ],
      gallery: [
        { src: "/images/bay-icon-sugandha.png", alt: "The Bay Icon (Sugandha)" },
      ],
      videos: [],
    },
  ];
};
