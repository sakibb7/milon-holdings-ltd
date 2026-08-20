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
      id: "padma-eco-city",
      name: isBn ? "পদ্মা ইকো সিটি" : "Padma Eco City",
      category: isBn ? "প্রপার্টি / ল্যান্ড" : "PROPERTY / LAND",
      location: isBn ? "ঢাকা-মাওয়া হাইওয়ে (পদ্মা সেতু থেকে ১৩ কিমি)" : "Dhaka-Mawa Highway (13 km from Padma Bridge)",
      description: isBn ? "একটি আধুনিক ইকো-সিটি যেখানে রয়েছে হ্রদ পরিবেষ্টিত উঁচু জমি, নিজস্ব বিদ্যুৎ ও পানি শোধনাগার, ৩২ বিঘা প্রাকৃতিক বন, ১৫০ বিঘা হ্রদ, বিনোদন পার্ক এবং পূর্ণ নাগরিক সুবিধা।" : "A modern eco-city featuring lake-surrounded highland, own power and water treatment plants, a 32-Bigha natural forest, 150-Bigha lake, amusement park, and full civic amenities.",
      longDescription: isBn ? "পদ্মা ইকো সিটি একটি দূরদর্শী পরিবেশবান্ধব টাউনশিপ যা কৌশলগতভাবে ঢাকা-মাওয়া হাইওয়েতে, পদ্মা সেতু থেকে মাত্র ১৩ কিলোমিটার দূরে অবস্থিত। এই আধুনিক ইকো-সিটিতে রয়েছে হ্রদ পরিবেষ্টিত উচু জমির প্লট, নিজস্ব বিদ্যুৎ উৎপাদন ও পানি শোধনাগার, একটি ৩২-বিঘা প্রাকৃতিক বন এবং একটি ১৫০-বিঘা বিনোদনমূলক হ্রদ। এই উন্নয়নে বিনোদন পার্ক, শিক্ষাপ্রতিষ্ঠান, স্বাস্থ্যসেবা সুবিধা এবং ব্যাপক নাগরিক সুযোগ-সুবিধা অন্তর্ভুক্ত রয়েছে — যা একটি স্বনির্ভর সম্প্রদায় তৈরি করে যা পরিবেশগত সাদৃশ্যের সাথে শহুরে সুবিধার মিশ্রণ ঘটায়। এই প্রকল্পটি এই অঞ্চলের অন্যতম উচ্চাভিলাষী ইকো-ডেভেলপমেন্ট উদ্যোগের প্রতিনিধিত্ব করে, যা দীর্ঘমেয়াদী, টেকসই মূল্য খুঁজছেন এমন পরিবার এবং বিনিয়োগকারীদের জন্য ডিজাইন করা হয়েছে।" : "Padma Eco City is a visionary eco-friendly township strategically located on the Dhaka-Mawa Highway, just 13 kilometers from the Padma Bridge. This modern eco-city features lake-surrounded highland plots, its own power generation and water treatment plants, a 32-Bigha natural forest preserve, and a 150-Bigha recreational lake. The development includes an amusement park, educational institutions, healthcare facilities, and comprehensive civic amenities — creating a self-sustaining community that blends urban convenience with environmental harmony. The project represents one of the most ambitious eco-development initiatives in the region, designed for families and investors seeking long-term, sustainable value.",
      price: isBn ? "মূল্যের জন্য যোগাযোগ করুন" : "Contact for Price",
      status: isBn ? "উপলব্ধ" : "Available",
      href: "/project/padma-eco-city",
      image: "/images/hero-1.png",
      ctaText: isBn ? "প্রকল্পটি এক্সপ্লোর করুন" : "Explore Project",
      ctaSecondaryText: isBn ? "পরামর্শকের সাথে কথা বলুন" : "Talk to an Advisor",
      ctaSecondaryHref: "#contact",
      features: isBn ? [
        "হ্রদ পরিবেষ্টিত উঁচু জমির প্লট",
        "নিজস্ব বিদ্যুৎ এবং পানি শোধনাগার",
        "৩২ বিঘা প্রাকৃতিক বন",
        "১৫০ বিঘা বিনোদনমূলক হ্রদ",
        "বিনোদন পার্ক ও নাগরিক সুবিধা",
        "পদ্মা সেতু থেকে ১৩ কিমি দূরে",
      ] : [
        "Lake-surrounded highland plots",
        "Own power & water treatment plants",
        "32-Bigha natural forest preserve",
        "150-Bigha recreational lake",
        "Amusement park & civic amenities",
        "13 km from Padma Bridge",
      ],
      gallery: [
        { src: "/images/hero-1.png", alt: "Padma Eco City — Aerial View" },
        { src: "/images/hero-2.png", alt: "Padma Eco City — Lake Panorama" },
        { src: "/images/hero-3.png", alt: "Padma Eco City — Green Spaces" },
        { src: "/images/hero-4.png", alt: "Padma Eco City — Model Layout" },
        { src: "/images/project-building.png", alt: "Padma Eco City — Infrastructure" },
        { src: "/images/about.png", alt: "Padma Eco City — Community Area" },
      ],
      videos: [
        { youtubeId: "dQw4w9WgXcQ", title: "Padma Eco City — Project Overview" },
        { youtubeId: "dQw4w9WgXcQ", title: "Padma Eco City — Site Tour" },
      ],
    },
    {
      id: "dhaka-western-valley",
      name: isBn ? "ঢাকা ওয়েস্টার্ন ভ্যালি" : "Dhaka Western Valley",
      category: isBn ? "ল্যান্ড শেয়ার" : "LAND SHARE",
      location: isBn ? "মিরপুর বেড়িবাঁধ, ঢাকা" : "Mirpur Beribadh, Dhaka",
      description: "মীরপুর বেড়িবাঁধ সংলগ্ন ও ধানমন্ডি ওয়াটার পাম্পের পশ্চিমে অবস্থিত একটি আধুনিক, সুপরিকল্পিত ও পরিবেশবান্ধব আবাসন প্রকল্প। মেট্রো রেল ও ফ্লাইওভারের সংযোগে ঢাকার যেকোনো প্রান্ত থেকে যাতায়াত এখন নিমিষেই।",
      longDescription: isBn ? "ঢাকা ওয়েস্টার্ন ভ্যালি একটি আধুনিক, সুপরিকল্পিত এবং পরিবেশবান্ধব আবাসন প্রকল্প যা মিরপুর বেড়িবাঁধ সংলগ্ন এবং ধানমন্ডি ওয়াটার পাম্পের পশ্চিমে অবস্থিত। মেট্রো রেল এবং ফ্লাইওভার নেটওয়ার্কের সাথে সংযুক্ত, এই প্রধান অবস্থানটি ঢাকার যেকোনো অংশে নিরবচ্ছিন্ন অ্যাক্সেস সরবরাহ করে। ল্যান্ড-শেয়ার বিনিয়োগ মডেল বিনিয়োগকারীদের ঢাকার অন্যতম প্রতিশ্রুতিশীল উন্নয়ন করিডোরে কৌশলগতভাবে অবস্থিত প্লটের একটি অংশের মালিক হওয়ার অনুমতি দেয়। প্রতিষ্ঠিত আশেপাশের এলাকা এবং চমৎকার পরিবহন অবকাঠামোর কাছাকাছি হওয়ায়, ওয়েস্টার্ন ভ্যালি বিনিয়োগকারীদের জন্য ঢাকার নগর সম্প্রসারণকে কাজে লাগানোর একটি আদর্শ সুযোগ প্রদান করে।" : "Dhaka Western Valley is a modern, well-planned, and eco-friendly housing project located adjacent to Mirpur Beribadh and west of the Dhanmondi Water Pump. Connected via metro rail and flyover networks, this prime location offers seamless access to any part of Dhaka. The land-share investment model allows investors to own a portion of strategically located plots in one of Dhaka's most promising development corridors. With its proximity to established neighborhoods and excellent transportation infrastructure, Western Valley provides an ideal opportunity for investors looking to capitalize on Dhaka's urban expansion.",
      price: isBn ? "বুকিং শুরু ২০,০০০ টাকা/কাঠা থেকে" : "Booking from ৳20,000/Katha",
      status: isBn ? "বুকিং চলছে" : "Booking Open",
      href: "/project/dhaka-western-valley",
      image: "/images/hero-2.png",
      ctaText: isBn ? "ল্যান্ড শেয়ার এক্সপ্লোর করুন" : "Explore Land Shares",
      features: isBn ? [
        "মিরপুর বেড়িবাঁধ সংলগ্ন",
        "মেট্রো রেল এবং ফ্লাইওভার সংযোগ",
        "পরিবেশবান্ধব আবাসন প্রকল্প",
        "নমনীয় ল্যান্ড-শেয়ার মডেল",
        "প্রধান ঢাকা অবস্থান",
        "বুকিং শুরু ২০,০০০ টাকা/কাঠা থেকে",
      ] : [
        "Adjacent to Mirpur Beribadh",
        "Metro rail & flyover connectivity",
        "Eco-friendly housing project",
        "Flexible land-share model",
        "Prime Dhaka location",
        "Booking from ৳20,000/Katha",
      ],
      gallery: [
        { src: "/images/hero-2.png", alt: "Dhaka Western Valley — Project Site" },
        { src: "/images/hero-1.png", alt: "Dhaka Western Valley — Aerial View" },
        { src: "/images/category-property.png", alt: "Dhaka Western Valley — Surroundings" },
        { src: "/images/project-building.png", alt: "Dhaka Western Valley — Development Plan" },
      ],
      videos: [
        { youtubeId: "dQw4w9WgXcQ", title: "Dhaka Western Valley — Introduction" },
      ],
    },
    {
      id: "the-bay-icon",
      name: isBn ? "দ্য বে আইকন সুগন্ধা" : "The Bay Icon Sugandha",
      category: isBn ? "হোটেল শেয়ার" : "HOTEL SHARE",
      location: isBn ? "সুগন্ধা পয়েন্ট, কক্সবাজার" : "Sugandha Point, Cox's Bazar",
      description: isBn ? "বিশ্বমানের ৫-তারা বিলাসবহুল হোটেল যেখানে রয়েছে বি+জি+১৩ তলা এবং ৫২২টি বিলাসবহুল রুম, হোটেল র‍্যাডিসনের প্লটের সংলগ্ন এবং হোটেল জলতরঙ্গের বিপরীতে অবস্থিত।" : "A world-class 5-star luxury hotel featuring B+G+13 floors and 522 luxury rooms, located adjacent to Hotel Radisson's plot and opposite Hotel Jaltarang.",
      longDescription: isBn ? "দ্য বে আইকন সুগন্ধা কক্সবাজারের সুগন্ধা পয়েন্টে - বাংলাদেশের প্রধান পর্যটন গন্তব্যে একটি ল্যান্ডমার্ক ৫-তারা বিলাসবহুল হোটেল উন্নয়নের প্রতিনিধিত্ব করে। এই বিশ্বমানের প্রপার্টিটিতে ৫২২টি বিলাসবহুল রুম রয়েছে যা বি+জি+১৩ তলা কাঠামোতে অবস্থিত, হোটেল র‍্যাডিসনের প্লটের সংলগ্ন এবং হোটেল জলতরঙ্গের বিপরীতে অবস্থিত। হোটেল-শেয়ার বিনিয়োগ মডেল বিনিয়োগকারীদের এই প্রিমিয়াম হসপিটালিটি সম্পদের একটি অংশের মালিক হওয়ার অনুমতি দেয়, কক্সবাজারের দ্রুত বর্ধনশীল পর্যটন শিল্প থেকে উপকৃত হয়। পেশাদার ব্যবস্থাপনার সাথে, বিনিয়োগকারীরা দেশের অন্যতম কাঙ্ক্ষিত সমুদ্রসৈকতের অবস্থান থেকে ঝামেলামুক্ত রিটার্ন উপভোগ করেন।" : "The Bay Icon Sugandha represents a landmark 5-star luxury hotel development at Sugandha Point, Cox's Bazar — Bangladesh's premier tourist destination. This world-class property features a B+G+13 floor structure housing 522 luxury rooms, positioned adjacent to Hotel Radisson's plot and opposite Hotel Jaltarang. The hotel-share investment model allows investors to own a fraction of this premium hospitality asset, benefiting from the rapidly growing tourism industry in Cox's Bazar. With professional management, investors enjoy hassle-free returns from one of the most sought-after beachfront locations in the country.",
      price: isBn ? "প্রতি বর্গফুট ৪০,০০০ টাকা" : "BDT 40,000 per SFT",
      status: isBn ? "নির্মাণাধীন" : "Under Construction",
      href: "/project/the-bay-icon",
      image: "/images/hero-3.png",
      ctaText: isBn ? "হোটেল শেয়ার এক্সপ্লোর করুন" : "Explore Hotel Shares",
      features: isBn ? [
        "৫-তারা বিলাসবহুল হোটেল",
        "বি+জি+১৩ তলা, ৫২২টি রুম",
        "সুগন্ধা পয়েন্ট, কক্সবাজার",
        "হোটেল র‍্যাডিসনের সংলগ্ন",
        "প্রতি বর্গফুট ৪০,০০০ টাকা",
        "পেশাদার হোটেল ব্যবস্থাপনা",
      ] : [
        "5-star luxury hotel",
        "B+G+13 floors, 522 rooms",
        "Sugandha Point, Cox's Bazar",
        "Adjacent to Hotel Radisson",
        "BDT 40,000 per SFT",
        "Professional hotel management",
      ],
      gallery: [
        { src: "/images/hero-3.png", alt: "The Bay Icon — Hotel Exterior" },
        { src: "/images/hero-4.png", alt: "The Bay Icon — Beachfront View" },
        { src: "/images/final-cta.png", alt: "The Bay Icon — Luxury Interior" },
        { src: "/images/hero-1.png", alt: "The Bay Icon — Amenities" },
        { src: "/images/about.png", alt: "The Bay Icon — Lobby" },
      ],
      videos: [
        { youtubeId: "dQw4w9WgXcQ", title: "The Bay Icon Sugandha — Hotel Tour" },
        { youtubeId: "dQw4w9WgXcQ", title: "The Bay Icon Sugandha — Investment Guide" },
      ],
    },
    {
      id: "the-bay-icon-phase-2",
      name: isBn ? "দ্য বে আইকন (ফেজ ২)" : "The Bay Icon (Phase 2)",
      category: isBn ? "হোটেল শেয়ার" : "HOTEL SHARE",
      location: isBn ? "কক্সবাজার, বাংলাদেশ" : "Cox's Bazar, Bangladesh",
      description: isBn ? "একটি প্রিমিয়াম ৫-তারা বিলাসবহুল রিসোর্ট যাতে ১৮১ ফুট উচ্চতায় ৬৬২টি গেস্ট রুম রয়েছে (এর বিভাগে সবচেয়ে উঁচু রিসোর্ট) এবং ৫৫% সবুজ স্থানের কভারেজ রয়েছে, যা একটি হ্যান্ডস-ফ্রি ম্যানেজমেন্ট মডেল অফার করে।" : "A premium 5-star luxury resort featuring 662 guest rooms across a 181ft height (tallest resort in its category) with 55% green-space coverage, offering a hands-free management model.",
      longDescription: isBn ? "দ্য বে আইকন ফেজ ২ একটি প্রিমিয়াম ৫-তারা বিলাসবহুল রিসোর্ট যা বাংলাদেশের হসপিটালিটি শিল্পে একটি নতুন মানদণ্ড স্থাপন করে। ১৮১ ফুট উচ্চতায় দাঁড়িয়ে — এর বিভাগে সবচেয়ে উঁচু রিসোর্ট — এই স্থাপত্য বিস্ময়ে একাধিক স্তর জুড়ে ৬৬২টি গেস্ট রুম রয়েছে, সাথে একটি চিত্তাকর্ষক ৫৫% সবুজ-স্থানের কভারেজ রয়েছে যা অন্য যেকোনো রিসোর্টের চেয়ে আলাদা অভিজ্ঞতা তৈরি করে। হ্যান্ডস-ফ্রি ম্যানেজমেন্ট মডেলের অর্থ হলো বিনিয়োগকারীরা অপারেশনাল সম্পৃক্ততা ছাড়াই রিটার্ন উপভোগ করতে পারেন। কক্সবাজারে অবস্থিত, বাংলাদেশের সবচেয়ে জনপ্রিয় উপকূলীয় গন্তব্য, ফেজ ২ আসল বে আইকনের সাফল্যের ওপর ভিত্তি করে তৈরি হয়েছে এবং ক্রমবর্ধমান পর্যটন এবং হসপিটালিটি সেক্টরে বিনিয়োগের জন্য আরও আকর্ষণীয় প্রস্তাব দেয়।" : "The Bay Icon Phase 2 is a premium 5-star luxury resort that sets a new benchmark in Bangladesh's hospitality industry. Standing at 181 feet — the tallest resort in its category — this architectural marvel features 662 guest rooms across multiple levels, with an impressive 55% green-space coverage that creates a resort experience unlike any other. The hands-free management model means investors can enjoy returns without operational involvement. Located in Cox's Bazar, Bangladesh's most popular coastal destination, Phase 2 builds on the success of the original Bay Icon and offers an even more compelling investment proposition for those seeking exposure to the booming tourism and hospitality sector.",
      price: isBn ? "প্রতি বর্গফুট ৪০,০০০ টাকা" : "BDT 40,000 per SFT",
      status: isBn ? "বুকিং চলছে" : "Booking Open",
      href: "/project/the-bay-icon-phase-2",
      image: "/images/hero-4.png",
      ctaText: isBn ? "আরও জানুন" : "Discover More",
      features: isBn ? [
        "১৮১ ফুট উচ্চতা — বিভাগে সবচেয়ে উঁচু",
        "৬৬২টি বিলাসবহুল গেস্ট রুম",
        "৫৫% সবুজ-স্থানের কভারেজ",
        "৫-তারা বিলাসবহুল রিসোর্ট",
        "হ্যান্ডস-ফ্রি ম্যানেজমেন্ট মডেল",
        "কক্সবাজার সমুদ্রসৈকত",
      ] : [
        "181ft height — tallest in category",
        "662 luxury guest rooms",
        "55% green-space coverage",
        "5-star luxury resort",
        "Hands-free management model",
        "Cox's Bazar beachfront",
      ],
      gallery: [
        { src: "/images/hero-4.png", alt: "The Bay Icon Phase 2 — Resort Exterior" },
        { src: "/images/hero-3.png", alt: "The Bay Icon Phase 2 — Ocean View" },
        { src: "/images/project-building.png", alt: "The Bay Icon Phase 2 — Green Spaces" },
        { src: "/images/category-property.png", alt: "The Bay Icon Phase 2 — Floor Plan" },
        { src: "/images/final-cta.png", alt: "The Bay Icon Phase 2 — Rooftop" },
        { src: "/images/hero-1.png", alt: "The Bay Icon Phase 2 — Night View" },
      ],
      videos: [
        { youtubeId: "dQw4w9WgXcQ", title: "Bay Icon Phase 2 — Promotional Video" },
        { youtubeId: "dQw4w9WgXcQ", title: "Bay Icon Phase 2 — Construction Progress" },
      ],
    },
  ];
};
