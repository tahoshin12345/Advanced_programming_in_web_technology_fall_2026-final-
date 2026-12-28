"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL, unwrapList, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "@/custom_components/ErrorAlert";
import SkeletonCards from "@/custom_components/SkeletonCards";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await axios.get(`${API_URL}/products`);
        setProducts(unwrapList(response.data));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock), 0);

  return (
    <div>
      {}
      <h1 className="text-4xl font-bold text-brand dark:text-green-300">
        Product Inventory Dashboard
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Manage your products easily with Next.js.
      </p>
      <div className="mt-6">
        <ErrorAlert errors={errors} />
        {loading ? (
          <SkeletonCards />
        ) : (
          errors.length === 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total products</p>
                <p className="text-3xl font-bold text-brand dark:text-green-300">{totalProducts}</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                <p className="text-sm text-gray-500 dark:text-gray-400">Active products</p>
                <p className="text-3xl font-bold text-brand dark:text-green-300">{activeProducts}</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total stock</p>
                <p className="text-3xl font-bold text-brand dark:text-green-300">{totalStock}</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
