import { Suspense } from "react";
import axios from "axios";
import { connection } from "next/server";
import ErrorAlert from "@/custom_components/ErrorAlert";
import RenderInfo from "@/custom_components/RenderInfo";
import { API_URL, unwrapList, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

async function SsrContent() {
  await connection();
  let products: Product[] = [];
  let errors: string[] = [];
  try {
    const response = await axios.get(`${API_URL}/products`);
    products = unwrapList(response.data);
  } catch (error) {
    errors = getErrorMessages(error);
  }

  return (
    <>
      <RenderInfo
        label="Page rendered on the server at"
        time={new Date().toLocaleString()}
      />
      <ErrorAlert errors={errors} />
      <ul className="list-inside list-disc">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </>
  );
}

export default function SsrPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold text-brand-dark dark:text-white">SSR</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-300">
        Server-Side Rendering: the server loads the data for every request.
      </p>
      <Suspense fallback={<p>Loading...</p>}>
        <SsrContent />
      </Suspense>
    </main>
  );
}
