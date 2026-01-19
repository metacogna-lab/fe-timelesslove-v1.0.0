/**
 * Primary Button Component (Soft UI)
 *
 * This component uses the Soft UI (neumorphic) design system as the primary button style.
 * For glassmorphism buttons (overlays/modals only), use GlassButton from './glass-button.tsx'
 *
 * @example
 * <Button variant="primary" size="md">Click me</Button>
 * <Button variant="secondary" loading>Loading...</Button>
 */

// Re-export SoftButton as the default Button component
export {
  SoftButton as Button,
  softButtonVariants as buttonVariants,
  type SoftButtonProps as ButtonProps
} from "./soft-button";

// Legacy: Keep old buttonVariants export for backwards compatibility
// But these map to soft-button variants now
import { softButtonVariants } from "./soft-button";
export { softButtonVariants };
