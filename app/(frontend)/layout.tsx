import React from "react";
import "./styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { Nunito, Paytone_One } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import WhatsappButton from "@/components/WhatsappButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Analytics } from "@vercel/analytics/next";
import TradeEnquirySection from "@/components/TradeEnquirySection";
import ServiceHighlights from "@/components/ServiceHighlights";
import ScheduleServiceSection from "@/components/ScheduleServiceSection";
import WishlistWrapper from "@/components/WishlistWrapper";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: "500",
});

const paytone = Paytone_One({
  weight: "400",
  variable: "--font-paytone",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Peach Cars | Buy & Sell Cars in Kenya",
  description: "Peach Cars is Kenya's trusted marketplace for new and clean second-hand cars. Browse verified listings, finance options, and trade-in valuations.",
  keywords: ["Peach Cars", "buy cars Kenya", "sell cars Kenya", "used cars Kenya"],
  robots: { index: true, follow: true },
  authors: [{ name: "Peach Cars" }],
  creator: "Peach Cars",
  publisher: "Peach Cars",
  icons: {
    icon: "/images/logos/peach-cars-icon-512.png",
    shortcut: "/favicon.ico",
    apple: "/images/logos/peach-cars-icon-512.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <ClerkProvider
      signInUrl="/login"
      signUpUrl="/register"
    >
      <html lang="en">
        <head>
          <meta
            name="google-site-verification"
            content="MIbLBwZkas3ShQlFBuDo475t1w4KA_nsdB4yJorht-w"
          />
        </head>

        <body className={` ${nunito.className} ${paytone.variable} antialiased`}>
          <WishlistWrapper>{children}</WishlistWrapper>
        </body>
      </html>
    </ClerkProvider>
  );
}
