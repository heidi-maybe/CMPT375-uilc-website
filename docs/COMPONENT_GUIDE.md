# Component Guide

This is your main assignment document. It explains how our shared components work and gives you everything you need to build your assigned component.

## Table of Contents

1. [Learning from the Examples](#learning-from-the-examples)
2. [How to Build a Shared Component](#how-to-build-a-shared-component)
3. [Component Assignments](#component-assignments)

---

## Learning from the Examples

Before building anything, read these two files carefully. They're heavily commented to teach you the patterns:

### Button.tsx — `components/shared/Button.tsx`

**Concepts demonstrated:**
- TypeScript interface with union types (`variant?: "primary" | "secondary" | "outline"`)
- Extending native HTML attributes (`extends ButtonHTMLAttributes<HTMLButtonElement>`)
- Variant pattern (one component, multiple visual styles via a lookup object)
- Spread props (`...props`) to pass through native attributes
- Design tokens (`var(--color-primary)` instead of hardcoded `#1a3c6e`)

### Card.tsx — `components/shared/Card.tsx`

**Concepts demonstrated:**
- The `children` pattern (`ReactNode` type for wrapping arbitrary content)
- A simpler interface (not extending HTML attributes)
- `className` passthrough (letting parents add custom styles)
- Variant pattern with fewer options

### Key Patterns to Reuse

Every shared component should follow these patterns:

```tsx
// 1. Import types you need
import { ReactNode } from "react";

// 2. Define a TypeScript interface for props
interface MyComponentProps {
  children: ReactNode;        // If wrapping content
  variant?: "a" | "b" | "c"; // If multiple visual styles
  className?: string;         // Always include for customization
}

// 3. Map variants to Tailwind class strings
const variantStyles = {
  a: "bg-white border",
  b: "bg-blue-50",
  c: "bg-gray-100",
};

// 4. Export the component function with defaults
export default function MyComponent({
  children,
  variant = "a",
  className = "",
}: MyComponentProps) {
  return (
    <div className={`base-styles ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
}
```

---

## How to Build a Shared Component

This assignment has two phases. Follow each step carefully.

### Phase 1: Claim Your Component

#### Step 1: Switch to your team branch

```bash
git checkout help    # or support, or learn
git pull origin help
```

#### Step 2: Create a feature branch with your name

```bash
git checkout -b feature/yourname
```

#### Step 3: Claim your component

Edit this file (`docs/COMPONENT_GUIDE.md`) — find the [Assignment Tracker](#assignment-tracker) table at the bottom. Add your name in the "Assigned To" column for your chosen component and change the status to "In progress".

#### Step 4: Commit, push, and create a PR

```bash
git add docs/COMPONENT_GUIDE.md
git commit -m "docs: claim ComponentName assignment"
git push -u origin feature/yourname
```

Create a PR targeting your team branch (e.g., `help`) and tag your team's git maven. Follow the format in [GIT_STANDARDS.md](./GIT_STANDARDS.md).

#### Step 5: Wait for all claims to merge

Once all your teammates' `feature/yourname` PRs have been merged into the team branch, pull the updated team branch:

```bash
git checkout help
git pull origin help
```

> **Merge conflicts are likely here!** Multiple people are editing the same table. See [Merge Conflict Resolution](./GIT_STANDARDS.md#merge-conflict-resolution) for how to resolve them.

### Phase 2: Build Your Component

#### Step 1: Create a new feature branch for your component

```bash
# Make sure you're on your updated team branch
git checkout help
git pull origin help

# Create a branch named after your component
git checkout -b feature/component-name
```

For example, if your component is ContactInfo: `git checkout -b feature/contact-info`

#### Step 2: Create the component file

```bash
# All shared components go in components/shared/
touch components/shared/YourComponent.tsx
```

#### Step 3: Write the component

Start from the template in the [Key Patterns](#key-patterns-to-reuse) section above. Then customize:

1. Define your **props interface** (see your assignment below for the exact interface)
2. Add your **variant styles** (if applicable)
3. Write the **JSX markup** with Tailwind classes
4. Use **design tokens** from `globals.css` — never hardcode colors

Refer to `components/shared/Button.tsx` — it has extensive comments that should help.

#### Step 4: Test it

Create a test page at `app/test/your-component/page.tsx` to see your component in the browser.

**Look at `app/test/button/page.tsx` for a working example** — it demonstrates how to show every variant, size, and edge case. Use it as a template for your own test page.

```bash
mkdir -p app/test/your-component
```

Create `app/test/your-component/page.tsx`. Your test page should show every variant/prop combination and edge cases. See [GETTING_STARTED.md](./GETTING_STARTED.md#how-to-preview-a-component-in-isolation) for more details.

Visit `http://localhost:3000/test/your-component` to see it.

**Do not delete your test page.** It will be reviewed as part of your PR.

#### Step 5: Commit, push, and PR

```bash
git add components/shared/YourComponent.tsx app/test/your-component/page.tsx
git commit -m "feat(team): add YourComponent shared component"
git push -u origin feature/component-name
```

Create a PR targeting your team branch and tag your team's git maven. Follow the format in [GIT_STANDARDS.md](./GIT_STANDARDS.md).

**Git mavens:** Review your teammates' PRs. Check the tests and confirm components meet the acceptance criteria below before creating a PR to the `dev` branch for Lauren.

---

## Component Assignments

Each component below has everything you need to build it independently. Read your assignment, study the two example components, and you're ready to go.

### Design Token Reference

These CSS variables are defined in `app/globals.css`. Use them in your Tailwind classes:

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | #1a3c6e (navy) | Headers, buttons, links |
| `--color-primary-light` | #2a5a9e | Hover states |
| `--color-primary-dark` | #0f2444 | Dark sections |
| `--color-secondary` | #B55B14 (orange) | CTAs, accents |
| `--color-accent` | #3a8fc2 (teal) | Supporting accents |
| `--color-gray-50` | #f9fafb | Light backgrounds |
| `--color-gray-200` | #e5e7eb | Borders |
| `--color-gray-500` | #6b7280 | Muted text |
| `--color-gray-600` | #4b5563 | Body text |
| `--color-gray-900` | #111827 | Headings |
| `--color-success` | #059669 | Success states |
| `--color-warning` | #d97706 | Warning states |
| `--color-error` | #dc2626 | Error states |
| `--color-info` | #2563eb | Info states |
| `--radius-sm/md/lg/xl` | 0.25–1rem | Border radius |
| `--shadow-sm/md/lg` | box-shadow values | Elevation |

---

### Assignment 1: Section

**File:** `components/shared/Section.tsx`

**What it does:** A layout wrapper for page sections. Provides consistent padding, max-width centering, and background color variants. Almost every section of every page uses this pattern.

**Props Interface:**
```tsx
interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: "white" | "light" | "primary" | "dark";
  id?: string;
}
```

**Design tokens to use:**
- `--color-gray-50` for "light" background
- `--color-primary` for "primary" background
- `--color-primary-dark` for "dark" background

**Acceptance criteria:**
- [ ] All 4 background variants render correctly
- [ ] "primary" and "dark" variants switch text to white
- [ ] Content is centered with `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- [ ] Consistent vertical padding (`py-16`)
- [ ] `id` prop works for anchor linking
- [ ] `className` passthrough works for custom overrides

**Example usage:**
```tsx
<Section background="primary" id="hero">
  <h1 className="text-4xl font-bold text-center">Page Title</h1>
</Section>

<Section background="light" className="py-20">
  <p>Content with extra padding via className override.</p>
</Section>
```

---

### Assignment 2: Heading

**File:** `components/shared/Heading.tsx`

**What it does:** A semantic heading component that renders the correct HTML element (h1-h4) with consistent, responsive sizing. Ensures headings across the site look uniform.

**Props Interface:**
```tsx
interface HeadingProps {
  children: ReactNode;2
  level?: 1 | 2 | 3 | 4;
  className?: string;
  centered?: boolean;
}
```

**Responsive sizing to implement:**

| Level | Mobile | Desktop (sm:) | Weight |
|-------|--------|---------------|--------|
| 1 | `text-4xl` | `sm:text-5xl` | `font-bold` |
| 2 | `text-3xl` | `sm:text-4xl` | `font-bold` |
| 3 | `text-2xl` | `sm:text-3xl` | `font-semibold` |
| 4 | `text-xl` | `sm:text-2xl` | `font-semibold` |

**Acceptance criteria:**
- [ ] Renders correct HTML element (`<h1>`, `<h2>`, `<h3>`, `<h4>`)
- [ ] Responsive font sizes per the table above
- [ ] `centered` prop adds `text-center`
- [ ] Default text color uses `--color-gray-900`
- [ ] `className` passthrough works (e.g., for overriding color on dark backgrounds)
- [ ] Defaults to level 2

**Example usage:**
```tsx
<Heading level={1}>Page Title</Heading>
<Heading level={2} centered>Section Title</Heading>
<Heading level={3} className="!text-white">On Dark Background</Heading>
```

---

### Assignment 3: Input

**File:** `components/shared/Input.tsx`

**What it does:** A text input field with a label, optional error message, and required indicator. Used in forms throughout the site.

**Props Interface:**
```tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}
```

**Design tokens to use:**
- `--color-gray-200` for border
- `--color-gray-700` for label text
- `--color-error` for error state border and message
- `--radius-md` for border radius
- `--color-primary` for focus ring

**Acceptance criteria:**
- [ ] Renders a `<label>` linked to the `<input>` via `id` (use `useId()` hook)
- [ ] Shows a red `*` next to the label when `required` is true
- [ ] Error message renders below the input in red when `error` prop is provided
- [ ] Input border turns red in error state
- [ ] Focus ring uses primary color
- [ ] Passes through all native input props (type, placeholder, disabled, etc.)
- [ ] Works with `type="email"`, `type="tel"`, `type="text"`, etc.

**Example usage:**
```tsx
<Input label="Full Name" required placeholder="Jane Doe" />
<Input label="Email" type="email" error="Please enter a valid email" />
<Input label="Phone" type="tel" disabled />
```

**Helpful links:**
- [React useId hook](https://react.dev/reference/react/useId)
- [MDN: input element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input)

---

### Assignment 4: Textarea

**File:** `components/shared/Textarea.tsx`

**What it does:** A multi-line text input that matches the Input component's visual style. Used for comments, messages, and long-form text entry.

**Props Interface:**
```tsx
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}
```

**Acceptance criteria:**
- [x] Visually matches Input component (same label style, border, focus ring, error state)
- [x] Renders a `<label>` linked to the `<textarea>` via `id`
- [x] Shows red `*` when `required` is true
- [x] Error message renders below in red
- [x] Default height of ~4 rows
- [x] Passes through native textarea props (rows, cols, maxLength, etc.)

**Example usage:**
```tsx
<Textarea label="Message" required placeholder="Tell us how we can help..." />
<Textarea label="Notes" rows={6} error="Message is too short" />
```

---

### Assignment 5: Select

**File:** `components/shared/Select.tsx`

**What it does:** A dropdown select field that matches the Input/Textarea visual style. Used for choosing from a list of options.

**Props Interface:**
```tsx
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}
```

**Acceptance criteria:**
- [ ] Visually matches Input/Textarea (same label, border, focus ring, error style)
- [ ] Renders options from the `options` array
- [ ] Shows a disabled placeholder option when `placeholder` is provided
- [ ] Shows red `*` when `required` is true
- [ ] Error state with red border and message
- [ ] Passes through native select props

**Example usage:**
```tsx
<Select
  label="County"
  placeholder="Select a county"
  required
  options={[
    { value: "salt-lake", label: "Salt Lake County" },
    { value: "tooele", label: "Tooele County" },
    { value: "summit", label: "Summit County" },
  ]}
