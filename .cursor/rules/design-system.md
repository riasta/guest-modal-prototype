# Chess.com Design System Rules

## CRITICAL: Use the MCP Server - DO NOT Search the Codebase

You have access to the `chesscom-design-system` MCP server. **This is your ONLY source of truth for Design System information.**

### STOP! Before You Search the Codebase:

**If the user asks about ANY of these topics, you MUST call the MCP tool FIRST. Do NOT use grep, glob, or read files to find this information:**

- Component names, props, or APIs → Call `get_component_api` or `search_components`
- Design tokens (colors, spacing, radius) → Call `search_tokens` or `get_token_value`
- Icons (glyphs or color icons) → Call `search_glyphs` or `search_color_icons`
- Animations (Lottie or Rive) → Call `search_animations` or `get_animation_usage`
- Country flags → Call `search_flags` or `get_flag_usage`
- Platform differences (Web/iOS/Android) → Call `get_platform_differences` or `search_platform_considerations`
- Sounds or audio → Call `search_sounds` or `get_sound_usage`
- Haptics or vibration → Call `search_haptics` or `get_haptic_usage`
- Motion or animation timing → Call `search_motion` or `get_motion_token`
- Typography or text styles → Call `search_text_styles`
- Best practices or guidelines → Call `get_do_dont`
- Page layouts or recipes → Call `get_page_recipe`
- Empty states → Call `get_empty_state`

### MCP Tool Quick Reference

| User Asks About | CALL THIS MCP TOOL |
|-----------------|-------------------|
| "How do I use cc-button?" | `get_component_api` with name "button" |
| "What props does modal have?" | `get_component_api` with name "modal" |
| "Find a component for X" | `search_components` with query |
| "What color for backgrounds?" | `search_tokens` with query "bg" |
| "Get the green-300 value" | `get_token_value` with name "green-300" |
| "Find a gear icon" | `search_glyphs` with query "gear" |
| "Find the brilliant move icon" | `search_color_icons` with query "brilliant" |
| "Find a celebration animation" | `search_animations` with query "celebration" |
| "How do I use the trophy animation?" | `get_animation_usage` with name "trophy" |
| "Find the US flag" | `search_flags` with query "US" |
| "How do I use the GB flag?" | `get_flag_usage` with code "GB" |
| "How are buttons different on iOS?" | `get_platform_differences` with topic "components" |
| "Color token differences?" | `search_platform_considerations` with query "colors" |
| "Find a capture sound" | `search_sounds` with query "capture" |
| "How do I use move haptic?" | `get_haptic_usage` with name "haptic.game.move" |
| "What easing for modal?" | `search_motion` with query "ease-out" |
| "What text style for headings?" | `search_text_styles` with query "heading" |
| "Button best practices" | `get_do_dont` with component "button" |
| "Build a settings page" | `get_page_recipe` with recipe "settings" |
| "Empty state for no results" | `get_empty_state` with type "no-results" |

### Important Guidelines

- **Check the MCP first** before searching the codebase for component APIs or props
- **Don't guess** component names, props, or token values - verify with the MCP
- **Don't hardcode** colors, spacing, font-sizes, or other values - use semantic tokens and utility classes
  - ❌ Never: `color: #FFFFFF`, `padding: 16px`, `font-size: 14px`
  - ✅ Always: `color: var(--color-text-default)`, `padding: var(--space-16)`, `class="cc-text-medium"`
- **Don't create custom components** when Design System components exist

### Cross-Platform Support

The MCP provides code for all platforms:
- **Web**: Vue.js components (`cc-button`, `cc-modal`, etc.)
- **iOS**: SwiftUI (`ChessButton`, `HeroModal`, etc.)
- **Android**: Jetpack Compose (`ChessButton()`, `HeroDialog()`, etc.)

**Always call the MCP for cross-platform implementations.**

---

## Semantic Tokens (REQUIRED)

**ALWAYS use semantic tokens instead of hardcoded values.** Query the MCP with `search_tokens` to find the correct token.

