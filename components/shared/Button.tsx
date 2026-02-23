/**
 * Button - A reusable button component with multiple visual styles
 *
 * TEACHING EXAMPLE — Read this file carefully! It demonstrates:
 *   1. TypeScript interfaces (defining what props a component accepts)
 *   2. Variant patterns (one component, multiple visual styles)
 *   3. Design tokens (using CSS variables instead of hardcoded colors)
 *   4. Extending native HTML attributes (so all normal button props work)
 *   5. Spread props (...props) for passing through HTML attributes
 *
 * ═══════════════════════════════════════════════════════════════════════
 *
 * USAGE EXAMPLES:
 *
 *   <Button>Click Me</Button>                          // Primary, medium
 *   <Button variant="secondary" size="lg">Big CTA</Button>
 *   <Button variant="outline" disabled>Disabled</Button>
 *   <Button onClick={() => alert('hi')}>With Handler</Button>
 *
 * ═══════════════════════════════════════════════════════════════════════
 */

import { ButtonHTMLAttributes } from "react";
// ^ We import React's built-in type for <button> elements.
//   This gives us onClick, disabled, type, aria-label, etc. for free.

/**
 * STEP 1: Define a TypeScript interface for our props
 *
 * "interface" describes the SHAPE of data our component accepts.
 * Think of it as a contract: "If you use <Button>, you CAN pass these props."
 *
 * "extends ButtonHTMLAttributes<HTMLButtonElement>" means:
 *   "Include ALL standard HTML button attributes (onClick, disabled, etc.)
 *    AND also add our custom props on top."
 *
 * The "?" after a prop name means it's optional (has a default value).
 */
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. Defaults to "primary". */
  variant?: "primary" | "secondary" | "outline";
  //         ^ This is a "union type" — variant can ONLY be one of these 3 strings.
  //           TypeScript will show an error if you try variant="purple".

  /** Size of the button. Defaults to "md". */
  size?: "sm" | "md" | "lg";
}

/**
 * STEP 2: Map each variant to its Tailwind classes
 *
 * Instead of writing if/else chains, we use a lookup object.
 * The keys match our variant union type above.
 *
 * DESIGN TOKENS: Notice we use var(--color-primary) instead of #1a3c6e.
 * These CSS variables are defined in globals.css. If the brand colors change,
 * every component updates automatically — no find-and-replace needed.
 */
const variantStyles = {
  primary:
    "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] focus-visible:ring-[var(--color-primary)]",
  //  ^ bg-[...]        = background color using a CSS variable
  //  ^ hover:bg-[...]  = background color when mouse hovers
  //  ^ focus-visible:   = styles shown when keyboard-focused (accessibility!)
  secondary:
    "bg-[var(--color-secondary)] text-white hover:bg-[var(--color-secondary-light)] focus-visible:ring-[var(--color-secondary)]",
  outline:
    "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white focus-visible:ring-[var(--color-primary)]",
  //  ^ outline variant has a border instead of a filled background
  //  ^ on hover, it fills in — a common UI pattern
};

/** Map each size to padding and font size classes */
const sizeStyles = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

/**
 * STEP 3: The component function itself
 *
 * React components are just functions that return JSX (HTML-like syntax).
 *
 * DESTRUCTURING: The { children, variant = "primary", ... } syntax
 * pulls individual props out of the props object AND sets defaults.
 *
 * SPREAD PROPS: "...props" collects ALL remaining props we didn't name.
 * This lets users pass onClick, disabled, aria-label, etc. and they'll
 * be forwarded to the underlying <button> element automatically.
 *
 * "children" is a special React prop — it's whatever you put BETWEEN
 * the opening and closing tags: <Button>this is children</Button>
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  // Base styles that EVERY button gets, regardless of variant/size
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-[var(--radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  //  ^ inline-flex + items-center + justify-center = centers text/icons inside
  //  ^ rounded-[var(--radius-md)]                  = uses design token for corners
  //  ^ transition-colors                           = smooth color animation on hover
  //  ^ focus-visible:ring-2                        = keyboard focus ring (a11y)
  //  ^ disabled:opacity-50 + disabled:pointer-events-none = dim & unclickable when disabled

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      //          ^ Template literal combines all class strings together
      //          ^ className at the end lets parent components add extra styles
      {...props}
      // ^ Spread: passes through onClick, disabled, type, aria-label, etc.
    >
      {children}
    </button>
  );
}
