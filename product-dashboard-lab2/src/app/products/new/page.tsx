"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import { API_URL, getErrorMessages } from "@/lib/api";

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  async function handleSubmit(values: ProductFormValues) {
    setErrors([]);
    try {
      await axios.post(`${API_URL}/products`, values);
      router.push("/products");
    } catch (error) {

      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div>
      <h1>Add Product</h1>
      {errors.map((message) => (
        <p key={message} style={{ color: "red" }}>{message}</p>
      ))}
      <ProductForm submitLabel="Create Product" onSubmit={handleSubmit} />
    </div>
  );
}