### Spacing (Padding, Margin, Gap)

NEVER hardcode spacing values like `8.dp`, `16px`, or `8.0`. ALWAYS use semantic spacing tokens.

**IMPORTANT:** Query the MCP with `search_tokens` and query "space-8" to get the exact token for your platform.

```vue
<!-- ❌ BAD -->
<div style="padding: 16px; margin: 8px; gap: 12px;">

<!-- ✅ GOOD (Web) -->
<div style="padding: var(--space-16); margin: var(--space-8); gap: var(--space-12);">
```

```kotlin
// ❌ BAD (Android)
Arrangement.spacedBy(8.dp)
Modifier.padding(16.dp)

// ✅ GOOD (Android)
Arrangement.spacedBy(Spacing.space8)
Modifier.padding(Spacing.space16)
```

```swift
// ❌ BAD (iOS)
.padding(16)
VStack(spacing: 8)

// ✅ GOOD (iOS)
.padding(.chessSpace16)
VStack(spacing: .chessSpace8)
```

| Platform | Token Pattern | Available Tokens |
|----------|---------------|------------------|
| Web | `var(--space-{n})` | `--space-1`, `--space-2`, `--space-4`, `--space-8`, `--space-12`, `--space-16`, `--space-24`, `--space-32`, `--space-40`, `--space-80` |
| iOS | `.chessSpace{n}` | `.chessSpace1`, `.chessSpace2`, `.chessSpace4`, `.chessSpace8`, `.chessSpace12`, `.chessSpace16`, `.chessSpace24`, `.chessSpace32`, `.chessSpace40`, `.chessSpace80` |
| Android | `Spacing.space{n}` | `Spacing.space1`, `Spacing.space2`, `Spacing.space4`, `Spacing.space8`, `Spacing.space12`, `Spacing.space16`, `Spacing.space24`, `Spacing.space32`, `Spacing.space40`, `Spacing.space80` |

### Colors

NEVER hardcode color values. Use semantic color tokens:

```vue
<!-- ❌ BAD -->
<div style="background: #312e2b; color: #ffffff;">

<!-- ✅ GOOD (Web) -->
<div style="background: var(--color-bg-surface); color: var(--color-text-inverse);">
```

| Platform | Token Pattern | Examples |
|----------|---------------|----------|
| Web | `var(--color-{name})` | `var(--color-bg-surface)`, `var(--color-text-default)`, `var(--color-green-300)` |
| iOS | `Color.{name}` | `Color.bgSurface`, `Color.textDefault`, `Color.green300` |
| Android | `ChessColors.{name}` | `ChessColors.bgSurface`, `ChessColors.textDefault`, `ChessColors.green300` |

**Common semantic color tokens:**
- **Backgrounds:** `bg-surface`, `bg-secondary`, `bg-tertiary`, `bg-subtle`, `bg-success`, `bg-danger`
- **Text:** `text-default`, `text-boldest`, `text-subtle`, `text-inverse`, `text-link`, `text-brand`

### Border Radius

NEVER hardcode border radius. Use semantic tokens:

```vue
<!-- ❌ BAD -->
<div style="border-radius: 5px;">

<!-- ✅ GOOD (Web) -->
<div style="border-radius: var(--radius-5);">
```

| Platform | Token Pattern | Available Sizes |
|----------|---------------|-----------------|
| Web | `var(--radius-{n})` | `--radius-2`, `--radius-3`, `--radius-5`, `--radius-10`, `--radius-20` |
| iOS | `.chessRadius{n}` | `.chessRadius2`, `.chessRadius3`, `.chessRadius5`, `.chessRadius10`, `.chessRadius20` |
| Android | `Radius.size{n}` | `Radius.size2`, `Radius.size3`, `Radius.size5`, `Radius.size10`, `Radius.size20` |

### Icon Sizes

NEVER hardcode icon dimensions. Use semantic tokens or component props:

