"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import PriceStockForm from "@/custom_components/PriceStockForm";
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

  if (loading) return <p>Loading...</p>;

  if (!product) {
    return (
      <div>
        {errors.map((message) => (
          <p key={message} style={{ color: "red" }}>{message}</p>
        ))}
        <Link href="/products">Back to products</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{product.name}</h1>
      {errors.map((message) => (
        <p key={message} style={{ color: "red" }}>{message}</p>
      ))}
      <p>ID: {product.id}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${Number(product.price)}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created at: {product.createdAt}</p>
      <p>Updated at: {product.updatedAt}</p>

      <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
        <button onClick={handleToggle}>Toggle Active</button>
        <Link href={`/products/${product.id}/edit`}>Edit</Link>
        <Link href="/products">Back to products</Link>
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
