"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import ProductCard from "@/custom_components/ProductCard";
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
      <h1>Products</h1>
      <p>
        <Link href="/products/new">Add Product</Link>
      </p>

      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search products..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {categories.length > 0 && (
        <p>
          Categories:{" "}
          {categories.map((category) => (
            <span key={category} style={{ marginRight: "12px" }}>
              <Link href={`/products/category/${encodeURIComponent(category)}`}>
                {category}
              </Link>
            </span>
          ))}
        </p>
      )}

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
