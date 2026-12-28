"use client";

import { useState } from "react";

export type ProductFormValues = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive: boolean;
};

type ProductFormProps = {
  initialValues?: Partial<ProductFormValues>;
  submitLabel: string;
  onSubmit: (values: ProductFormValues) => Promise<void>;
};

export default function ProductForm({
  initialValues,
  submitLabel,
  onSubmit,
}: ProductFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [price, setPrice] = useState(
    initialValues?.price !== undefined ? String(initialValues.price) : ""
  );
  const [stock, setStock] = useState(
    initialValues?.stock !== undefined ? String(initialValues.stock) : ""
  );
  const [category, setCategory] = useState(initialValues?.category ?? "");
  const [isActive, setIsActive] = useState(initialValues?.isActive ?? true);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const values: ProductFormValues = {
      name,
      price: Number(price),
      category,
      isActive,
    };
    if (description.trim() !== "") values.description = description;
    if (stock.trim() !== "") values.stock = Number(stock);
    await onSubmit(values);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px" }}
    >
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} style={{ display: "block", width: "100%" }} />
      </label>
      <label>
        Description (optional)
        <input value={description} onChange={(e) => setDescription(e.target.value)} style={{ display: "block", width: "100%" }} />
      </label>
      <label>
        Price
        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} style={{ display: "block", width: "100%" }} />
      </label>
      <label>
        Stock (optional)
        <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} style={{ display: "block", width: "100%" }} />
      </label>
      <label>
        Category
        <input value={category} onChange={(e) => setCategory(e.target.value)} style={{ display: "block", width: "100%" }} />
      </label>
      <label>
        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />{" "}
        Active
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
