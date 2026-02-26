# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  # TaskSpark

  Smart To-Do List web app that breaks vague goals into actionable steps, plans them, and tracks completion.

  ## Features

  - Enter a high-level goal and choose a mode (Lazy / Balanced / Thorough).
  - Deterministic breakdown engine generates steps with titles, time estimates, priorities, and suggested order.
  - Editable checklist: add, delete, reorder, mark complete.
  - Save plans with names, load and delete saved plans.
  - Export and import plan JSON files with schema validation.
  - Schedule suggestions: "Do today" or split into sessions.
  - Safety & Scope notice and keyword filter for risky goals.
  - Works entirely offline using localStorage.
  - Reasoning trace shows why a plan was generated.

  ## Breakdown Algorithm

  The core `generateSteps` function uses a base planning skeleton and matches the goal text
  against keyword domains (study, career, cleaning, demo, project, travel, etc.).
  It records a trace indicating the matched domain and mode. Modes adjust the number of
  steps: Lazy merges into big chunks, Balanced uses a moderate count, Thorough splits longer
  steps.

  No AI or external APIs are used; everything is deterministic and template-driven.

  ## Safety Behavior

  Before generating a plan, goals are scanned for self-harm, violence, or illegal activity
  keywords. Unsafe goals are blocked with a supportive message. The UI also includes a short
  disclaimer indicating that TaskSpark is not a source of professional advice.

  ## Development

  ### Getting started

  ```bash
  npm install
  npm run dev   # start development server
  npm run test  # run unit tests
  npm run build # production build
  ```

  ### Project structure

  The app uses React + TypeScript with Vite. Core logic lives under `src/logic`, components
  in `src/components`. Types are centralized in `src/types.ts`.

  ### Tests

  Vitest is used for unit tests on breakdown logic, safety filter, and schedule suggestions.

  ## Copilot Assistance Log

  See `COPILOT_USAGE.md` for details on how GitHub Copilot contributed to building TaskSpark.

  ---

  _This README was generated after scaffolding and development. Replace or expand sections as needed._
