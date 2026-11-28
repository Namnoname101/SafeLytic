"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductSpecimenIcon } from "@/components/shared/product-specimen-icon";
import { resolveProductImageUrl } from "@/lib/data/products";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types/domain";

const SIZE_CLASSES = {
  sm: "size-11 rounded-xl",
  md: "size-14 rounded-2xl",
  lg: "size-20 rounded-2xl",
} as const;

export function ProductMiniThumb({
  product,
  category = "serum",
  imageUrl,
  alt,
  size = "md",
  className,
}: {
  product?: Pick<Product, "id" | "barcode" | "brand" | "name" | "imageUrl" | "category">;
  category?: ProductCategory;
  imageUrl?: string;
  alt: string;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedUrl =
    imageUrl ?? (product ? resolveProductImageUrl(product) : undefined);
  const showReal = Boolean(resolvedUrl) && !imgFailed;
  const fallbackCategory = product?.category ?? category;

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden border border-border/75 bg-white p-1.5 shadow-2xs",
        SIZE_CLASSES[size],
        !showReal && "bg-card-soft/85",
        className,
      )}
    >
      {showReal ? (
        <Image
          src={resolvedUrl!}
          alt={alt}
          width={80}
          height={80}
          loading="eager"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <ProductSpecimenIcon
          category={fallbackCategory}
          className={size === "sm" ? "size-5" : size === "md" ? "size-6" : "size-8"}
        />
      )}
    </div>
  );
}
