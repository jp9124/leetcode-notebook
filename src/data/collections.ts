import { CATALOG, CATEGORIES, type CatalogEntry } from './blind75'
import { NC150, NC150_CATEGORIES } from './neetcode150'
import { TI150, TI150_CATEGORIES } from './topInterview150'
import { GRIND75, GRIND75_CATEGORIES } from './grind75'
import { LC75, LC75_CATEGORIES } from './leetcode75'

export interface Collection {
  id: string
  name: string
  tagline: string
  description: string
  size: number
  /** 'placeholder' collections have no problem list yet. */
  status: 'ready' | 'placeholder'
  entries?: CatalogEntry[]
  categories?: string[]
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'blind-75',
    name: 'Blind 75',
    tagline: 'The original curated list',
    description: 'A 2018 list of 75 questions that cover the core patterns: arrays, two pointers, sliding window, trees, graphs, DP and more. Small enough to finish, broad enough to prepare you for most interviews.',
    size: 75,
    status: 'ready',
    entries: CATALOG,
    categories: CATEGORIES,
  },
  {
    id: 'neetcode-150',
    name: 'NeetCode 150',
    tagline: 'Blind 75, extended',
    description: 'Blind 75 extended to 150 problems and regrouped into 18 patterns, from Arrays & Hashing through Stack, Backtracking, Advanced Graphs, 2-D DP and Greedy. 74 of the Blind 75 problems are included (all except Combination Sum IV), so finishing Blind 75 covers about half of it.',
    size: 150,
    status: 'ready',
    entries: NC150,
    categories: NC150_CATEGORIES,
  },
  {
    id: 'top-interview-150',
    name: 'Top Interview 150',
    tagline: "LeetCode's official study plan",
    description: 'LeetCode\'s own list of 150 classic interview questions, organised by topic, from arrays and strings to Kadane, binary search and multidimensional DP.',
    size: 150,
    status: 'ready',
    entries: TI150,
    categories: TI150_CATEGORIES,
  },
  {
    id: 'grind-75',
    name: 'Grind 75',
    tagline: 'A week-by-week schedule',
    description: 'From the author of Blind 75: an updated list ordered into an 8-week plan, which can be stretched to 169 questions if you have more time.',
    size: 75,
    status: 'ready',
    entries: GRIND75,
    categories: GRIND75_CATEGORIES,
  },
  {
    id: 'leetcode-75',
    name: 'LeetCode 75',
    tagline: 'Essentials in 75 questions',
    description: "LeetCode's compact study plan, focused on the most common patterns, for when you have a few weeks to prepare.",
    size: 75,
    status: 'ready',
    entries: LC75,
    categories: LC75_CATEGORIES,
  },
]

export const collectionById = Object.fromEntries(COLLECTIONS.map((c) => [c.id, c]))
export const DEFAULT_COLLECTION = 'blind-75'

/** Every known problem across all collections, for title lookups. */
export const ALL_ENTRIES: Record<string, CatalogEntry> = Object.fromEntries(
  COLLECTIONS.flatMap((c) => c.entries ?? []).map((e) => [e.slug, e]),
)
