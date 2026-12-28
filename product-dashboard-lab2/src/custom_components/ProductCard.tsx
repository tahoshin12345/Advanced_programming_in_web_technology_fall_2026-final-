import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  onToggle?: (product: Product) => void;
  onDelete?: (product: Product) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.category}>{product.category}</p>
      <p>{product.description ?? "No description"}</p>
      {}
      <p>Price: ${Number(product.price)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
      {(onToggle || onDelete) && (
        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          {onToggle && (
            <button onClick={() => onToggle(product)}>Toggle Active</button>
          )}
          {onDelete && (
            <button onClick={() => onDelete(product)}>Delete</button>
          )}
        </div>
      )}
    </div>
  );
}