/>
```

---

### Assignment 6: LinkButton

**File:** `components/shared/LinkButton.tsx`

**What it does:** A Next.js `<Link>` element styled to look like our Button component. Used for navigation actions (where a link is semantically correct but you want button styling).

**Props Interface:**
```tsx
interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}
```

**Acceptance criteria:**
- [ ] Uses Next.js `<Link>` component (import from `next/link`)
- [ ] Visual styles exactly match Button component variants and sizes
- [ ] `external` prop adds `target="_blank"` and `rel="noopener noreferrer"`
- [ ] Renders as an `<a>` tag (not a `<button>`) for proper semantics
- [ ] `className` passthrough works

**Example usage:**
```tsx
import LinkButton from "@/components/shared/LinkButton";

<LinkButton href="/help/services" variant="primary">View Services</LinkButton>
<LinkButton href="/learn/donate" variant="secondary" size="lg">Donate Now</LinkButton>
<LinkButton href="https://uilc.org" external>Visit UILC.org</LinkButton>
```

**Helpful links:**
- [Next.js Link component](https://nextjs.org/docs/app/api-reference/components/link)

---

### Assignment 7: Breadcrumb

**File:** `components/shared/Breadcrumb.tsx`

**What it does:** A navigation trail that shows the user's current location in the site hierarchy. Helps users understand where they are and navigate back.

**Props Interface:**
```tsx
interface BreadcrumbItem {
  label: string;
  href?: string;  // Last item has no href (it's the current page)
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}
```

**Acceptance criteria:**
- [ ] Renders items separated by a `/` or `>` character
- [ ] All items except the last are clickable links (use Next.js `<Link>`)
- [ ] Last item is plain text (current page, not clickable)
- [ ] Uses `<nav aria-label="Breadcrumb">` for accessibility
- [ ] Uses an `<ol>` list for proper semantic structure
- [ ] `className` passthrough works

**Example usage:**
```tsx
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Help", href: "/help" },
    { label: "Services" },  // current page — no href
  ]}
