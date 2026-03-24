<template>
  <div class="app">
    <header class="page-header">
      <h1 class="cc-heading-large-bold">Guest Signup Wall Modals</h1>
      <p class="cc-text-large page-subtitle">Modernized modals — scroll horizontally to browse all {{ modals.length }} modals</p>
    </header>

    <div class="scroll-track">
      <div class="scroll-container">
        <div
          v-for="(modal, index) in modals"
          :key="modal.id"
          class="modal-card"
        >
          <span class="modal-index cc-text-small">{{ index + 1 }} / {{ modals.length }}</span>
          <span class="modal-trigger cc-text-small">{{ modal.trigger }}</span>

          <div class="modal-illustration">
            <img
              :src="modal.image"
              :alt="modal.title"
              class="modal-image"
            />
          </div>

          <div class="modal-body">
            <h2 class="cc-heading-small modal-title">{{ modal.title }}</h2>
            <p class="cc-paragraph-medium modal-subtitle">{{ modal.subtitle }}</p>

            <ul v-if="modal.bullets" class="modal-bullets">
              <li
                v-for="bullet in modal.bullets"
                :key="bullet"
                class="cc-text-medium"
              >
                {{ bullet }}
              </li>
            </ul>
          </div>

          <div class="modal-actions">
            <CcButton variant="primary" size="large" :full-width="true">
              Sign Up
            </CcButton>
            <CcButton variant="ghost" size="medium" :full-width="true" class="modal-dismiss">
              Not Now
            </CcButton>
          </div>

          <p class="modal-login cc-text-small">
            Already have an account? <a href="#" class="login-link">Log In</a>
          </p>
        </div>
      </div>
    </div>

    <footer class="page-footer">
      <p class="cc-text-small page-footer-text">
        {{ modals.length }} modals · Based on web repo audit · Design reference:
        <a href="https://www.figma.com/design/sabFK0eMsND2IVWvK0ExoE/Modals?node-id=5036-11174" target="_blank" class="footer-link">
          PFO Feature Limit Modals
        </a>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { CcButton } from '@chesscom/design-system'

const IMG = 'https://www.chess.com/bundles/web/images'

interface Modal {
  id: string
  title: string
  subtitle: string
  image: string
  trigger: string
  bullets?: string[]
}

const modals: Modal[] = [
  {
    id: 'guest-generic',
    title: 'Play, Learn, and Connect',
    subtitle: 'Join millions of chess players worldwide. Sign up to unlock the full Chess.com experience.',
    image: `${IMG}/color-icons/pawn-solo.svg`,
    trigger: 'Generic guest modal — 15+ trigger points',
  },
  {
    id: 'puzzles',
    title: 'Keep Solving Puzzles',
    subtitle: '4,000K+ puzzles waiting for you. Sign up to track your progress and solve unlimited puzzles every day.',
    image: `${IMG}/color-icons/book-stack-pawn.svg`,
    trigger: 'Puzzle limit reached (guest)',
  },
  {
    id: 'lessons',
    title: 'Save Your Progress',
    subtitle: 'Improve faster with access to 1,500+ interactive lessons created by chess masters.',
    image: `${IMG}/color-icons/lessons.svg`,
    trigger: 'Guest opens Lessons',
  },
  {
    id: 'game-analysis',
    title: 'Analyze Your Games',
    subtitle: 'Learn from every game with full analysis. See your mistakes, find better moves, and improve faster.',
    image: `${IMG}/color-icons/explorer.svg`,
    trigger: 'Guest clicks Game Review',
  },
  {
    id: 'stats',
    title: 'Track Your Rating',
    subtitle: 'Get your own rating, save your games, and track your improvement over time.',
    image: `${IMG}/color-icons/cup.svg`,
    trigger: 'Guest clicks Stats / Awards in nav',
  },
  {
    id: 'explorer',
    title: 'Explore Full Openings',
    subtitle: 'See moves played by masters and explore the complete opening database.',
    image: `${IMG}/color-icons/explorer.svg`,
    trigger: 'First-time Explorer visit',
  },
  {
    id: 'play-computer',
    title: 'Play Chess vs the Computer',
    subtitle: 'Challenge a bot to an online chess game. Choose from beginner to master difficulty.',
    image: `${IMG}/color-icons/device-bot.svg`,
    trigger: 'First-time Play Computer visit',
    bullets: [
      'Choose from many difficulty levels',
      'Play different bot personalities',
      'Analyze your games after',
    ],
  },
  {
    id: 'play-coach',
    title: 'Play and Learn with Coach',
    subtitle: 'Get real-time guidance as you play. Your virtual coach helps you learn from every move.',
    image: `${IMG}/coach/celebrities-with-glow.png`,
    trigger: 'Guest opens Coach mode',
    bullets: [
      'Learn as you play',
      'Get helpful hints and takebacks',
      'Practice and learn how to win',
    ],
  },
  {
    id: 'tournaments',
    title: 'Join Chess Tournaments',
    subtitle: 'Compete in online tournaments and arenas. Test your skills against players from around the world.',
    image: `${IMG}/color-icons/tournaments.svg`,
    trigger: 'First-time Tournaments visit',
  },
  {
    id: 'clubs',
    title: 'Join a Chess Club',
    subtitle: 'Connect with players who share your interests. Join matches, discussions, and club events.',
    image: `${IMG}/color-icons/clubs.svg`,
    trigger: 'First-time Clubs visit',
  },
  {
    id: 'game-over',
    title: 'Great Game! Save Your Progress',
    subtitle: 'Sign up to review this game, track your rating, and keep playing with your history saved.',
    image: `${IMG}/color-icons/library.svg`,
    trigger: 'Game over (guest) — Play Online & Bots',
  },
  {
    id: 'puzzle-rush',
    title: 'Play Puzzle Rush',
    subtitle: 'Race the clock and solve as many puzzles as you can. Three strikes and you\'re out!',
    image: `${IMG}/color-icons/board-vision-coordinate.svg`,
    trigger: 'Guest opens Puzzle Rush',
  },
  {
    id: 'puzzle-battle',
    title: 'Play Puzzle Battles',
    subtitle: 'Challenge another player in a puzzle-solving race. Sign up to compete and track your wins.',
    image: `${IMG}/color-icons/board-vision-coordinate.svg`,
    trigger: 'Guest opens Puzzle Battle',
  },
  {
    id: 'quick-analysis',
    title: 'Review Your Game',
    subtitle: 'Create an account to unlock game analysis. See where you went right, wrong, and how to improve.',
    image: `${IMG}/color-icons/explorer.svg`,
    trigger: 'Guest clicks Quick Analysis',
  },
]
</script>

