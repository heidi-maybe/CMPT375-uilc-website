# Project Architecture

This document explains how every part of the codebase fits together. Read this before writing any code.

## The Big Picture

This is a **Next.js** web application using:
- **React** for building UI components
- **TypeScript** for type-safe JavaScript
- **Tailwind CSS v4** for styling
- **App Router** for page routing (folder = URL)

---

## Folder Structure

```
uilc-website/
├── app/                        # All pages live here (Next.js App Router)
│   ├── layout.tsx              # Root layout — wraps EVERY page with Header/Footer
│   ├── page.tsx                # Home page (localhost:3000/)
│   ├── globals.css             # Design tokens (colors, spacing, shadows)
│   ├── help/                   # Help team pages
│   │   ├── page.tsx            # /help
│   │   ├── services/page.tsx   # /help/services
│   │   ├── resources/page.tsx  # /help/resources
│   │   └── contact/page.tsx    # /help/contact
│   ├── support/                # Support team pages
│   │   ├── page.tsx            # /support
│   │   └── staff/page.tsx      # /support/staff
│   └── learn/                  # Learn team pages
│       ├── page.tsx            # /learn
│       ├── about/page.tsx      # /learn/about
│       ├── donate/page.tsx     # /learn/donate
│       └── events/page.tsx     # /learn/events
├── components/                 # Reusable UI pieces
│   ├── shared/                 # Shared across ALL teams
│   │   ├── Header.tsx          # Site header with navigation
│   │   ├── Footer.tsx          # Site footer
│   │   ├── Navigation.tsx      # Nav links (used by Header)
│   │   ├── Button.tsx          # ★ TEACHING EXAMPLE — read this!
│   │   └── Card.tsx            # ★ TEACHING EXAMPLE — read this!
│   ├── help/                   # Help team components only
│   │   └── HelpSection.tsx     # Help section on the landing page
│   ├── support/                # Support team components only
│   │   └── SupportSection.tsx  # Support section on the landing page
│   └── learn/                  # Learn team components only
│       └── LearnSection.tsx    # Learn section on the landing page
├── lib/                        # Shared utilities and constants
├── public/                     # Static files (images, favicon, etc.)
├── docs/                       # Documentation (you are here)
└── .github/                    # GitHub config (PR templates, CI)
```

---

## How Next.js App Router Works

### Folder = Route

In the `app/` directory, **the folder path becomes the URL**:

| File Path | URL |
|-----------|-----|
| `app/page.tsx` | `/` (home page) |
| `app/help/page.tsx` | `/help` |
| `app/help/services/page.tsx` | `/help/services` |
| `app/learn/donate/page.tsx` | `/learn/donate` |

**Rules:**
- Every route needs a file named exactly `page.tsx`
- The folder name becomes the URL segment
- You can nest folders for nested routes

### layout.tsx — The Wrapper

`app/layout.tsx` is special. It wraps **every page** automatically:

```
┌─────────────────────────┐
│ layout.tsx              │
│ ┌─────────────────────┐ │
│ │ Header              │ │
│ ├─────────────────────┤ │
│ │                     │ │
│ │   page.tsx content  │ │  ← This part changes per route
│ │                     │ │
│ ├─────────────────────┤ │
│ │ Footer              │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

You don't need to import Header/Footer into every page — the layout does it for you.

---

## How Tailwind CSS v4 Works

Tailwind is a **utility-first** CSS framework. Instead of writing CSS in separate files, you apply small utility classes directly in your HTML:

```tsx
// Traditional CSS approach:
// .hero-title { font-size: 2.25rem; font-weight: 700; text-align: center; }
// <h1 className="hero-title">

