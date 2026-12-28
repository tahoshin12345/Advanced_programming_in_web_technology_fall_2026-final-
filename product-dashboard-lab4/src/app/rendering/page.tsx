import Link from "next/link";
import RenderInfo from "@/custom_components/RenderInfo";

const pages = [
  { href: "/rendering/csr", title: "CSR", text: "Client-Side Rendering: data loads in the browser after the page opens." },
  { href: "/rendering/ssr", title: "SSR", text: "Server-Side Rendering: data loads on the server for every request." },
  { href: "/rendering/ssg", title: "SSG", text: "Static Site Generation: data loads once when the app is built." },
];

export default function RenderingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold text-brand-dark dark:text-white">Rendering</h1>
      <RenderInfo label="Page generated at" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-brand dark:border-gray-700 dark:bg-gray-800"
          >
            <h2 className="mb-2 text-xl font-bold text-brand">{page.title}</h2>
            <p className="text-gray-600 dark:text-gray-300">{page.text}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
