"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
  { href: "/rendering", label: "Rendering" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  function linkClasses(href: string) {
    const isCurrent =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    return isCurrent
      ? "font-bold text-white underline"
      : "text-green-100 hover:text-white hover:underline";
  }

  return (
    <nav className="bg-brand dark:bg-brand-dark">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="font-bold text-white">Product Dashboard</span>

        {}
        <div className="hidden items-center gap-4 sm:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={linkClasses(link.href)}>
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {}
        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <Button
            variant="secondary"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            ☰ Menu
          </Button>
        </div>
      </div>

      {}
      {menuOpen && (
        <div className="flex flex-col gap-2 px-4 pb-4 sm:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={linkClasses(link.href)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
