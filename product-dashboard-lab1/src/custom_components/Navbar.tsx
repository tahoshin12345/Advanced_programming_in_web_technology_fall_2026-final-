"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav style={{ display: "flex", gap: "16px", padding: "16px" }}>
      {links.map((link) => {
        const isCurrent =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            style={{
              fontWeight: isCurrent ? "bold" : "normal",
              color: isCurrent ? "var(--color-primary)" : "var(--color-text)",
              textDecoration: isCurrent ? "underline" : "none",
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
