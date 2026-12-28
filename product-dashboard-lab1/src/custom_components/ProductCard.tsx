import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.category}>{product.category}</p>
      <p>{product.description ?? "No description"}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
    </div>
  );
}
