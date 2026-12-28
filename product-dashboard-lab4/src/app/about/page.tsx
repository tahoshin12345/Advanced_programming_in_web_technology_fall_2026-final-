export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-brand dark:text-green-300">About</h1>
      <p className="mt-3 text-gray-700 dark:text-gray-300">
        This is a Product Inventory dashboard built with Next.js as part of
        the Advanced Web Technology lab series. Lab 01 covers components,
        props and routing, Lab 02 connects the Axios API, and Lab 03 adds
        Tailwind CSS styling with dark mode.
      </p>
      <p className="mt-3 text-gray-800 dark:text-gray-200">Name: Md. Tahoshin Iftakhar</p>
      <p className="text-gray-800 dark:text-gray-200">ID: 24-56139-1</p>
    </div>
  );
}
