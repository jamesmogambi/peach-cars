import Link from "next/link";
import React from "react";
import BannerImage from "../about-us/BannerImage";
import { Metadata } from "next";

interface Prop {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: "Contact Us | Peach Cars",
  description:
    "Get in touch with Peach Cars — call, email, or visit us. Contact our team for car inquiries, financing, and trade-in valuations.",
  keywords: ["contact Peach Cars", "Peach Cars phone", "Peach Cars email", "car dealer contact Kenya"],
  alternates: { canonical: "/contact-us" },
  robots: { index: true, follow: true },
  authors: [{ name: "Peach Cars" }],
  creator: "Peach Cars",
  publisher: "Peach Cars",
  openGraph: {
    title: "Contact Us | Peach Cars",
    description:
      "Get in touch with Peach Cars — call, email, or visit us. Contact our team for car inquiries, financing, and trade-in valuations.",
    url: "/contact-us",
    siteName: "Peach Cars",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Peach Cars",
    description:
      "Get in touch with Peach Cars — call, email, or visit us. Contact our team for car inquiries, financing, and trade-in valuations.",
  },
};
const layout = ({ children }: Prop) => {
  return (
    <div>
      <BannerImage path="/images/contact-us.jpg" />
      <div className="px-4 py-12 max-w-6xl mx-auto lg:px-0">
        <div>
          <div className="flex justify-center items-center flex-col  gap-3">
            <div className="flex items-center gap-3">
              <Link className="text-primary" href={"/"}>
                Home
              </Link>
              <span className="text-[#6c757d]">/</span>
              <Link href="#" className="text-[#6c757d]">
                Contact Us
              </Link>
            </div>
            <h2 className="uppercase mt-3 font-semibold text-[35.2px]">
              contact us
            </h2>
          </div>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
};

export default layout;