/>
// Renders: Home / Help / Services
```

**Helpful links:**
- [WAI-ARIA Breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/)

---

### Assignment 8: Alert

**File:** `components/shared/Alert.tsx`

**What it does:** A banner component for displaying info, success, warning, or error messages to the user.

**Props Interface:**
```tsx
interface AlertProps {
  children: ReactNode;
  variant: "info" | "success" | "warning" | "error";
  className?: string;
}
```

**Design tokens to use:**
| Variant | Background | Border/Text Color |
|---------|-----------|------------------|
| info | light blue tint | `--color-info` |
| success | light green tint | `--color-success` |
| warning | light yellow tint | `--color-warning` |
| error | light red tint | `--color-error` |

**Acceptance criteria:**
- [ ] 4 visual variants with distinct colors
- [ ] Each variant has a tinted background, colored left border (4px), and colored text
- [ ] Uses `role="alert"` for error/warning variants (accessibility)
- [ ] Uses `role="status"` for info/success variants
- [ ] `className` passthrough works
- [ ] Sufficient color contrast for text readability

**Example usage:**
```tsx
<Alert variant="success">Your form has been submitted!</Alert>
<Alert variant="error">Please fix the errors below.</Alert>
<Alert variant="info">Our office hours are Monday–Friday, 9am–5pm.</Alert>
<Alert variant="warning">This service is temporarily unavailable.</Alert>
```

---

### Assignment 9: Badge

**File:** `components/shared/Badge.tsx`

**What it does:** A small colored label for displaying status, categories, or tags. Used inline next to other content.

**Props Interface:**
```tsx
interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "error";
  className?: string;
}
```

**Acceptance criteria:**
- [ ] Small, inline element (not block-level)
- [ ] Rounded pill shape (`rounded-full`)
- [ ] Compact padding (`px-2.5 py-0.5`)
- [ ] Small text (`text-xs font-medium`)
- [ ] 6 color variants using design tokens
- [ ] `className` passthrough works

**Example usage:**
```tsx
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="primary">New</Badge>
<h3>Equipment Loan Bank <Badge variant="secondary">Free</Badge></h3>
```

---

### Assignment 10: Accordion

**File:** `components/shared/Accordion.tsx`

**What it does:** An expandable/collapsible content section. Click the header to show/hide the content. Used for FAQs, detailed information sections, etc.

**Props Interface:**
```tsx
interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}
```

**Acceptance criteria:**
- [ ] Multiple items, each with a clickable title and collapsible content
- [ ] Only one item open at a time (clicking a new one closes the previous)
- [ ] Uses `useState` to track which item is open
- [ ] Animated chevron/arrow indicator that rotates when open
- [ ] Uses `<button>` for the clickable header (keyboard accessible)
- [ ] `aria-expanded` attribute on the button
- [ ] `className` passthrough works

**Example usage:**
```tsx
<Accordion
  items={[
    {
      title: "What services does UILC provide?",
      content: <p>UILC provides independent living skills training, equipment loans, advocacy support, and more.</p>,
    },
    {
      title: "How much do services cost?",
      content: <p>All UILC core services are provided free of charge.</p>,
    },
    {
      title: "What counties do you serve?",
      content: <p>We serve Salt Lake, Tooele, and Summit counties.</p>,
    },
  ]}
