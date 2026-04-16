"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ColorModeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="size-8" />;
  }

  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={`Switch to ${nextTheme} mode`}
      className="relative rounded-full"
      onClick={() => setTheme(nextTheme)}
    >
      <Sun
        data-icon
        className={cn(
          "absolute scale-100 rotate-0 transition-all",
          resolvedTheme === "dark" && "scale-0 -rotate-90",
        )}
      />
      <Moon
        data-icon
        className={cn(
          "absolute scale-0 rotate-90 transition-all",
          resolvedTheme === "dark" && "scale-100 rotate-0",
        )}
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