| Platform | Token Pattern | Available Sizes |
|----------|---------------|-----------------|
| Web | `size` prop on `cc-icon` | `small`, `medium`, `large` |
| iOS | `.chessIcon{n}` | `.chessIcon12`, `.chessIcon16`, `.chessIcon20`, `.chessIcon24`, `.chessIcon32`, `.chessIcon40`, `.chessIcon48`, `.chessIcon56`, `.chessIcon64` |
| Android | `IconSize.icon{n}` | `IconSize.icon12`, `IconSize.icon16`, `IconSize.icon20`, `IconSize.icon24`, `IconSize.icon32`, `IconSize.icon40`, `IconSize.icon48`, `IconSize.icon56`, `IconSize.icon64` |

### Avatar Sizes

NEVER hardcode avatar dimensions. Use semantic tokens or component props:

| Platform | Token Pattern | Available Sizes |
|----------|---------------|-----------------|
| Web | `size` prop on `cc-avatar` | `xs`, `small`, `medium`, `large`, `xl` |
| iOS | `.chessAvatar{n}` | `.chessAvatar24`, `.chessAvatar32`, `.chessAvatar40`, `.chessAvatar48`, `.chessAvatar64`, `.chessAvatar80`, `.chessAvatar96`, `.chessAvatar160` |
| Android | `Avatar.size{n}` | `Avatar.size24`, `Avatar.size32`, `Avatar.size40`, `Avatar.size48`, `Avatar.size64`, `Avatar.size80`, `Avatar.size96`, `Avatar.size160` |

### Typography (Text Styles)

**CRITICAL:** NEVER hardcode font-sizes, line-heights, or font-weights. ALWAYS use typography utility classes.

**IMPORTANT:** Query the MCP with `search_text_styles` to find the correct text style for your use case.

```vue
<!-- ❌ BAD (Web) -->
<h1 style="font-size: 36px; font-weight: 700;">Title</h1>
<p style="font-size: 14px; line-height: 20px;">Body text</p>

<!-- ✅ GOOD (Web) -->
<h1 class="cc-heading-large-bold">Title</h1>
<p class="cc-paragraph-medium">Body text</p>
```

```swift
// ❌ BAD (iOS)
Text("Title")
  .font(.system(size: 36, weight: .bold))

// ✅ GOOD (iOS)
Text("Title")
  .font(.chessSansHeadingLargeBold)
```

```kotlin
// ❌ BAD (Android)
Text(
  text = "Title",
  fontSize = 36.sp,
  fontWeight = FontWeight.Bold
)

// ✅ GOOD (Android)
Text(
  text = "Title",
  style = Typography.chessSansHeadingLargeBold
)
```

#### Web Typography Classes

**Headings** (Use for h1, h2, h3, etc. - uses Chess Sans font):
- `cc-heading-x-large-bold` (42px, 800 weight) / `cc-heading-x-large` (42px, 700 weight)
- `cc-heading-large-bold` (36px, 800 weight) / `cc-heading-large` (36px, 700 weight)
- `cc-heading-medium-bold` (31px, 800 weight) / `cc-heading-medium` (31px, 700 weight)
- `cc-heading-small-bold` (28px, 800 weight) / `cc-heading-small` (28px, 700 weight)
- `cc-heading-x-small-bold` (22px, 800 weight) / `cc-heading-x-small` (22px, 700 weight)
- `cc-heading-xx-small-bold` (17px, 800 weight) / `cc-heading-xx-small` (17px, 700 weight)
- `cc-heading-xxx-small-bold` (14px, 800 weight) / `cc-heading-xxx-small` (14px, 700 weight)

**UI Text** (Use for buttons, labels, short text):
- `cc-text-x-large-bold` (18px, 600 weight) / `cc-text-x-large` (18px, 400 weight)
- `cc-text-large-bold` (16px, 600 weight) / `cc-text-large` (16px, 400 weight)
- `cc-text-medium-bold` (14px, 600 weight) / `cc-text-medium` (14px, 400 weight)
- `cc-text-small-bold` (12px, 600 weight) / `cc-text-small` (12px, 400 weight)
- `cc-text-x-small-bold` (10px, 600 weight) / `cc-text-x-small` (10px, 400 weight)

