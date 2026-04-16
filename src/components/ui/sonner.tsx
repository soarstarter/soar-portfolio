"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const toastOptions: ToasterProps["toastOptions"] = {
  classNames: {
    toast:
      "border border-border bg-background text-foreground shadow-lg shadow-black/5",
    description: "text-muted-foreground",
    actionButton: "bg-primary text-primary-foreground",
    cancelButton: "bg-muted text-muted-foreground",
  },
};

export function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      theme={(resolvedTheme as ToasterProps["theme"]) ?? "system"}
      className="toaster group"
      richColors
      toastOptions={toastOptions}
      {...props}
    />
  );
}
