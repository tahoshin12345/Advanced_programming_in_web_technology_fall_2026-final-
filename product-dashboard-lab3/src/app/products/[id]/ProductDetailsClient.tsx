"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import PriceStockForm from "@/custom_components/PriceStockForm";
import Button from "@/custom_components/Button";
import ErrorAlert from "@/custom_components/ErrorAlert";
import SkeletonCards from "@/custom_components/SkeletonCards";
import { API_URL, unwrapOne, getErrorMessages, getErrorStatus } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductDetailsClient({ id }: { id: string }) {

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  const loadProduct = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/products/${id}`);
      setProduct(unwrapOne(response.data));
    } catch (error) {
      if (getErrorStatus(error) === 404) {
        const messages = getErrorMessages(error);
        setErrors(messages.length > 0 ? messages : ["Product not found"]);
      } else {
        setErrors(getErrorMessages(error));
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    async function loadOnOpen() {
      await loadProduct();
    }
    loadOnOpen();
  }, [loadProduct]);

  async function handleToggle() {
    if (!product) return;
    setErrors([]);
    try {
      const response = await axios.patch(
        `${API_URL}/products/${product.id}/toggle`
      );
      const updated = unwrapOne(response.data);
      setProduct((prev) =>
        prev
          ? { ...prev, isActive: updated?.isActive ?? !prev.isActive }
          : prev
      );
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  if (loading) return <SkeletonCards />;

  if (!product) {
    return (
      <div>
        <ErrorAlert errors={errors} />
        <Link href="/products" className="font-medium text-brand hover:text-brand-dark hover:underline dark:text-green-300">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{product.name}</h1>
      <div className="mt-4">
        <ErrorAlert errors={errors} />
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <p className="text-gray-800 dark:text-gray-200">ID: {product.id}</p>
        <p className="text-gray-800 dark:text-gray-200">
          Description: {product.description ?? "No description"}
        </p>
        <p className="text-gray-800 dark:text-gray-200">Price: ${Number(product.price)}</p>
        <p className="text-gray-800 dark:text-gray-200">Stock: {product.stock}</p>
        <p className="text-gray-800 dark:text-gray-200">Category: {product.category}</p>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-gray-800 dark:text-gray-200">
          Status:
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
        </p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Created at: {product.createdAt}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Updated at: {product.updatedAt}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={handleToggle}>
          Toggle Active
        </Button>
        <Link
          href={`/products/${product.id}/edit`}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Edit
        </Link>
        <Link href="/products" className="font-medium text-brand hover:text-brand-dark hover:underline dark:text-green-300">
          Back to products
        </Link>
      </div>

      <PriceStockForm
        key={`${product.price}-${product.stock}`}
        productId={product.id}
        initialPrice={Number(product.price)}
        initialStock={product.stock}
        onUpdated={loadProduct}
      />
    </div>
  );
}
