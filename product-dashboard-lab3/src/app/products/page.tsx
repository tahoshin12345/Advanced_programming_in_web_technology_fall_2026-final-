"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import ProductCard from "@/custom_components/ProductCard";
import Button from "@/custom_components/Button";
import ErrorAlert from "@/custom_components/ErrorAlert";
import SkeletonCards from "@/custom_components/SkeletonCards";
import {
  API_URL,
  unwrapList,
  unwrapOne,
  sortNewestFirst,
  getErrorMessages,
} from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");

  const loadAllProducts = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/products`);
      setProducts(sortNewestFirst(unwrapList(response.data)));
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    async function loadOnOpen() {
      await loadAllProducts();
    }
    loadOnOpen();
  }, [loadAllProducts]);

  async function handleSearch() {
    if (keyword.trim() === "") {
      setLoading(true);
      setErrors([]);
      await loadAllProducts();
      return;
    }
    setLoading(true);
    setErrors([]);
    try {
      const response = await axios.get(`${API_URL}/products/search`, {
        params: { keyword },
      });
      setProducts(sortNewestFirst(unwrapList(response.data)));
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(product: Product) {
    setErrors([]);
    try {
      const response = await axios.patch(
        `${API_URL}/products/${product.id}/toggle`
      );
      const updated = unwrapOne(response.data);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id
            ? { ...p, isActive: updated?.isActive ?? !p.isActive }
            : p
        )
      );
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(`Delete "${product.name}"?`);
    if (!confirmed) return;
    setErrors([]);
    try {
      await axios.delete(`${API_URL}/products/${product.id}`);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (error) {

      setErrors(getErrorMessages(error));
    }
  }

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Products</h1>
        <Link
          href="/products/new"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Add Product
        </Link>
      </div>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="search" className="font-medium text-gray-800 dark:text-gray-200">
            Search
          </label>
          <input
            id="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search products..."
            className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <Button variant="primary" onClick={handleSearch}>
          Search
        </Button>
      </div>

      {categories.length > 0 && (
        <p className="mb-4 text-gray-700 dark:text-gray-300">
          Categories:{" "}
          {categories.map((category) => (
            <span key={category} className="mr-3">
              <Link
                href={`/products/category/${encodeURIComponent(category)}`}
                className="font-medium text-brand hover:text-brand-dark hover:underline dark:text-green-300"
              >
                {category}
              </Link>
            </span>
          ))}
        </p>
      )}

      <ErrorAlert errors={errors} />

      {loading ? (
        <SkeletonCards />
      ) : products.length === 0 && errors.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No products yet</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
