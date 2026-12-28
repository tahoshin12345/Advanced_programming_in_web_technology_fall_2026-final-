"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import ProductCard from "@/custom_components/ProductCard";
import ErrorAlert from "@/custom_components/ErrorAlert";
import SkeletonCards from "@/custom_components/SkeletonCards";
import { API_URL, unwrapList, sortNewestFirst, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function CategoryClient({ category }: { category: string }) {

  const decodedCategory = decodeURIComponent(category);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadCategoryProducts() {
      try {
        const response = await axios.get(
          `${API_URL}/products/category/${encodeURIComponent(decodedCategory)}`
        );
        setProducts(sortNewestFirst(unwrapList(response.data)));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadCategoryProducts();
  }, [decodedCategory]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
        Category: {decodedCategory}
      </h1>
      <p className="mb-4 mt-2">
        <Link href="/products" className="font-medium text-brand hover:text-brand-dark hover:underline dark:text-green-300">
          Back to products
        </Link>
      </p>
      <ErrorAlert errors={errors} />
      {loading ? (
        <SkeletonCards />
      ) : products.length === 0 && errors.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No products yet</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
