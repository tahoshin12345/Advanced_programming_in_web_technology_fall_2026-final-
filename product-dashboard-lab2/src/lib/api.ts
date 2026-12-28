import axios from "axios";
import type { Product } from "@/types/product";

export const API_URL = "http://localhost:4000";

export function unwrapList(responseData: unknown): Product[] {
  const list = Array.isArray(responseData)
    ? responseData
    : (responseData as { data?: unknown })?.data;
  if (!Array.isArray(list)) return [];
  return list.map(normalizeProduct);
}

export function unwrapOne(responseData: unknown): Product {
  const item =
    responseData && typeof responseData === "object" && "data" in responseData
      ? (responseData as { data: unknown }).data
      : responseData;
  return normalizeProduct(item as Product);
}

function normalizeProduct(product: Product): Product {
  return { ...product, price: Number(product.price) };
}

export function sortNewestFirst(products: Product[]): Product[] {
  return [...products].sort((a, b) => {
    if (a.createdAt && b.createdAt) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return b.id - a.id;
  });
}

export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message.map(String);
    if (typeof message === "string") return [message];
    if (!error.response) {
      return ["Cannot connect to the backend. Is it running on port 4000?"];
    }
  }
  return ["Something went wrong. Please try again."];
}

export function getErrorStatus(error: unknown): number | undefined {
  if (axios.isAxiosError(error)) return error.response?.status;
  return undefined;
}
