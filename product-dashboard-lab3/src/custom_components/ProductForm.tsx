"use client";

import { useState } from "react";
import Button from "./Button";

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

function inputClasses(invalid: boolean) {
  return `mt-1 block w-full rounded-lg border px-3 py-2 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-900 dark:text-gray-100 ${
    invalid
      ? "border-red-500"
      : "border-gray-300 dark:border-gray-600"
  }`;
}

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
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const nameInvalid = submitted && name.trim() === "";
  const priceInvalid = submitted && !(Number(price) > 0);
  const stockInvalid = submitted && stock.trim() !== "" && Number(stock) < 0;
  const categoryInvalid = submitted && category.trim() === "";

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setSaving(true);

    const values: ProductFormValues = {
      name,
      price: Number(price),
      category,
      isActive,
    };
    if (description.trim() !== "") values.description = description;
    if (stock.trim() !== "") values.stock = Number(stock);
    try {
      await onSubmit(values);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      <div>
        <label htmlFor="name" className="font-medium text-gray-800 dark:text-gray-200">
          Name
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={nameInvalid}
          className={inputClasses(nameInvalid)}
        />
      </div>
      <div>
        <label htmlFor="description" className="font-medium text-gray-800 dark:text-gray-200">
          Description (optional)
        </label>
        <input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputClasses(false)}
        />
      </div>
      <div>
        <label htmlFor="price" className="font-medium text-gray-800 dark:text-gray-200">
          Price
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          aria-invalid={priceInvalid}
          className={inputClasses(priceInvalid)}
        />
      </div>
      <div>
        <label htmlFor="stock" className="font-medium text-gray-800 dark:text-gray-200">
          Stock (optional)
        </label>
        <input
          id="stock"
          type="number"
          min="0"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          aria-invalid={stockInvalid}
          className={inputClasses(stockInvalid)}
        />
      </div>
      <div>
        <label htmlFor="category" className="font-medium text-gray-800 dark:text-gray-200">
          Category
        </label>
        <input
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-invalid={categoryInvalid}
          className={inputClasses(categoryInvalid)}
        />
      </div>
      <label htmlFor="isActive" className="flex items-center gap-2 text-gray-800 dark:text-gray-200">
        <input
          id="isActive"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 accent-brand"
        />
        Active
      </label>
      <Button type="submit" variant="primary" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
