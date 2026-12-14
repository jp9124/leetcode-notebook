import { buildCatalog, type RawList } from './blind75'

// Grind 75 (the default 8-week schedule), grouped by week.
const raw: RawList = {
  'Week 1': [
    ['Two Sum', 'Easy'], ['Valid Parentheses', 'Easy'], ['Merge Two Sorted Lists', 'Easy'],
    ['Best Time to Buy and Sell Stock', 'Easy'], ['Valid Palindrome', 'Easy'], ['Invert Binary Tree', 'Easy'],
    ['Valid Anagram', 'Easy'], ['Binary Search', 'Easy'], ['Flood Fill', 'Easy'],
    ['Lowest Common Ancestor of a Binary Search Tree', 'Medium'], ['Balanced Binary Tree', 'Easy'],
    ['Linked List Cycle', 'Easy'], ['Implement Queue using Stacks', 'Easy'],
  ],
  'Week 2': [
    ['First Bad Version', 'Easy'], ['Ransom Note', 'Easy'], ['Climbing Stairs', 'Easy'], ['Longest Palindrome', 'Easy'],
    ['Reverse Linked List', 'Easy'], ['Majority Element', 'Easy'], ['Add Binary', 'Easy'],
    ['Diameter of Binary Tree', 'Easy'], ['Middle of the Linked List', 'Easy'], ['Maximum Depth of Binary Tree', 'Easy'],
    ['Contains Duplicate', 'Easy'], ['Maximum Subarray', 'Medium'],
  ],
  'Week 3': [
    ['Insert Interval', 'Medium'], ['01 Matrix', 'Medium'], ['K Closest Points to Origin', 'Medium'],
    ['Longest Substring Without Repeating Characters', 'Medium'], ['3Sum', 'Medium'],
    ['Binary Tree Level Order Traversal', 'Medium'], ['Clone Graph', 'Medium'], ['Evaluate Reverse Polish Notation', 'Medium'],
  ],
  'Week 4': [
    ['Course Schedule', 'Medium'], ['Implement Trie (Prefix Tree)', 'Medium'], ['Coin Change', 'Medium'],
    ['Product of Array Except Self', 'Medium'], ['Min Stack', 'Medium'], ['Validate Binary Search Tree', 'Medium'],
    ['Number of Islands', 'Medium'], ['Rotting Oranges', 'Medium'],
  ],
  'Week 5': [
    ['Search in Rotated Sorted Array', 'Medium'], ['Combination Sum', 'Medium'], ['Permutations', 'Medium'],
    ['Merge Intervals', 'Medium'], ['Lowest Common Ancestor of a Binary Tree', 'Medium'],
    ['Time Based Key-Value Store', 'Medium'], ['Accounts Merge', 'Medium'], ['Sort Colors', 'Medium'],
  ],
  'Week 6': [
    ['Word Break', 'Medium'], ['Partition Equal Subset Sum', 'Medium'], ['String to Integer (atoi)', 'Medium'],
    ['Spiral Matrix', 'Medium'], ['Subsets', 'Medium'], ['Binary Tree Right Side View', 'Medium'],
    ['Longest Palindromic Substring', 'Medium'], ['Unique Paths', 'Medium'],
    ['Construct Binary Tree from Preorder and Inorder Traversal', 'Medium'],
  ],
  'Week 7': [
    ['Container With Most Water', 'Medium'], ['Letter Combinations of a Phone Number', 'Medium'], ['Word Search', 'Medium'],
    ['Find All Anagrams in a String', 'Medium'], ['Minimum Height Trees', 'Medium'], ['Task Scheduler', 'Medium'],
    ['LRU Cache', 'Medium'], ['Kth Smallest Element in a BST', 'Medium'],
  ],
  'Week 8': [
    ['Minimum Window Substring', 'Hard'], ['Serialize and Deserialize Binary Tree', 'Hard'], ['Trapping Rain Water', 'Hard'],
    ['Find Median from Data Stream', 'Hard'], ['Word Ladder', 'Hard'], ['Basic Calculator', 'Hard'],
    ['Maximum Profit in Job Scheduling', 'Hard'], ['Merge k Sorted Lists', 'Hard'], ['Largest Rectangle in Histogram', 'Hard'],
  ],
}

export const GRIND75_CATEGORIES = Object.keys(raw)
export const GRIND75 = buildCatalog(raw)
