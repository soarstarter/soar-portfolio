"use client";

import { FileText, Folder, Home, Mic, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ColorModeButton } from "@/components/color-mode-button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Projects", href: "/projects", icon: Folder },
  { label: "Blog", href: "/blog", icon: FileText },
  { label: "Speaking", href: "/speaking", icon: Mic },
  { label: "About", href: "/about", icon: User },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <div className="fixed top-2 sm:top-4 left-1/2 -translate-x-1/2 z-10">
      <nav className="flex items-center gap-1 bg-muted/80 backdrop-blur-sm rounded-full px-2 sm:px-4 py-1 border border-muted/50 shadow-lg shadow-neutral-950/5">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-1.5 px-2 sm:px-3 py-2.5 text-sm font-medium rounded-full transition-colors",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <link.icon className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">{link.label}</span>
            </Link>
          );
        })}
        <ColorModeButton />
      </nav>
    </div>
  );
}
