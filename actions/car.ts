"use server";

import { payload } from "@/lib/payload";
import { withTimeout } from "@/lib/timeout";

export async function getCars(brand: any = "", PAGE_SIZE: number) {
  try {
    const cars = await withTimeout(
      payload.find({
        collection: "cars",
        limit: PAGE_SIZE,
        //   page: 1,
        where: {
          "brand.brand": {
            equals: brand, // Filter respective cars based on brand
          },
        },
        sort: "-createdAt", // Sort by newest first
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return cars?.docs;
  } catch (error) {
    console.error("Error fetching cars:", error);
    throw error;
  }
}

export async function getCarByID(id: string) {
  try {
    const car = await withTimeout(
      payload.findByID({
        collection: "cars", // required
        id: id, // required
        depth: 2,
        fallbackLocale: false,
        overrideAccess: false,
        showHiddenFields: true,
      }),
      3000,
      null
    );
    return car;
  } catch (error) {
    console.error(`Error fetching car with id ${id}`, error);
    throw error;
  }
}

export async function getSimilarCars({
  brand,
  engine,
  // model,
  // price,
}: {
  brand: any;
  engine: any;
  // model: string;
  // price: number;
}) {
  try {
    const response = await withTimeout(
      payload.find({
        collection: "cars",
        where: {
          brand: { equals: brand },
          engine: { equals: engine },
          // model: { equals: model },
          // price: {
          //   greater_than_equal: price * 0.9,
          //   less_than_equal: price * 1.1,
          // }, // ±10% price range
        },
        limit: 4,
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return response.docs; // Return the matched cars
  } catch (error) {
    console.error("Error fetching similar cars:", error);
    return [];
  }
}

export const getAllBodyStyles = async () => {
  try {
    const bodyStyles = await withTimeout(
      payload.find({
        collection: "bodyStyle", // Collection slug
        limit: 100, // Adjust as needed
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return bodyStyles.docs; // Returns an array of BodyStyle documents
  } catch (error) {
    console.error("Error fetching BodyStyles:", error);
    return [];
  }
};

export const getFeaturedModels = async () => {
  try {
    const brands = await withTimeout(
      payload.find({
        collection: "brand",
        limit: 100, // Fetch up to 100 brands
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    // Merge all models into a single array, taking only two from each brand
    const allModels = brands.docs.flatMap((brand: any) =>
      brand?.models?.slice(0, 2).map((model: any) => ({
        name: model.name,
        brand: brand.brand, // Include brand name for reference
      }))
    );

    return allModels;
  } catch (error) {
    console.error("Error fetching models:", error);
    return [];
  }
};

export const getAllBrands = async () => {
  try {
    const brands = await withTimeout(
      payload.find({
        collection: "brand",
        limit: 100, // Fetch up to 100 brands
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return brands.docs;
  } catch (error) {
    console.error("Error fetching models:", error);
    return [];
  }
};

export const getCarsByBrand: any = async (
  brand: string,
  limit = 20,
  page = 1
) => {
  try {
    const res = await withTimeout(
      payload.find({
        collection: "cars",
        where: {
          "brand.brand": {
            equals: brand,
          },
        },
        limit,
        page,
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );

    return res;
  } catch (error) {
    console.error("Error fetching cars:", error);
    return [];
  }
};

export async function getAllCars(
  page: number = 1,
  LIMIT: number = 20,
  SORT_BY = '"-createdAt"'
) {
  try {
    const res = await withTimeout(
      payload.find({
        collection: "cars", // required
        page,
        limit: LIMIT,
        sort: SORT_BY, // Sort by newest first
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );
    return res;
  } catch (error) {
    console.error(`Error fetching cars`, error);
    throw error;
  }
}

export async function getInStockCars(page: number = 1, LIMIT: number = 20) {
  try {
    const res = await withTimeout(
      payload.find({
        collection: "cars",
        page,
        limit: LIMIT,
        where: {
          quantity: {
            greater_than: 0, // Only fetch cars where quantity > 0
          },
        },
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );
    return res;
  } catch (error) {
    console.error(`Error fetching cars`, error);
    throw error;
  }
}

export async function getCarsByShipping(page: number = 1, LIMIT: number = 20) {
  try {
    const res = await withTimeout(
      payload.find({
        collection: "cars",
        page,
        limit: LIMIT,
        where: {
          shippingStatus: {
            equals: "shipped", // Filter respective cars based on brand
          },
        },
      }),
      3000,
      { docs: [], totalDocs: 0, totalPages: 0 }
    );
    return res;
  } catch (error) {
    console.error(`Error fetching cars`, error);
    throw error;
  }
}
