import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-10 text-center">
      <h1 className="text-3xl font-bold text-brand dark:text-green-300">
        404 - Page Not Found
      </h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300">
        The page or product you are looking for does not exist.
      </p>
      <Link
        href="/products"
        className="mt-4 inline-block rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
      >
        Back to products
      </Link>
    </div>
  );
}
