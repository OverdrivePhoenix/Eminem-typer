# Product Requirements Document: "FlowType"

## 1. Overview & Objective
**Objective:** Build a web-based application that teaches touch typing and tests typing speed (WPM).
**Vision:** To make typing practice feel less like a chore and more like a satisfying, rhythm-based game. The platform must be hyper-responsive, visually minimalist, and deeply interactive.

## 2. Target Audience
- **Beginners:** Guided hand-placement and muscle-memory training.
- **Power Users & Developers:** Benchmark WPM/accuracy with advanced sets (punctuation, code).

## 3. Core Features (MVP)
### A. The Typing Engine
- **Live Caret Animation:** Smooth gliding cursor with easing.
- **Instant Feedback:** Color shifts for correct/incorrect strokes.
- **Dynamic Word Generation:** Top 1,000 common words + toggles for punctuation/numbers.
- **Real-Time Metrics:** Live WPM and Accuracy updates.

### B. Learning Modules
- **Guided Hand Placement:** Interactive virtual keyboard with finger highlighting.
- **Progressive Lessons:** Home row (ASDF JKL;) scaling to full paragraphs.
- **Problem-Key Focus:** Custom micro-lessons based on missed keys.

### C. Analytics & User Dashboard
- **Session History:** WPM/Accuracy graphs.
- **Heatmap:** Visual keyboard showing speed/accuracy per key.

## 4. UI/UX Design Guidelines
- **Typography:** Monospace fonts only (JetBrains Mono, Fira Code).
- **Color Palette:** Dark mode by default. Deep backgrounds, high-contrast neon accents.
- **Interactivity:** Soft mechanical sound effects (toggleable). Focus mode (menus fade out during typing).
- **Layout:** Extreme minimalism. Typing area centered.

## 5. Technical Stack (Preferred)
- **Frontend:** Vanilla JS for zero-latency.
- **Styling:** Tailwind CSS + Native CSS transitions.

## 6. Future Roadmap
- Multiplayer "Races" (WebSockets).
- Code-Typing Mode (JS, HTML, Python snippets).
- Custom Themes.