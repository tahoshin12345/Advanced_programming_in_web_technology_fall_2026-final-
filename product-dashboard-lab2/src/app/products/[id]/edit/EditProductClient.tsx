"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import { API_URL, unwrapOne, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function EditProductClient({ id }: { id: string }) {
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await axios.get(`${API_URL}/products/${id}`);
        setProduct(unwrapOne(response.data));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  async function handleSubmit(values: ProductFormValues) {
    setErrors([]);
    try {
      await axios.put(`${API_URL}/products/${id}`, {
        name: values.name,
        description: values.description ?? null,
        price: values.price,
        stock: values.stock ?? 0,
        category: values.category,
        isActive: values.isActive,
      });
      router.push(`/products/${id}`);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Edit Product</h1>
      {errors.map((message) => (
        <p key={message} style={{ color: "red" }}>{message}</p>
      ))}
      {product && (
        <ProductForm
          initialValues={{
            name: product.name,
            description: product.description ?? undefined,
            price: Number(product.price),
            stock: product.stock,
            category: product.category,
            isActive: product.isActive,
          }}
          submitLabel="Save Changes"
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
