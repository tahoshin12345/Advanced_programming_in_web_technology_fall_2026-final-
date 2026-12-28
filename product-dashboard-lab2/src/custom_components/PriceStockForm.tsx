"use client";

import { useState } from "react";
import axios from "axios";
import { API_URL, getErrorMessages } from "@/lib/api";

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

  async function handleUpdate() {
    setErrors([]);
    try {
      await axios.patch(`${API_URL}/products/${productId}`, {
        price: Number(price),
        stock: Number(stock),
      });
      await onUpdated();
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div style={{ marginTop: "16px" }}>
      <h2>Update price and stock</h2>
      {errors.map((message) => (
        <p key={message} style={{ color: "red" }}>{message}</p>
      ))}
      <label>
        Price{" "}
        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
      </label>{" "}
      <label>
        Stock{" "}
        <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
      </label>{" "}
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
