"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL, unwrapList, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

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
      <h1>Product Inventory Dashboard</h1>
      <p>Manage your products easily with Next.js.</p>
      {loading && <p>Loading...</p>}
      {errors.map((message) => (
        <p key={message} style={{ color: "red" }}>{message}</p>
      ))}
      {!loading && errors.length === 0 && (
        <>
          <p>Total products: {totalProducts}</p>
          <p>Active products: {activeProducts}</p>
          <p>Total stock: {totalStock}</p>
        </>
      )}
    </div>
  );
}
