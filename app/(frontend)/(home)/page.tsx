import React from "react";
import type { Metadata } from "next";
import "../styles.css";
import HomeCarousel from "@/components/HomeCarousel";
import BrandsSection from "@/components/BrandsSection";
import { fetchCarousels } from "@/actions/carousel";
import SearchBodyStyle from "@/components/SearchBodyStyle";
import FeaturedCars from "@/components/FeaturedCars";

export const metadata: Metadata = {
  title: "Peach Cars | Buy & Sell Cars in Kenya",
  description:
    "Peach Cars is Kenya's trusted marketplace for new and clean second-hand cars. Browse verified listings, finance options, and trade-in valuations.",
  alternates: { canonical: "/" },
  keywords: [
    "Peach Cars",
    "buy cars Kenya",
    "sell cars Kenya",
    "second hand cars Kenya",
    "used cars Nairobi",
    "car financing Kenya",
    "trade in car Kenya",
  ],
  robots: { index: true, follow: true },
  authors: [{ name: "Peach Cars" }],
  creator: "Peach Cars",
  publisher: "Peach Cars",
  openGraph: {
    title: "Peach Cars | Buy & Sell Cars in Kenya",
    description:
      "Peach Cars is Kenya's trusted marketplace for new and clean second-hand cars. Browse verified listings, finance options, and trade-in valuations.",
    url: "/",
    siteName: "Peach Cars",
    type: "website",
    images: [{ url: "/images/logos/peach-cars-logo.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peach Cars | Buy & Sell Cars in Kenya",
    description:
      "Peach Cars is Kenya's trusted marketplace for new and clean second-hand cars. Browse verified listings, finance options, and trade-in valuations.",
    images: ["/images/logos/peach-cars-logo.png"],
  },
};

export default async function HomePage() {
  const carousels = await fetchCarousels();
  return (
    <div className="min-h-screen">
      <main>
        <HomeCarousel carousels={carousels} />
        {/* Brands */}
        <BrandsSection />
        {/* SHOP CARS BY BODYSTYLE */}
        <SearchBodyStyle />
        {/* FEATURED CARS */}
        <FeaturedCars />
      </main>
    </div>
  );
}
