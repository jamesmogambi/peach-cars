import React, { Suspense } from "react";
import BrandCars from "../BrandCars";
import { getCarsByBrand } from "@/actions/cars";
import { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: number | number[] | undefined }>;
};

// type Props = {
//   params: { slug: string };
//   searchParams: { page?: number; limit?: number };
// };

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const brandName = (await params).slug;
  // Convert slug to readable name
  const readableName = brandName.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return {
    title: `${readableName} Cars for Sale in Kenya | Peach Cars`,
    description: `Browse ${readableName} cars available at Peach Cars Kenya. Quality pre-owned ${readableName} vehicles.`,
  };
}
const page = async ({ params, searchParams }: any) => {
  const brandSlug = (await params)?.slug;
  const LIMIT = Number((await searchParams).limit) || 20;
  const cars = await getCarsByBrand(brandSlug, LIMIT);
  return (
    <div className="min-h-[60vh]">
      <BrandCars cars={cars} />
    </div>
  );
};

export default page;
