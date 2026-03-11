# Routing & Page Building Guide

How to create pages, set up routes, use shared components, and build the site navigation in our Next.js App Router project.

---

## Table of Contents

1. [How Routing Works](#1-how-routing-works)
2. [Creating a New Page](#2-creating-a-new-page)
3. [The Full Route Map](#3-the-full-route-map)
4. [Using Shared Components in Pages](#4-using-shared-components-in-pages)
5. [Linking Between Pages](#5-linking-between-pages)
6. [Layouts (Shared UI Across Pages)](#6-layouts-shared-ui-across-pages)
7. [Page Metadata (Titles & Descriptions)](#7-page-metadata-titles--descriptions)
8. [Navigation Component Updates](#8-navigation-component-updates)
9. [Placeholder Page Template](#9-placeholder-page-template)
10. [Common Patterns](#10-common-patterns)
11. [What NOT to Do](#11-what-not-to-do)

---

## 1. How Routing Works

We use the **Next.js App Router**. There is no route configuration file — **the folder structure IS the routing**.

```
app/
├── page.tsx              →  /
├── about/
│   ├── page.tsx          →  /about
│   ├── mission/
│   │   └── page.tsx      →  /about/mission
│   ├── team/
│   │   └── page.tsx      →  /about/team
│   └── board/
│       └── page.tsx      →  /about/board
├── programs/
│   └── page.tsx          →  /programs
└── get-involved/
    └── page.tsx          →  /get-involved
```

**The rule:** a folder with a `page.tsx` file = a route. The URL path matches the folder path under `app/`.

---

## 2. Creating a New Page

### Step 1: Create the folder

```bash
mkdir -p app/about/team
```

### Step 2: Create `page.tsx`

```tsx
// app/about/team/page.tsx

// Page metadata — sets the browser tab title
export const metadata = {
  title: "Our Team",
  description: "Meet the staff at Utah Independent Living Center.",
};

// The default export is the page component
export default function TeamPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-[var(--color-gray-900)]">
        Our Team
      </h1>
      <p className="mt-4 text-[var(--color-gray-600)]">
        Meet the people who make UILC's mission possible.
      </p>
    </div>
  );
}
```

That's it. Visit `http://localhost:3000/about/team` and it renders.

### Key rules

- The file **must** be named `page.tsx` (not `index.tsx`, not `Team.tsx`)
- The component **must** be a `default export`
- Pages are **server components** by default (no `useState`, `useEffect`, etc.)
- If you need interactivity, add `"use client";` at the top of the file

---

## 3. The Full Route Map

These are the routes from the sitemap spec. Each team is responsible for creating their assigned routes.

| Route | Page | Team | Type |
|-------|------|------|------|
| `/` | Homepage | ALL | Landing page |
| `/about` | About Us | LEARN | Landing/redirect |
| `/about/mission` | Our Mission & History | LEARN | Subpage |
| `/about/team` | Our Team | LEARN | Subpage |
| `/about/board` | Board of Directors | LEARN | Subpage |
| `/about/advocacy` | Advocacy | LEARN | Subpage |
| `/about/newsletter` | Newsletter | LEARN | Subpage |
| `/programs` | Programs & Services | HELP | Single page (glossary) |
| `/get-involved` | Get Involved | SUPPORT | Single page (sections) |
| `/voices` | Voices & Stories | TBD | TBD |
| `/calendar` | Calendar | HELP | Utility page |
| `/contact` | Contact Us | Shared | Utility page |
| `/donate` | Donate | SUPPORT | Utility page |
| `/equipment` | Equipment Loans | HELP | Utility page |

### Folder structure to create

```
app/
├── page.tsx                    ← Homepage (exists)
├── about/
│   ├── page.tsx                ← About Us landing
│   ├── mission/
│   │   └── page.tsx            ← ✅ Example page (already created)
│   ├── team/
│   │   └── page.tsx
│   ├── board/
│   │   └── page.tsx
│   ├── advocacy/
│   │   └── page.tsx
│   └── newsletter/
│       └── page.tsx
├── programs/
│   └── page.tsx
├── get-involved/
│   └── page.tsx
├── voices/
│   └── page.tsx
├── calendar/
│   └── page.tsx
├── contact/
│   └── page.tsx
├── donate/
│   └── page.tsx
└── equipment/
    └── page.tsx
```

---

## 4. Using Shared Components in Pages

Import components from `@/components/shared/` and compose them. Here's a quick reference of every available component and when to use it.

### Component Cheat Sheet

| Component | Import | Use For |
|-----------|--------|---------|
| `Button` | `@/components/shared/Button` | Form submissions, actions |
| `LinkButton` | `@/components/shared/LinkButton` | Navigation CTAs that look like buttons |
| `Card` | `@/components/shared/Card` | Grouping content in a box |
| `Alert` | `@/components/shared/Alert` | Info/warning/error callouts |
| `Badge` | `@/components/shared/Badge` | Small labels, tags, status pills |
| `Breadcrumb` | `@/components/shared/Breadcrumb` | Page location trail |
| `Accordion` | `@/components/shared/Accordion` | Expandable FAQ / details sections |
| `Tabs` | `@/components/shared/Tabs` | Tabbed content panels |
| `ContactInfo` | `@/components/shared/ContactInfo` | UILC contact details block |

### Example: Using components together

```tsx
import Breadcrumb from "@/components/shared/Breadcrumb";
import Card from "@/components/shared/Card";
import Badge from "@/components/shared/Badge";
import LinkButton from "@/components/shared/LinkButton";

export default function VolunteerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Volunteer" },
        ]}
      />

      <h1 className="text-4xl font-bold">Volunteer With Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card variant="bordered">
          <Badge variant="success">Open</Badge>
          <h3 className="text-lg font-semibold mt-2">Office Assistant</h3>
          <p className="text-sm text-[var(--color-gray-600)]">
            Help with front desk tasks and member check-ins.
          </p>
        </Card>

        <Card variant="bordered">
          <Badge variant="warning">Limited</Badge>
          <h3 className="text-lg font-semibold mt-2">Tech Support</h3>
          <p className="text-sm text-[var(--color-gray-600)]">
            Assist members with assistive technology setup.
          </p>
        </Card>
      </div>

      <LinkButton href="/contact" variant="primary">
        Sign Up to Volunteer
      </LinkButton>
    </div>
  );
}
```

### Server vs. Client Components

Most pages should be **server components** (the default). Only add `"use client"` when you need browser interactivity:

| Need | Server component (default) | Client component (`"use client"`) |
|------|---------------------------|----------------------------------|
| Static content, cards, text | ✅ | Works but unnecessary |
| `useState`, `useEffect` | ❌ | ✅ Required |
| Form inputs, toggles | ❌ | ✅ Required |
| `onClick` handlers | ❌ | ✅ Required |
| Importing client components | ✅ (just import them) | ✅ |

**Important:** You can always import a client component (like `Accordion` or `Tabs`) into a server component page. You only need `"use client"` on the page itself if the **page-level code** needs interactivity.

```tsx
// This works fine — the page is a server component
// but Accordion is a client component internally
import Accordion from "@/components/shared/Accordion";

export default function FAQPage() {
  return <Accordion items={[...]} />;  // ✅ No "use client" needed on the page
}
```

---

## 5. Linking Between Pages

Always use Next.js `Link` for internal navigation. Never use plain `<a>` tags for internal links.

```tsx
import Link from "next/link";

// Basic link
<Link href="/about/team">Meet Our Team</Link>

// Styled link
<Link
  href="/programs"
  className="text-[var(--color-primary)] hover:underline"
>
  View All Programs
</Link>

// For links that should look like buttons, use LinkButton instead:
import LinkButton from "@/components/shared/LinkButton";
<LinkButton href="/donate" variant="primary">Donate Now</LinkButton>
```

### Why `Link` instead of `<a>`?

- `Link` does **client-side navigation** (fast, no full page reload)
- `Link` **prefetches** pages in the background (instant navigation)
- Plain `<a>` tags cause a full browser refresh (slow, breaks SPA behavior)

### External links

For links outside our site, use a plain `<a>` or `LinkButton` with `external`:

```tsx
// Plain anchor for external links
<a href="https://uilc.org" target="_blank" rel="noopener noreferrer">
  Current UILC Website
</a>

// Or use LinkButton
<LinkButton href="https://donate.example.com" external variant="primary">
  Donate via Bonterra
</LinkButton>
```

---

## 6. Layouts (Shared UI Across Pages)

The root `app/layout.tsx` already wraps every page with the Header and Footer. You don't need to add those to individual pages.

### Adding a shared layout for a section

If all `/about/*` pages should share a sidebar or sub-navigation, create a layout file in that folder:

```tsx
// app/about/layout.tsx
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      {/* Shared sidebar for all About pages */}
      <aside className="w-64 p-4 hidden md:block">
        <nav aria-label="About Us navigation">
          <ul className="space-y-2">
            <li><a href="/about/mission">Mission & History</a></li>
            <li><a href="/about/team">Our Team</a></li>
            <li><a href="/about/board">Board of Directors</a></li>
            <li><a href="/about/advocacy">Advocacy</a></li>
            <li><a href="/about/newsletter">Newsletter</a></li>
          </ul>
        </nav>
      </aside>

      {/* Page content */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
```

**How it works:** Next.js automatically nests layouts. So `/about/team` gets:
1. Root layout (Header + Footer)
2. About layout (sidebar)
3. Team page content

You do NOT need to create a layout for every section. Only create one if multiple pages in that section share UI elements.

---

## 7. Page Metadata (Titles & Descriptions)

Every page should export a `metadata` object for SEO and accessibility:

```tsx
// Static metadata (for server components — most pages)
export const metadata = {
  title: "Programs & Services",
  description: "Browse UILC's 13 programs and services for independent living.",
};
```

The root layout uses the template `"%s | UILC"`, so a title of `"Programs & Services"` becomes `"Programs & Services | UILC"` in the browser tab.

---

## 8. Navigation Component Updates

The current `Navigation.tsx` has placeholder links (`/help`, `/support`, `/learn`). These need to be updated to match the sitemap. The class session task is to rebuild the nav with:

**Primary nav items:**
- About Us (dropdown → 5 subpages)
- Programs & Services (direct link → `/programs`)
- Get Involved (direct link → `/get-involved`)
- Voices & Stories (direct link → `/voices`, TBD)

**Utility nav items (persistent header):**
- Calendar (`/calendar`)
- Contact Us (`/contact`)
- Donate (`/donate`)
- Equipment Loans (`/equipment`)

### About Us dropdown implementation

The About Us nav item is the only one with a dropdown. Here's a pattern for implementing it:

```tsx
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

function AboutDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on Escape key
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const subpages = [
    { label: "Our Mission & History", href: "/about/mission" },
    { label: "Our Team", href: "/about/team" },
    { label: "Board of Directors", href: "/about/board" },
    { label: "Advocacy", href: "/about/advocacy" },
    { label: "Newsletter", href: "/about/newsletter" },
  ];

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        className="px-3 py-2 rounded-md text-sm font-medium transition-colors
                   text-gray-200 hover:bg-[var(--color-primary-light)] hover:text-white"
      >
        About Us
        <span aria-hidden="true" className="ml-1">▾</span>
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute left-0 mt-1 w-56 bg-white rounded-md shadow-lg
                     border border-gray-200 py-1 z-50"
        >
          {subpages.map((page) => (
            <li key={page.href} role="none">
              <Link
                href={page.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm text-gray-700
                           hover:bg-gray-100 hover:text-gray-900"
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

**Accessibility requirements for the dropdown:**
- `aria-expanded` on the trigger button
- `aria-haspopup="true"` on the trigger
- `role="menu"` on the dropdown list
- `role="menuitem"` on each link
- Close on Escape key
- Close when clicking outside
- Keyboard navigable (Tab through items)

---

## 9. Placeholder Page Template

Use this template when creating placeholder pages for routes your team owns. Replace the content later with real page content.

```tsx
// app/[your-route]/page.tsx

export const metadata = {
  title: "Page Name Here",
};

export default function PageNamePlaceholder() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-gray-900)]">
        Page Name
      </h1>
      <p className="mt-4 text-lg text-[var(--color-gray-500)]">
        This page is under construction.
      </p>
      <p className="mt-2 text-sm text-[var(--color-gray-400)]">
        Owned by: TEAM NAME
      </p>
    </div>
  );
}
```

---

## 10. Common Patterns

### Page wrapper pattern

Most pages should follow this consistent structure:

```tsx
<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
  {/* Breadcrumb */}
  {/* Page heading */}
  {/* Content sections */}
  {/* CTAs */}
</div>
```

- `max-w-4xl` constrains content width for readability
- `px-4 sm:px-6 lg:px-8` adds responsive horizontal padding
- `py-8` adds vertical padding below the header
- `space-y-8` adds consistent vertical gaps between sections

### Responsive grid for cards

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</div>
```

### Section anchors (for single-page scrolling like Programs & Get Involved)

```tsx
{/* The id becomes the anchor: /programs#housing-assistance */}
<section id="housing-assistance" className="scroll-mt-20 py-8">
  <h2 className="text-2xl font-bold">Housing Assistance</h2>
  <p>...</p>
</section>

{/* Link to it from the sidebar or nav */}
<a href="#housing-assistance">Housing Assistance</a>
```

The `scroll-mt-20` class adds scroll margin so the section heading isn't hidden behind the sticky header when scrolled to.

### Using design tokens

Always use CSS variables instead of hardcoded colors:

```tsx
// ✅ Correct — uses design tokens
<p className="text-[var(--color-gray-700)]">Body text</p>
<div className="bg-[var(--color-primary)]">Header area</div>

// ❌ Wrong — hardcoded colors
<p className="text-gray-700">Body text</p>
<div className="bg-blue-800">Header area</div>
```

See `app/globals.css` for all available tokens.

---

## 11. What NOT to Do

| Don't | Do Instead |
|-------|-----------|
| Use `<a href="/about">` for internal links | Use `<Link href="/about">` from `next/link` |
| Create a `pages/` directory | Use the `app/` directory (we use App Router) |
| Name page files anything other than `page.tsx` | Always `page.tsx` |
| Add Header/Footer to individual pages | They're already in `app/layout.tsx` |
| Hardcode colors like `bg-blue-800` | Use tokens: `bg-[var(--color-primary)]` |
| Install random npm packages | Ask first. One junk dependency set us back already. |
| Edit `package-lock.json` manually | Never. Run `npm install` / `npm uninstall` and let it regenerate. |
| Commit `node_modules/` | It's in `.gitignore`. If it shows up in your diff, something is wrong. |

---

## Reference: The Example Page

See `app/about/mission/page.tsx` for a complete working example that uses every shared component in a realistic page layout.

**To view it:**
1. Start the dev server: `npm run dev`
2. Open your browser to: **http://localhost:3000/about/mission**

You'll see Breadcrumb, Card, Alert, Accordion, Tabs, Badge, LinkButton, and ContactInfo all composed into a realistic page.

---

## 12. Troubleshooting

### "Cannot find native binding" / Tailwind CSS oxide error

If you see an error like this when running `npm run dev`:

```
Error: Cannot find native binding.
Cannot find module '@tailwindcss/oxide-darwin-arm64'
```

This is a known npm bug with Tailwind CSS v4's platform-specific native bindings. Fix it by doing a full clean reinstall:

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

The `.next` folder is a build cache — deleting it forces Next.js to rebuild cleanly. This is safe to do at any time.

### When to delete `.next`

Delete the `.next` folder whenever you see stale build errors or weird caching behavior:

```bash
rm -rf .next
npm run dev
```

This is always safe. Next.js regenerates it on the next `npm run dev`.

### package-lock.json and node_modules rules

**`package-lock.json`:**
- **Never edit it by hand.** It is auto-generated by npm.
- It WILL change when you run `npm install` or `npm uninstall` — that's expected. Commit those changes.
- If it gets corrupted or out of sync, delete it and `node_modules/`, then run `npm install` to regenerate both.

**`node_modules/`:**
- Never commit it (it's in `.gitignore`).
- If something is broken, delete it entirely and run `npm install`.
- Never copy `node_modules/` from someone else's machine — it contains platform-specific binaries.

**Adding or removing packages:**
- To add: `npm install package-name` (adds to `package.json` and regenerates lockfile)
- To remove: `npm uninstall package-name` (removes from `package.json` and regenerates lockfile)
- **Do NOT** run `npm install random-package` without checking with the team first. One accidental junk package previously pulled in 50+ unnecessary dependencies.
- After adding/removing, commit both `package.json` and `package-lock.json` together.

**The full reset recipe** (fixes most dependency issues):

```bash
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```
