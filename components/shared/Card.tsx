/**
 * Card - A container component that wraps content in a styled box
 *
 * TEACHING EXAMPLE — This is a simpler component than Button.
 * It demonstrates:
 *   1. The "children" pattern (wrapping arbitrary content)
 *   2. A simpler TypeScript interface (not extending HTML attributes)
 *   3. className passthrough (letting parents add custom styles)
 *   4. Variant pattern with fewer options
 *
 * ═══════════════════════════════════════════════════════════════════════
 *
 * USAGE EXAMPLES:
 *
 *   <Card>
 *     <h3>Title</h3>
 *     <p>Any content goes here.</p>
 *   </Card>
 *
 *   <Card variant="elevated">
 *     <p>This card has a shadow instead of a border.</p>
 *   </Card>
 *
 *   <Card className="bg-blue-50">
 *     <p>Custom background via className passthrough.</p>
 *   </Card>
 *
 * ═══════════════════════════════════════════════════════════════════════
 */

import { ReactNode } from "react";
// ^ ReactNode is a type that means "anything React can render":
//   strings, numbers, JSX elements, arrays, null, etc.
//   We use it for the "children" prop since a Card can wrap anything.

/**
 * STEP 1: Define the props interface
 *
 * Unlike Button, we DON'T extend HTMLAttributes here because Card is
 * just a visual wrapper — it doesn't need onClick, disabled, etc.
 * (If it did, we'd extend React.HTMLAttributes<HTMLDivElement>.)
 */
interface CardProps {
  /** The content inside the card. Can be any valid React element(s). */
  children: ReactNode;
  //  ^ This is a REQUIRED prop (no "?" after the name).
  //    A Card with no children wouldn't make sense.

  /** Additional CSS classes to add to the card. */
  className?: string;
  //  ^ Optional. This "passthrough" pattern lets parent components
  //    customize the card's appearance without modifying this file.
  //    Example: <Card className="mt-8"> adds margin-top.

  /** Visual style variant. Defaults to "bordered". */
  variant?: "default" | "bordered" | "elevated";
}

/**
 * STEP 2: Map variants to Tailwind classes
 *
 * "default"  = plain white, no decoration
 * "bordered" = white with a subtle gray border
 * "elevated" = white with a drop shadow (looks like it floats)
 */
const variantStyles = {
  default: "bg-white",
  bordered: "bg-white border border-[var(--color-gray-200)]",
  //                       ^ uses design token for the border color
  elevated: "bg-white shadow-[var(--shadow-lg)]",
  //                  ^ uses design token for the shadow
};

/**
 * STEP 3: The component function
 *
 * This is simpler than Button — it just renders a <div> with styles.
 * The key concept here is "children": whatever JSX you put between
 * <Card> and </Card> becomes the "children" prop and gets rendered
 * inside the div.
 *
 *   <Card variant="bordered">     ← props
 *     <h3>Title</h3>              ← children (start)
 *     <p>Description</p>          ← children (end)
 *   </Card>
 */
export default function Card({
  children,
  className = "",
  variant = "bordered",
}: CardProps) {
  return (
    <div
      className={`rounded-[var(--radius-lg)] p-4 md:p-6 ${variantStyles[variant]} ${className}`}
      //          ^ All cards get rounded corners and padding
      //          ^ Then variant styles are added
      //          ^ Then any custom className from the parent
    >
      {children}
      {/* ^ This is where the wrapped content gets rendered */}
    </div>
  );
}
