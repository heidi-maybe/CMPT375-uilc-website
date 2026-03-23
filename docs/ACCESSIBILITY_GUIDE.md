# Accessibility (WCAG) Review Assignment

This assignment walks you through testing your component for accessibility using industry-standard tools and techniques. Accessibility isn't optional — it's a core requirement, especially for a site like UILC that serves people with disabilities.

By the end, you'll know how to find and fix accessibility issues using the same tools professional developers use.

---

## What is WCAG and Why Does It Matter?

**WCAG** (Web Content Accessibility Guidelines) is the international standard for making web content accessible to people with disabilities. It covers things like:

- Can someone who is blind use your component with a screen reader?
- Can someone who can't use a mouse navigate with just a keyboard?
- Can someone with low vision read your text (color contrast)?
- Can someone with a motor disability interact with your buttons and forms?

**Why this matters for UILC specifically:** The Utah Independent Living Center serves people with disabilities. If our website isn't accessible, we're failing the exact people we're trying to help. Beyond ethics, the ADA (Americans with Disabilities Act) requires websites of organizations like UILC to be accessible — lawsuits over inaccessible websites are increasingly common.

WCAG has three conformance levels: **A**, **AA**, and **AAA**. We're targeting **WCAG 2.1 AA**, which is the standard most organizations follow and what the ADA effectively requires.

---

## Setup: Install Browser Extensions

You'll need two browser extensions. The instructions vary by browser — find your browser below.

### Chrome or Edge (recommended)

Both extensions are available in the Chrome Web Store (Edge can install Chrome extensions):

