/**
 * Primary Input Component (Soft UI)
 *
 * This component uses the Soft UI (neumorphic) design system as the primary input style.
 * For glassmorphism inputs (overlays/modals only), use GlassInput from './glass-input.tsx'
 *
 * Features:
 * - Neumorphic shadows with focus states
 * - Built-in label, error, success, hint support
 * - Password visibility toggle
 * - Left/right icon slots
 * - Motion animations on focus
 * - Multiple variants: default, filled, outlined
 *
 * @example
 * // Simple usage
 * <Input type="text" placeholder="Enter text..." />
 *
 * // With features
 * <Input
 *   label="Email"
 *   type="email"
 *   error={errors.email}
 *   leftIcon={<Mail className="w-5 h-5" />}
 * />
 */

// Re-export SoftInput as the default Input component
export {
  SoftInput as Input,
  SoftTextarea as Textarea,
  type SoftInputProps as InputProps,
  type SoftTextareaProps as TextareaProps,
} from "./soft-input";
