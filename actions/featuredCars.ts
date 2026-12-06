"use server";

import { sanityClient } from "@/lib/sanity";
import { withTimeout } from "@/lib/timeout";

const FALLBACK_FEATURED_CARS: any[] = [];

export const getFeaturedCars = async (limit: number = 8) => {
  try {
    const query = `*[_type == "car" && featured == true] | order(_createdAt desc)[0...${limit}] {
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
      images[0]{ asset-> { _id, url } },
      brand->{_id, name, slug, logo{asset->{_id, url}}},
      bodyStyle->{_id, name, slug}
    }`;
    
    const cars = await withTimeout(
      sanityClient.fetch(query),
      5000,
      FALLBACK_FEATURED_CARS
    );
    
    console.log("Fetched featured cars from Sanity:", cars?.length);
    if (cars && cars.length > 0) {
      console.log("First car images:", JSON.stringify(cars[0].images, null, 2));
    }
    return cars || [];
  } catch (error) {
    console.error("Error fetching featured cars from Sanity:", error);
    return FALLBACK_FEATURED_CARS;
  }
};