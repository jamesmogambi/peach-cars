import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env.development") });

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7eoipnzt",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

function parseCsvLine(line: string): string[] {
  const result = [];
  let current = "";
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

async function updateCarPrices() {
  try {
    const csvPath = path.join(process.cwd(), "updated-cars-prices-export.csv");
    const csvContent = fs.readFileSync(csvPath, "utf-8");
    const lines = csvContent.trim().split("\n");
    
    if (lines.length < 2) {
      console.log("No data rows in CSV");
      return;
    }

    const headers = parseCsvLine(lines[0]);
    const idIndex = headers.indexOf("ID");
    const priceIndex = headers.indexOf("Price (KES)");
    const titleIndex = headers.indexOf("Title");

    if (idIndex === -1 || priceIndex === -1) {
      console.error("Required columns (ID, Price (KES)) not found in CSV");
      return;
    }

    console.log(`Found ${lines.length - 1} cars to update...`);

    let successCount = 0;
    let failCount = 0;

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i]);
      const id = row[idIndex];
      const newPrice = parseInt(row[priceIndex], 10);
      const title = row[titleIndex];

      if (!id || isNaN(newPrice)) {
        console.log(`Skipping row ${i}: invalid ID or price`);
        failCount++;
        continue;
      }

      let retries = 3;
    let updated = false;
    
    while (retries > 0 && !updated) {
      try {
        await sanityClient
          .patch(id)
          .set({ price: newPrice })
          .commit();
        
        console.log(`✅ Updated: ${title} - KES ${newPrice.toLocaleString()}`);
        successCount++;
        updated = true;
      } catch (error: any) {
        retries--;
        if (retries > 0) {
          console.log(`⚠️  Retry ${4 - retries}/3 for ${title}...`);
          await new Promise(r => setTimeout(r, 2000));
        } else {
          console.error(`❌ Failed to update ${title} (${id}):`, error.message);
          failCount++;
        }
      }
    }
    }

    console.log(`\n📊 Summary: ${successCount} updated, ${failCount} failed`);
    
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

updateCarPrices();