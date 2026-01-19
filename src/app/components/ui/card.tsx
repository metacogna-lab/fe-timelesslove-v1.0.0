/**
 * Primary Card Component (Soft UI)
 *
 * This component uses the Soft UI (neumorphic) design system as the primary card style.
 * For glassmorphism cards (overlays/modals only), use GlassCard from './glass-card.tsx'
 *
 * Features:
 * - Neumorphic shadows for depth
 * - Motion animations on hover (optional)
 * - Multiple variants: default, elevated, flat, interactive
 *
 * @example
 * <Card variant="elevated" padding="lg">
 *   <CardHeader>
 *     <CardTitle>Title</CardTitle>
 *     <CardDescription>Description</CardDescription>
 *   </CardHeader>
 *   <CardContent>Content here</CardContent>
 * </Card>
 */

import * as React from "react";
import { cn } from "./utils";

// Re-export SoftCard components as the default Card components
export {
  SoftCard as Card,
  SoftCardHeader as CardHeader,
  SoftCardTitle as CardTitle,
  SoftCardDescription as CardDescription,
  SoftCardContent as CardContent,
  SoftCardFooter as CardFooter,
  type SoftCardProps as CardProps,
} from "./soft-card";

// Additional semantic component not in SoftCard (for backwards compatibility)
export function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}
