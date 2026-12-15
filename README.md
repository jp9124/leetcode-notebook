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

## Finished problems

Tick a problem in the sidebar or on its page to mark it as finished. Marks are kept by slug in localStorage (`src/finished.ts`), so a problem counts in every collection that lists it, but they don't follow you to another browser.

`#/import` marks everything you've solved on LeetCode. There is no official API for this, so you open LeetCode's problem data while logged in and paste it in. `src/leetcodeImport.ts` reads it; if LeetCode changes the format, that's the file to fix.

## Other languages

Each solution is written in Python (the animations step through the Python) and translated into C++, Java, JavaScript and Rust. The language picker in the sidebar and on the Concepts page sets the language for the whole site, and the choice is saved in localStorage.

- **Translations** live in `src/code/*.ts` as `ImplTable`s keyed by problem slug: `{ cpp, java, js, rust, notes }`. Each table is registered in `src/code/index.ts`.
- **Line mapping.** End a translated line with `@@N`, or `@@N,M` for several lines, to tie it to Python line N. When the animation highlights Python line N, every line tagged with N lights up in the other languages. `parseImpl` in `src/lang.tsx` strips the markers before display. Tag at least every Python line that some animation frame uses.
- **`notes`** holds a short language-specific remark shown under the code, such as "why Rust uses a different approach here" or "the built-in to know".
- **Concept notes** for each language (how to get each structure from that language's standard library, plus the gotchas) live in `src/data/concept-langs/*.ts`. They're merged in `src/data/conceptLangs.ts`.
- **Phrasebook.** `src/data/phrasebook.ts` drives the `#/phrasebook` page: everyday tasks side by side in all five languages.

Conventions: C++ and Java use LeetCode's `class Solution` signatures, and Rust uses `impl Solution` with LeetCode's types (`Option<Rc<RefCell<TreeNode>>>`, `Option<Box<ListNode>>`). JavaScript has no built-in heap, so heap solutions use the small `Heap` class shown in Merge k Sorted Lists and on the Heap concept page.
