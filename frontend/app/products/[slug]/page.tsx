"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useProduct } from "@/hooks/useProducts";
import { formatPrice } from "@/lib/format";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading, isError } = useProduct(slug);

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (isError || !product) return <p className="p-6">Product not found.</p>;

  return (
    <main className="mx-auto grid max-w-5xl gap-8 p-6 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div>
        <p className="text-sm text-gray-500">{product.category?.name}</p>
        <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>
        <p className="mt-3 text-2xl font-semibold">
          {formatPrice(product.price)}
        </p>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <p className="mt-4 text-sm">
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>
        <button
          className="mt-6 rounded bg-black px-5 py-2 text-white disabled:opacity-40"
          disabled={product.stock === 0}
        >
          Add to cart
        </button>
      </div>
    </main>
  );
}
