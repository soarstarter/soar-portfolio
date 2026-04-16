"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function BlurIn({ children, delay = 0, className }: BlurInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
