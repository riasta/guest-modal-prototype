<template>
  <div class="app">
    <header class="header">
      <h1 class="cc-heading-large-bold">Chess.com Design System Starter</h1>
      <p class="cc-text-large subtitle">Vue 3 + TypeScript + Vite + Design System</p>
    </header>

    <main class="main">
      <section class="card">
        <h2 class="cc-heading-small">Interactive Counter</h2>
        <div class="counter">
          <CcButton variant="primary" @click="count++">
            Count is {{ count }}
          </CcButton>
        </div>
        <p class="cc-text-small hint">
          Click the button to test interactivity and hot module reload (HMR)
        </p>
      </section>

      <section class="card">
        <h2 class="cc-heading-small">Design System Components</h2>
        <p class="cc-paragraph-medium">
          This project comes with the Chess.com Design System pre-configured.
          Try importing components like:
        </p>
        <ul class="component-list">
          <li class="cc-text-medium"><code>CcButton</code> - Primary, secondary, and text buttons</li>
          <li class="cc-text-medium"><code>CcIcon</code> - 2000+ glyphs and color icons</li>
          <li class="cc-text-medium"><code>CcCard</code> - Container components</li>
          <li class="cc-text-medium"><code>CcModal</code> - Dialog and modal overlays</li>
          <li class="cc-text-medium"><code>CcAvatar</code> - User avatars with status</li>
        </ul>
      </section>

      <section class="card">
        <h2 class="cc-heading-small">MCP Server Integration</h2>
        <p class="cc-paragraph-medium">
          This project includes Cursor rules for the Design System MCP.
          Ask your AI assistant about:
        </p>
        <ul class="component-list">
          <li class="cc-text-medium">"What color tokens should I use for a card background?"</li>
          <li class="cc-text-medium">"Show me the cc-button API"</li>
          <li class="cc-text-medium">"Find an icon for settings"</li>
          <li class="cc-text-medium">"What are the do's and don'ts for modals?"</li>
        </ul>
      </section>

      <section class="card info-card">
        <h2 class="cc-heading-small">Next Steps</h2>
        <ol class="steps-list">
          <li class="cc-text-medium">Read <code>AI-AGENT-COMPLETE-SETUP.md</code> for setup instructions</li>
          <li class="cc-text-medium">Install dependencies with <code>npm install</code></li>
          <li class="cc-text-medium">Configure MCP server in Cursor (see README)</li>
          <li class="cc-text-medium">Start editing components in <code>src/</code></li>
          <li class="cc-text-medium">Push to <code>main</code> to deploy via Cloudflare Workers</li>
        </ol>
      </section>
    </main>

    <footer class="footer">
      <p class="cc-text-small">
        Built with <a href="https://vuejs.org/" target="_blank" class="link">Vue 3</a> ·
        <a href="https://vitejs.dev/" target="_blank" class="link">Vite</a> ·
        <a href="https://www.typescriptlang.org/" target="_blank" class="link">TypeScript</a>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CcButton } from '@chesscom/design-system'

const count = ref(0)
</script>

<style>
/* CRITICAL: Font-size reset for Design System (1rem = 10px) */
html {
  box-sizing: border-box;
  font-size: 62.5%; /* 10px/16px = 62.5% → 1rem = 10px */
}

*, *::before, *::after {
  box-sizing: inherit;
}

/* Base body styles */
body {
  background-color: var(--color-bg-primary);
  color: var(--color-text-default);
  font-family: var(--font-family-system);
  margin: 0;
}

#app {
  min-height: 100vh;
}

/* Reset common elements */
h1, h2, h3, h4, h5, h6 {
  margin: 0;
  padding: 0;
}

p {
  margin: 0;
  padding: 0;
}

ul, ol {
  margin: 0;
  padding-left: var(--space-24);
}

a {
  color: inherit;
  text-decoration: none;
}

button, a {
  cursor: pointer;
}
</style>

<style scoped>
.app {
  max-width: 1000px;
  margin: 0 auto;
  padding: var(--space-40) var(--space-20);
  display: flex;
  flex-direction: column;
  gap: var(--space-32);
}

.header {
  text-align: center;
  padding-bottom: var(--space-24);
  border-bottom: 1px solid var(--color-border-default);
}

.subtitle {
  color: var(--color-text-subtle);
  margin-top: var(--space-12);
}

.main {
  display: flex;
  flex-direction: column;
  gap: var(--space-24);
}

.card {
  padding: var(--space-32);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-medium);
  border: 1px solid var(--color-border-default);
}

.card h2 {
  margin-bottom: var(--space-16);
}

.counter {
  margin: var(--space-20) 0;
}

.hint {
  margin-top: var(--space-16);
  color: var(--color-text-subtle);
}

.component-list {
  margin-top: var(--space-16);
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.component-list li {
  color: var(--color-text-default);
}

.steps-list {
  margin-top: var(--space-16);
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
}

.steps-list li {
  color: var(--color-text-default);
}

code {
  background: var(--color-bg-tertiary);
  padding: var(--space-4) var(--space-8);
  border-radius: var(--radius-small);
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 1.3rem;
  color: var(--color-text-primary);
}

.info-card {
  background: var(--color-bg-accent-subtle);
  border-color: var(--color-border-accent);
}

.footer {
  text-align: center;
  padding-top: var(--space-24);
  border-top: 1px solid var(--color-border-default);
  color: var(--color-text-subtle);
}

.link {
  color: var(--color-text-link);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.link:hover {
  color: var(--color-text-link-hover);
}
</style>
