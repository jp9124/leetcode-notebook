import type { ConceptLangTable } from '../conceptLangs'

/** Per-language notes for techniques: what changes when the pattern leaves Python. */
export const TECHNIQUES: ConceptLangTable = {
  'two-pointers': {
    cpp: {
      body: ["Use `int` indices, or iterators. If you use `size_t`, watch `r = n - 1` when n is 0 and any `r--` past zero: unsigned values wrap around to huge numbers. `std::swap(a[l], a[r])` and `std::reverse` cover the common in-place moves."],
      snippet: `int l = 0, r = (int)a.size() - 1;
while (l < r) {
    int s = a[l] + a[r];
    if (s == target) break;
    if (s < target) l++; else r--;
}
reverse(a.begin(), a.end());`,
    },
    java: {
      body: ["Same shape as the Python. For strings, convert once with `toCharArray()` when you need to swap characters, because `String` is immutable. `charAt` is fine for read-only scans."],
      snippet: `int l = 0, r = a.length - 1;
while (l < r) {
    int s = a[l] + a[r];
    if (s == target) break;
    if (s < target) l++; else r--;
}
char[] cs = s.toCharArray();`,
    },
    js: {
      body: ["Same shape. Swap with destructuring, `[a[l], a[r]] = [a[r], a[l]]`. Strings are immutable, so split into an array for in-place edits."],
      snippet: `let l = 0, r = a.length - 1;
while (l < r) {
    const s = a[l] + a[r];
    if (s === target) break;
    if (s < target) l++; else r--;
}
[a[0], a[1]] = [a[1], a[0]];`,
    },
    rust: {
      body: ["Indices are `usize`, so `r -= 1` at 0 panics in debug builds. Loop with `while l < r` and only decrement while `r > l`, or use signed `i32` indices with casts. Slices offer `swap(i, j)` and `reverse()`."],
      snippet: `let (mut l, mut r) = (0, a.len() - 1);   // a must be non-empty
while l < r {
    let s = a[l] + a[r];
    if s == target { break; }
    if s < target { l += 1 } else { r -= 1 }
}
a.swap(0, 1);`,
    },
  },
  'sliding-window': {
    cpp: {
      body: ["Track character counts in an `int cnt[128]` (ASCII) or `array<int, 26>`. That's quicker than a map, and the window size is just `r - l + 1`."],
      snippet: `int cnt[128] = {}, best = 0;
for (int l = 0, r = 0; r < (int)s.size(); r++) {
    cnt[s[r]]++;
    while (cnt[s[r]] > 1) cnt[s[l++]]--;   // shrink until valid
    best = max(best, r - l + 1);
}`,
    },
    java: {
      body: ["`int[128]` indexed by `char` works directly, because `char` widens to `int`. Read characters with `s.charAt(i)`."],
      snippet: `int[] cnt = new int[128];
int best = 0;
for (int l = 0, r = 0; r < s.length(); r++) {
    cnt[s.charAt(r)]++;
    while (cnt[s.charAt(r)] > 1) cnt[s.charAt(l++)]--;
    best = Math.max(best, r - l + 1);
}`,
    },
    js: {
      body: ["Use a `Map` for counts, or an `Array(128).fill(0)` indexed by `s.charCodeAt(i)`. Delete zero counts from the `Map` if you rely on `map.size`."],
      snippet: `const cnt = new Map();
let best = 0;
for (let l = 0, r = 0; r < s.length; r++) {
    cnt.set(s[r], (cnt.get(s[r]) ?? 0) + 1);
    while (cnt.get(s[r]) > 1) cnt.set(s[l], cnt.get(s[l++]) - 1);
    best = Math.max(best, r - l + 1);
}`,
    },
    rust: {
      body: ["Work on `s.as_bytes()` so you can index by position, and count with `[usize; 128]`. Going through `chars()` gives you no random access."],
      snippet: `let b = s.as_bytes();
let (mut cnt, mut l, mut best) = ([0usize; 128], 0, 0);
for r in 0..b.len() {
    cnt[b[r] as usize] += 1;
    while cnt[b[r] as usize] > 1 { cnt[b[l] as usize] -= 1; l += 1; }
    best = best.max(r - l + 1);
}`,
    },
  },
  'kadane': {
    cpp: {
      body: ["Seed with `nums[0]` rather than `INT_MIN`, so the sum can't overflow. If sums might exceed 2³¹, use `long long`."],
      snippet: `int cur = nums[0], best = nums[0];
for (size_t i = 1; i < nums.size(); i++) {
    cur = max(nums[i], cur + nums[i]);
    best = max(best, cur);
}`,
    },
    java: {
      body: ["Same as C++. Seed with the first element, and switch to `long` if the running sum can overflow `int`."],
      snippet: `int cur = nums[0], best = nums[0];
for (int i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
}`,
    },
    js: {
      body: ["Numbers are doubles, so overflow isn't a concern at LeetCode sizes. `-Infinity` makes a clean seed."],
      snippet: `let cur = 0, best = -Infinity;
for (const x of nums) {
    cur = Math.max(x, cur + x);
    best = Math.max(best, cur);
}`,
    },
    rust: {
      body: ["A `fold` with a `(cur, best)` tuple expresses it in one expression. The explicit loop is just as idiomatic."],
      snippet: `let (_, best) = nums[1..].iter().fold((nums[0], nums[0]), |(cur, best), &x| {
    let cur = x.max(cur + x);
    (cur, best.max(cur))
});`,
    },
  },
  'prefix-suffix': {
    cpp: {
      body: ["`std::partial_sum` (from <numeric>) builds prefix sums in one call. For a prefix array with a leading 0, size it n + 1 and fill it with a loop."],
      snippet: `vector<int> pre(n + 1, 0);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
int rangeSum = pre[r + 1] - pre[l];           // sum of a[l..r]
partial_sum(a.begin(), a.end(), out.begin()); // running totals`,
    },
    java: {
      body: ["Use an `int[n + 1]` prefix array. `Arrays.parallelPrefix(arr, Integer::sum)` does it in place, but a loop is clearer."],
      snippet: `int[] pre = new int[n + 1];
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
int rangeSum = pre[r + 1] - pre[l];`,
    },
    js: {
      body: ["Build the prefix array with a loop. `reduce` can do it, but the loop is easier to read."],
      snippet: `const pre = [0];
for (const x of a) pre.push(pre.at(-1) + x);
const rangeSum = pre[r + 1] - pre[l];`,
    },
    rust: {
      body: ["`scan` is the iterator for running state: `a.iter().scan(0, |s, &x| { *s += x; Some(*s) })` yields the prefix sums lazily."],
      snippet: `let pre: Vec<i32> = std::iter::once(0)
    .chain(a.iter().scan(0, |s, &x| { *s += x; Some(*s) }))
    .collect();
let range_sum = pre[r + 1] - pre[l];`,
    },
  },
  'binary-search': {
    cpp: {
      body: [
        "`std::lower_bound(b, e, x)` returns the first position ≥ x (that's `bisect_left`), and `upper_bound` returns the first > x (`bisect_right`). Both return iterators: subtract `begin()` to get an index. `binary_search` gives just a bool.",
        "For a hand-written search, compute `mid = lo + (hi - lo) / 2` so the sum can't overflow.",
      ],
      ops: [["lower_bound(b, e, x) - b", "bisect_left"], ["upper_bound(b, e, x) - b", "bisect_right"], ["binary_search(b, e, x)", "bool"]],
      snippet: `vector<int> a = {1, 3, 3, 7};
int i = lower_bound(a.begin(), a.end(), 3) - a.begin();   // 1
int j = upper_bound(a.begin(), a.end(), 3) - a.begin();   // 3
int lo = 0, hi = (int)a.size() - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
}`,
    },
    java: {
      body: [
        "`Arrays.binarySearch(a, x)` returns the index if found, otherwise `-(insertionPoint) - 1`. With duplicates it may return *any* matching index, so write your own `lowerBound` when you need the first one. `Collections.binarySearch` does the same for lists.",
      ],
      ops: [["Arrays.binarySearch(a, x)", "index or -(ins)-1"], ["lo + (hi - lo) / 2", "safe mid"]],
      snippet: `int[] a = {1, 3, 3, 7};
int k = Arrays.binarySearch(a, 5);   // -4 -> insertion point 3
int ins = k >= 0 ? k : -k - 1;
int lo = 0, hi = a.length;           // first index with a[i] >= x
while (lo < hi) {
    int mid = (lo + hi) >>> 1;       // unsigned shift: overflow-safe
    if (a[mid] < x) lo = mid + 1; else hi = mid;
}`,
    },
    js: {
      body: ["JS has no built-in binary search. Write the loop, using `(lo + hi) >> 1` for the midpoint (safe below 2³¹) or `Math.floor((lo + hi) / 2)`."],
      snippet: `function bisectLeft(a, x) {
    let lo = 0, hi = a.length;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (a[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}`,
    },
    rust: {
      body: [
        "`slice.binary_search(&x)` returns `Ok(index)` or `Err(insertion_point)`. `partition_point(|&v| v < x)` is exactly `bisect_left`, and `|&v| v <= x` gives `bisect_right`.",
      ],
      ops: [["a.binary_search(&x)", "Ok(i) / Err(ins)"], ["a.partition_point(|&v| v < x)", "bisect_left"], ["a.partition_point(|&v| v <= x)", "bisect_right"]],
      snippet: `let a = [1, 3, 3, 7];
let i = a.partition_point(|&v| v < 3);    // 1
let j = a.partition_point(|&v| v <= 3);   // 3
match a.binary_search(&5) {
    Ok(idx) => {}
    Err(ins) => {}                        // 3
}`,
    },
  },
  'dynamic-programming': {
    cpp: {
      body: [
        "Write tables as `vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0))`. Pick the element type with care: counting problems can overflow, so `long long` or `unsigned` (wraps modulo 2³²) are common, and `vector<bool>` is bit-packed and slower to index.",
      ],
      snippet: `vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
for (int i = m - 1; i >= 0; i--)
    for (int j = n - 1; j >= 0; j--)
        dp[i][j] = a[i] == b[j] ? 1 + dp[i + 1][j + 1]
                                : max(dp[i + 1][j], dp[i][j + 1]);`,
    },
    java: {
      body: ["`new int[m + 1][n + 1]` is zero-filled, `boolean[][]` starts all `false`, and `Arrays.fill` handles any other start value, one row at a time. `int` overflow wraps silently, so think about `long`."],
      snippet: `int[][] dp = new int[m + 1][n + 1];
for (int i = m - 1; i >= 0; i--)
    for (int j = n - 1; j >= 0; j--)
        dp[i][j] = a.charAt(i) == b.charAt(j) ? 1 + dp[i + 1][j + 1]
                                               : Math.max(dp[i + 1][j], dp[i][j + 1]);
int[] row = new int[n]; Arrays.fill(row, Integer.MAX_VALUE);`,
    },
    js: {
      body: ["Build 2-D tables with `Array.from({length: m + 1}, () => new Array(n + 1).fill(0))`. **Never** use `new Array(m).fill(new Array(n))`: every row would be the same array, the same trap as Python's `[[0] * n] * m`."],
      snippet: `const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
        dp[i][j] = a[i] === b[j] ? 1 + dp[i + 1][j + 1]
                                 : Math.max(dp[i + 1][j], dp[i][j + 1]);`,
    },
    rust: {
      body: ["`vec![vec![0; n + 1]; m + 1]` clones the inner vector, so the rows are independent. Loop backwards with `(0..m).rev()`. For overflow-prone counts use `u64`, or `wrapping_add` on `u32`."],
      snippet: `let mut dp = vec![vec![0; n + 1]; m + 1];
for i in (0..m).rev() {
    for j in (0..n).rev() {
        dp[i][j] = if a[i] == b[j] { 1 + dp[i + 1][j + 1] }
                   else { dp[i + 1][j].max(dp[i][j + 1]) };
    }
}`,
    },
  },
  'dfs-recursion': {
    cpp: {
      body: [
        "Recursive helpers are usually private member functions, sharing state through member variables. A local lambda can't call itself directly: use `function<int(TreeNode*)> dfs = [&](TreeNode* n) { ... dfs(n->left) ... };` or C++23's `this auto&& self`.",
        "The default stack (around 8 MB on Linux) handles depths in the tens of thousands. Extremely deep recursion needs an explicit stack.",
      ],
      snippet: `int best = 0;
function<int(TreeNode*)> height = [&](TreeNode* n) -> int {
    if (!n) return 0;
    int l = height(n->left), r = height(n->right);
    best = max(best, l + r);         // captured by reference
    return 1 + max(l, r);
};
height(root);`,
    },
    java: {
      body: ["Use private helper methods plus fields for shared state like `best`. Lambdas can't reassign captured locals, so `int[] best = {0}` (a one-element array) is the common workaround inside a single method."],
      snippet: `private int best = 0;

private int height(TreeNode n) {
    if (n == null) return 0;
    int l = height(n.left), r = height(n.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
}`,
    },
    js: {
      body: ["Inner arrow functions close over `let` variables and can reassign them, so `nonlocal` isn't needed. Recursion depth tops out around 10k frames in V8, so convert very deep DFS to an explicit stack."],
      snippet: `let best = 0;
const height = (n) => {
    if (!n) return 0;
    const l = height(n.left), r = height(n.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
};
height(root);`,
    },
    rust: {
      body: [
        "Closures can't recurse, so use a nested `fn` and pass shared state in as `&mut` parameters, for example `fn dfs(node: &Node, best: &mut i32) -> i32`. That explicit threading replaces `nonlocal`.",
      ],
      snippet: `fn height(n: &Option<Rc<RefCell<TreeNode>>>, best: &mut i32) -> i32 {
    let Some(n) = n else { return 0 };
    let n = n.borrow();
    let (l, r) = (height(&n.left, best), height(&n.right, best));
    *best = (*best).max(l + r);
    1 + l.max(r)
}`,
    },
  },
  'bfs': {
    cpp: {
      body: ["Use `std::queue` with `push`, `front` and `pop`. For level-order traversal, snapshot `q.size()` at the start of each level. Pairs (`queue<pair<int,int>>`) hold grid cells."],
      snippet: `queue<TreeNode*> q;
if (root) q.push(root);
while (!q.empty()) {
    for (int k = q.size(); k > 0; k--) {     // one level
        TreeNode* n = q.front(); q.pop();
        if (n->left) q.push(n->left);
        if (n->right) q.push(n->right);
    }
}`,
    },
    java: {
      body: ["Use `Queue<T> q = new ArrayDeque<>()` with `offer` and `poll`. `ArrayDeque` rejects `null`s, so check children before enqueueing."],
      snippet: `Queue<TreeNode> q = new ArrayDeque<>();
if (root != null) q.offer(root);
while (!q.isEmpty()) {
    for (int k = q.size(); k > 0; k--) {
        TreeNode n = q.poll();
        if (n.left != null) q.offer(n.left);
        if (n.right != null) q.offer(n.right);
    }
}`,
    },
    js: {
      body: ["Avoid `shift()`, which is O(n). Process the tree level by level into a fresh array, or keep a head index."],
      snippet: `let level = root ? [root] : [];
while (level.length) {
    const next = [];
    for (const n of level) {
        if (n.left) next.push(n.left);
        if (n.right) next.push(n.right);
    }
    level = next;
}`,
    },
    rust: {
      body: ["Use a `VecDeque` with `while let Some(x) = q.pop_front()`. For levels, loop `for _ in 0..q.len()`, since the length is read once at the start."],
      snippet: `use std::collections::VecDeque;

let mut q = VecDeque::from([start]);
let mut seen = vec![false; n];
seen[start] = true;
while let Some(u) = q.pop_front() {
    for &v in &adj[u] {
        if !seen[v] { seen[v] = true; q.push_back(v); }
    }
}`,
    },
  },
  'topological-sort': {
    cpp: {
      body: ["Kahn's algorithm uses a `vector<int> indeg(n)` and a `queue<int>`. If the output has fewer than n nodes, the graph has a cycle."],
      snippet: `vector<int> indeg(n), order;
for (int u = 0; u < n; u++) for (int v : adj[u]) indeg[v]++;
queue<int> q;
for (int u = 0; u < n; u++) if (!indeg[u]) q.push(u);
while (!q.empty()) {
    int u = q.front(); q.pop(); order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
}
bool ok = (int)order.size() == n;`,
    },
    java: {
      body: ["Same as Kahn's above: an `int[] indeg`, an `ArrayDeque<Integer>`, and an output array plus counter."],
      snippet: `int[] indeg = new int[n];
for (List<Integer> out : adj) for (int v : out) indeg[v]++;
Deque<Integer> q = new ArrayDeque<>();
for (int u = 0; u < n; u++) if (indeg[u] == 0) q.offer(u);
List<Integer> order = new ArrayList<>();
while (!q.isEmpty()) {
    int u = q.poll(); order.add(u);
    for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
}`,
    },
    js: {
      body: ["An array works as the queue here: process it with a head index or a plain `for` loop while pushing new nodes onto the end."],
      snippet: `const indeg = new Array(n).fill(0);
for (const out of adj) for (const v of out) indeg[v]++;
const order = [];
for (let u = 0; u < n; u++) if (!indeg[u]) order.push(u);
for (let i = 0; i < order.length; i++)          // order doubles as the queue
    for (const v of adj[order[i]]) if (--indeg[v] === 0) order.push(v);
const ok = order.length === n;`,
    },
    rust: {
      body: ["Use a `VecDeque` plus a `Vec<usize>` of in-degrees. Decrement and test in two steps, because Rust has no `--x` expression."],
      snippet: `let mut indeg = vec![0; n];
for out in &adj { for &v in out { indeg[v] += 1; } }
let mut q: VecDeque<usize> = (0..n).filter(|&u| indeg[u] == 0).collect();
let mut order = vec![];
while let Some(u) = q.pop_front() {
    order.push(u);
    for &v in &adj[u] {
        indeg[v] -= 1;
        if indeg[v] == 0 { q.push_back(v); }
    }
}`,
    },
  },
  'grid-dfs': {
    cpp: {
      body: ["Bounds-check *before* indexing: `r >= 0 && r < R && ...` short-circuits. A direction array, `int D[] = {0, 1, 0, -1, 0}`, gives the four neighbours as `(D[k], D[k+1])`. Pass the grid by reference (`vector<vector<char>>&`) to avoid copying it on every call."],
      snippet: `void dfs(vector<vector<char>>& g, int r, int c) {
    if (r < 0 || r >= (int)g.size() || c < 0 || c >= (int)g[0].size() || g[r][c] != '1') return;
    g[r][c] = '0';                         // mark visited in place
    dfs(g, r + 1, c); dfs(g, r - 1, c);
    dfs(g, r, c + 1); dfs(g, r, c - 1);
}`,
    },
    java: {
      body: ["Same as C++, with an `int[][] DIRS = {{1,0},{-1,0},{0,1},{0,-1}}` constant. `char[][]` grids from LeetCode can be marked in place."],
      snippet: `private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
void dfs(char[][] g, int r, int c) {
    if (r < 0 || r >= g.length || c < 0 || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';
    for (int[] d : DIRS) dfs(g, r + d[0], c + d[1]);
}`,
    },
    js: {
      body: ["Out-of-range indexing returns `undefined` rather than throwing, but `g[-1][c]` throws because `g[-1]` is itself `undefined`. Keep the explicit bounds checks."],
      snippet: `const dfs = (r, c) => {
    if (r < 0 || r >= g.length || c < 0 || c >= g[0].length || g[r][c] !== '1') return;
    g[r][c] = '0';
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dfs(r + dr, c + dc);
};`,
    },
    rust: {
      body: [
        "Indices are `usize`, so `r - 1` at 0 underflows. Do neighbour arithmetic in `i32` and check bounds before casting back, or use `r.checked_sub(1)` / `wrapping_add` and compare against the length. Pass the grid as `&mut Vec<Vec<char>>`.",
      ],
      snippet: `fn dfs(g: &mut Vec<Vec<char>>, r: usize, c: usize) {
    if g[r][c] != '1' { return; }
    g[r][c] = '0';
    for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
        let (nr, nc) = (r as i32 + dr, c as i32 + dc);
        if nr >= 0 && nc >= 0 && (nr as usize) < g.len() && (nc as usize) < g[0].len() {
            dfs(g, nr as usize, nc as usize);
        }
    }
}`,
    },
  },
  'backtracking': {
    cpp: {
      body: ["Keep `path` and `res` as members (or `&` parameters). `res.push_back(path)` *copies* the vector, which is the snapshot you want. Undo with `pop_back()` after the recursive call."],
      snippet: `vector<vector<int>> res;
vector<int> path;
void bt(vector<int>& nums, int start) {
    res.push_back(path);                   // copy = snapshot
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);
        bt(nums, i + 1);
        path.pop_back();                   // undo
    }
}`,
    },
    java: {
      body: ["**Snapshot with `new ArrayList<>(path)`**. Adding `path` itself stores a reference to the one list you keep mutating, so every result ends up empty. Remove the last element with `path.remove(path.size() - 1)`, which removes by index."],
      snippet: `List<List<Integer>> res = new ArrayList<>();
List<Integer> path = new ArrayList<>();
void bt(int[] nums, int start) {
    res.add(new ArrayList<>(path));        // snapshot!
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);
        bt(nums, i + 1);
        path.remove(path.size() - 1);      // by index, not by value
    }
}`,
    },
    js: {
      body: ["Snapshot with `[...path]` or `path.slice()`. Arrays are references, exactly as in Python."],
      snippet: `const res = [], path = [];
const bt = (start) => {
    res.push([...path]);                   // snapshot
    for (let i = start; i < nums.length; i++) {
        path.push(nums[i]);
        bt(i + 1);
        path.pop();
    }
};
bt(0);`,
    },
    rust: {
      body: ["Pass `path: &mut Vec<T>` and `res: &mut Vec<Vec<T>>` into a nested `fn`. `path.clone()` is the snapshot. For a lot of shared state, bundle it into a struct and pass that as `&mut`."],
      snippet: `fn bt(nums: &[i32], start: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) {
    res.push(path.clone());                // snapshot
    for i in start..nums.len() {
        path.push(nums[i]);
        bt(nums, i + 1, path, res);
        path.pop();
    }
}`,
    },
  },
  'intervals': {
    cpp: {
      body: ["`sort(iv.begin(), iv.end())` orders `vector<vector<int>>` by start, then end, with no comparator. Merge into `res.back()` by reference."],
      snippet: `sort(iv.begin(), iv.end());
vector<vector<int>> res;
for (auto& x : iv) {
    if (!res.empty() && x[0] <= res.back()[1])
        res.back()[1] = max(res.back()[1], x[1]);
    else
        res.push_back(x);
}`,
    },
    java: {
      body: ["`int[][]` needs a comparator: `Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]))`. Collect into a `List<int[]>`, then call `toArray(new int[0][])`."],
      snippet: `Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
List<int[]> res = new ArrayList<>();
for (int[] x : iv) {
    if (!res.isEmpty() && x[0] <= res.get(res.size() - 1)[1])
        res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], x[1]);
    else res.add(x);
}
int[][] out = res.toArray(new int[0][]);`,
    },
    js: {
      body: ["Sort with `(a, b) => a[0] - b[0]`. Without a comparator, the default sort would compare `\"10,2\"` against `\"9,1\"` as strings."],
      snippet: `iv.sort((a, b) => a[0] - b[0]);
const res = [];
for (const [s, e] of iv) {
    if (res.length && s <= res.at(-1)[1]) res.at(-1)[1] = Math.max(res.at(-1)[1], e);
    else res.push([s, e]);
}`,
    },
    rust: {
      body: ["`Vec<Vec<i32>>` implements `Ord`, so `sort_unstable()` sorts lexicographically. `last_mut()` gives the merge target. `windows(2)` makes adjacent-pair checks a single line."],
      snippet: `iv.sort_unstable();
let mut res: Vec<Vec<i32>> = vec![];
for x in iv {
    match res.last_mut() {
        Some(last) if x[0] <= last[1] => last[1] = last[1].max(x[1]),
        _ => res.push(x),
    }
}
let no_overlap = res.windows(2).all(|w| w[0][1] <= w[1][0]);`,
    },
  },
  'fast-slow': {
    cpp: {
      body: ["Raw pointers make this easy: `slow = slow->next; fast = fast->next->next`. Check `fast && fast->next` before the double hop."],
      snippet: `ListNode *slow = head, *fast = head;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;         // pointer identity
}`,
    },
    java: {
      body: ["Same as C++. `==` on objects compares references, which is exactly the identity check you need."],
      snippet: `ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}`,
    },
    js: {
      body: ["Use `===` for object identity. Optional chaining (`fast?.next`) is handy for the guard."],
      snippet: `let slow = head, fast = head;
while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
}`,
    },
    rust: {
      body: [
        "With `Option<Box<ListNode>>`, two *shared* (`&`) cursors are fine for read-only walks such as finding the middle. Cycles can't exist with `Box`, so cycle detection needs `Rc<RefCell<...>>` and `Rc::ptr_eq`. For split-and-mutate, count the length first.",
      ],
      snippet: `// middle of the list with two shared borrows
let (mut slow, mut fast) = (&head, &head);
while let Some(f) = fast {
    match &f.next {
        Some(f2) => { fast = &f2.next; slow = &slow.as_ref().unwrap().next; }
        None => break,
    }
}`,
    },
  },
  'expand-center': {
    cpp: {
      body: ["Use `int` indices so `l` can go to -1. Take the answer with `s.substr(start, len)`, where the second argument is a length, not an end index."],
      snippet: `auto expand = [&](int l, int r) {
    while (l >= 0 && r < (int)s.size() && s[l] == s[r]) { l--; r++; }
    return r - l - 1;                      // length of the palindrome
};
// best = s.substr(start, len);`,
    },
    java: {
      body: ["`s.substring(begin, end)` takes an end index, as Python slices do. Compare characters with `charAt`."],
      snippet: `int expand(String s, int l, int r) {
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
    return r - l - 1;
}`,
    },
    js: {
      body: ["`s.slice(l, r)` mirrors Python slicing, and negative indices count from the end, just as in Python."],
      snippet: `const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    return [l + 1, r];                     // s.slice(l + 1, r)
};`,
    },
    rust: {
      body: ["Work on bytes with **signed** indices, because `l` must reach -1, then slice `&s[lo..hi]` at the end. Byte slicing is only valid on char boundaries, which ASCII input always satisfies."],
      snippet: `let b = s.as_bytes();
let expand = |mut l: i32, mut r: i32| {
    while l >= 0 && (r as usize) < b.len() && b[l as usize] == b[r as usize] { l -= 1; r += 1; }
    ((l + 1) as usize, r as usize)         // &s[lo..hi]
};`,
    },
  },
  'greedy': {
    cpp: {
      body: ["Greedy code is mostly sort-then-scan, so the C++ notes come down to `sort` with a lambda and `max`/`min`. Use `long long` if running totals might overflow."],
      snippet: `sort(iv.begin(), iv.end(), [](auto& a, auto& b) { return a[1] < b[1]; });
int end = INT_MIN, kept = 0;
for (auto& x : iv) if (x[0] >= end) { end = x[1]; kept++; }`,
    },
    java: {
      body: ["Sort with a `Comparator`, then scan. `Integer.compare` avoids the subtraction overflow that `a[1] - b[1]` can hit with extreme values."],
      snippet: `Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));
int end = Integer.MIN_VALUE, kept = 0;
for (int[] x : iv) if (x[0] >= end) { end = x[1]; kept++; }`,
    },
    js: {
      body: ["Remember the numeric comparator in `sort`. `Math.max`/`Math.min` and `-Infinity` cover the rest."],
      snippet: `iv.sort((a, b) => a[1] - b[1]);
let end = -Infinity, kept = 0;
for (const [s, e] of iv) if (s >= end) { end = e; kept++; }`,
    },
    rust: {
      body: ["Use `sort_unstable_by_key` and then a loop, or `fold` when the state is small. `i32::MIN` stands in for -infinity."],
      snippet: `iv.sort_unstable_by_key(|x| x[1]);
let (mut end, mut kept) = (i32::MIN, 0);
for x in &iv { if x[0] >= end { end = x[1]; kept += 1; } }`,
    },
  },
  'memoization': {
    cpp: {
      body: ["There's no `@cache`. Use a member `vector` memo with a sentinel (−1, or 0 when valid answers are ≥ 1), or an `unordered_map<long long, int>` keyed by `r * C + c`. `return memo[r][c] = ans;` stores and returns in one statement."],
      snippet: `vector<vector<int>> memo;                  // -1 = unknown
int f(int i, int j) {
    if (i == m || j == n) return 0;
    int& m_ = memo[i][j];                  // reference into the table
    if (m_ != -1) return m_;
    return m_ = /* recurrence */ 0;
}`,
    },
    java: {
      body: ["Use an `int[][] memo` filled with −1, or a `Map<Integer, Integer>`. `Integer[][]` lets `null` mean \"unknown\" when every int is a valid answer."],
      snippet: `private Integer[][] memo;
int f(int i, int j) {
    if (i == m || j == n) return 0;
    if (memo[i][j] != null) return memo[i][j];
    return memo[i][j] = /* recurrence */ 0;
}`,
    },
    js: {
      body: ["Use a `Map` with a number or string key. A tuple can't serve as a key by value, so encode it: `i * 1000 + j`, or `i + ',' + j`."],
      snippet: `const memo = new Map();
const f = (i, j) => {
    if (i === m || j === n) return 0;
    const key = i * (n + 1) + j;
    if (memo.has(key)) return memo.get(key);
    const ans = /* recurrence */ 0;
    memo.set(key, ans);
    return ans;
};`,
    },
    rust: {
      body: ["Pass a `&mut Vec<Vec<Option<i32>>>` (or a `HashMap<(usize, usize), i32>`) into a nested `fn`. `Option` says \"not computed yet\" without needing a sentinel value."],
      snippet: `fn f(i: usize, j: usize, memo: &mut Vec<Vec<Option<i32>>>) -> i32 {
    if let Some(v) = memo[i][j] { return v; }
    let ans = 0; // recurrence, calling f(.., memo)
    memo[i][j] = Some(ans);
    ans
}`,
    },
  },
  'monotonic-stack': {
    cpp: {
      body: ["Store **indices** in a `vector<int>`, so you can compute distances and still read values through the array. Check `!st.empty()` before `st.back()`."],
      snippet: `vector<int> st, ans(n, 0);
for (int i = 0; i < n; i++) {
    while (!st.empty() && t[st.back()] < t[i]) {
        ans[st.back()] = i - st.back();
        st.pop_back();
    }
    st.push_back(i);
}`,
    },
    java: {
      body: ["Use an `ArrayDeque<Integer>` with `push`, `peek` and `pop`, or a plain `int[]` plus a top pointer for speed."],
      snippet: `Deque<Integer> st = new ArrayDeque<>();
int[] ans = new int[n];
for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && t[st.peek()] < t[i]) {
        int j = st.pop();
        ans[j] = i - j;
    }
    st.push(i);
}`,
    },
    js: {
      body: ["Use an array with `push`, `pop` and `at(-1)`. The `while (st.length && ...)` guard matters, because `at(-1)` on an empty array is `undefined`."],
      snippet: `const st = [], ans = new Array(n).fill(0);
for (let i = 0; i < n; i++) {
    while (st.length && t[st.at(-1)] < t[i]) {
        const j = st.pop();
        ans[j] = i - j;
    }
    st.push(i);
}`,
    },
    rust: {
      body: ["`while let Some(&j) = st.last()` peeks without borrowing problems. Break out when the invariant holds."],
      snippet: `let (mut st, mut ans) = (Vec::<usize>::new(), vec![0; n]);
for i in 0..n {
    while let Some(&j) = st.last() {
        if t[j] >= t[i] { break; }
        ans[j] = (i - j) as i32;
        st.pop();
    }
    st.push(i);
}`,
    },
  },
  'shortest-path': {
    cpp: {
      body: ["For Dijkstra, use `priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>>` holding (dist, node), and skip stale entries with `if (d > dist[u]) continue;`. Use `INT_MAX` as unreachable, and guard additions so they can't overflow."],
      snippet: `vector<int> dist(n, INT_MAX);
priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
dist[src] = 0; pq.push({0, src});
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;             // stale
    for (auto [v, w] : adj[u])
        if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
}`,
    },
    java: {
      body: ["Use a `PriorityQueue<int[]>` ordered by `a[0]`. Fill `dist` with `Integer.MAX_VALUE` via `Arrays.fill`, and don't add to MAX_VALUE without checking first."],
      snippet: `int[] dist = new int[n];
Arrays.fill(dist, Integer.MAX_VALUE);
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
dist[src] = 0; pq.offer(new int[] {0, src});
while (!pq.isEmpty()) {
    int[] top = pq.poll(); int d = top[0], u = top[1];
    if (d > dist[u]) continue;
    for (int[] e : adj.get(u))
        if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.offer(new int[] {dist[e[0]], e[0]}); }
}`,
    },
    js: {
      body: ["Use the hand-rolled `Heap` (see the heap concept) with `(a, b) => a[0] < b[0]`. `Infinity` makes a clean unreachable value, and `Infinity + w` stays `Infinity`."],
      snippet: `const dist = new Array(n).fill(Infinity);
const pq = new Heap((a, b) => a[0] < b[0]);
dist[src] = 0; pq.push([0, src]);
while (pq.size) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u])
        if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
}`,
    },
    rust: {
      body: ["Use `BinaryHeap<Reverse<(i32, usize)>>`. `Option<i32>` or `i32::MAX` marks unreachable nodes. `while let Some(Reverse((d, u))) = pq.pop()` is the main loop."],
      snippet: `let mut dist = vec![i32::MAX; n];
let mut pq = BinaryHeap::from([Reverse((0, src))]);
dist[src] = 0;
while let Some(Reverse((d, u))) = pq.pop() {
    if d > dist[u] { continue; }
    for &(v, w) in &adj[u] {
        if d + w < dist[v] { dist[v] = d + w; pq.push(Reverse((dist[v], v))); }
    }
}`,
    },
  },
  'mst': {
    cpp: {
      body: ["Prim's uses a min-heap of (cost, node) plus a `vector<bool> inTree`. Kruskal's sorts the edges and unions them with a DSU (see Union-Find)."],
      snippet: `vector<bool> in(n);
priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
pq.push({0, 0});
int total = 0;
while (!pq.empty()) {
    auto [c, u] = pq.top(); pq.pop();
    if (in[u]) continue;
    in[u] = true; total += c;
    for (auto [v, w] : adj[u]) if (!in[v]) pq.push({w, v});
}`,
    },
    java: {
      body: ["Use `PriorityQueue<int[]>` and a `boolean[] inTree`, exactly like Dijkstra but keyed by edge weight instead of total distance."],
      snippet: `boolean[] in = new boolean[n];
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
pq.offer(new int[] {0, 0});
int total = 0;
while (!pq.isEmpty()) {
    int[] t = pq.poll();
    if (in[t[1]]) continue;
    in[t[1]] = true; total += t[0];
    for (int[] e : adj.get(t[1])) if (!in[e[0]]) pq.offer(new int[] {e[1], e[0]});
}`,
    },
    js: {
      body: ["Use the `Heap` class with `(a, b) => a[0] < b[0]` and a `Set` (or boolean array) of nodes already in the tree."],
      snippet: `const inTree = new Array(n).fill(false);
const pq = new Heap((a, b) => a[0] < b[0]);
pq.push([0, 0]);
let total = 0;
while (pq.size) {
    const [c, u] = pq.pop();
    if (inTree[u]) continue;
    inTree[u] = true; total += c;
    for (const [v, w] of adj[u]) if (!inTree[v]) pq.push([w, v]);
}`,
    },
    rust: {
      body: ["Use `BinaryHeap<Reverse<(i32, usize)>>` and a `Vec<bool>`. A `let Reverse((c, u)) = ...` pattern unwraps both layers at once."],
      snippet: `let mut in_tree = vec![false; n];
let mut pq = BinaryHeap::from([Reverse((0, 0usize))]);
let mut total = 0;
while let Some(Reverse((c, u))) = pq.pop() {
    if in_tree[u] { continue; }
    in_tree[u] = true;
    total += c;
    for &(v, w) in &adj[u] { if !in_tree[v] { pq.push(Reverse((w, v))); } }
}`,
    },
  },
  'euler-path': {
    cpp: {
      body: ["Hierholzer's algorithm needs to pop edges in lexical order cheaply. Sort the tickets in reverse so each adjacency `vector` hands out its smallest destination with `back()`/`pop_back()`. A `multiset` also works."],
      snippet: `unordered_map<string, vector<string>> adj;   // filled in reverse-sorted order
vector<string> route;
function<void(const string&)> visit = [&](const string& a) {
    while (!adj[a].empty()) {
        string b = adj[a].back(); adj[a].pop_back();
        visit(b);
    }
    route.push_back(a);
};
// reverse(route) at the end`,
    },
    java: {
      body: ["Give each airport a `PriorityQueue<String>` so `poll()` returns the smallest destination. Prepend each finished node to a `LinkedList` with `addFirst` and you skip the final reverse."],
      snippet: `Map<String, PriorityQueue<String>> adj = new HashMap<>();
LinkedList<String> route = new LinkedList<>();
void visit(String a) {
    PriorityQueue<String> out = adj.get(a);
    while (out != null && !out.isEmpty()) visit(out.poll());
    route.addFirst(a);
}`,
    },
    js: {
      body: ["Sort the tickets in reverse so `pop()` gives the smallest destination. The default string sort is correct here, because these really are strings."],
      snippet: `const adj = new Map();
for (const [a, b] of tickets.sort().reverse()) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a).push(b);
}
const route = [];
const visit = (a) => { const out = adj.get(a) ?? []; while (out.length) visit(out.pop()); route.push(a); };`,
    },
    rust: {
      body: ["`adj.get_mut(a).and_then(|v| v.pop())` takes an edge, and the mutable borrow ends before the recursive call, so the borrow checker is satisfied. Pass `adj` and `route` as `&mut`."],
      snippet: `fn visit(a: &str, adj: &mut HashMap<String, Vec<String>>, route: &mut Vec<String>) {
    while let Some(b) = adj.get_mut(a).and_then(|v| v.pop()) {
        visit(&b, adj, route);
    }
    route.push(a.to_string());
}`,
    },
  },
  'binary-search-answer': {
    cpp: {
      body: ["Search the answer range `[lo, hi]` with a `feasible(mid)` check. Accumulate in `long long` inside `feasible` (Koko's hours, for example), because sums of large counts overflow `int`."],
      snippet: `auto feasible = [&](int k) {
    long long hours = 0;
    for (int p : piles) hours += (p + k - 1) / k;   // ceil without floats
    return hours <= h;
};
int lo = 1, hi = *max_element(piles.begin(), piles.end());
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (feasible(mid)) hi = mid; else lo = mid + 1;
}`,
    },
    java: {
      body: ["Same shape. Use a `long` accumulator and integer ceiling division `(p + k - 1) / k`, which avoids `Math.ceil` and its floating-point rounding."],
      snippet: `int lo = 1, hi = Arrays.stream(piles).max().getAsInt();
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    long hours = 0;
    for (int p : piles) hours += (p + mid - 1) / mid;
    if (hours <= h) hi = mid; else lo = mid + 1;
}`,
    },
    js: {
      body: ["`/` is float division in JS: use `Math.ceil(p / k)` or `Math.floor(...)` for integer results, and `Math.floor((lo + hi) / 2)` (or `>> 1`) for the midpoint."],
      snippet: `let lo = 1, hi = Math.max(...piles);
while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const hours = piles.reduce((s, p) => s + Math.ceil(p / mid), 0);
    if (hours <= h) hi = mid; else lo = mid + 1;
}`,
    },
    rust: {
      body: ["`(p + k - 1) / k` (or `p.div_ceil(k)` on unsigned types) gives the ceiling. Sum into `i64` with `map(|&p| ... as i64).sum::<i64>()`."],
      snippet: `let (mut lo, mut hi) = (1, *piles.iter().max().unwrap());
while lo < hi {
    let mid = lo + (hi - lo) / 2;
    let hours: i64 = piles.iter().map(|&p| ((p + mid - 1) / mid) as i64).sum();
    if hours <= h as i64 { hi = mid } else { lo = mid + 1 }
}`,
    },
  },
  'design': {
    cpp: {
      body: ["A design problem is a `class` with private members and a public constructor plus methods, exactly the shape LeetCode's template gives you. Prefer value members (`unordered_map`, `vector`) over raw `new` where you can."],
      snippet: `class MinStack {
    vector<pair<int, int>> st;             // (value, min so far)
public:
    MinStack() {}
    void push(int x) { st.push_back({x, st.empty() ? x : min(x, st.back().second)}); }
    void pop() { st.pop_back(); }
    int top() { return st.back().first; }
    int getMin() { return st.back().second; }
};`,
    },
    java: {
      body: ["Write a class with `private final` collection fields initialized inline or in the constructor. Ready-made structures help: `LinkedHashMap(cap, 0.75f, true)` with `removeEldestEntry` is a complete LRU cache."],
      snippet: `class MinStack {
    private final Deque<int[]> st = new ArrayDeque<>();   // {value, min so far}
    public void push(int x) { st.push(new int[] {x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}`,
    },
    js: {
      body: ["Use a `class` with fields set in the `constructor`. Since `Map` keeps insertion order, delete-then-set moves a key to the end, and `map.keys().next().value` reads the oldest key. That's an LRU cache with no linked list."],
      snippet: `class MinStack {
    constructor() { this.st = []; }        // [value, min so far]
    push(x) { this.st.push([x, this.st.length ? Math.min(x, this.st.at(-1)[1]) : x]); }
    pop() { this.st.pop(); }
    top() { return this.st.at(-1)[0]; }
    getMin() { return this.st.at(-1)[1]; }
}`,
    },
    rust: {
      body: ["Use a `struct` plus an `impl` with `fn new() -> Self`. Methods that mutate take `&mut self`, and read-only ones take `&self`. LeetCode's Rust template follows this shape."],
      snippet: `struct MinStack { st: Vec<(i32, i32)> }   // (value, min so far)

impl MinStack {
    fn new() -> Self { MinStack { st: vec![] } }
    fn push(&mut self, x: i32) {
        let m = self.st.last().map_or(x, |&(_, m)| m.min(x));
        self.st.push((x, m));
    }
    fn pop(&mut self) { self.st.pop(); }
    fn top(&self) -> i32 { self.st.last().unwrap().0 }
    fn get_min(&self) -> i32 { self.st.last().unwrap().1 }
}`,
    },
  },
}
