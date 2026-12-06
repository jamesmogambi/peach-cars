# SEO Cleanup Log

Track SEO cleanup changes per page. Screenshots stored in `screenshots/` folder.

## Home — `app/(frontend)/(home)/page.tsx`

**Before**
- No `metadata`/`generateMetadata` export on the page; inherited only root title `"Peach Cars "` (trailing space) and generic description `"Dealers in New and Clean second hand motor vehicles"`.
- No Open Graph / Twitter card tags, no canonical URL, no JSON-LD.
- Screenshot: `screenshots/home-before.png`

**Changes**
- Root layout title cleaned: `"Peach Cars | Buy & Sell Cars in Kenya"`; description updated to marketplace-focused copy.
- Added page-level `metadata` export: title, description, canonical (`/`), OpenGraph (title, description, url, siteName, type, image), Twitter card (summary_large_image, title, description, image).
- Added missing fields: `keywords`, `robots` (index/follow), `authors`, `creator`, `publisher` (on both root layout and home page).

**Tooling / screenshots**
- SERP preview tool used to preview how the page appears in search results.
- SEO Meta Chrome extension used to inspect metadata.
- Before screenshots:
  - `screenshots/home_summary_before.png` (SEO Meta — before)
  - `screenshots/home_images_before.png` (SEO Meta images — before)
  - `screenshots/serp_Home_preview_before.png` (SERP preview — before)
- After screenshots:
  - `screenshots/home_summary_after.png` (SEO Meta — after)
  - `screenshots/serp_home_Preview_after.png` (SERP preview — after)

**After**
- Home now emits proper title, description, canonical, OG and Twitter tags.
- Screenshot: `screenshots/home-after.png`

---

## Car Detail — `app/(frontend)/(home)/detail/[carID]/page.tsx`

**Before**
- `generateMetadata` only set `title`; description commented out/empty.
- Title hardcoded to "Eldoret"; no keywords, robots, authors, publisher, canonical, OG/Twitter, JSON-LD.
- Before screenshots:
  - `screenshots/car_detail_summary_before.png` (SEO Meta — before)
  - `screenshots/serp_car_detail_preview_before.png` (SERP preview — before)
- After screenshots:
  - `screenshots/car_detail_summary_after.png` (SEO Meta — after)
  - `screenshots/serp_car_detail_after.png` (SERP preview — after)

---

- Added `title` attribute to car detail images (main image + gallery) alongside existing `alt`.

---

## Cars Listing — `app/(frontend)/(home)/cars/page.tsx`

**Before**
- Metadata only had title + description; missing keywords, robots, authors, publisher, canonical, OG/Twitter.

**Changes**
- Expanded metadata: keywords, canonical (`/cars`), robots, authors/creator/publisher, OpenGraph + Twitter.

**After**
- Cars listing emits full SEO metadata.

---

- Ran global update: added `title` attribute mirroring `alt` on all next/image usages across the app.

### Cars Listing — Screenshots
- Before: `screenshots/car_listings_summary_before.png`, `screenshots/car_listing_images_before.png`, `screenshots/car_listings_serp_preview_before.png`
- After: `screenshots/car_listings_summary_after.png`, `screenshots/car_listing_Images_after.png`, `screenshots/car_listings_serp_preview_after.png`

### Car Detail — Image Screenshots
- Before: `screenshots/car_details_images_before.png`

---

## About Us — `app/(frontend)/(home)/about-us/page.tsx`

**Before**
- Metadata only had `title: "About Us "` (trailing space); missing description, keywords, robots, authors, publisher, canonical, OG/Twitter.

**Changes**
- Expanded metadata: title cleaned, description, keywords, canonical (`/about-us`), robots, authors/creator/publisher, OpenGraph + Twitter.

**After**
- About Us emits full SEO metadata.

---

---

## Contact Us — `app/(frontend)/(home)/contact-us/layout.tsx`

**Before**
- Metadata only had `title: "Contact Us "` (trailing space); description commented out.

**Changes**
- Expanded metadata: title cleaned, description, keywords, canonical (`/contact-us`), robots, authors/creator/publisher, OpenGraph + Twitter.

**After**
- Contact Us emits full SEO metadata.

---

### About Us — Screenshots
- Before: `screenshots/about_us_summary_before.png`, `screenshots/serp_about_us_preview_before.png`
- After: `screenshots/about_us_summary_after.png`, `screenshots/serp_about_us_preview_after.png`

### Contact Us — Screenshots
- Before: `screenshots/contact_us_summary_before.png`
- After: `screenshots/contact_us_summary_after.png`
