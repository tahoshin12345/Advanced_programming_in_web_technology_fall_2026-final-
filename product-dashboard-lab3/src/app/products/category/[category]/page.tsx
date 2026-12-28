import CategoryClient from "./CategoryClient";

export const instant = false;

type Props = {
  params: Promise<{ category: string }>;
};

export default async function Page({ params }: Props) {
  const { category } = await params;
  return <CategoryClient category={category} />;
}
