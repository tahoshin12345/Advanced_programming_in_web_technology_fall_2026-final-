"use client";

import { useState, useSyncExternalStore } from "react";
import Button from "./Button";

export default function ThemeToggle() {

  const savedDark = useSyncExternalStore(
    () => () => {},
    () => document.documentElement.classList.contains("dark"),
    () => false
  );
  const [override, setOverride] = useState<boolean | null>(null);
  const isDark = override ?? savedDark;

  function handleToggle() {
    const next = !isDark;
    setOverride(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <Button variant="secondary" onClick={handleToggle} aria-label="Toggle dark mode">
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </Button>
  );
}
