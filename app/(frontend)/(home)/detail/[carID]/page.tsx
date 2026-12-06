import { getCarBySlug, getSimilarCars } from "@/actions/carDetail";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import CarDetails from "./CarDetails";
import CarItem from "../../brand/CarItem";
import { Metadata, ResolvingMetadata } from "next";
import { formatText } from "@/lib/utils";

type Props = {
  params: Promise<{ carID: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const carID = (await params).carID;

  const car = await getCarBySlug(carID);
  if (!car) {
    return { title: "Car not found" };
  }
  const image = car.images?.[0]?.asset?.url;
  const description =
    car.description ||
    `${car.title} ${car.year ? car.year + " " : ""}for sale. ${car.fuel || ""} ${car.transmission || ""} ${
      car.mileage ? car.mileage + " km" : ""
    }. Price: ${car.price}. Browse on Peach Cars.`.replace(/\s+/g, " ").trim();
  const url = `/detail/${carID}`;
  return {
    title: `${car.title} for sale | ${car.fuel || ""} | ${car.year || ""} | Peach Cars`.replace(/\s+/g, " ").trim(),
    description,
    keywords: [
      car.title,
      car.brand?.name,
      car.bodyStyle?.name,
      car.fuel,
      car.transmission,
      "cars for sale Kenya",
      "Peach Cars",
    ].filter(Boolean) as string[],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    authors: [{ name: "Peach Cars" }],
    creator: "Peach Cars",
    publisher: "Peach Cars",
    openGraph: {
      title: `${car.title} for sale | Peach Cars`,
      description,
      url,
      siteName: "Peach Cars",
      type: "website",
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${car.title} for sale | Peach Cars`,
      description,
      images: image ? [image] : [],
    },
  };
}
const page = async ({ params, searchParams }: Props) => {
  const { carID } = await params;
  const car = await getCarBySlug(carID);
  if (!car) notFound();

  const { brand, price, fuel } = car;
  const similarCars: Awaited<ReturnType<typeof getSimilarCars>> = await getSimilarCars(brand.name, fuel, car._id);
  return (
    <div className="min-h-screen py-10">
      <div className="flex justify-center items-center flex-col  gap-3">
        <div className="flex items-center gap-3">
          <Link className="text-primary" href={"/"}>
            Home
          </Link>
          <span className="text-[#6c757d]">/</span>
          <Link href="#" className="text-primary">
            All Stock
          </Link>
          <span className="text-[#6c757d]">/</span>
          <Link href="#" className="text-[#6c757d]">
            {car?.title}
          </Link>
        </div>
        <h2 className="uppercase font-semibold text-[35.2px]">
          {car?.title}
        </h2>
      </div>
      <CarDetails car={car} />
      {similarCars.length > 0 && (
        <div className="px-4 lg:px-0 w-full lg:max-w-6xl mx-auto">
          <h2 className="uppercase font-semibold mb-6 text-[35.2px]">
            Similar Cars
          </h2>
          <div className=" grid grid-cols-1 gap-7 lg:grid-cols-3">
            {similarCars.map((car: any) => (
              <CarItem key={car._id} car={car} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
