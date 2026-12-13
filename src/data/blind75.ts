type D = 'Easy' | 'Medium' | 'Hard'
export interface CatalogEntry { title: string; slug: string; difficulty: D; category: string }

const raw: RawList = {
  Array: [
    ['Two Sum', 'Easy'], ['Best Time to Buy and Sell Stock', 'Easy'], ['Contains Duplicate', 'Easy'],
    ['Product of Array Except Self', 'Medium'], ['Maximum Subarray', 'Medium'], ['Maximum Product Subarray', 'Medium'],
    ['Find Minimum in Rotated Sorted Array', 'Medium'], ['Search in Rotated Sorted Array', 'Medium'],
    ['3Sum', 'Medium'], ['Container With Most Water', 'Medium'],
  ],
  Binary: [
    ['Sum of Two Integers', 'Medium'], ['Number of 1 Bits', 'Easy'], ['Counting Bits', 'Easy'],
    ['Missing Number', 'Easy'], ['Reverse Bits', 'Easy'],
  ],
  'Dynamic Programming': [
    ['Climbing Stairs', 'Easy'], ['Coin Change', 'Medium'], ['Longest Increasing Subsequence', 'Medium'],
    ['Longest Common Subsequence', 'Medium'], ['Word Break', 'Medium'], ['Combination Sum IV', 'Medium'],
    ['House Robber', 'Medium'], ['House Robber II', 'Medium'], ['Decode Ways', 'Medium'],
    ['Unique Paths', 'Medium'], ['Jump Game', 'Medium'],
  ],
  Graph: [
    ['Clone Graph', 'Medium'], ['Course Schedule', 'Medium'], ['Pacific Atlantic Water Flow', 'Medium'],
    ['Number of Islands', 'Medium'], ['Longest Consecutive Sequence', 'Medium'], ['Alien Dictionary', 'Hard'],
    ['Graph Valid Tree', 'Medium'], ['Number of Connected Components in an Undirected Graph', 'Medium'],
  ],
  Interval: [
    ['Insert Interval', 'Medium'], ['Merge Intervals', 'Medium'], ['Non-overlapping Intervals', 'Medium'],
    ['Meeting Rooms', 'Easy'], ['Meeting Rooms II', 'Medium'],
  ],
  'Linked List': [
    ['Reverse Linked List', 'Easy'], ['Linked List Cycle', 'Easy'], ['Merge Two Sorted Lists', 'Easy'],
    ['Merge k Sorted Lists', 'Hard'], ['Remove Nth Node From End of List', 'Medium'], ['Reorder List', 'Medium'],
  ],
  Matrix: [
    ['Set Matrix Zeroes', 'Medium'], ['Spiral Matrix', 'Medium'], ['Rotate Image', 'Medium'], ['Word Search', 'Medium'],
  ],
  String: [
    ['Longest Substring Without Repeating Characters', 'Medium'], ['Longest Repeating Character Replacement', 'Medium'],
    ['Minimum Window Substring', 'Hard'], ['Valid Anagram', 'Easy'], ['Group Anagrams', 'Medium'],
    ['Valid Parentheses', 'Easy'], ['Valid Palindrome', 'Easy'], ['Longest Palindromic Substring', 'Medium'],
    ['Palindromic Substrings', 'Medium'], ['Encode and Decode Strings', 'Medium'],
  ],
  Tree: [
    ['Maximum Depth of Binary Tree', 'Easy'], ['Same Tree', 'Easy'], ['Invert Binary Tree', 'Easy'],
    ['Binary Tree Maximum Path Sum', 'Hard'], ['Binary Tree Level Order Traversal', 'Medium'],
    ['Serialize and Deserialize Binary Tree', 'Hard'], ['Subtree of Another Tree', 'Easy'],
    ['Construct Binary Tree from Preorder and Inorder Traversal', 'Medium'], ['Validate Binary Search Tree', 'Medium'],
    ['Kth Smallest Element in a BST', 'Medium'], ['Lowest Common Ancestor of a Binary Search Tree', 'Medium'],
    ['Implement Trie (Prefix Tree)', 'Medium'], ['Design Add and Search Words Data Structure', 'Medium'],
    ['Word Search II', 'Hard'],
  ],
  Heap: [['Top K Frequent Elements', 'Medium'], ['Find Median from Data Stream', 'Hard']],
}

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** [title, difficulty, optional LeetCode slug when it doesn't follow the title] */
export type RawList = Record<string, ([string, D] | [string, D, string])[]>

export function buildCatalog(groups: RawList): CatalogEntry[] {
  return Object.entries(groups).flatMap(([category, list]) =>
    list.map(([title, difficulty, slug]) => ({ title, difficulty, category, slug: slug ?? slugify(title) })),
  )
}

export const CATEGORIES = Object.keys(raw)
export const CATALOG: CatalogEntry[] = buildCatalog(raw)