// Tailwind approach — same result, no CSS file needed:
<h1 className="text-4xl font-bold text-center">
```

### Common Tailwind Classes

| Class | What it does |
|-------|-------------|
| `text-xl`, `text-2xl`, `text-4xl` | Font size |
| `font-bold`, `font-semibold` | Font weight |
| `text-center` | Center text |
| `text-white`, `text-gray-600` | Text color |
| `bg-white`, `bg-blue-500` | Background color |
| `p-4`, `p-6`, `p-8` | Padding (all sides) |
| `px-4`, `py-2` | Padding horizontal / vertical |
| `m-4`, `mb-8`, `mt-4` | Margin (all, bottom, top) |
| `flex`, `grid` | Layout mode |
| `gap-4`, `gap-8` | Spacing between flex/grid children |
| `max-w-7xl`, `mx-auto` | Max width + center horizontally |
| `rounded-lg` | Rounded corners |
| `shadow-md` | Drop shadow |

### Responsive Prefixes

Tailwind classes can target specific screen sizes:

```tsx
<h1 className="text-2xl sm:text-3xl lg:text-5xl">
//              ↑ mobile    ↑ 640px+     ↑ 1024px+
```

The base class (no prefix) applies to all screens. Prefixed classes override at that breakpoint and above.

### Design Tokens (CSS Variables)

Our brand colors are defined as CSS variables in `app/globals.css`:

```css
:root {
  --color-primary: #1a3c6e;      /* Dark Navy Blue */
  --color-secondary: #e8751a;    /* Orange */
  --color-accent: #3a8fc2;       /* Teal/Sky Blue */
  /* ... more tokens */
}
```

**Always use design tokens instead of hardcoded colors:**

```tsx
// ✅ CORRECT — uses design token
<div className="bg-[var(--color-primary)]">

// ❌ WRONG — hardcoded hex color
<div className="bg-[#1a3c6e]">
```

The `bg-[var(--color-primary)]` syntax is Tailwind's arbitrary value syntax — the square brackets let you use any CSS value.

---

## How React Components Work

A React component is a function that returns JSX (HTML-like syntax):

```tsx
// A simple component
export default function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}

// Using it
<Greeting name="Lauren" />
```

### Props

Props are the inputs to a component. They're defined using TypeScript interfaces:

```tsx
// Define what the component accepts
interface CardProps {
  title: string;         // required
  description?: string;  // optional (the ? makes it optional)
  children: ReactNode;   // anything React can render
}

// Use props in the component
export default function Card({ title, description, children }: CardProps) {
  return (
    <div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
```

### Children

`children` is a special prop — it's whatever you put between the opening and closing tags:

```tsx
<Card title="My Card">
  <p>This paragraph is the "children" prop.</p>
  <button>So is this button.</button>
</Card>
```

---

## Component Ownership

### `components/shared/` — Everyone's components

These are used across the whole site. Changes require approval from **all 3 Git Coordinators**.

Currently contains:
- `Header.tsx`, `Footer.tsx`, `Navigation.tsx` — site shell (infrastructure)
- `Button.tsx`, `Card.tsx` — teaching examples (read these to learn patterns)

Your component assignments will also live here.

### `components/[team]/` — Team-specific components

Each team has their own folder:
- `components/help/` — Only Help team modifies these
- `components/support/` — Only Support team modifies these
- `components/learn/` — Only Learn team modifies these

---

## How Imports Work

### The `@/` Alias

Instead of writing relative paths with `../../../`, we use `@/` as a shortcut for the project root:

```tsx
// ✅ Clean — @/ means "start from the project root"
import Button from "@/components/shared/Button";

// ❌ Messy — relative paths are hard to read and break when you move files
import Button from "../../../components/shared/Button";
```

This is configured in `tsconfig.json` under the `paths` setting.

### Import Rules

```tsx
// Named export (the file uses: export function Thing)
import { Thing } from "@/lib/utils";

// Default export (the file uses: export default function Thing)
import Thing from "@/components/shared/Thing";

// You can name default imports whatever you want (but keep it consistent)
import MyButton from "@/components/shared/Button";  // works, but use "Button"
```

---

## Next Steps

- Study `components/shared/Button.tsx` and `Card.tsx` — they're heavily commented teaching examples
- Read [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for your component assignment
- Read [GIT_STANDARDS.md](./GIT_STANDARDS.md) for branching and PR workflow