**Paragraphs** (Use for multi-line text with better line-height for readability):
- `cc-paragraph-x-large-bold` (18px, 600 weight) / `cc-paragraph-x-large` (18px, 400 weight)
- `cc-paragraph-large-bold` (16px, 600 weight) / `cc-paragraph-large` (16px, 400 weight)
- `cc-paragraph-medium-bold` (14px, 600 weight) / `cc-paragraph-medium` (14px, 400 weight)

**Labels** (Use for small uppercase text with letter-spacing):
- `cc-heading-label` (12px, 600 weight, uppercase)
- `cc-text-label` (12px, 600 weight, uppercase)

#### When to Use Each Category

- **Headings** (`cc-heading-*`): Page titles, section headers, card titles
- **UI Text** (`cc-text-*`): Buttons, tabs, badges, short UI labels, single-line text
- **Paragraphs** (`cc-paragraph-*`): Body copy, descriptions, multi-line content
- **Labels** (`cc-*-label`): Form labels, navigation items, metadata

#### iOS & Android Typography

For iOS and Android, query the MCP with `search_text_styles` to find the equivalent text styles.

**iOS** (SwiftUI Font extensions):
- **Headings**: `.font(.chessSansHeadingLargeBold)`, `.font(.chessSansHeadingLarge)`, `.font(.chessSansHeadingMediumBold)`, etc.
- **Body Text**: `.font(.chessLargeBold)`, `.font(.chessLarge)`, `.font(.chessMediumBold)`, `.font(.chessMedium)`, etc.
- **Speech**: `.font(.chessSpeech)`, `.font(.chessSpeechBold)`

**Android** (Jetpack Compose TextStyle):
- **Headings**: `Typography.chessSansHeadingLargeBold`, `Typography.chessSansHeadingLarge`, `Typography.chessSansHeadingMediumBold`, etc.
- **Body Text**: `Typography.largeBold`, `Typography.large`, `Typography.mediumBold`, `Typography.medium`, etc.
- **Paragraphs**: `Typography.paragraphLargeBold`, `Typography.paragraphLarge`, `Typography.paragraphMediumBold`, etc.
- **Speech**: `Typography.speech`, `Typography.speechBold`

**Usage Examples:**

```swift
// iOS - Heading
Text("Welcome")
  .font(.chessSansHeadingLargeBold)

// iOS - Body Text
Text("Description")
  .font(.chessMedium)
```

```kotlin
// Android - Heading
Text(
  text = "Welcome",
  style = Typography.chessSansHeadingLargeBold
)

// Android - Body Text
Text(
  text = "Description",
  style = Typography.medium
)
```

### Border Widths

NEVER hardcode border widths. Use semantic tokens:

| Platform | Token Pattern | Available Sizes |
|----------|---------------|-----------------|
| Web | `var(--border-{n})` | (check MCP for exact tokens) |
| iOS | `.chessBorder{n}` | `.chessBorder1`, `.chessBorder2`, `.chessBorder3`, `.chessBorder5` |
| Android | `Border.size{n}` | `Border.size1`, `Border.size2`, `Border.size3`, `Border.size5` |

### Motion / Animation

NEVER hardcode animation durations or easings. Use motion tokens from the MCP:

```css
/* ❌ BAD */
transition: all 0.3s ease-in-out;

/* ✅ GOOD (Web) */
transition: all var(--motion-standard) var(--motion-ease-out-gentle);
```

**IMPORTANT**: Query the MCP with `search_motion` to find easing curves, durations, and distance tokens. Available categories:
- **Easing**: `linear`, `ease-in-*`, `ease-out-*`, `ease-in-out-*` (11 curves)
- **Duration**: `instant` (0ms), `snappy` (50ms), `fast` (150ms), `standard` (200ms), `steady` (300ms), `slow` (400ms), `crawl` (800ms)
- **Distance**: `p10` (10%), `p25` (25%), `p50` (50%), `p75` (75%), `p100` (100%)

