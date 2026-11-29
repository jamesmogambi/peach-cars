"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

interface Brand {
  _id: string;
  name: string;
  slug: { current: string };
  logo?: { asset?: { _id: string; url: string } };
}

interface Props {
  initialBrands: Brand[];
  currentBrand: string;
  currentFilter: string;
  currentSearch: string;
}

const BrandFilterClient = ({ initialBrands, currentBrand, currentFilter, currentSearch }: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleBrandClick = (brandSlug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (brandSlug) {
      params.set("brand", brandSlug);
    } else {
      params.delete("brand");
    }
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <span className="px-4 py-2 text-sm text-neutral-600">Brand:</span>
      <Link
        href={`/cars?${new URLSearchParams({ ...Object.fromEntries(searchParams), brand: "" }).toString()}`}
        className={`px-4 py-2 rounded-full text-sm uppercase transition-colors ${
          !currentBrand ? "bg-primary text-white" : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
        }`}
      >
        All Brands
      </Link>
      {initialBrands.map((brand) => (
        <Link
          key={brand._id}
          href={`/cars?brand=${brand.slug.current}&filter=${currentFilter}${currentSearch ? `&search=${encodeURIComponent(currentSearch)}` : ""}`}
          className={`px-4 py-2 rounded-full text-sm uppercase transition-colors ${
            currentBrand === brand.slug.current ? "bg-primary text-white" : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          {brand.name}
        </Link>
      ))}
    </div>
  );
};

export default BrandFilterClient;