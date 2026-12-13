# Algorithm Notebook

Animated, step-through explanations of LeetCode solutions, organised into collections (Blind 75, NeetCode 150, …). Built with React, TypeScript and Vite.

```bash
npm install
npm run dev
```

## Adding a problem

1. Create `src/problems/<slug>.ts` exporting a `Problem` (see `src/types.ts`). The slug must match the one in `src/data/blind75.ts`.
2. `visualize(input)` replays the solution and returns `Frame[]`. Each frame holds a `note`, the 1-based code `line` to highlight, and any of:
   - `array`: cells or `bars`, with `tones`, named `pointers`, and a `window` range
   - `list`: a linked list with pointer tags
   - `aux`: side structures (`map`, `set`, `stack`, `row`, `list`)
   - `vars`: a variable readout (`result` is styled as the answer)
3. Register the problem in `src/problems/index.ts`.
4. Concepts referenced in `concepts: [...]` live in `src/data/concepts.ts`.

## Collections

`src/data/collections.ts` defines the question sets. A collection with `status: 'placeholder'` shows a "coming soon" page. To make one real, give it `entries` (title, slug, difficulty, category) and `categories`, and set `status: 'ready'`. Write-ups are keyed by slug and shared across collections, so a problem written once appears in every collection that lists it.
