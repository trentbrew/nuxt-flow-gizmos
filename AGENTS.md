The following `AGENTS.md` file is designed for the Vue Flow project ([https://vueflow.dev](https://vueflow.dev)). It provides AI coding agents with the specific context, patterns, and rules needed to build and maintain flowcharts using this library.

---

# AGENTS.md — Vue Flow

Context and instructions for AI agents working with the Vue Flow library.

## Project Context

Vue Flow is a highly customizable Vue 3 component for building interactive flowcharts, diagrams, and node-based editors. It is a port of React Flow and follows similar logic but is optimized for the Vue composition API.

## Core Stack

- **Framework:** Vue 3.3+ (Composition API preferred)
- **Library:** `@vue-flow/core`
- **Language:** TypeScript (Strict mode recommended)
- **Styling:** CSS-based (Required: `@vue-flow/core/dist/style.css`)

## Installation & Commands

- **Install Core:** `npm add @vue-flow/core`
- **Optional Plugins:** - `@vue-flow/background`
  - `@vue-flow/controls`
  - `@vue-flow/minimap`
  - `@vue-flow/node-resizer`
  - `@vue-flow/node-toolbar`

## Project Structure Conventions

- **Components:** Place custom nodes in `src/components/nodes/` and custom edges in `src/components/edges/`.
- **Naming:** Custom node types should use kebab-case (e.g., `special-node`), while Vue components use PascalCase (e.g., `SpecialNode.vue`).

## Coding Patterns & Constraints

### 1. Element Definition

Always provide a unique `id` and a `position` for nodes. Edges require `id`, `source`, and `target`.

```typescript
const nodes = ref<Node[]>([{ id: "1", type: "input", label: "Start", position: { x: 0, y: 0 } }]);
```

### 2. State Management (`useVueFlow`)

Use the `useVueFlow` composable for all programmatic interactions.

- **Accessing State:** `const { nodes, edges, addNodes, findNode } = useVueFlow()`
- **Event Hooks:** Prefer `onConnect`, `onNodeClick`, and `onPaneReady` from the composable over template listeners when logic is complex.
- **Reactivity:** Use `v-model:nodes` and `v-model:edges` on the `<VueFlow>` component for 2-way sync.

### 3. Custom Nodes

Bind custom components using slots: `<template #node-custom-type="props">`.

- **Handles:** Custom nodes **must** include `<Handle />` components from `@vue-flow/core` to be connectable.
- **Props:** Use `defineProps<NodeProps>()` for type safety in custom nodes.

### 4. Custom Edges

Use `<BaseEdge />` and `<EdgeLabelRenderer />` for custom edge logic.

- **Style:** Wrap custom labels in `EdgeLabelRenderer` to ensure they render above the SVG layer.
- **Attributes:** Set `inheritAttrs: false` in the script block if customizing the root edge path.

### 5. Common "Gotchas"

- **Styles:** Vue Flow will not render correctly without `@import "@vue-flow/core/dist/style.css";`. Do **not** use `scoped` styles for the main CSS imports.
- **Coordinate System:** Use `project({ x, y })` from `useVueFlow` to convert screen coordinates to the internal graph coordinate system (essential for drag-and-drop from sidebars).
- **Z-Index:** To update node layering, modify the `zIndex` property in the node object.

## Testing Rules

- Ensure every custom node has a test case verifying its `Handle` positions.
- Mock `ResizeObserver` in Vitest/Jest as Vue Flow relies on it for layout.

## API References for Agents

- **`fitView()`:** Fits the viewport to show all nodes.
- **`toObject()`:** Exports the current flow state (nodes, edges, viewport).
- **`applyNodeChanges()`:** Manually apply change objects (rarely needed if using `v-model`).
