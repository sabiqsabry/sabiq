import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { BentoGrid } from "@/components/home/bento-grid";
import { BuyMeACoffeeWidget } from "@/components/home/buy-me-a-coffee-widget";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sabiq Sabry",
  url: SITE_URL,
  image: `${SITE_URL}/assets/sabiq-profile.png`,
  jobTitle: "Forward Deployed Engineer",
  sameAs: [
    "https://github.com/sabiqsabry",
    "https://linkedin.com/in/sabiqsabry",
    "https://x.com/sabiqsabryy",
  ],
};

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <BuyMeACoffeeWidget />
      <Hero />
      <div className="mt-6 mb-6">
        <BentoGrid />
      </div>
      <CtaSection />
    </div>
  );
}
