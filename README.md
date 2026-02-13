# Chess.com Design System Starter

A ready-to-use Vue 3 + TypeScript + Vite starter project with the Chess.com Design System pre-configured.

## Features

- ✅ **Vue 3** with Composition API and `<script setup>`
- ✅ **TypeScript** for type safety
- ✅ **Vite** for fast development and optimized builds
- ✅ **Chess.com Design System** (`@chesscom/design-system`) pre-installed
- ✅ **Dark Mode** configured by default
- ✅ **Design System CSS** imported in correct order
- ✅ **Cursor Rules** for Design System MCP integration
- ✅ **GitHub Pages** deployment workflow ready
- ✅ **Font-size reset** (1rem = 10px) configured
- ✅ **Global window objects** (`window.chesscom`, `window.context`) initialized

## Quick Start

### 1. Clone This Repository

```bash
git clone <your-repo-url>
cd starter-project
```

### 2. Install Dependencies

```bash
npm install
```

**Note**: You'll need to configure npm for GitHub Packages first. See [Setup Instructions](#setup-instructions) below.

### 3. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to see your app.

## Setup Instructions

### Prerequisites

- **Node.js** 18+ and npm
- **GitHub account** with access to `@chesscom/design-system` package
- **Cursor** (optional, for MCP integration)

### Configure npm for GitHub Packages

The `@chesscom/design-system` package is hosted on GitHub Packages and requires authentication.

> **🚨 CRITICAL**: Both commands below write to your **global** `~/.npmrc` file. This is required for:
> - Installing dependencies with `npm install`
> - Running the MCP server in Cursor (which executes outside your project directory)
>
> You need BOTH the registry scope mapping AND the auth token in `~/.npmrc`.

**Option 1: Using GitHub CLI (Recommended)**

```bash
# Ensure gh is authenticated
gh auth refresh -h github.com -s read:packages

# Add GitHub Packages registry scope mapping (required!)
echo "@chesscom:registry=https://npm.pkg.github.com" >> ~/.npmrc

# Add authentication token
echo "//npm.pkg.github.com/:_authToken=$(gh auth token)" >> ~/.npmrc
```

**Option 2: Using Personal Access Token**

