"use client";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [themeDisplay, setThemeDisplay] = useState("dark");
  useEffect(() => {
    setThemeDisplay(theme || "dark");
  }, [theme]);
  return (
    <Button
      suppressHydrationWarning
      className="aspect-square"
      onClick={() => setTheme(themeDisplay === "dark" ? "light" : "dark")}
    >
      {themeDisplay === "dark" ? "☽" : "☀"}
    </Button>
  );
}
