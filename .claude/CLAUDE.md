# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server at localhost:3000
npm run build      # Production build
npm run preview    # Preview production build
npm run lint       # Type-check with tsc --noEmit (no test runner configured)
npm run clean      # Remove dist/
```

**Environment:** Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY`.

## Architecture

This is a single-page React + TypeScript app (Vite) styled with Tailwind CSS v4 and animated with `motion/react`. It simulates a macOS-style desktop with terminal windows as a personal portfolio.

### Window Management

`Terminal.tsx` is the central orchestrator. It owns the `WindowState[]` array and passes handlers down to children. All open/close/minimize/maximize/focus logic lives here. The `WindowState` type is defined and exported from `Dock.tsx`.

Four windows are pre-configured at startup:
- `main` — interactive terminal prompt (rendered by `MainTerminalContent`)
- `sobre`, `tecnologias`, `projetos` — content windows (rendered inline in `Terminal.tsx` using `react-markdown`)

### Window Rendering

`TerminalWindow.tsx` wraps every window. It uses `motion.div` for enter/exit animations and handles maximize by toggling between fixed-positioned full-screen and a centered, offset position. The centering offset is computed per-window index in `Terminal.tsx` and passed as `offsetX`/`offsetY` props.

### Main Terminal Flow

`MainTerminalContent.tsx` drives a scripted interaction:
1. Typewriter effect renders a greeting prompt
2. User presses `S`/`Enter` to confirm or `N`/`Escape` to decline
3. A menu (`Sobre Mim`, `Tecnologias`, `Projetos`) appears; navigate with arrow keys and Enter, or click
4. Selecting an option calls `onNavigate(windowId)` which opens the corresponding window in `Terminal.tsx`

Keyboard events are captured globally (`window.addEventListener`) and guarded by the `isActive` prop to avoid conflicts between windows.

### Content

All markdown content for the three content windows is stored as template literals in `src/data/content.ts`. Editing portfolio text happens entirely in that file.

### Dock

`Dock.tsx` renders a macOS-style dock at the bottom. It reflects `WindowState` to show open indicators and handles click behavior (open, unminimize, or minimize if already focused). Icons are mapped by window `id` using `lucide-react`.

### Styling

Tailwind CSS v4 is integrated via `@tailwindcss/vite` (no `tailwind.config.js` needed). The primary color is `#33ff00` (terminal green) on `#1e1e1e` backgrounds. Maximize animations and window transitions are handled entirely through `motion` props on `TerminalWindow`, not CSS classes.
