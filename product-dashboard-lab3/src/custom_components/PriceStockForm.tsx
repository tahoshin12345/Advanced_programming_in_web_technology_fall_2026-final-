"use client";

import { useState } from "react";
import axios from "axios";
import { API_URL, getErrorMessages } from "@/lib/api";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";

type PriceStockFormProps = {
  productId: number;
  initialPrice: number;
  initialStock: number;
  onUpdated: () => Promise<void>;
};

export default function PriceStockForm({
  productId,
  initialPrice,
  initialStock,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(initialPrice));
  const [stock, setStock] = useState(String(initialStock));
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [updating, setUpdating] = useState(false);

  const priceInvalid = submitted && !(Number(price) > 0);
  const stockInvalid = submitted && Number(stock) < 0;

  function inputClasses(invalid: boolean) {
    return `mt-1 block w-full rounded-lg border px-3 py-2 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-900 dark:text-gray-100 ${
      invalid ? "border-red-500" : "border-gray-300 dark:border-gray-600"
    }`;
  }

  async function handleUpdate() {
    setSubmitted(true);
    setErrors([]);
    setUpdating(true);
    try {
      await axios.patch(`${API_URL}/products/${productId}`, {
        price: Number(price),
        stock: Number(stock),
      });
      await onUpdated();
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="mt-6 max-w-md">
      <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Update price and stock
      </h2>
      <ErrorAlert errors={errors} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="patch-price" className="font-medium text-gray-800 dark:text-gray-200">
            Price
          </label>
          <input
            id="patch-price"
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            aria-invalid={priceInvalid}
            className={inputClasses(priceInvalid)}
          />
        </div>
        <div className="flex-1">
          <label htmlFor="patch-stock" className="font-medium text-gray-800 dark:text-gray-200">
            Stock
          </label>
          <input
            id="patch-stock"
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            aria-invalid={stockInvalid}
            className={inputClasses(stockInvalid)}
          />
        </div>
        <Button variant="primary" onClick={handleUpdate} disabled={updating}>
          {updating ? "Updating..." : "Update"}
        </Button>
      </div>
    </div>
  );
}