/>
```

**Helpful links:**
- [React useState hook](https://react.dev/reference/react/useState)
- [WAI-ARIA Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)

---

### Assignment 11: Tabs

**File:** `components/shared/Tabs.tsx`

**What it does:** A tabbed interface that shows one content panel at a time. Click a tab to switch panels. Used for organizing related content without navigating to a new page.

**Props Interface:**
```tsx
interface Tab {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}
```

**Acceptance criteria:**
- [ ] Horizontal row of tab buttons, with content panel below
- [ ] Active tab visually distinguished (primary color underline or background)
- [ ] Uses `useState` to track the active tab index
- [ ] Tab buttons use `role="tab"`, panel uses `role="tabpanel"` (accessibility)
- [ ] Tab list uses `role="tablist"`
- [ ] `aria-selected` on the active tab button
- [ ] `className` passthrough works

**Example usage:**
```tsx
<Tabs
  tabs={[
    {
      label: "Services",
      content: <p>Our core services include independent living skills, equipment loans, and advocacy.</p>,
    },
    {
      label: "Eligibility",
      content: <p>Any person with a disability in Salt Lake, Tooele, or Summit County is eligible.</p>,
    },
    {
      label: "Hours",
      content: <p>Monday–Friday, 9:00 AM – 5:00 PM. Closed on federal holidays.</p>,
    },
  ]}
