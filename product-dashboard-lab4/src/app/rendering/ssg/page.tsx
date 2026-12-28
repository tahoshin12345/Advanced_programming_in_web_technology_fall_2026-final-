import axios from "axios";
import { cacheLife } from "next/cache";
import ErrorAlert from "@/custom_components/ErrorAlert";
import RenderInfo from "@/custom_components/RenderInfo";
import { API_URL, unwrapList, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

async function getProducts() {
  "use cache";
  cacheLife("max");
  try {
    const response = await axios.get(`${API_URL}/products`);
    return { products: unwrapList(response.data), errors: [] as string[] };
  } catch (error) {
    return { products: [] as Product[], errors: getErrorMessages(error) };
  }
}

export default async function SsgPage() {
  const { products, errors } = await getProducts();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold text-brand-dark dark:text-white">SSG</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-300">
        Static Site Generation: the data is loaded once when the app is built.
      </p>
      <RenderInfo label="Page generated at build time" />
      <ErrorAlert errors={errors} />
      <ul className="list-inside list-disc">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </main>
  );
}
