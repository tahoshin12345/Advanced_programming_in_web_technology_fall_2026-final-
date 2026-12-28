import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>ID: {product.id}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created at: {product.createdAt}</p>
      <p>Updated at: {product.updatedAt}</p>
      <Link href="/products">Back to products</Link>
    </div>
  );
}
