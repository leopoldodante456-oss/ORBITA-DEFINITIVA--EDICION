# Project Design System

> **Status**: Generated for Orbita Social Network
>
> **For Claude Code**: This design system has been generated and should be used for all UI/UX implementations.

---

## ⚠️ STATUS

**Generated**: Yes
**Last Updated**: 2025-10-25
**Project Type**: Social Network (Facebook-style)

---

## 🎨 Color Palette (OKLCH Format)

**Primary**: `oklch(0.64 0.15 259)` - Vibrant blue
- Usage: CTAs, links, key UI elements
- CSS Variable: `--primary`

**Secondary**: `oklch(0.63 0.18 290)` - Purple accent
- Usage: Secondary actions, highlights, avatars
- CSS Variable: `--secondary`

**Accent**: `oklch(0.72 0.2 210)` - Bright blue accent
- Usage: Interactive accents, badges, focus states
- CSS Variable: `--accent`

**Success (Like)**: `oklch(0.68 0.18 145)` - Green
- Usage: Like button, positive actions
- CSS Variable: `--success`

**Error (Dislike)**: `oklch(0.577 0.245 27)` - Red/Orange
- Usage: Dislike button, negative actions, errors
- CSS Variable: `--error`

**Warning**: `oklch(0.828 0.189 84)` - Yellow
- Usage: Warning states
- CSS Variable: `--warning`

**Neutrals** (50-900 scale):
- 50: `oklch(0.985 0 0)`
- 100: `oklch(0.97 0 0)`
- 200: `oklch(0.922 0 0)`
- 300: `oklch(0.85 0 0)`
- 400: `oklch(0.708 0 0)`
- 500: `oklch(0.556 0 0)`
- 600: `oklch(0.45 0 0)`
- 700: `oklch(0.35 0 0)`
- 800: `oklch(0.25 0 0)`
- 900: `oklch(0.145 0 0)`

---

## 📝 Typography

**Fonts**:
- Heading: Poppins (imported via Google Fonts)
- Body: Inter (imported via Google Fonts)

**Scale**: 
- text-xs → Labels, small text
- text-sm → Secondary text
- text-base → Body text
- text-lg → Large body
- text-xl → H4
- text-2xl → H3
- text-3xl → H2
- text-4xl → Section heads
- text-5xl → H1
- text-6xl → Hero titles

**Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

---

## 📏 Spacing

- Sections: `py-16 md:py-24`
- Containers: `px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto`
- Cards: `p-6 md:p-8`
- Gaps: `gap-6 md:gap-8`

---

## 🧩 Component Patterns

### Buttons
- Primary: `bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 focus:ring-2 focus:ring-primary transition-all duration-300`
- Secondary: `bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-all duration-300`
- Outline: `border-2 border-primary text-primary px-4 py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300`
- Like: `inline-flex items-center gap-2 rounded-full px-4 py-2 bg-success text-white hover:brightness-110 focus:ring-2 focus:ring-success transition-all`
- Dislike: `inline-flex items-center gap-2 rounded-full px-4 py-2 bg-error text-white hover:brightness-110 focus:ring-2 focus:ring-error transition-all`

### Cards
- Default: `bg-card rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300`
- Post Card: `bg-card rounded-xl border border-border p-4 md:p-6 space-y-3`

### Forms
- Input: `w-full px-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all`

### Navigation
- Header: `sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur`
- Navbar: `flex items-center justify-between h-16 bg-background border-b px-4 sm:px-6`
- Sidebar: `w-72 bg-card border-r p-4 space-y-4`

### Social Components
- Avatar: `inline-flex items-center justify-center rounded-full bg-accent text-accent-foreground`
- Badge: `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-secondary text-secondary-foreground`

### Feedback
- Toast Success: `rounded-lg bg-success text-white px-4 py-3 shadow-lg`
- Toast Error: `rounded-lg bg-error text-white px-4 py-3 shadow-lg`
- Tooltip: `rounded-md bg-foreground text-background text-xs px-2 py-1 shadow`

---

## ✨ Animations

- Transitions: `transition-all duration-300`
- Hover: `hover:opacity-90 hover:brightness-110 hover:shadow-xl`
- Focus: `focus:ring-2 focus:ring-primary`
- Active: `active:scale-95`

---

## 🛠️ CSS Variables for globals.css

### :root (lines 46-79)
```css
:root {
  --radius: 0.75rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.64 0.15 259);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.63 0.18 290);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.922 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.72 0.2 210);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27);
  --border: oklch(0.85 0 0);
  --input: oklch(0.85 0 0);
  --ring: oklch(0.64 0.15 259);
  --success: oklch(0.68 0.18 145);
  --error: oklch(0.577 0.245 27);
  --warning: oklch(0.828 0.189 84);
  --chart-1: oklch(0.64 0.15 259);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.55 0.12 100);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.64 0.15 259);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.64 0.15 259);
}
```

### .dark (lines 81-113)
```css
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.76 0.15 259);
  --primary-foreground: oklch(0.145 0 0);
  --secondary: oklch(0.72 0.18 290);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.78 0.2 210);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.76 0.15 259);
  --success: oklch(0.7 0.18 145);
  --error: oklch(0.704 0.191 22.216);
  --warning: oklch(0.85 0.189 84);
  --chart-1: oklch(0.76 0.15 259);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.6 0.12 100);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.76 0.15 259);
  --sidebar-primary-foreground: oklch(0.145 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.76 0.15 259);
}
```

---

## 📖 Usage

1. Reference this file before creating UI
2. Use component patterns for consistency
3. Follow color palette (never arbitrary colors)
4. Use `bg-primary`, `text-success`, etc. for semantic colors
5. Update globals.css when colors change

---

*Last generated: 2025-10-25*
