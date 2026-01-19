/**
 * GlassCard - Glassmorphism Card Component
 *
 * ⚠️ USAGE POLICY: Use ONLY for modals, dialogs, overlays, popovers, and floating panels.
 * For standard page content, use the default Card component (Soft UI).
 *
 * This component provides a glassmorphic aesthetic suitable for layered UI elements
 * that need visual separation from the main content with translucent blur effects.
 *
 * @example
 * // ✅ Correct usage - Modal container
 * <GlassDialog>
 *   <GlassCard blur="lg">
 *     <h2>Dialog Title</h2>
 *   </GlassCard>
 * </GlassDialog>
 *
 * // ❌ Incorrect usage - Feed card
 * <GlassCard> // Use <Card> instead
 *   <FeedItem />
 * </GlassCard>
 */

import React from "react";
import { cn } from "../../../lib/utils";
import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variant?: "default" | "hoverable" | "interactive";
  blur?: "sm" | "md" | "lg" | "xl";
}

export function GlassCard({
  children,
  className,
  variant = "default",
  blur = "lg",
  ...props
}: GlassCardProps) {
  const variants = {
    default: {},
    hoverable: {
      whileHover: { scale: 1.02, y: -2 },
      transition: { type: "spring" as const, stiffness: 300, damping: 20 },
    },
    interactive: {
      whileHover: { scale: 1.02, y: -2 },
      whileTap: { scale: 0.98 },
      transition: { type: "spring" as const, stiffness: 400, damping: 17 },
    },
  };

  const blurClass = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-lg",
    xl: "backdrop-blur-xl",
  };

  return (
    <motion.div
      className={cn(
        "bg-glass border border-glass-border shadow-sm rounded-xl overflow-hidden",
        blurClass[blur],
        "text-foreground",
        className
      )}
      {...variants[variant]}
      {...props}
    >
      {children}
    </motion.div>
  );
}
