"use client";

import { Check, Link2 } from "lucide-react";
import { startTransition, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      startTransition(() => setCopied(true));
      toast.success("Link copied", {
        description: "The article URL is now on your clipboard.",
      });
    } catch {
      toast.error("Copy failed", {
        description: "Your browser blocked clipboard access.",
      });
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopyLink}
      aria-live="polite"
    >
      {copied ? <Check data-icon /> : <Link2 data-icon />}
      {copied ? "Link copied" : "Copy link"}
    </Button>
  );
}
