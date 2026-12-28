"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import Button from "./Button";

type ProductCardProps = {
  product: Product;
  onToggle?: (product: Product) => void;
  onDelete?: (product: Product) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900 ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {product.name}
      </h3>
      <p className="text-sm text-brand dark:text-green-300">{product.category}</p>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        {product.description ?? "No description"}
      </p>
      {}
      <p className="mt-2 text-gray-800 dark:text-gray-200">
        Price: ${Number(product.price)}
      </p>
      <p className="text-gray-800 dark:text-gray-200">Stock: {product.stock}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {}
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${
            product.isActive
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
        {product.stock < 10 && (
          <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700 dark:bg-red-900 dark:text-red-200">
            Low stock
          </span>
        )}
      </div>

      <Link
        href={`/products/${product.id}`}
        className="mt-3 inline-block font-medium text-brand hover:text-brand-dark hover:underline dark:text-green-300 dark:hover:text-green-200"
      >
        View details
      </Link>

      {(onToggle || onDelete) && (
        <div className="mt-3 flex gap-2">
          {onToggle && (
            <Button variant="secondary" onClick={() => onToggle(product)}>
              Toggle Active
            </Button>
          )}
          {onDelete && (
            <Button variant="danger" onClick={() => onDelete(product)}>
              Delete
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