<style>
html {
  box-sizing: border-box;
  font-size: 62.5%;
}

*, *::before, *::after {
  box-sizing: inherit;
}

body {
  background-color: var(--color-bg-primary);
  color: var(--color-text-default);
  font-family: var(--font-family-system);
  margin: 0;
}

#app {
  min-height: 100vh;
}

h1, h2, h3, h4, h5, h6, p {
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
</style>

<style scoped>
.app {
  padding: var(--space-32) 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-24);
  overflow: hidden;
}

.page-header {
  text-align: center;
  padding: 0 var(--space-24);
}

.page-subtitle {
  color: var(--color-text-subtle);
  margin-top: var(--space-8);
}

/* Horizontal scroll */
.scroll-track {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: var(--color-border-accent) transparent;
  padding: var(--space-8) 0 var(--space-24);
}

.scroll-track::-webkit-scrollbar {
  height: 6px;
}

.scroll-track::-webkit-scrollbar-track {
  background: transparent;
}

.scroll-track::-webkit-scrollbar-thumb {
  background: var(--color-border-accent);
  border-radius: 3px;
}

.scroll-container {
  display: flex;
  gap: 8rem;
  padding: 0 var(--space-24);
  width: max-content;
}

/* Individual modal card */
.modal-card {
  scroll-snap-align: center;
  width: 340px;
  min-width: 340px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-10);
  border: 1px solid var(--color-border-default);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-24);
  gap: var(--space-16);
  position: relative;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.modal-card:hover {
  border-color: var(--color-border-accent);
  box-shadow: 0 0.4rem 2.4rem rgba(0, 0, 0, 0.3);
}

.modal-index {
  position: absolute;
  top: var(--space-12);
  left: var(--space-16);
  color: var(--color-text-subtle);
  font-variant-numeric: tabular-nums;
}

.modal-trigger {
  position: absolute;
  top: var(--space-12);
  right: var(--space-16);
  color: var(--color-text-accent);
  max-width: 200px;
  text-align: right;
  line-height: 1.3;
}

/* Illustration */
.modal-illustration {
  width: 100%;
  height: 16rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-5);
  margin-top: var(--space-24);
  overflow: hidden;
}

.modal-image {
  max-width: 120px;
  max-height: 120px;
  object-fit: contain;
}

/* Body */
.modal-body {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  flex: 1;
}

.modal-title {
  color: var(--color-text-default);
}

.modal-subtitle {
  color: var(--color-text-subtle);
  line-height: 1.5;
}

.modal-bullets {
  text-align: left;
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  margin-top: var(--space-4);
}

.modal-bullets li {
  color: var(--color-text-subtle);
  padding-left: var(--space-20);
  position: relative;
}

.modal-bullets li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--color-text-positive);
  font-weight: 700;
}

/* Actions */
.modal-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.modal-dismiss {
  opacity: 0.6;
}

.modal-login {
  color: var(--color-text-subtle);
}

.login-link {
  color: var(--color-text-link);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.login-link:hover {
  color: var(--color-text-link-hover);
}

/* Footer */
.page-footer {
  text-align: center;
  padding: var(--space-16) var(--space-24) 0;
  border-top: 1px solid var(--color-border-default);
}

.page-footer-text {
  color: var(--color-text-subtle);
}

.footer-link {
  color: var(--color-text-link);
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
