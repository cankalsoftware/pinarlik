"use client";

import React, { useState } from "react";
import type { Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";

interface FeaturedProductsGridProps {
  products: Product[];
}

/** Client island rendering featured `ProductCard` items with shared detail modal state. */
export default function FeaturedProductsGrid({
  products,
}: FeaturedProductsGridProps) {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const selectedProduct =
    products.find((product) => product.id === selectedProductId) ?? null;

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
          marginBottom: "40px",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onInspect={setSelectedProductId}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </>
  );
}
