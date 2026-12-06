"use server";

import { payload } from "@/lib/payload";
import { withTimeout } from "@/lib/timeout";

export async function getServiceCenter() {
  try {
    const res = await withTimeout(
      payload.find({
        collection: "services", // Collection name
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return res.docs[0] ?? {}; // Return the first document if found, otherwise an empty object
  } catch (error) {
    console.error("Error fetchicng services:", error);
    return null;
  }
}