/>
```

**Helpful links:**
- [WAI-ARIA Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)

---

### Assignment 12: ContactInfo

**File:** `components/shared/ContactInfo.tsx`

**What it does:** A reusable block displaying UILC's contact information. Used on the contact page, footer, and anywhere contact details are needed.

**Props Interface:**
```tsx
interface ContactInfoProps {
  variant?: "full" | "compact";
  className?: string;
}
```

**UILC contact details to include:**
- **Address:** 3445 South Main Street, Salt Lake City, UT 84115
- **Phone:** (801) 466-5565
- **Fax:** (801) 466-2363
- **TTY:** (801) 466-5565
- **Email:** uilc@uilc.org
- **Hours:** Monday–Friday, 9:00 AM – 5:00 PM

**Acceptance criteria:**
- [ ] "full" variant shows all details with icons or labels
- [ ] "compact" variant shows just phone, email, and address (fewer lines)
- [ ] Phone and email are clickable links (`tel:` and `mailto:` hrefs)
- [ ] Address uses `<address>` HTML element for semantics
- [ ] Uses design tokens for colors
- [ ] `className` passthrough works

**Example usage:**
```tsx
<ContactInfo />                         {/* defaults to "full" */}
<ContactInfo variant="compact" />       {/* shorter version */}
<ContactInfo className="text-white" />  {/* on dark background */}
```

---

## Assignment Tracker

<<<<<<< HEAD
| # | Component | File | Assigned To     | Status |
|---|-----------|------|-----------------|--------|
| 1 | Section | `components/shared/Section.tsx` | Richard         | Started |
| 2 | Heading | `components/shared/Heading.tsx` | ~~Madie~~ Kathy | In Progress |
| 3 | Input | `components/shared/Input.tsx` | Scott           | In-Progress |
| 4 | Textarea | `components/shared/Textarea.tsx` | Brody Glenn     | In Progress |
| 5 | Select | `components/shared/Select.tsx` |                 | Not started |
| 6 | LinkButton | `components/shared/LinkButton.tsx` |                 | Not started |
| 7 | Breadcrumb | `components/shared/Breadcrumb.tsx` |                 | Not started |
| 8 | Alert | `components/shared/Alert.tsx` |                 | Not started |
| 9 | Badge | `components/shared/Badge.tsx` |                 | Not started |
| 10 | Accordion | `components/shared/Accordion.tsx` |                 | Not started |
| 11 | Tabs | `components/shared/Tabs.tsx` |                 | Not started |
| 12 | ContactInfo | `components/shared/ContactInfo.tsx` |                 | Not started |
=======
| # | Component | File | Assigned To | Status |
|---|-----------|------|-------------|--------|
| 1 | Section | `components/shared/Section.tsx` | Richard | In Progress |
| 2 | Heading | `components/shared/Heading.tsx` |  Kathy | In Progress |
| 3 | Input | `components/shared/Input.tsx` | Scott | In-Progress |
| 4 | Textarea | `components/shared/Textarea.tsx` | Brody Glenn | In Progress |
| 5 | Select | `components/shared/Select.tsx` | | Not started |
| 6 | LinkButton | `components/shared/LinkButton.tsx` | | Not started |
| 7 | Breadcrumb | `components/shared/Breadcrumb.tsx` | | Not started |
| 8 | Alert | `components/shared/Alert.tsx` | | Not started |
| 9 | Badge | `components/shared/Badge.tsx` | | Not started |
| 10 | Accordion | `components/shared/Accordion.tsx` | | Not started |
| 11 | Tabs | `components/shared/Tabs.tsx` | | Not started |
| 12 | ContactInfo | `components/shared/ContactInfo.tsx` | | Not started |
>>>>>>> origin/help

**To claim an assignment:** Update this table with your name and change status to "In progress".
 