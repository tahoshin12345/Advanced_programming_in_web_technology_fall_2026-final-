"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import ProductCard from "@/custom_components/ProductCard";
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
      <h1>Category: {decodedCategory}</h1>
      <p>
        <Link href="/products">Back to products</Link>
      </p>
      {errors.map((message) => (
        <p key={message} style={{ color: "red" }}>{message}</p>
      ))}
      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 && errors.length === 0 ? (
        <p>No products yet</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "16px",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
