// memberships
import memSilverImg from "@/public/images/memberships/silver.png"
import memGoldImg from "@/public/images/memberships/gold.png"
import memEliteImg from "@/public/images/memberships/elite.png"
import memSignatureImg from "@/public/images/memberships/signature.png"
import memRoyalImg from "@/public/images/memberships/royal.png"
import memIconImg from "@/public/images/memberships/icon.png"
import { StaticImageData } from "next/image"


export interface MembershipHighlight {
    title: string;
    desc: string;
}

export interface MembershipTier {
    name: string;
    amount: string;
    tagline: string;
    discount: string;
    stay: string;
    reward: string;
    image: string | StaticImageData;
    description?: string;
    badge?: string;
    heroLabel?: string;
    perks?: string[];
    highlights?: MembershipHighlight[];
}


export const bayIconMemberships: MembershipTier[] = [
    {
        name: 'Silver',
        amount: '300',
        tagline: 'Your Gateway to the Bay Icon Lifestyle',
        discount: '45%',
        stay: '07 Nights/y',
        reward: '5%',
        image: memSilverImg,
        badge: 'STARTER',
        heroLabel: 'Gateway Membership',
        description: 'Your first step into the Bay Icon lifestyle. The Silver membership grants you access to curated hotel benefits, complimentary stays, and an exclusive network of hospitality privileges — all at an accessible entry point.',
        highlights: [
            { title: 'Complimentary Stay', desc: '07 nights' },
            { title: 'Personal Discount', desc: '45% off on all hotel services & dining' },
            { title: 'Referral Reward', desc: 'Earn 5% on every referred member' },
            { title: 'Welcome Package', desc: 'Exclusive Bay Icon welcome hamper on arrival' }
        ],
        perks: [
            'Enjoy Special Discounts of 20%–30% Across All Hotel and Resort Projects of Pushpodhara Group',
            'Priority check-in & check-out',
            'Access to members-only lounge',
            'Seasonal promotions & flash offers',
            'Dedicated member support line',
            'Digital membership card & certificate'
        ]
    },
    {
        name: 'Gold',
        amount: '600',
        tagline: 'Enhanced Benefits & Premium Stays',
        discount: '50%',
        stay: '15 Nights/y',
        reward: '7.5%',
        image: memGoldImg,
        badge: 'POPULAR',
        heroLabel: 'Premium Membership',
        description: "Elevate your experience with the Gold tier. Designed for those who demand more from their hospitality investment — enhanced discounts, extended stays, and priority access to Bay Icon's premium services.",
        highlights: [
            { title: 'Extended Stay', desc: '15 complimentary nights' },
            { title: 'Premium Discount', desc: '50% off across all Bay Icon outlets' },
            { title: 'Referral Reward', desc: '7.5% reward on every referral' },
            { title: 'Upgrade Priority', desc: 'First access to suite upgrades on availability' }
        ],
        perks: [
            'Enjoy Special Discounts of 20%–30% Across All Hotel and Resort Projects of Pushpodhara Group',
            'Room upgrade on every check-in (subject to availability)',
            'Exclusive Gold member dining events',
            'Personalised concierge service',
            'Early access to new property launches',
            'Annual membership renewal benefits'
        ]
    },
    {
        name: 'Elite',
        amount: '1000',
        tagline: 'Sophisticated Rewards for Frequent Guests',
        discount: '55%',
        stay: '20 Nights/y',
        reward: '10%',
        image: memEliteImg,
        badge: 'ELITE',
        heroLabel: 'Elite Membership',
        description: 'Step into a world of sophisticated privileges. The Elite membership is crafted for frequent travellers who expect nothing less than curated excellence — from priority bookings to bespoke concierge services.',
        highlights: [
            { title: 'Luxury Stays', desc: '20 complimentary nights annually' },
            { title: 'Elite Discount', desc: '55% personal discount, always' },
            { title: 'Referral Reward', desc: '10% on all successful referrals' },
            { title: 'Priority Access', desc: 'Skip queues for bookings, dining & events' }
        ],
        perks: [
            'Enjoy Special Discounts of 20%–30% Across All Hotel and Resort Projects of Pushpodhara Group',
            'Dedicated Elite relationship manager',
            'Invitations to exclusive Bay Icon events',
            'Complimentary airport transfers',
            'Spa & wellness credits per stay',
            'Cross-property benefits at partner hotels'
        ]
    },
    {
        name: 'Signature',
        amount: '2000',
        tagline: 'Curated Experiences & Special Access',
        discount: '60%',
        stay: '25 Nights/y',
        reward: '12.5%',
        image: memSignatureImg,
        badge: 'SIGNATURE',
        heroLabel: 'Signature Membership',
        description: 'The Signature tier is where exclusivity meets curation. Tailored experiences, bespoke travel arrangements, and a 60% personal discount make this the pinnacle of accessible luxury for the discerning investor.',
        highlights: [
            { title: 'Signature Stays', desc: '25 nights' },
            { title: 'Deep Discount', desc: '60% off everything, every time' },
            { title: 'Referral Reward', desc: '12.5% — one of our highest rates' },
            { title: 'Curated Experiences', desc: 'Handcrafted itineraries & private events' }
        ],
        perks: [
            'Up to 40% Discount Across All Hotel and Resort Projects of Pushpodhara Group',
            'Private dining reservations with chef consultation',
            'Helicopter transfer arrangements',
            'Bespoke gift on each anniversary',
            'Exclusive members-only property previews',
            'Complimentary F&B credits per stay'
        ]
    },
    {
        name: 'Royal',
        amount: '3000',
        tagline: 'Regal Comfort & Dedicated Service',
        discount: '70%',
        stay: '30 Nights/y',
        reward: '15%',
        image: memRoyalImg,
        badge: 'ROYAL',
        heroLabel: 'Royal Membership',
        description: "Regal comfort, dedicated service, and an extraordinary 70% personal discount. The Royal membership offers the closest thing to private ownership — with all the privileges of Bay Icon's most prestigious tier.",
        highlights: [
            { title: 'Royal Stays', desc: '30 nights' },
            { title: 'Royal Discount', desc: '70% personal discount on all services' },
            { title: 'Referral Reward', desc: '15% — maximum referral earning' },
            { title: 'Royal Treatment', desc: 'White-glove service from arrival to departure' }
        ],
        perks: [
            'Up to 40% Discount Across All Hotel and Resort Projects of Pushpodhara Group',
            '24/7 personal butler on property',
            'Complimentary spa treatment each visit',
            'Priority limousine & yacht charters',
            'Annual luxury gift package',
            'Exclusive Royal Lounge access, all properties'
        ]
    },
    {
        name: 'Icon',
        amount: '5000',
        tagline: 'The Ultimate Pinnacle of Luxury',
        discount: '80%',
        stay: '30 Nights/y',
        reward: '15%',
        image: memIconImg,
        badge: 'PINNACLE',
        heroLabel: 'Icon Membership',
        description: 'The ultimate Bay Icon experience. Reserved for those who accept nothing but the absolute best — 80% personal discount, four stays per year, and an unmatched portfolio of bespoke privileges that redefine luxury hospitality investment.',
        highlights: [
            { title: 'Icon Stays', desc: '30 nights' },
            { title: 'Maximum Discount', desc: '80% — the highest personal discount offered' },
            { title: 'Top Referral Reward', desc: '15% on every referral, maximum tier' },
            { title: 'Icon Status', desc: 'Lifetime recognition & legacy perks' }
        ],
        perks: [
            'Up to 40% Discount Across All Hotel and Resort Projects of Pushpodhara Group',
            'Permanent presidential suite reservation rights',
            'Private jet co-ordination & arrangement',
            'Dedicated Icon concierge (24/7, global)',
            'Annual gala invitation for two',
            'Full F&B coverage per stay',
            "Custom nameplate in the Icon Members' Hall"
        ]
    }
];