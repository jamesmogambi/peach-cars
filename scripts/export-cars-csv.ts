import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7eoipnzt",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

const query = `*[_type == "car"] | order(_createdAt desc) {
  _id,
  title,
  slug,
  price,
  year,
  mileage,
  fuel,
  transmission,
  description,
  inStock,
  isNewArrival,
  shippingStatus,
  images[]{ asset->{_id, url} },
  brand->{_id, name, slug},
  bodyStyle->{_id, name, slug}
}`;

function escapeCsv(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

async function exportCarsToCsv() {
  try {
    console.log("Fetching cars from Sanity...");
    const cars = await sanityClient.fetch(query);
    
    if (!cars || cars.length === 0) {
      console.log("No cars found.");
      return;
    }

    console.log(`Found ${cars.length} cars. Generating CSV...`);

    const headers = [
      "ID",
      "Title",
      "Slug",
      "Price (KES)",
      "Year",
      "Mileage",
      "Fuel Type",
      "Transmission",
      "Description",
      "In Stock",
      "New Arrival",
      "Shipping Status",
      "Brand",
      "Brand Slug",
      "Body Style",
      "Body Style Slug",
      "Primary Image URL",
      "All Image URLs"
    ];

    const rows = cars.map((car: any) => {
      const primaryImage = car.images?.[0]?.asset?.url || "";
      const allImages = car.images?.map((img: any) => img.asset?.url).filter(Boolean).join("; ") || "";
      
      return [
        car._id,
        car.title,
        car.slug?.current || "",
        car.price,
        car.year,
        car.mileage,
        car.fuel,
        car.transmission,
        car.description,
        car.inStock ? "Yes" : "No",
        car.isNewArrival ? "Yes" : "No",
        car.shippingStatus || "",
        car.brand?.name || "",
        car.brand?.slug?.current || "",
        car.bodyStyle?.name || "",
        car.bodyStyle?.slug?.current || "",
        primaryImage,
        allImages
      ].map(escapeCsv).join(",");
    });

    const csvContent = [headers.join(","), ...rows].join("\n");
    
    const outputPath = path.join(process.cwd(), "cars-export.csv");
    fs.writeFileSync(outputPath, csvContent);
    
    console.log(`✅ CSV exported to: ${outputPath}`);
    console.log(`📊 Total cars: ${cars.length}`);
    
    // Also print a summary
    const prices = cars.map((c: any) => c.price).filter((p: any) => p != null);
    if (prices.length > 0) {
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      const avg = prices.reduce((a: number, b: number) => a + b, 0) / prices.length;
      console.log(`💰 Price range: KES ${min.toLocaleString()} - KES ${max.toLocaleString()} (avg: KES ${Math.round(avg).toLocaleString()})`);
    }
    
  } catch (error) {
    console.error("Error exporting cars:", error);
    process.exit(1);
  }
}

exportCarsToCsv();