1. Create a token at [GitHub Settings > Tokens](https://github.com/settings/tokens)
2. Select `read:packages` scope
3. Add to `~/.npmrc`:

```bash
echo "@chesscom:registry=https://npm.pkg.github.com" >> ~/.npmrc
echo "//npm.pkg.github.com/:_authToken=YOUR_TOKEN_HERE" >> ~/.npmrc
```

**Verify it works:**

```bash
npm view @chesscom/design-system
```

### Configure MCP Server (for Cursor)

To enable AI assistant to query Design System components, tokens, and icons:

**1. Add to your `~/.cursor/mcp.json`:**

```json
{
  "mcpServers": {
    "chesscom-design-system": {
      "command": "npx",
      "args": ["-y", "-p", "@chesscom/design-system-mcp@latest", "chesscom-ds-mcp"]
    }
  }
}
```

**2. Restart Cursor**

**3. The cursor rules are already included** in `.cursor/rules/design-system.md`

Now you can ask your AI assistant:
- "What color tokens should I use for a card background?"
- "Show me the cc-button API"
- "Find an icon for settings"

## What's Configured

### Design System Setup

This starter includes all critical Design System configuration:

#### ✅ 1. Globals in `index.html`
```html
<script>
  window.chesscom = window.chesscom || { features: [], settings: {} };
  window.context = window.context || {};
</script>
```

#### ✅ 2. Dark Mode Class
```html
<body class="dark-mode">
```

#### ✅ 3. CSS Imports in `src/main.ts`
```typescript
import '@chesscom/design-system/dist/variables.css'
import '@chesscom/design-system/dist/cc-utils.css'
import '@chesscom/design-system/dist/style.css'
```

#### ✅ 4. Font-size Reset in `src/App.vue`
```css
html {
  font-size: 62.5%; /* 1rem = 10px */
}
```

#### ✅ 5. Design System Context Provider
```typescript
provideDesignSystem(app, {
  features: [],
  routes: { /* ... */ },
  trans: { /* ... */ },
})
```

#### ✅ 6. Base Body Styles
```css
body {
  background-color: var(--color-bg-primary);
  color: var(--color-text-default);
  font-family: var(--font-family-system);
}
```

## Available Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

## Project Structure

```
starter-project/
├── .cursor/
│   └── rules/
│       └── design-system.md    # Cursor rules for MCP
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment
├── src/
│   ├── App.vue                 # Main app component
│   └── main.ts                 # Entry point with DS setup
├── index.html                  # HTML with globals
├── package.json                # Dependencies
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript config
└── README.md                   # This file
```

## Using Design System Components

Import components from `@chesscom/design-system`:

```vue
<script setup lang="ts">
import { CcButton, CcIcon, CcCard } from '@chesscom/design-system'
</script>

<template>
  <CcCard>
    <h2 class="cc-heading-small">Hello World</h2>
    <p class="cc-paragraph-medium">This is a card component.</p>
    <CcButton variant="primary">Click Me</CcButton>
    <CcIcon name="gear" variant="glyph" />
  </CcCard>
</template>
```

### Typography Utility Classes

Instead of hardcoding styles, use Design System utility classes:

```vue
<h1 class="cc-heading-large-bold">Page Title</h1>
<p class="cc-paragraph-medium">Body text</p>
<span class="cc-text-small">Small text</span>
```

### Design Tokens

Use CSS custom properties for colors, spacing, and other design tokens:

```css
.my-component {
  background: var(--color-bg-secondary);
  color: var(--color-text-default);
  padding: var(--space-16);
  border-radius: var(--radius-medium);
  gap: var(--space-8);
}
```

## Deploying to GitHub Pages

### 1. Create GitHub Repository Secret

You need a GitHub token with `read:packages` access for the build workflow:

1. Go to [GitHub Settings > Tokens](https://github.com/settings/tokens)
2. Create a new token with `read:packages` scope
3. Go to your repo **Settings > Secrets and variables > Actions**
4. Create new secret named `GH_PACKAGES_TOKEN` with your token value

### 2. Enable GitHub Pages

1. Go to your repo **Settings > Pages**
2. Under **Source**, select **GitHub Actions**
3. Click **Save**

### 3. Push to Main Branch

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

The workflow will automatically build and deploy your site to:
```
https://<your-username>.github.io/<repo-name>/
```

## Advanced Setup (Optional)

For a complete guided setup including GitHub Pages deployment, see:

**[AI-AGENT-COMPLETE-SETUP.md](./AI-AGENT-COMPLETE-SETUP.md)**

This guide walks through:
- Installing prerequisites (Node.js, Git, GitHub CLI)
- Creating and configuring GitHub repository
- Setting up MCP servers
- Deploying to GitHub Pages
- Complete verification checklist

## Troubleshooting

### Components Look Too Large
- **Cause**: Missing font-size reset
- **Fix**: Verify `html { font-size: 62.5% }` is in App.vue

### Colors Look Wrong
- **Cause**: Missing dark-mode class
- **Fix**: Verify `<body class="dark-mode">` in index.html

### "design system data not found" Error
- **Cause**: Missing design system context
- **Fix**: Verify `provideDesignSystem()` is called in main.ts

### MCP Not Working in Cursor
- **Cause**: MCP server not configured or Cursor not restarted
- **Fix**: Check `~/.cursor/mcp.json` and restart Cursor completely

### npm Install Fails with 404
- **Cause**: GitHub Packages registry not configured in global `~/.npmrc`
- **Most common issue**: Auth token is present but registry scope mapping is missing
- **Fix**:
  ```bash
  # Ensure BOTH lines are in ~/.npmrc (not project .npmrc)
  npm config set @chesscom:registry https://npm.pkg.github.com
  grep -E "@chesscom:registry|npm.pkg.github.com/:_authToken" ~/.npmrc
  ```
- **Full setup**: See [Setup Instructions](#configure-npm-for-github-packages)

## Documentation

- **Design System MCP**: Query in Cursor for component/token/icon info
- **Web DS Package Setup**: See `node_modules/@chesscom/design-system-mcp/WEB-DS-PACKAGE-SETUP.md`
- **Cursor Setup**: See `node_modules/@chesscom/design-system-mcp/CURSOR-SETUP.md`
- **Vue 3 Docs**: https://vuejs.org/
- **Vite Docs**: https://vitejs.dev/
- **TypeScript Docs**: https://www.typescriptlang.org/

## License

This starter template is provided as-is for internal Chess.com development.
