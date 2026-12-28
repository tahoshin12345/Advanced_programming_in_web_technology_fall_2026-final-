import { products } from "@/data/products";

export default function Home() {

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div>
      <h1>Product Inventory Dashboard</h1>
      <p>Manage your products easily with Next.js.</p>
      <p>Total products: {totalProducts}</p>
      <p>Active products: {activeProducts}</p>
      <p>Total stock: {totalStock}</p>
    </div>
  );
}
