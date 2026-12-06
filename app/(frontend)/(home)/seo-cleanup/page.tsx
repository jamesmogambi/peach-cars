import { Metadata } from "next";
import Image from "next/image";
import React from "react";

export const metadata: Metadata = {
  title: "SEO Cleanup Case Study | Peach Cars",
  description:
    "A page-by-page breakdown of the SEO cleanup carried out on the Peach Cars site — metadata, Open Graph, Twitter cards, canonicals, image alt/title attributes, and SERP previews, with before-and-after screenshots.",
  keywords: [
    "SEO case study",
    "Peach Cars SEO",
    "Next.js metadata",
    "Open Graph",
    "SERP preview",
  ],
  alternates: { canonical: "/seo-cleanup" },
  robots: { index: true, follow: true },
  authors: [{ name: "Peach Cars" }],
  creator: "Peach Cars",
  publisher: "Peach Cars",
  openGraph: {
    title: "SEO Cleanup Case Study | Peach Cars",
    description:
      "Page-by-page SEO cleanup of the Peach Cars site with before-and-after screenshots.",
    url: "/seo-cleanup",
    siteName: "Peach Cars",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Cleanup Case Study | Peach Cars",
    description:
      "Page-by-page SEO cleanup of the Peach Cars site with before-and-after screenshots.",
  },
};

type Shot = {
  label: string;
  before?: string;
  after?: string;
};

type CaseStudy = {
  number: string;
  name: string;
  file: string;
  before: string[];
  changes: string[];
  after: string[];
  shots: Shot[];
};

const STUDIES: CaseStudy[] = [
  {
    number: "01",
    name: "Home",
    file: "app/(frontend)/(home)/page.tsx",
    before: [
      "No page-level metadata export — inherited only the root title \"Peach Cars \" (trailing space) and a generic description.",
      "No Open Graph / Twitter card tags, no canonical URL, no JSON-LD.",
    ],
    changes: [
      "Cleaned root layout title to \"Peach Cars | Buy & Sell Cars in Kenya\" and rewrote the description to be marketplace-focused.",
      "Added a page-level metadata export: title, description, canonical (/), OpenGraph and Twitter card.",
      "Added keywords, robots (index/follow), authors, creator and publisher on both the root layout and the home page.",
    ],
    after: [
      "Home now emits a proper title, description, canonical, Open Graph and Twitter tags.",
    ],
    shots: [
      {
        label: "SEO Meta — Summary",
        before: "/screenshots/home_summary_before.png",
        after: "/screenshots/home_summary_after.png",
      },
      {
        label: "SERP Preview",
        before: "/screenshots/serp_Home_preview_before.png",
        after: "/screenshots/serp_home_Preview_after.png",
      },
      {
        label: "SEO Meta — Images",
        before: "/screenshots/home_images_before.png",
      },
    ],
  },
  {
    number: "02",
    name: "Car Detail",
    file: "app/(frontend)/(home)/detail/[carID]/page.tsx",
    before: [
      "generateMetadata only set the title; the description was commented out / empty.",
      "Title was hardcoded to \"Eldoret\"; no keywords, robots, authors, publisher, canonical, OG/Twitter or JSON-LD.",
    ],
    changes: [
      "Built a full generateMetadata: title, description, canonical, OpenGraph and Twitter tags.",
      "Added keywords, robots, authors/creator/publisher.",
      "Added a title attribute to the main car image and gallery images alongside the existing alt text.",
    ],
    after: [
      "Car detail pages emit complete metadata and image title attributes.",
    ],
    shots: [
      {
        label: "SEO Meta — Summary",
        before: "/screenshots/car_detail_summary_before.png",
        after: "/screenshots/car_detail_summary_after.png",
      },
      {
        label: "SERP Preview",
        before: "/screenshots/serp_car_detail_preview_before.png",
        after: "/screenshots/serp_car_detail_after.png",
      },
      {
        label: "SEO Meta — Images",
        before: "/screenshots/car_details_images_before.png",
      },
    ],
  },
  {
    number: "03",
    name: "Cars Listing",
    file: "app/(frontend)/(home)/cars/page.tsx",
    before: [
      "Metadata only had title + description; missing keywords, robots, authors, publisher, canonical and OG/Twitter.",
    ],
    changes: [
      "Expanded metadata: keywords, canonical (/cars), robots, authors/creator/publisher, OpenGraph and Twitter.",
      "Ran a global update adding a title attribute mirroring alt on all next/image usages across the app.",
    ],
    after: ["Cars listing emits full SEO metadata."],
    shots: [
      {
        label: "SEO Meta — Summary",
        before: "/screenshots/car_listings_summary_before.png",
        after: "/screenshots/car_listings_summary_after.png",
      },
      {
        label: "SERP Preview",
        before: "/screenshots/car_listings_serp_preview_before.png",
        after: "/screenshots/car_listings_serp_preview_after.png",
      },
      {
        label: "SEO Meta — Images",
        before: "/screenshots/car_listing_images_before.png",
        after: "/screenshots/car_listing_Images_after.png",
      },
    ],
  },
  {
    number: "04",
    name: "About Us",
    file: "app/(frontend)/(home)/about-us/page.tsx",
    before: [
      "Metadata only had title: \"About Us \" (trailing space); missing description, keywords, robots, authors, publisher, canonical and OG/Twitter.",
    ],
    changes: [
      "Cleaned the title and added description, keywords, canonical (/about-us), robots, authors/creator/publisher, OpenGraph and Twitter.",
    ],
    after: ["About Us emits full SEO metadata."],
    shots: [
      {
        label: "SEO Meta — Summary",
        before: "/screenshots/about_us_summary_before.png",
        after: "/screenshots/about_us_summary_after.png",
      },
      {
        label: "SERP Preview",
        before: "/screenshots/serp_about_us_preview_before.png",
        after: "/screenshots/serp_about_us_preview_after.png",
      },
    ],
  },
  {
    number: "05",
    name: "Contact Us",
    file: "app/(frontend)/(home)/contact-us/layout.tsx",
    before: [
      "Metadata only had title: \"Contact Us \" (trailing space); description was commented out.",
    ],
    changes: [
      "Cleaned the title and added description, keywords, canonical (/contact-us), robots, authors/creator/publisher, OpenGraph and Twitter.",
    ],
    after: ["Contact Us emits full SEO metadata."],
    shots: [
      {
        label: "SEO Meta — Summary",
        before: "/screenshots/contact_us_summary_before.png",
        after: "/screenshots/contact_us_summary_after.png",
      },
    ],
  },
];