| Platform | Easing | Duration | Example |
|----------|--------|----------|---------|
| Web | `var(--motion-ease-out-gentle)` | `var(--motion-standard)` | `transition: transform var(--motion-standard) var(--motion-ease-out-gentle);` |
| iOS | `Animation.chessEaseOutGentle(duration:)` | `ChessDuration.standard` | `.animation(.chessEaseOutGentle(duration: .standard))` |
| Android | `Easing.EaseOutGentle` | `Duration.Standard` | `tween(durationMillis = Duration.Standard, easing = Easing.EaseOutGentle)` |

---

### Animations (Lottie & Rive)

NEVER hardcode animation file paths. ALWAYS use the MCP to get platform-specific paths for Lottie and Rive animations.

**IMPORTANT**: Use `search_animations` to find animations by name or category (Celebrations, Bonuses, Streaks, etc.). Use `get_animation_usage` to get the exact file path for your platform.

```vue
<!-- ❌ BAD (Web) -->
<script setup>
import animation from '@/some/path/trophy.json'
</script>

<!-- ✅ GOOD (Web) - Query MCP first -->
<!-- MCP returns: animations/lottie/celebration-trophy.json -->
<script setup>
import animationData from '@/animations/lottie/celebration-trophy.json'
import { useLottie } from '@/composables/useLottie'

const { play } = useLottie(animationData)
</script>
```

```swift
// ❌ BAD (iOS)
let animation = LottieAnimation.named("some_animation")

// ✅ GOOD (iOS) - Query MCP first
// MCP returns: celebration-trophy
let animation = LottieAnimation.named("celebration-trophy")
let animationView = LottieAnimationView(animation: animation)
animationView.play()
```

```kotlin
// ❌ BAD (Android)
val composition by rememberLottieComposition(
    LottieCompositionSpec.Asset("animations/trophy.json")
)

// ✅ GOOD (Android) - Query MCP first
// MCP returns: lottie/celebration_trophy.json
val composition by rememberLottieComposition(
    LottieCompositionSpec.Asset("lottie/celebration_trophy.json")
)
LottieAnimation(composition = composition)
```

**Animation Types**:
- **Lottie** (66 total): JSON format, one-shot celebrations, rewards, simple loops
- **Rive** (17 total): Binary format with state machines, interactive progress trackers

**Categories**: Celebrations, Bonuses, Learn Path, Limits, Upgrade, Membership, Tutorial, Year in Chess, Streaks, Login Screen, Daily Goal

---

### Country Flags

NEVER hardcode flag file paths or country codes. ALWAYS use the MCP to find flags by country name or ISO code.

**IMPORTANT**: Use `search_flags` to search by country name, code, or alias (e.g., "UK", "Britain" → GB). Use `get_flag_usage` with the ISO code to get platform-specific implementation.

```vue
<!-- ❌ BAD (Web) -->
<img src="/images/flags/us.svg" alt="Flag" />

<!-- ✅ GOOD (Web) - Query MCP first -->
<!-- MCP returns code: US -->
<img :src="`/images/flags/${code.toLowerCase()}.svg`" :alt="countryName" />
```

```swift
// ❌ BAD (iOS)
Image("flag_us")

// ✅ GOOD (iOS) - Query MCP first
// MCP returns code: US
Image("flag_\(code.lowercased())")
    .resizable()
    .frame(width: 24, height: 24)
```

```kotlin
// ❌ BAD (Android)
Image(painter = painterResource(R.drawable.flag_us), ...)

// ✅ GOOD (Android) - Query MCP first
// MCP returns code: US
val flagResource = resources.getIdentifier(
    "flag_${code.lowercase()}",
    "drawable",
    packageName
)
Image(painter = painterResource(flagResource), ...)
```

