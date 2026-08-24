import { notFound } from "next/navigation";
import { bayIconMemberships } from "@/data/membership";
import type { Metadata } from "next";
import MembershipDetailClient from "./MembershipDetailClient";

export async function generateStaticParams() {
  return bayIconMemberships.map((m) => ({
    tier: m.name.toLowerCase(),
  }));
}

export async function generateMetadata(
  props: { params: Promise<{ tier: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const tierSlug = params.tier;
  const tier = bayIconMemberships.find(
    (m) => m.name.toLowerCase() === tierSlug.toLowerCase()
  );

  if (!tier) {
    return { title: "Membership Not Found | Milon Holdings Ltd." };
  }

  return {
    title: `${tier.name} Membership — Bay Icon | Milon Holdings Ltd.`,
    description:
      tier.description ??
      `Explore the ${tier.name} membership tier — ${tier.discount} discount, ${tier.stay} complimentary stay, and ${tier.reward} referral reward.`,
    openGraph: {
      title: `${tier.name} Membership — Bay Icon | Milon Holdings Ltd.`,
      description:
        tier.description ??
        `Explore the ${tier.name} membership tier.`,
    },
  };
}

export default async function MembershipDetailPage(
  props: { params: Promise<{ tier: string }> }
) {
  const params = await props.params;
  const tierSlug = params.tier;

  // Validate that the tier exists
  const tier = bayIconMemberships.find(
    (m) => m.name.toLowerCase() === tierSlug.toLowerCase()
  );

  if (!tier) {
    notFound();
  }

  return <MembershipDetailClient tierSlug={tierSlug} />;
}
