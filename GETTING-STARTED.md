# Getting Started

Welcome to the Chess.com Design System Starter Project! This guide will help you get up and running quickly.

## For People (Non-Technical Setup)

If you're not familiar with npm, git, or command-line tools:

1. **Install Cursor** - Download from https://cursor.sh/
2. **Open this folder in Cursor** - File > Open Folder
3. **Give this file to Cursor's AI**:
   - Open `AI-AGENT-COMPLETE-SETUP.md`
   - Ask Cursor: "Please follow the instructions in this file to set up my project"
4. **Let Cursor handle the rest!** - The AI will guide you through each step

## For Developers (Quick Setup)

### 1. Install Dependencies

First, configure npm for GitHub Packages (one-time setup):

```bash
# Using GitHub CLI (recommended)
gh auth refresh -h github.com -s read:packages
echo "@chesscom:registry=https://npm.pkg.github.com" >> ~/.npmrc
echo "//npm.pkg.github.com/:_authToken=$(gh auth token)" >> ~/.npmrc
```

Then install dependencies:

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Visit http://localhost:5173 to see your app!

### 3. Configure Cursor MCP (Optional)

Add to `~/.cursor/mcp.json`:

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

Restart Cursor, then ask it:
- "What color tokens should I use for a card background?"
- "Show me the cc-button API"
- "Find an icon for settings"

## What's Included

- ✅ Vue 3 + TypeScript + Vite
- ✅ Chess.com Design System pre-configured
- ✅ Dark mode enabled by default
- ✅ All critical setup done (globals, CSS imports, font-size reset)
- ✅ Cursor rules for MCP integration
- ✅ GitHub Pages deployment workflow
- ✅ Example component with counter

## Next Steps

1. **Explore the code** - Check out `src/App.vue` for examples
2. **Read the docs** - See `README.md` for complete documentation
3. **Build something!** - Start creating your components

## Need Help?

- **For setup issues**: See `AI-AGENT-COMPLETE-SETUP.md`
- **For project documentation**: See `README.md`
- **For Design System info**: Ask your Cursor AI (with MCP configured)
- **For deployment**: See the GitHub Pages section in `README.md`

## Quick Commands

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

Happy coding! 🚀