**Total**: 249 flags (246 countries + 4 special: _fide, _chesscom, _earth, _rainbow)

**Search Aliases**: The MCP accepts full names ("United Kingdom"), ISO codes ("GB"), and aliases ("UK", "Britain", "England").

**Case Sensitivity**:
- Web: Lowercase filenames (`us.svg`)
- iOS: Lowercase in assets (`flag_us.svg`)
- Android: Lowercase resource names (`flag_us`)

---

### Cross-Platform Implementation

NEVER guess platform differences. ALWAYS use the MCP to get framework-specific patterns.

**IMPORTANT**: Use `get_platform_differences` with a topic (components, colors, typography, icons, spacing, etc.) to see side-by-side implementation patterns. Use `search_platform_considerations` to search by keyword.

```vue
<!-- ❌ BAD - Assuming component names -->
<template>
  <Button @click="submit">Save</Button>
</template>

<!-- ✅ GOOD - Query MCP for cross-platform component names -->
<!-- MCP returns: cc-button (Web), ChessButton (iOS), ChessButton() (Android) -->
<template>
  <cc-button @click="submit">Save</cc-button>
</template>
```

**Common Platform Differences**:

| Topic | Web (Vue) | iOS (SwiftUI) | Android (Compose) |
|-------|-----------|---------------|-------------------|
| Button | `<cc-button>` | `ChessButton` | `ChessButton()` |
| Colors | `var(--color-green-500)` | `Color.green500` | `ChessColors.green500` |
| Spacing | `var(--space-16)` | `.chessSpace16` | `Spacing.space16` |
| Icons | `<cc-icon name="gear">` | `Image(.Glyphs.gear)` | `Icon(R.drawable.glyph_gear)` |
| Text Styles | `.cc-heading-large` | `.font(.chessSansHeadingLarge)` | `style = Typography.chessSansHeadingLarge` |

**Naming Conventions**:
- **Web**: kebab-case (`cc-button`, `--color-bg-primary`)
- **iOS**: PascalCase for types, camelCase for properties (`ChessButton`, `.bgPrimary`)
- **Android**: PascalCase for types, camelCase for properties (`ChessButton`, `ChessColors.bgPrimary`)

**When to Query**:
- Converting a feature from one platform to another
- Unsure of the component/token name on a specific platform
- Need to understand framework-specific idioms (State management, layout systems, etc.)

---

### Sounds & Audio

NEVER hardcode sound file URLs. ALWAYS use the MCP to get CDN URLs for game sounds, notifications, and audio effects.

**IMPORTANT**: Use `search_sounds` to find sounds by name, description, or category. Use `get_sound_usage` to get CDN URLs for all formats (MP3, OGG, WAV).

**Total**: 58 sounds across 10 categories (Game Actions, Game Events, Notifications, Timer, Results, Opponent, etc.)

**Categories**: Game Actions (9), Game Events (7), Game Mechanics (4), Notifications (2), Timer (4), Results (5), Opponent (3), Special Effects (1), Board Images (5), Bughouse Voice (24)

---

### Haptic Feedback

NEVER hardcode haptic event names. ALWAYS use the MCP to get platform-specific haptic implementations for iOS and Android.

**IMPORTANT**: Use `search_haptics` to find haptics by name, description, or use case. Use `get_haptic_usage` to get iOS (CoreHaptics) and Android implementations.

**Total**: 38 haptics across 6 categories (Feedback, Game, Puzzles, UI, Navigation, Game Review)

**Platform Note**: iOS and Android implementations are NOT YET fully consistent. The MCP shows which platform supports each haptic.

---

### When in Doubt

If you're unsure which token or class to use, **query the MCP**:
- `search_tokens` with "spacing" → find spacing tokens
- `search_tokens` with "radius" → find border radius tokens
- `search_tokens` with "motion" → find animation tokens
- `search_tokens` with "bg" or "text" → find color tokens
- `search_text_styles` with "heading" or "paragraph" → find typography classes
