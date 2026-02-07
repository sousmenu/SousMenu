"use client";

import { Product } from "@/types/models";

interface ProductsListProps {
  products: Product[];
}

export default function ProductsList({ products }: ProductsListProps) {
  return (
    <div className="flex flex-col gap-4 pb-4">
      {products.map((product) => (
        <div key={product._id}>
          <p>{product.name}</p>
        </div>
      ))}
    </div>
  );
}
