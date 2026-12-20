import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-lg border p-3 hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden rounded-md bg-gray-100">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          ></Image>
        )}
      </div>
      <h3 className="mt-2 font-medium group-hover:underline">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.category?.name}</p>
      <p className="mt-1 font-semibold">{formatPrice(product.price)}</p>
    </Link>
  );
}