1. **axe DevTools** — [chrome.google.com/webstore — axe DevTools](https://chrome.google.com/webstore/detail/axe-devtools-web-accessibility/lhdoppojpmngadmnindnejefpokejbdd)
   - Open DevTools (`F12` or `Cmd+Option+I` on Mac) → look for the "axe DevTools" tab
2. **WAVE Evaluation Tool** — [chrome.google.com/webstore — WAVE](https://chrome.google.com/webstore/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh)
   - Click the WAVE icon in your toolbar to run it on any page

### Firefox

Both extensions are also available for Firefox:

1. **axe DevTools** — search "axe DevTools" in Firefox Add-ons (`about:addons`)
2. **WAVE Evaluation Tool** — search "WAVE" in Firefox Add-ons

Usage is the same as Chrome — axe appears as a DevTools tab, WAVE appears as a toolbar icon.

### Safari

Safari has very limited extension support for accessibility tools. **For this assignment, install Chrome or Firefox** and use one of those for the testing steps. You can continue using Safari for general development, but the testing tools we need aren't available there.

### WSL (Windows Subsystem for Linux) Users

If you develop inside WSL, remember that WSL doesn't have a graphical browser. You need to:

1. Open Chrome or Firefox **on the Windows side** (not inside WSL)
2. Navigate to `http://localhost:3000` — the dev server inside WSL is already accessible from Windows
3. Install the extensions listed above in your Windows browser

---

## How @axe-core/react Works (Console Output)

We've installed `@axe-core/react` in this project. It automatically runs accessibility checks in the background during development and logs violations to your **browser console**.

### What you'll see

1. Run the dev server: `npm run dev`
2. Open your test page (e.g., `http://localhost:3000/test/button`)
3. Open the browser console (`F12` → Console tab)
4. Wait about 1 second — axe-core scans the page and prints results

**If there are violations**, you'll see red "Console Error" entries. Here's a real example from our project — axe-core caught that our orange buttons had insufficient color contrast with white text:

![axe-core console error showing insufficient color contrast (18px text)](../images/axe-console-error-18px.png)

![axe-core console error showing insufficient color contrast (14px text)](../images/axe-console-error-14px.png)

These errors tell you exactly what's wrong:
- **The element**: white text (`#ffffff`) on an orange background (`#e8751a`)
- **The actual contrast ratio**: 3:1
- **The required ratio**: 4.5:1
- **The font size**: 18px and 14px (both below the "large text" threshold for the lighter 3:1 requirement)

**If there are no violations**, axe-core will either print nothing or report 0 issues. No red console errors = you're clean.

Each violation includes enough detail to identify and fix the problem. In the example above, the fix was to darken the orange from `#e8751a` to `#B55B14`, which brought the contrast ratio up to 4.7:1.

> **Note:** axe-core only runs in development mode (`npm run dev`). It never runs in production builds, so there's zero performance impact for real users.

---

## Part 1: Automated Testing

Automated tools catch about 30-40% of accessibility issues. They're a great starting point but not sufficient on their own — that's why we also do manual testing in Parts 2-4.

### Step 1: Check the axe-core console output

1. Run `npm run dev`
2. Open your test page in the browser
3. Open the console (`F12` → Console)
4. Note any violations that appear — copy or screenshot them

### Step 2: Run axe DevTools

1. Open DevTools (`F12`)
2. Go to the **axe DevTools** tab
3. Click **"Scan ALL of my page"** (or "Full Page Scan")
4. Review the results — each issue shows:
   - Severity (critical, serious, moderate, minor)
   - What element is affected
   - How to fix it
5. **Take a screenshot** of the results

### Step 3: Run WAVE

1. Click the **WAVE icon** in your browser toolbar
2. WAVE overlays icons directly on your page:
   - Red icons = errors (must fix)
   - Yellow icons = warnings (should review)
   - Green icons = passed checks
3. Click any icon to see details about that specific issue
4. **Take a screenshot** of the results

Here's a real example from our project. **Before fixing the contrast issue**, WAVE showed a red "2 Issues" badge in the bottom-left corner:

![WAVE showing 2 contrast errors on the UILC homepage](../images/wave-errors-before-fix.png)

**After darkening the orange to meet WCAG AA contrast requirements**, WAVE shows no errors:

![WAVE showing no errors after the contrast fix](../images/wave-no-errors-after-fix.png)

Notice the "Get Help" button color is slightly darker in the fixed version — that's the only visual change, but it makes a big difference for users with low vision.

### What to record

Write down:
- How many violations each tool found
- What the most severe issues are
- Whether the tools found the same issues or different ones

---

## Part 2: Keyboard Navigation Testing

Many users navigate entirely with a keyboard. Your component must work without a mouse.

### How to test

1. Open your test page in the browser
2. Click somewhere on the page, then start pressing **Tab**

### What to check

| Check | What you're looking for | Pass/Fail |
|-------|------------------------|-----------|
| **Tab order** | Does Tab move through interactive elements (links, buttons, inputs) in a logical order? | Pass|
| **Focus visibility** | Can you always see which element is focused? There should be a visible outline or highlight. |Pass |
| **Activation** | Can you activate buttons with **Enter** and **Space**? Can you follow links with **Enter**? | Pass |
| **Escape key** | If your component has a dropdown, modal, or popup — does **Escape** close it? | |
| **No focus traps** | Can you Tab through the entire page without getting stuck? (Exception: modals should trap focus while open, then release it when closed.) | Pass |
| **Skip navigation** | Does the "Skip to main content" link at the top of the page work? (Tab once from the top of the page — it should appear.) | Pass |

### How to record

For each check, note whether it passes or fails. If it fails, describe what went wrong (e.g., "the dropdown menu items are not reachable via Tab").

---

## Part 3: Screen Reader Testing

Screen readers convert visual content to audio. Testing with one reveals issues that automated tools miss — like whether your component makes sense when read aloud.

### macOS: VoiceOver (built-in)

VoiceOver is included on every Mac. No installation needed.

**Quick start:**
1. Press **Cmd + F5** to turn VoiceOver on
2. Use **Tab** to move between interactive elements (links, buttons, inputs)
3. Use **VO + Right Arrow** (`Control + Option + Right Arrow`) to move through all content
4. Use **VO + Space** (`Control + Option + Space`) to activate buttons/links
5. Press **Cmd + F5** again to turn VoiceOver off

**What to check:**
- Does VoiceOver announce your component's purpose? (e.g., "Submit button" not just "button")
- Are images described? (VoiceOver should read the alt text)
- Does the reading order make sense?
- Are interactive elements announced with their role? ("button", "link", "checkbox", etc.)

### Windows: NVDA (free download)

NVDA is a free, open-source screen reader for Windows.

1. Download from [nvaccess.org/download](https://www.nvaccess.org/download/)
2. Install and run it

**Quick start:**
1. Press **Insert + Space** to switch between browse mode and focus mode
2. Use **Tab** to move between interactive elements
3. Use **Down Arrow** to read through content line by line
4. Use **Enter** to activate links and buttons
5. Press **Insert + Q** to quit NVDA

**What to check:** Same as the VoiceOver list above.

### What to record

For each element in your component, note:
- What the screen reader announces
- Whether the announcement makes sense (would a blind user understand what this element does?)
- Any elements that are skipped or announced incorrectly

---

## Part 4: Visual and Zoom Testing

### Zoom to 200%

WCAG requires that content is usable at 200% zoom.

1. Press **Cmd + +** (Mac) or **Ctrl + +** (Windows) to zoom in
2. Keep zooming until you reach 200% (check in the address bar or browser menu)
3. Check:
   - Does content reflow properly (no horizontal scrolling)? Yes
   - Is all text still readable? Yes
   - Are buttons and links still clickable (not overlapping or cut off)? Yes
   - Does the layout still make sense? Yes

### Color Contrast

If the automated tools (Part 1) flagged contrast issues, verify them:

1. In the WAVE results, look for contrast-related warnings
2. Or use the **axe DevTools** contrast checker
3. The requirement is:
   - **Normal text**: contrast ratio of at least **4.5:1**
   - **Large text** (18px+ or 14px+ bold): contrast ratio of at least **3:1**

If you want to manually check a specific color pair, use [WebAIM's Contrast Checker](https://webaim.org/resources/contrastchecker/).

---

## Part 5: Fix the Issues

Now fix the problems you found. Common fixes include:

| Issue | Fix |
|-------|-----|
| Missing button text | Add `aria-label="Description"` or visible text |
| Missing image alt text | Add `alt="Description of image"` to `<img>` tags |
| Low color contrast | Adjust text or background colors to meet 4.5:1 ratio |
| No focus indicator | Add `focus:outline` or `focus:ring` Tailwind classes |
| Missing form labels | Add `<label htmlFor="inputId">` for every input |
| Inaccessible custom component | Add appropriate ARIA roles and keyboard handlers |

After fixing issues:

1. Re-run the automated tools (axe DevTools, WAVE, console output) to verify fixes
2. Re-test keyboard navigation
3. Commit your changes:

```bash
git add -A
git commit -m "fix: resolve accessibility issues in [your-component]"
```

---

## Part 6: Written Summary

Write a brief summary (1-2 paragraphs per question) covering:

1. **What tools did you use?** List each tool and briefly describe what it does.
2. **What did you find?** Describe the accessibility issues you discovered. Which were caught by automated tools vs. manual testing?
3. **What did you fix?** Describe the changes you made and why.
4. **What did you learn?** What surprised you? What will you do differently when building components in the future?

---

## Submission Checklist

Use this checklist to confirm you've completed each part. Include it with your summary.

```
## Accessibility Review Checklist

### Automated Testing
- [ ] Checked axe-core console output during `npm run dev`
- [ ] Ran axe DevTools full page scan — screenshot included
- [ ] Ran WAVE evaluation — screenshot included
- [ ] Recorded number and severity of violations

### Keyboard Navigation
- [ ] Tested Tab order through all interactive elements
- [ ] Verified visible focus indicator on every interactive element
- [ ] Confirmed buttons work with Enter and Space
- [ ] Tested Escape key for dismissible elements (if applicable)
- [ ] Confirmed no keyboard traps
- [ ] Tested "Skip to main content" link

### Screen Reader
- [ ] Tested with VoiceOver (Mac) or NVDA (Windows)
- [ ] Verified all interactive elements are announced with correct roles
- [ ] Verified images have meaningful alt text
- [ ] Confirmed reading order is logical

### Visual / Zoom
- [ ] Tested page at 200% zoom — no horizontal scroll, content reflows
- [ ] Verified color contrast meets 4.5:1 for normal text
- [ ] Verified color contrast meets 3:1 for large text

### Fixes
- [ ] Fixed all critical and serious violations
- [ ] Re-ran automated tools to confirm fixes
- [ ] Committed fix with descriptive commit message

### Written Summary
- [ ] Described tools used
- [ ] Described issues found (automated vs. manual)
- [ ] Described fixes applied
- [ ] Reflected on what you learned
```

---

## Resources

- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/) — the official guidelines, filterable by level and topic
- [WebAIM](https://webaim.org/) — practical articles and tools for web accessibility
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) — check any two colors for WCAG compliance
- [axe-core Documentation](https://www.deque.com/axe/) — docs for the axe testing engine
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) — design patterns for accessible widgets (tabs, modals, menus, etc.)
- [The A11Y Project](https://www.a11yproject.com/) — community-driven accessibility resource with a checklist and tips
- [MDN: Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility) — Mozilla's accessibility docs, good reference for ARIA attributes
