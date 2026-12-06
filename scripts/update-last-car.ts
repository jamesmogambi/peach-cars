import { createClient } from "@sanity/client";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.development") });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7eoipnzt",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

async function updateLastCar() {
  try {
    await client.patch("5f380b79-7f0c-4718-bec3-ee0658db3143").set({ price: 1495200 }).commit();
    console.log("✅ Updated: KDL 2016 SUBARU Impreza - KES 1,495,200");
  } catch (e: any) {
    console.error("❌ Failed:", e.message);
  }
}

updateLastCar();