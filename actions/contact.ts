"use server";

import { payload } from "@/lib/payload";
import { withTimeout } from "@/lib/timeout";

const defaultContact = {
  title: "Get In Touch With Us",
  location: "Eldoret, Kenya",
  phone: "0746962447",
  email: "info@peachcars.co.ke",
  coverImage: { url: "/images/contact-us.jpg" },
};

export async function getContact() {
  try {
    const res = await withTimeout(
      payload.find({
        collection: "contact", // Collection name
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return res.docs[0] ?? defaultContact; // Return the first document if found, otherwise default details
  } catch (error) {
    console.error("Error fetchicng Contact  details:", error);
    return defaultContact;
  }
}