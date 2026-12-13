import type { Concept } from '../types'

export const CONCEPTS: Concept[] = [
  {
    id: 'hash-map',
    name: 'Hash Map (dict)',
    kind: 'Data structure',
    summary: 'Key → value storage with average O(1) lookup, insert and delete.',
    body: [
      'A hash map runs each key through a hash function to pick a "bucket" in an internal array. Lookups jump straight to that bucket instead of scanning, which is why `key in d` is O(1) on average.',
      'Reach for one when you keep asking "have I seen X before, and where?" It turns an O(n) inner search into an O(1) lookup, often taking a brute-force O(n²) solution down to O(n).',
      'Keys must be hashable (immutable): numbers, strings and tuples work; lists do not. To group by a list, turn it into a tuple first.',
    ],
    ops: [['d[k] / d[k] = v', 'O(1) avg'], ['k in d', 'O(1) avg'], ['del d[k]', 'O(1) avg'], ['iterate', 'O(n)']],
    snippet: `seen = {}
seen["a"] = 1          # insert / overwrite
if "a" in seen:        # O(1) membership
    print(seen["a"])
seen.get("z", 0)       # default instead of KeyError`,
  },
  {
    id: 'hash-set',
    name: 'Hash Set (set)',
    kind: 'Data structure',
    summary: 'An unordered collection of unique items with O(1) membership tests.',
    body: [
      'A set is a hash map with keys but no values. Use it when you only care whether something exists, not where it is.',
      'Adding a duplicate does nothing, which is why `len(set(nums)) < len(nums)` is a one-line duplicate check.',
    ],
    ops: [['s.add(x)', 'O(1) avg'], ['x in s', 'O(1) avg'], ['s.remove(x)', 'O(1) avg']],
    snippet: `s = set()
s.add(3); s.add(3)   # still {3}
3 in s               # True
s.discard(9)         # no error if missing`,
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    kind: 'Technique',
    summary: 'Two indices walk the data, usually from both ends inward, so each step rules out many options at once.',
    body: [
      'On a sorted array (or one with some structure to exploit), put one index at each end. Comparing the two values tells you which pointer to move, and each move rules out a whole row of pairs you never have to check.',
      'Every step moves a pointer inward, so the loop runs at most n times: O(n) instead of the O(n²) of checking every pair.',
      'The key question to ask yourself: "If I move this pointer, why can\'t I be skipping the answer?"',
    ],
    snippet: `l, r = 0, len(a) - 1
while l < r:
    if good(a[l], a[r]): ...
    elif need_bigger: l += 1
    else: r -= 1`,
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    kind: 'Technique',
    summary: 'Keep a contiguous range [left, right] and slide it, growing the right side and shrinking the left.',
    body: [
      'For "longest/shortest substring or subarray such that…" problems. The right edge moves forward every iteration; the left edge only moves forward when the window breaks the rule.',
      'Each index enters and leaves the window at most once, so the total work is O(n) even though there is a loop inside a loop.',
      'Usually paired with a hash map or counter that describes what is currently inside the window.',
    ],
    snippet: `left = 0
for right, x in enumerate(a):
    add(x)
    while invalid():
        remove(a[left]); left += 1
    best = max(best, right - left + 1)`,
  },
  {
    id: 'stack',
    name: 'Stack',
    kind: 'Data structure',
    summary: 'Last-in, first-out. In Python, a plain list using append() and pop().',
    body: [
      'A stack remembers things in the order you will need to "close" them: the most recent open item must be handled first. That makes it the natural fit for brackets, undo history, DFS and monotonic-stack problems.',
      'Python lists push and pop at the end in O(1). Avoid pop(0), which is O(n); use collections.deque if you need both ends.',
    ],
    ops: [['stack.append(x)', 'O(1)'], ['stack.pop()', 'O(1)'], ['stack[-1] (peek)', 'O(1)']],
    snippet: `stack = []
stack.append("(")
top = stack[-1]   # peek
stack.pop()       # remove top
if not stack: ... # empty check`,
  },
  {
    id: 'kadane',
    name: "Kadane's Algorithm",
    kind: 'Technique',
    summary: 'Best subarray ending here = max(this element alone, extend the previous best).',
    body: [
      'At each index, ask: "Is the run I\'m carrying helping or hurting?" If the running sum is negative, it can only drag down what comes next, so drop it and start fresh at the current element.',
      'Store the best subarray sum ending at each index, and keep track of the largest one seen overall. It is the smallest example of dynamic programming you will meet.',
    ],
    snippet: `cur = best = a[0]
for x in a[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)`,
  },
  {
    id: 'prefix-suffix',
    name: 'Prefix / Suffix Accumulation',
    kind: 'Technique',
    summary: 'Precompute running totals (or products) from the left and from the right.',
    body: [
      'prefix[i] summarises everything before i, and suffix[i] everything after i. Combining the two answers "everything except i" or "the sum of range [l, r]" in O(1).',
      'You can often fold the two passes into the output array and a single running variable, which gets the extra space down to O(1).',
    ],
    snippet: `prefix = [0]
for x in a:
    prefix.append(prefix[-1] + x)
range_sum = prefix[r + 1] - prefix[l]`,
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    kind: 'Technique',
    summary: 'Halve the search space each step by checking the middle: O(log n).',
    body: [
      'Works whenever you can look at the middle element and know which half the answer cannot be in. The data does not have to be fully sorted, only "monotonic" in the property you test.',
      'Most bugs are off-by-one. Pick an invariant (e.g. "the answer is always in [lo, hi]") and make sure every update keeps it true. With `while lo < hi` and `hi = mid`, the loop ends with lo == hi pointing at the answer.',
    ],
    snippet: `lo, hi = 0, len(a) - 1
while lo < hi:
    mid = (lo + hi) // 2
    if condition(mid): hi = mid
    else: lo = mid + 1`,
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    kind: 'Technique',
    summary: 'Solve each subproblem once, store the answer, and build bigger answers from smaller ones.',
    body: [
      'Two ingredients: (1) overlapping subproblems, where the same smaller question comes up many times, and (2) optimal substructure, where the best answer is built from the best answers to smaller questions.',
      'Write the recurrence first (e.g. ways(n) = ways(n-1) + ways(n-2)), then fill a table bottom-up. If each state only looks back a fixed distance, you can keep just those few variables instead of the whole table.',
    ],
    snippet: `dp = [0] * (n + 1)
dp[0] = base
for i in range(1, n + 1):
    dp[i] = combine(dp[i - 1], ...)`,
  },
  {
    id: 'linked-list',
    name: 'Linked List',
    kind: 'Data structure',
    summary: 'Nodes that each hold a value and a pointer to the next node.',
    body: [
      'No random access: reaching the k-th node means walking k steps. In exchange, inserting or deleting once you are at a node is O(1), since you only rewire pointers.',
      'Most linked-list tricks come down to careful pointer juggling. Save `next` before you overwrite it, and draw boxes and arrows on paper.',
      'A "dummy" head node often removes special cases for an empty list or for changing the head.',
    ],
    snippet: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next`,
  },
  {
    id: 'sorting',
    name: 'Sorting (sort / sorted)',
    kind: 'Python built-in',
    summary: 'Timsort: O(n log n), stable. list.sort() sorts in place; sorted() returns a new list.',
    body: [
      'Sorting first is often worth its O(n log n): it puts duplicates next to each other and makes two pointers and binary search possible.',
      'key= lets you sort by any derived value, e.g. sorted(intervals, key=lambda x: x[0]).',
    ],
    snippet: `nums.sort()                     # in place, returns None
b = sorted(nums, reverse=True)  # new list
pairs.sort(key=lambda p: p[1])`,
  },
  {
    id: 'enumerate',
    name: 'enumerate()',
    kind: 'Python built-in',
    summary: 'Loop over (index, value) pairs without managing a counter.',
    body: [
      '`for i, x in enumerate(a)` is the idiomatic way to get both the position and the value. Pass start=1 to count from 1.',
    ],
    snippet: `for i, ch in enumerate("abc"):
    print(i, ch)   # 0 a, 1 b, 2 c`,
  },
  {
    id: 'min-max',
    name: 'min() / max()',
    kind: 'Python built-in',
    summary: 'Return the smallest/largest of their arguments or of an iterable.',
    body: [
      'Calling them with two arguments, e.g. best = max(best, x), is the standard way to keep a running maximum. They also take key= and default= for iterables.',
    ],
    snippet: `best = max(best, cur)
lowest = min(prices)
max(words, key=len)`,
  },
  {
    id: 'binary-tree',
    name: 'Binary Tree',
    kind: 'Data structure',
    summary: 'Each node has a value and up to two children, left and right.',
    body: [
      'A tree problem is almost always a question about a node phrased in terms of the same question about its children. That is why recursion fits trees so naturally: solve the left subtree, solve the right subtree, combine.',
      'Vocabulary: the root is the top node; a leaf has no children; depth counts edges (or nodes) down from the root; the height of a tree is its maximum depth. A tree with n nodes has n − 1 edges.',
      'LeetCode writes trees in level order with `null` gaps: [3, 9, 20, null, null, 15, 7] means 3 has children 9 and 20, 9 has none, and 20 has 15 and 7. The custom-input box on each tree problem uses the same format.',
    ],
    ops: [['visit every node', 'O(n)'], ['recursion depth', 'O(h): h = height'], ['h, balanced tree', 'O(log n)'], ['h, worst case (a line)', 'O(n)']],
    snippet: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right`,
  },
  {
    id: 'dfs-recursion',
    name: 'Depth-First Search (recursion)',
    kind: 'Technique',
    summary: 'Go as deep as possible down one branch before backing up. Recursion does the bookkeeping through the call stack.',
    body: [
      'Write a recursive function in three parts: (1) the base case, usually `if not node`; (2) the recursive calls on the children; (3) combining their answers. Trust that the calls on the children return correct answers. This "leap of faith" is the whole trick.',
      'The order you do the work in gives the three traversals. Preorder works on the node before its children (useful for copying or serialising a tree). Inorder goes left, node, right, which visits a BST in sorted order. Postorder works on the node after its children, for when you need the children\'s answers first (depth, path sums).',
      'Each pending call sits on the call stack. The animations show it, so you can see where the function will "return to".',
      'Python\'s default recursion limit is about 1000. A degenerate tree that is just one long line can hit it; switch to an explicit stack if that happens.',
    ],
    snippet: `def dfs(node):
    if not node:              # base case
        return 0
    left = dfs(node.left)     # trust the recursion
    right = dfs(node.right)
    return combine(node, left, right)`,
  },
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    kind: 'Technique',
    summary: 'Visit nodes level by level using a queue (first in, first out).',
    body: [
      'Put the root in a queue. Repeatedly take from the front and add the node\'s children to the back. Because children wait behind everything already queued, nodes come out in order of distance from the root.',
      'To process one level at a time, read `len(q)` before the inner loop. That is exactly how many nodes belong to the current level.',
      'BFS is the tool for "level", "nearest", "minimum number of steps" and "right side view" questions.',
    ],
    snippet: `q = deque([root])
while q:
    for _ in range(len(q)):   # one level
        node = q.popleft()
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)`,
  },
  {
    id: 'bst',
    name: 'Binary Search Tree',
    kind: 'Data structure',
    summary: 'A binary tree where everything in the left subtree is smaller than the node and everything in the right subtree is larger.',
    body: [
      'The rule applies to whole subtrees, not just direct children. A common bug is to check only node.left.val < node.val < node.right.val. Passing down a (low, high) range checks it properly.',
      'An inorder traversal of a BST visits values in sorted order. Many BST problems ("k-th smallest", "is this a valid BST?") come down to that fact.',
      'Searching walks a single path: go left if the target is smaller, right if larger. That is O(h), which means O(log n) when the tree is balanced.',
    ],
    ops: [['search / insert', 'O(h)'], ['inorder traversal', 'O(n), gives sorted output']],
    snippet: `node = root
while node and node.val != target:
    node = node.left if target < node.val else node.right`,
  },
  {
    id: 'deque',
    name: 'collections.deque',
    kind: 'Python built-in',
    summary: 'A double-ended queue: O(1) appends and pops at both ends.',
    body: [
      'A plain list has an O(n) `pop(0)`, because every remaining element shifts left. `deque.popleft()` is O(1), which makes deque the right queue for BFS.',
    ],
    ops: [['append / appendleft', 'O(1)'], ['pop / popleft', 'O(1)'], ['d[i] (middle)', 'O(n)']],
    snippet: `from collections import deque
q = deque([1, 2])
q.append(3)      # [1, 2, 3]
q.popleft()      # 1`,
  },
  {
    id: 'iter-next',
    name: 'iter() / next()',
    kind: 'Python built-in',
    summary: 'Turn a list into a stream you consume one item at a time.',
    body: [
      '`it = iter(lst)` makes an iterator, and each `next(it)` hands back the next item. In recursive tree-building code, this replaces a shared index variable: every call pulls from the same stream, so you don\'t need `nonlocal i` or to pass an index around.',
    ],
    snippet: `it = iter([3, 9, 20])
next(it)   # 3
next(it)   # 9`,
  },
  {
    id: 'bit-manipulation',
    name: 'Bit Manipulation',
    kind: 'Technique',
    summary: 'Work on the binary digits of an integer directly with &, |, ^, ~, << and >>.',
    body: [
      '`x & 1` reads the lowest bit, `x >> 1` drops it, and `x << 1` doubles. `x & (x - 1)` clears the lowest set bit, a classic trick for counting 1s.',
      'XOR (^) is the star: a ^ a = 0 and a ^ 0 = a, so XOR-ing a list cancels out every pair and leaves whatever has no partner. It is also addition without the carry.',
      'Python ints are unbounded, so a negative number has infinitely many leading 1s. Problems that assume 32-bit ints need a mask: `x & 0xFFFFFFFF`.',
    ],
    ops: [['a & b', 'both 1'], ['a | b', 'either 1'], ['a ^ b', 'exactly one 1'], ['x & (x-1)', 'clear lowest 1'], ['x & -x', 'isolate lowest 1']],
    snippet: `bin(10)            # '0b1010'
10 & 1             # 0 (lowest bit)
10 >> 1            # 5
10 ^ 10            # 0
(10).bit_count()   # 2  (Python 3.10+)`,
  },
  {
    id: 'heap',
    name: 'Heap / Priority Queue (heapq)',
    kind: 'Data structure',
    summary: 'Always hands you the smallest item in O(log n). Stored as a list where parent ≤ children.',
    body: [
      'A binary heap is a complete binary tree packed into an array: the children of index i are 2i+1 and 2i+2. Only the root is guaranteed to be the minimum; the rest is "loosely" ordered, which is what makes push and pop cheap.',
      'Python\'s heapq is a min-heap. For a max-heap, push negated values. Push tuples (priority, tiebreak, item) to order by priority.',
      'Use a heap for "top k", "k-th largest", "merge k sorted", scheduling, and Dijkstra. A size-k heap gives O(n log k).',
    ],
    ops: [['heappush', 'O(log n)'], ['heappop', 'O(log n)'], ['h[0] (peek min)', 'O(1)'], ['heapify(list)', 'O(n)']],
    snippet: `import heapq
h = []
heapq.heappush(h, 5); heapq.heappush(h, 1)
h[0]               # 1 (smallest)
heapq.heappop(h)   # 1
heapq.heappush(h, -x)  # max-heap trick`,
  },
  {
    id: 'trie',
    name: 'Trie (Prefix Tree)',
    kind: 'Data structure',
    summary: 'A tree of characters where every path from the root spells a prefix. Lookups cost O(word length).',
    body: [
      'Each node holds a map from character to child, plus a flag saying "a word ends here". Words that share a prefix share a path, so "car", "cart" and "care" use one c → a → r chain.',
      'Lookups never depend on how many words are stored, only on how long the query is. That makes tries ideal for autocomplete, prefix checks and searching many words at once (Word Search II).',
    ],
    ops: [['insert(word)', 'O(L)'], ['search(word)', 'O(L)'], ['startsWith(prefix)', 'O(L)']],
    snippet: `class TrieNode:
    def __init__(self):
        self.children = {}   # char -> TrieNode
        self.end = False`,
  },
  {
    id: 'graph',
    name: 'Graph (adjacency list)',
    kind: 'Data structure',
    summary: 'Nodes plus edges. Store as a dict mapping each node to its list of neighbours.',
    body: [
      'Most interview graphs arrive as an edge list, e.g. [[0, 1], [1, 2]]. Convert it to an adjacency list first, so that "who are my neighbours?" is O(1).',
      'Graphs can contain cycles, so traversals need a `visited` set. Without one, DFS loops forever.',
      'A grid is a graph in disguise: each cell is a node, and its up/down/left/right neighbours are its edges.',
    ],
    ops: [['build from edges', 'O(V + E)'], ['DFS / BFS', 'O(V + E)']],
    snippet: `from collections import defaultdict
adj = defaultdict(list)
for a, b in edges:
    adj[a].append(b)
    adj[b].append(a)   # undirected`,
  },
  {
    id: 'topological-sort',
    name: 'Topological Sort',
    kind: 'Technique',
    summary: 'Order the nodes of a directed graph so that every edge points forward. Possible only if there is no cycle.',
    body: [
      'Kahn\'s algorithm: count each node\'s incoming edges (its indegree). Nodes with indegree 0 have no prerequisites, so queue them. Each time you take a node off the queue, "remove" its outgoing edges; any neighbour whose indegree drops to 0 joins the queue.',
      'If you process fewer nodes than exist, the rest are stuck waiting on each other, which means there is a cycle.',
      'Shows up as: course prerequisites, build order, task scheduling, alien dictionary.',
    ],
    snippet: `q = deque(n for n in nodes if indeg[n] == 0)
order = []
while q:
    n = q.popleft(); order.append(n)
    for m in adj[n]:
        indeg[m] -= 1
        if indeg[m] == 0: q.append(m)`,
  },
  {
    id: 'union-find',
    name: 'Union-Find (Disjoint Set)',
    kind: 'Data structure',
    summary: 'Tracks which items belong to the same group, merging groups in nearly O(1).',
    body: [
      'Every item points to a parent; following parents leads to the group\'s root (its representative). `find(x)` returns that root; `union(a, b)` joins two groups by attaching one root under the other.',
      'Path compression (point nodes straight at the root while you search) and union by size keep the trees flat. Each operation is then effectively constant time.',
      'If union(a, b) finds that a and b already share a root, the edge a–b closes a cycle. That one fact solves Graph Valid Tree and Redundant Connection.',
    ],
    snippet: `parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]  # compress
        x = parent[x]
    return x`,
  },
  {
    id: 'grid-dfs',
    name: 'Grid Traversal',
    kind: 'Technique',
    summary: 'DFS/BFS over a 2-D grid, treating cells as nodes and their 4 neighbours as edges.',
    body: [
      'Loop over directions with `for dr, dc in ((1,0),(-1,0),(0,1),(0,-1))`, and check bounds before touching grid[r][c].',
      'Mark cells as visited, either in a set or by overwriting the grid (e.g. "1" → "0"), so you never re-enter them.',
      'Flood fill counts connected regions: each time the outer loop finds an unvisited land cell, that is a new island.',
    ],
    snippet: `def dfs(r, c):
    if not (0 <= r < R and 0 <= c < C) or grid[r][c] != '1':
        return
    grid[r][c] = '0'          # mark visited
    for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
        dfs(r + dr, c + dc)`,
  },
  {
    id: 'backtracking',
    name: 'Backtracking',
    kind: 'Technique',
    summary: 'Build a solution step by step; when a choice leads nowhere, undo it and try the next.',
    body: [
      'The shape is always: choose → explore (recurse) → un-choose. The "un-choose" step restores the state so sibling branches start clean.',
      'Prune early: stop exploring as soon as the partial solution can\'t possibly work. Pruning is what turns an exponential search into something practical.',
    ],
    snippet: `def bt(path):
    if done(path): record(path); return
    for choice in options(path):
        path.append(choice)      # choose
        bt(path)                 # explore
        path.pop()               # un-choose`,
  },
  {
    id: 'intervals',
    name: 'Interval Sweeping',
    kind: 'Technique',
    summary: 'Sort intervals by start (or end), then sweep left to right comparing each with the last one kept.',
    body: [
      'Two intervals [a, b] and [c, d] overlap when a ≤ d and c ≤ b. After sorting by start, you only need to compare each interval with the most recent one.',
      'Sort by start for merging. Sort by end for "keep as many non-overlapping intervals as possible", because finishing earliest leaves the most room for the rest (a greedy choice).',
    ],
    snippet: `intervals.sort(key=lambda x: x[0])
merged = [intervals[0]]
for s, e in intervals[1:]:
    if s <= merged[-1][1]:
        merged[-1][1] = max(merged[-1][1], e)
    else:
        merged.append([s, e])`,
  },
  {
    id: 'fast-slow',
    name: 'Fast & Slow Pointers',
    kind: 'Technique',
    summary: 'Two pointers move through a linked list at different speeds to find cycles, middles or the n-th from the end.',
    body: [
      'Floyd\'s cycle detection: slow moves 1 step and fast moves 2. If there is a loop, fast laps slow and they meet. If fast reaches None, there is no loop.',
      'When fast reaches the end, slow is at the middle. A fixed gap of n between the two pointers finds the n-th node from the end in a single pass.',
    ],
    snippet: `slow = fast = head
while fast and fast.next:
    slow, fast = slow.next, fast.next.next
    if slow is fast: return True   # cycle`,
  },
  {
    id: 'counter',
    name: 'Counter / defaultdict',
    kind: 'Python built-in',
    summary: 'Dicts that count for you (Counter) or create a default value for missing keys (defaultdict).',
    body: [
      '`Counter(s)` tallies every element in one call. Counters can be compared with ==, added and subtracted, and `.most_common(k)` returns the top k.',
      '`defaultdict(list)` lets you write `groups[key].append(x)` without first checking whether the key exists.',
    ],
    snippet: `from collections import Counter, defaultdict
Counter("banana")       # {'a': 3, 'n': 2, 'b': 1}
groups = defaultdict(list)
groups["k"].append(1)   # no KeyError`,
  },
  {
    id: 'expand-center',
    name: 'Expand Around Center',
    kind: 'Technique',
    summary: 'Every palindrome mirrors around a centre. Try each centre and grow outward while the ends match.',
    body: [
      'A string of length n has 2n − 1 centres: n single characters (odd-length palindromes) and n − 1 gaps between characters (even-length ones).',
      'Each expansion costs O(n), giving O(n²) time overall and O(1) space. That is simpler than a DP table and just as fast in practice.',
    ],
    snippet: `def expand(l, r):
    while l >= 0 and r < len(s) and s[l] == s[r]:
        l -= 1; r += 1
    return s[l + 1:r]`,
  },
  {
    id: 'greedy',
    name: 'Greedy',
    kind: 'Technique',
    summary: 'Make the locally best choice at each step, and never go back.',
    body: [
      'Greedy works when you can argue that the local choice never closes off the best overall answer (an "exchange argument"). If you can\'t justify that, use DP instead.',
      'Typical signs: you can sort the input so that one obvious choice dominates, or you only need to track how far you can reach.',
    ],
    snippet: `reach = 0
for i, jump in enumerate(nums):
    if i > reach: return False
    reach = max(reach, i + jump)`,
  },
  {
    id: 'memoization',
    name: 'Memoization (@cache)',
    kind: 'Python built-in',
    summary: 'Cache a function\'s results so each distinct input is computed once. This is top-down DP.',
    body: [
      'Write the natural recursion, then add `@functools.cache` (or `@lru_cache(None)`). Repeated calls with the same arguments become dictionary lookups.',
      'Arguments must be hashable. Pass indices or tuples, not lists.',
    ],
    snippet: `from functools import cache
@cache
def ways(i):
    if i <= 1: return 1
    return ways(i - 1) + ways(i - 2)`,
  },
  {
    id: 'monotonic-stack',
    name: 'Monotonic Stack',
    kind: 'Technique',
    summary: 'A stack kept in sorted order. Popping elements that break the order answers "next greater / smaller element" questions in O(n).',
    body: [
      'Walk the array and push indices. Before pushing, pop everything that the new element "beats" (e.g. is warmer than). Each popped element has just found its answer: the current element is its next greater one.',
      'Every index is pushed once and popped at most once, so the whole thing is O(n), even though there is a loop inside a loop.',
      'The same idea with a deque gives a sliding-window maximum, and with heights it finds the largest rectangle in a histogram.',
    ],
    snippet: `stack = []                      # indices, values decreasing
for i, x in enumerate(a):
    while stack and a[stack[-1]] < x:
        j = stack.pop()
        ans[j] = i                  # x is j's next greater
    stack.append(i)`,
  },
  {
    id: 'shortest-path',
    name: 'Shortest Paths (Dijkstra / Bellman-Ford)',
    kind: 'Technique',
    summary: 'Find the cheapest route from a source in a weighted graph.',
    body: [
      'Dijkstra: always expand the closest node not yet finalised, using a min-heap of (distance, node). With non-negative weights, the first time a node is popped its distance is final. O(E log V).',
      'Bellman-Ford: relax every edge, V − 1 times (or k + 1 times for "at most k stops"). It is slower, O(V·E), but handles negative weights and limits on the number of edges.',
      'Variant: "minimise the maximum along a path" (Swim in Rising Water) is still Dijkstra. Push max(current, next) instead of a sum.',
    ],
    snippet: `dist = {src: 0}; heap = [(0, src)]
while heap:
    d, u = heapq.heappop(heap)
    if d > dist.get(u, inf): continue   # stale entry
    for v, w in adj[u]:
        if d + w < dist.get(v, inf):
            dist[v] = d + w
            heapq.heappush(heap, (d + w, v))`,
  },
  {
    id: 'mst',
    name: 'Minimum Spanning Tree (Prim)',
    kind: 'Technique',
    summary: 'Connect every node with the least total edge weight. The result is a tree with n − 1 edges.',
    body: [
      'Prim\'s algorithm grows one tree: start anywhere, then repeatedly add the cheapest edge that reaches a node not yet in the tree. A min-heap of (cost, node) finds that edge quickly.',
      'Kruskal\'s is the alternative: sort all the edges and add each one unless Union-Find says it would close a cycle.',
    ],
    snippet: `seen, heap, total = set(), [(0, start)], 0
while len(seen) < n:
    cost, u = heapq.heappop(heap)
    if u in seen: continue
    seen.add(u); total += cost
    for v, w in adj[u]:
        if v not in seen: heapq.heappush(heap, (w, v))`,
  },
  {
    id: 'euler-path',
    name: 'Eulerian Path (Hierholzer)',
    kind: 'Technique',
    summary: 'A route that uses every edge exactly once.',
    body: [
      'Hierholzer\'s algorithm: walk along unused edges until you get stuck, and only then add the node you are stuck at to the route. Reversing that post-order list gives the path. Detours you discover later get spliced in automatically.',
      'To get the lexicographically smallest route, always take the smallest neighbour first. Sorting each adjacency list in reverse and popping from the end does exactly that.',
    ],
    snippet: `def visit(u):
    while adj[u]:
        visit(adj[u].pop())
    route.append(u)       # post-order
visit(start); route.reverse()`,
  },
  {
    id: 'binary-search-answer',
    name: 'Binary Search on the Answer',
    kind: 'Technique',
    summary: 'When "can it be done with value x?" turns from no to yes as x grows, binary-search x itself.',
    body: [
      'You don\'t search an array. You search a range of possible answers (an eating speed, a capacity, a number of days). Write a feasible(x) check, then find the smallest x where it returns True.',
      'Cost: O(log(range) × the cost of one feasibility check).',
    ],
    snippet: `lo, hi = 1, max_possible
while lo < hi:
    mid = (lo + hi) // 2
    if feasible(mid): hi = mid
    else: lo = mid + 1
return lo`,
  },
  {
    id: 'design',
    name: 'Data Structure Design',
    kind: 'Technique',
    summary: '"Implement a class that supports these operations in these time limits." Pick the right building blocks.',
    body: [
      'Start from the required complexities. O(1) lookup means a hash map. O(1) "recently used" ordering means a linked list (or Python\'s OrderedDict). "Current minimum" means a heap or an auxiliary stack. "Latest value before time t" means sorted lists plus binary search.',
      'Most design problems combine two structures, each covering what the other is bad at. An LRU cache, for example, is a hash map plus a doubly linked list.',
    ],
    snippet: `class LRU:
    def __init__(self, cap):
        self.cap, self.d = cap, OrderedDict()
    def get(self, k):
        if k not in self.d: return -1
        self.d.move_to_end(k); return self.d[k]`,
  },
]

export const conceptById = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]))
