import { cacheLife } from "next/cache";

async function getCachedTime() {
  "use cache";
  cacheLife("max");
  return new Date().toLocaleString();
}

export default async function RenderInfo({
  label,
  time,
}: {
  label: string;
  time?: string;
}) {
  const shownTime = time ?? (await getCachedTime());
  return (
    <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
      {label}: {shownTime}
    </p>
  );
}
