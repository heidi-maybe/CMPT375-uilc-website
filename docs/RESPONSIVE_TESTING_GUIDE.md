# Responsive Testing Guide

The UILC website must look and function correctly on mobile devices, tablets, and desktops. This guide covers how to test responsiveness during local development so you catch layout issues before they reach production.

**Every component, page, and component test page you build should be tested at mobile sizes before opening a PR.**

## Table of Contents

1. [Method 1: Browser DevTools](#method-1-browser-devtools)
2. [Method 2: Responsively App](#method-2-responsively-app)
3. [Method 3: Physical Device via Network Access](#method-3-physical-device-via-network-access)
4. [What to Check](#what-to-check)

---

## Method 1: Browser DevTools

Your browser has a built-in responsive mode. This is the fastest way to spot-check a layout, but it is **not sufficient on its own** — it simulates viewport size but does not replicate real mobile rendering, touch behavior, or browser differences.

### Chrome

1. Open `http://localhost:3000` in Chrome
2. Open DevTools (`Cmd + Option + I` on Mac, `Ctrl + Shift + I` on Windows/Linux)
3. Click the **device toolbar** icon (or press `Cmd + Shift + M` / `Ctrl + Shift + M`)
4. Select a device preset (e.g., iPhone 14, Pixel 7) or enter a custom resolution

### Firefox

1. Open DevTools (`Cmd + Option + I` / `Ctrl + Shift + I`)
2. Click the **Responsive Design Mode** icon (or press `Cmd + Option + M` / `Ctrl + Shift + M`)

### Safari

1. Enable the Develop menu: Safari > Settings > Advanced > "Show features for web developers"
2. Develop > Enter Responsive Design Mode (`Cmd + Control + R`)

### Limitations

- DevTools resize the viewport but still use the desktop browser engine — some CSS, fonts, and touch interactions render differently on actual mobile browsers
- Scrolling behavior, tap targets, and keyboard interactions are not accurately simulated
- Use DevTools as a first pass, then verify with the methods below

---

## Method 2: Responsively App

Responsively is a free standalone desktop app that displays your localhost across multiple device viewports at the same time, with synced scrolling and navigation. This is the **recommended method** for thorough responsive testing during development.

### Install

**macOS (Homebrew):**
```bash
brew install --cask responsively
```

**All platforms (direct download):**

Visit https://responsively.app and download the installer for your OS (Mac, Windows, Linux).

### Usage

1. Start your dev server as usual:
   ```bash
   npm run dev
   ```
2. Open the Responsively app
3. Enter `http://localhost:3000` in the Responsively address bar
4. Select which device viewports you want to see (e.g., iPhone SE, iPhone 14, Pixel 7, iPad)
5. Navigate, scroll, and interact — all viewports stay in sync

### Why this is useful

- You see your component at 3-5 screen sizes simultaneously without switching tabs
- No project dependencies or npm packages required — it's a standalone app
- Works regardless of your IDE (VS Code, IntelliJ, WebStorm, etc.)
- Uses Chromium rendering, so it's a reliable representation of how things will look

---

## Method 3: Physical Device via Network Access

Nothing replaces testing on an actual phone. Our dev server is configured to be accessible on your local network, so you can pull up the site on your phone's browser.

> **At least one person in each group should test on a physical mobile device before the group submits a PR.** This catches issues that simulators miss — real font rendering, real touch targets, real scroll behavior.

### How it works

The `npm run dev` script binds to `0.0.0.0`, which makes the dev server accessible to other devices on the same network (not just `localhost`).

1. Start the dev server:
   ```bash
   npm run dev
   ```
2. Find your computer's local IP address:
   ```bash
   # macOS
   ipconfig getifaddr en0

   # Windows (look for IPv4 Address under your Wi-Fi adapter)
   ipconfig

   # Linux
   hostname -I
   ```
3. On your phone, open a browser and go to `http://<your-ip>:3000`  
   For example: `http://192.168.1.42:3000`

### Campus Wi-Fi Limitations

**This method may not work on campus or institutional Wi-Fi networks.** Campus networks typically:

- Place different devices on separate subnets
- Block device-to-device traffic with firewall rules
- Use client isolation to prevent lateral communication

If your phone cannot reach your computer's IP, the network is blocking it. This is expected behavior on campus.

### When this method works

This works well when you are on a home or personal network where your phone and computer are on the same subnet with no client isolation — a typical home router/modem setup. If you can, do this testing at home.

---

## What to Test

You should be testing responsiveness across **three levels**:

### Pages

Full pages (e.g., `/about`, `/services`, `/contact`) are what users actually see. Test each page at mobile, tablet, and desktop sizes to make sure the overall layout, spacing, and content flow work end-to-end.

### Shared Components

Shared components (`components/shared/`) are reusable across the site. Each component may have multiple variants (e.g., Button with `primary`, `secondary`, `outline`). **Every variant should render correctly at every breakpoint** — not just the one you happen to be using on your page.

### Component Test Pages

Test pages exist to display all variants of a shared component in one place. These are critical for responsive testing because they let you verify every variant at once. Pull up the test page in Responsively or DevTools and confirm that all variants look correct at both laptop and mobile sizes. If a variant breaks at a smaller viewport, fix it in the shared component — don't wait until it shows up broken on a real page.

---

## What to Look For

When testing at mobile sizes, look for these common issues:

- **Text overflow** — text breaking out of containers or getting cut off
- **Horizontal scrolling** — the page should not scroll horizontally on mobile
- **Touch target size** — buttons and links should be at least 44x44px for comfortable tapping
- **Navigation** — does the nav collapse or adapt for small screens?
- **Images** — do they scale down appropriately or overflow their containers?
- **Spacing** — padding and margins that look good on desktop can be too large or too small on mobile
- **Font sizes** — ensure text is readable without pinch-to-zoom (minimum 16px body text)
- **Forms and inputs** — do form fields stack properly and remain usable?

### Tailwind Breakpoints Reference

Our project uses Tailwind CSS. Here are the default breakpoints you should be designing around:

| Prefix | Min Width | Typical Devices          |
|--------|-----------|--------------------------|
| (none) | 0px       | Small phones             |
| `sm`   | 640px     | Large phones             |
| `md`   | 768px     | Tablets                  |
| `lg`   | 1024px    | Small laptops            |
| `xl`   | 1280px    | Desktops                 |
| `2xl`  | 1536px    | Large desktops           |

Tailwind is mobile-first — unprefixed styles apply to all sizes, and prefixed styles apply at that breakpoint and above. For example:

```tsx
<div className="p-4 md:p-8 lg:p-12">
  {/* 16px padding on mobile, 32px on tablets, 48px on desktop */}
</div>
```
