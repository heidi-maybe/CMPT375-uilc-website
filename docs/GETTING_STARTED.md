# Getting Started

Welcome to the UILC Website project! This guide will get you from zero to running the site on your machine.

## Prerequisites

You need these installed before starting:

### 1. Node.js 20+ (via nvm)

nvm (Node Version Manager) lets you install and switch between Node.js versions.

**Install nvm** (if you don't have it):
```bash
# macOS / Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Then restart your terminal, or run:
source ~/.zshrc
```

**Install and use Node 20:**
```bash
nvm install 20
nvm use 20

# Verify it worked:
node --version   # Should show v20.x.x
npm --version    # Should show 10.x.x
```

### 2. Git

You likely already have this. Verify:
```bash
git --version   # Should show git version 2.x.x
```

### 3. VS Code (recommended editor)

Download from [code.visualstudio.com](https://code.visualstudio.com/). Then install these extensions (search in the Extensions sidebar):

| Extension | Why You Need It |
|-----------|----------------|
| **Tailwind CSS IntelliSense** | Autocomplete for Tailwind classes, hover previews |
| **ES7+ React/Redux/React-Native snippets** | Type `rafce` to scaffold a component instantly |
| **Prettier - Code formatter** | Auto-formats your code on save |
| **ESLint** | Catches JavaScript/TypeScript errors in real-time |

**Recommended VS Code settings** (add to your `settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

---

## Step-by-Step Setup

### 1. Clone the repository

```bash
git clone https://github.com/wu-cmpt375-2026spring/uilc-website.git
cd uilc-website
```

### 2. Make sure you're on the right Node version

```bash
nvm use 20
```

### 3. Install dependencies

```bash
npm install
```

This reads `package.json` and downloads all the libraries the project needs into a `node_modules/` folder. This folder is huge — that's normal. It's in `.gitignore` so it won't be committed.

### 4. Copy environment variables

```bash
cp .env.example .env.local
```

`.env.local` stores secrets (API keys, etc.) that shouldn't be in Git. Right now it's mostly empty — that's fine.

### 5. Start the development server

```bash
npm run dev
```

### 6. Open in your browser

Go to **http://localhost:3000**. You should see the UILC homepage.

---

## How `npm run dev` Works

When you run `npm run dev`, here's what happens:

1. Next.js starts a local web server on port 3000
2. It compiles your TypeScript/React code into HTML/CSS/JS the browser understands
3. It watches every file for changes

**Hot reload**: When you save a file, Next.js automatically recompiles and updates your browser — usually in under 1 second. You don't need to manually refresh.

Try it:
1. Open `app/page.tsx`
2. Change the hero title text to something else
3. Save the file
4. Watch your browser update instantly

Press `Ctrl+C` in the terminal to stop the dev server.

---

## How to Preview a Component in Isolation

Want to test a component without affecting the real pages? Create a temporary test page:

### 1. Create the folder and file

```bash
mkdir -p app/test
```

Then create `app/test/page.tsx`:

```tsx
// This is a temporary test page — delete it before merging your PR!
import Button from "@/components/shared/Button";

export default function TestPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Component Playground</h1>

      {/* Test your component here */}
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
    </div>
  );
}
```

### 2. Visit http://localhost:3000/test

That's it! The folder name `test` becomes the URL path `/test`. That's how Next.js App Router works — every folder under `app/` with a `page.tsx` becomes a route.

### 3. Delete it before making a PR

```bash
rm -rf app/test
```

---

## Common Troubleshooting

### "Port 3000 is already in use"

Another process is using port 3000. Either:
```bash
# Use a different port
npm run dev -- --port 3001

# Or kill whatever's using 3000
lsof -ti:3000 | xargs kill -9
```

### "Module not found" errors

Usually means dependencies are out of date:
```bash
npm install
```

### "nvm: command not found"

Your shell didn't load nvm. Try:
```bash
source ~/.zshrc    # or ~/.bashrc if you use bash
```

### "Node version mismatch" or build errors

Make sure you're on Node 20:
```bash
nvm use 20
```

### Changes not showing in the browser

1. Make sure `npm run dev` is still running in your terminal
2. Try a hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
3. If that doesn't work, stop the server and restart: `Ctrl+C` then `npm run dev`

### TypeScript errors in VS Code but the site works fine

Restart the TypeScript server: press `Cmd+Shift+P` → type "TypeScript: Restart TS Server" → hit Enter.

---

## Next Steps

- Read [PROJECT_ARCHITECTURE.md](./PROJECT_ARCHITECTURE.md) to understand how the codebase is organized
- Read [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for your component assignment
- Read [GIT_STANDARDS.md](./GIT_STANDARDS.md) for the branching and PR workflow
