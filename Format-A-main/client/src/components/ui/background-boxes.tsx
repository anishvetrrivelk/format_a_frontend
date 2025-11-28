import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BoxesCore = ({ className, ...rest }: { className?: string }) => {
  // Simplified version - just a subtle gradient background
  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50 opacity-50",
        className,
      )}
      {...rest}
    />
  );
};

export const Boxes = React.memo(BoxesCore);