function ShotPair({ shot }: { shot: Shot }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4">
      <h4 className="mb-3 text-sm font-semibold text-neutral-700">
        {shot.label}
      </h4>
      <div className="grid gap-4 sm:grid-cols-2">
        {shot.before && (
          <figure>
            <div className="mb-2 inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
              Before
            </div>
            <Image
              src={shot.before}
              alt={`${shot.label} — before`}
              width={800}
              height={450}
              className="h-auto w-full rounded-lg border border-neutral-200"
            />
          </figure>
        )}
        {shot.after && (
          <figure>
            <div className="mb-2 inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
              After
            </div>
            <Image
              src={shot.after}
              alt={`${shot.label} — after`}
              width={800}
              height={450}
              className="h-auto w-full rounded-lg border border-neutral-200"
            />
          </figure>
        )}
      </div>
    </div>
  );
}

const page = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-12">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange-500">
            Case Study
          </p>
          <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
            SEO Cleanup
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-600">
            A page-by-page breakdown of the SEO cleanup carried out on the Peach
            Cars site — metadata, Open Graph, Twitter cards, canonicals and image
            attributes — with before-and-after screenshots for every page.
          </p>
        </header>

        <div className="space-y-8">
          {STUDIES.map((study) => (
            <section
              key={study.number}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-baseline gap-3">
                <span className="text-sm font-bold text-orange-500">
                  {study.number}
                </span>
                <h2 className="text-2xl font-bold text-neutral-900">
                  {study.name}
                </h2>
              </div>
              <code className="mb-5 block overflow-x-auto rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-600">
                {study.file}
              </code>

              <div className="mb-6 grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-red-600">
                    Before
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
                    {study.before.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-neutral-700">
                    Changes
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
                    {study.changes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-green-600">
                    After
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
                    {study.after.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                {study.shots.map((shot) => (
                  <ShotPair key={shot.label} shot={shot} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;