"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ErrorAlert from "@/custom_components/ErrorAlert";
import { API_URL, unwrapList, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [fetchedAt, setFetchedAt] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await axios.get(`${API_URL}/products`);
        setProducts(unwrapList(response.data));
        setFetchedAt(new Date().toLocaleString());
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold text-brand-dark dark:text-white">CSR</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-300">
        Client-Side Rendering: the browser loads the data after the page opens.
      </p>
      <ErrorAlert errors={errors} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {fetchedAt && (
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Data received in the browser at: {fetchedAt}
            </p>
          )}
          <ul className="list-inside list-disc">
            {products.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
