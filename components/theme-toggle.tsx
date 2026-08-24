"use client";

import { SunIcon, MoonIcon } from "@phosphor-icons/react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="btn-ghost relative inline-flex h-9 w-9 items-center justify-center text-fg-muted transition-colors duration-200 hover:text-fg active:scale-[0.94]"
    >
      {isDark ? <SunIcon size={17} weight="regular" /> : <MoonIcon size={17} weight="regular" />}
    </button>
  );
}
