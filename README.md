# Utah Independent Living Center Website

A modern, accessible website for the Utah Independent Living Center (UILC), built by Westminster University CMPT 375 students.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS v4

## Quick Start

```bash
git clone https://github.com/wu-cmpt375-2026spring/uilc-website.git
cd uilc-website
nvm use 20
npm install
cp .env.example .env.local
npm run dev
# Open http://localhost:3000
```

## Team Structure

| Team | Routes | Components |
|------|--------|------------|
| **Help** | `/help/*` | `components/help/` |
| **Support** | `/support/*` | `components/support/` |
| **Learn** | `/learn/*` | `components/learn/` |

## Documentation

| Doc | What's Inside |
|-----|---------------|
| [Getting Started](./docs/GETTING_STARTED.md) | Prerequisites, setup, VS Code extensions, troubleshooting |
| [Project Architecture](./docs/PROJECT_ARCHITECTURE.md) | How the codebase works — folders, routing, Tailwind, React components |
| [Component Guide](./docs/COMPONENT_GUIDE.md) | Component assignments with full specs and examples |
| [Git Standards](./docs/GIT_STANDARDS.md) | Branch strategy, commit format, PR workflow |
| [GitHub Enforcement](./docs/GITHUB_ENFORCEMENT.md) | Honor code, labels, review process (Lauren only) |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |

## Important Rules

1. **Never push directly** to `main`, `dev`, or team branches
2. **Always create feature branches** from your team branch
3. **Use design tokens** from `globals.css` — no hardcoded colors
4. **Read the docs** before writing code — start with [Getting Started](./docs/GETTING_STARTED.md)
