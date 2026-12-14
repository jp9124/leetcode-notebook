import type { ImplTable } from '../lang'

/** Top Interview 150 Kadane, heap, math and multidimensional DP, plus Grind 75 job scheduling. */
const JS_HEAP = '`Heap` is the small binary heap from Merge k Sorted Lists and the Heap concept page. JS has no built-in heap, so paste it above this solution on LeetCode.'

export const TI150_G: ImplTable = {
  'maximum-sum-circular-subarray': {
    cpp: `class Solution {
public:
    int maxSubarraySumCircular(vector<int>& nums) { @@1
        int total = 0, curMax = 0, curMin = 0; @@2,3
        int bestMax = nums[0], bestMin = nums[0]; @@4
        for (int x : nums) { @@5
            curMax = max(curMax + x, x); @@6
            bestMax = max(bestMax, curMax); @@7
            curMin = min(curMin + x, x); @@8
            bestMin = min(bestMin, curMin); @@9
            total += x; @@10
        }
        if (bestMax < 0) @@11
            return bestMax;                // all negative @@12
        return max(bestMax, total - bestMin); @@13
    }
};`,
    java: `class Solution {
    public int maxSubarraySumCircular(int[] nums) { @@1
        int total = 0, curMax = 0, curMin = 0; @@2,3
        int bestMax = nums[0], bestMin = nums[0]; @@4
        for (int x : nums) { @@5
            curMax = Math.max(curMax + x, x); @@6
            bestMax = Math.max(bestMax, curMax); @@7
            curMin = Math.min(curMin + x, x); @@8
            bestMin = Math.min(bestMin, curMin); @@9
            total += x; @@10
        }
        if (bestMax < 0) @@11
            return bestMax;                // all negative @@12
        return Math.max(bestMax, total - bestMin); @@13
    }
}`,
    js: `function maxSubarraySumCircular(nums) { @@1
    let total = 0, curMax = 0, curMin = 0; @@2,3
    let bestMax = nums[0], bestMin = nums[0]; @@4
    for (const x of nums) { @@5
        curMax = Math.max(curMax + x, x); @@6
        bestMax = Math.max(bestMax, curMax); @@7
        curMin = Math.min(curMin + x, x); @@8
        bestMin = Math.min(bestMin, curMin); @@9
        total += x; @@10
    }
    if (bestMax < 0) @@11
        return bestMax;                // all negative @@12
    return Math.max(bestMax, total - bestMin); @@13
}`,
    rust: `impl Solution {
    pub fn max_subarray_sum_circular(nums: Vec<i32>) -> i32 { @@1
        let (mut total, mut cur_max, mut cur_min) = (0, 0, 0); @@2,3
        let (mut best_max, mut best_min) = (nums[0], nums[0]); @@4
        for &x in &nums { @@5
            cur_max = (cur_max + x).max(x); @@6
            best_max = best_max.max(cur_max); @@7
            cur_min = (cur_min + x).min(x); @@8
            best_min = best_min.min(cur_min); @@9
            total += x; @@10
        }
        if best_max < 0 { @@11
            return best_max;               // all negative @@12
        }
        best_max.max(total - best_min) @@13
    }
}`,
    notes: {
      cpp: 'Sums stay within 3 × 10⁴ × 3 × 10⁴ = 9 × 10⁸, which fits an `int`.',
      java: 'The same single pass. `Math.max` and `Math.min` work on ints.',
      js: 'Five running numbers. No arrays needed.',
      rust: '`.max()` and `.min()` are methods on `i32`, so the updates chain naturally.',
    },
  },
  ipo: {
    cpp: `class Solution {
public:
    int findMaximizedCapital(int k, int w, vector<int>& profits, vector<int>& capital) { @@3
        vector<pair<int, int>> projects; @@4
        for (int j = 0; j < (int)profits.size(); j++) projects.push_back({capital[j], profits[j]}); @@4
        sort(projects.begin(), projects.end()); @@4
        priority_queue<int> avail;         // max-heap by default @@5
        int i = 0; @@6
        while (k--) { @@7
            while (i < (int)projects.size() && projects[i].first <= w) @@8
                avail.push(projects[i++].second); @@9,10
            if (avail.empty()) @@11
                break; @@12
            w += avail.top(); avail.pop(); @@13
        }
        return w; @@14
    }
};`,
    java: `class Solution {
    public int findMaximizedCapital(int k, int w, int[] profits, int[] capital) { @@3
        int n = profits.length; @@4
        Integer[] order = new Integer[n]; @@4
        for (int j = 0; j < n; j++) order[j] = j; @@4
        Arrays.sort(order, (a, b) -> capital[a] - capital[b]); @@4
        PriorityQueue<Integer> avail = new PriorityQueue<>(Collections.reverseOrder()); @@5
        int i = 0; @@6
        while (k-- > 0) { @@7
            while (i < n && capital[order[i]] <= w) @@8
                avail.offer(profits[order[i++]]); @@9,10
            if (avail.isEmpty()) @@11
                break; @@12
            w += avail.poll(); @@13
        }
        return w; @@14
    }
}`,
    js: `function findMaximizedCapital(k, w, profits, capital) { @@3
    const projects = capital.map((c, j) => [c, profits[j]]).sort((a, b) => a[0] - b[0]); @@4
    const avail = new Heap((a, b) => a > b);   // max-heap of profits @@5
    let i = 0; @@6
    for (let round = 0; round < k; round++) { @@7
        while (i < projects.length && projects[i][0] <= w) @@8
            avail.push(projects[i++][1]); @@9,10
        if (!avail.size) @@11
            break; @@12
        w += avail.pop(); @@13
    }
    return w; @@14
}`,
    rust: `use std::collections::BinaryHeap;

impl Solution {
    pub fn find_maximized_capital(k: i32, mut w: i32, profits: Vec<i32>, capital: Vec<i32>) -> i32 { @@3
        let mut projects: Vec<(i32, i32)> = capital.into_iter().zip(profits).collect(); @@4
        projects.sort_unstable(); @@4
        let mut avail = BinaryHeap::new();  // max-heap by default @@5
        let mut i = 0; @@6
        for _ in 0..k { @@7
            while i < projects.len() && projects[i].0 <= w { @@8
                avail.push(projects[i].1); @@9
                i += 1; @@10
            }
            match avail.pop() { @@11,13
                Some(p) => w += p, @@13
                None => break, @@12
            }
        }
        w @@14
    }
}`,
    notes: {
      cpp: '`std::priority_queue` is a max-heap out of the box, so no negation is needed. Sorting `pair`s compares by capital first.',
      java: 'Sort an index array by capital, then use `PriorityQueue` with `reverseOrder()` as a max-heap.',
      js: JS_HEAP + ' A `>` comparison makes it a max-heap.',
      rust: '`BinaryHeap` is a max-heap. `zip` pairs capital with profit, and sorting tuples compares field by field.',
    },
  },
  'find-k-pairs-with-smallest-sums': {
    cpp: `class Solution {
public:
    vector<vector<int>> kSmallestPairs(vector<int>& nums1, vector<int>& nums2, int k) { @@3
        using T = tuple<int, int, int>; @@4
        priority_queue<T, vector<T>, greater<T>> heap;   // min-heap @@4,5
        for (int i = 0; i < min(k, (int)nums1.size()); i++) @@4
            heap.push({nums1[i] + nums2[0], i, 0}); @@4
        vector<vector<int>> res; @@6
        while (!heap.empty() && (int)res.size() < k) { @@7
            auto [s, i, j] = heap.top(); heap.pop(); @@8
            res.push_back({nums1[i], nums2[j]}); @@9
            if (j + 1 < (int)nums2.size()) @@10
                heap.push({nums1[i] + nums2[j + 1], i, j + 1}); @@11
        }
        return res; @@12
    }
};`,
    java: `class Solution {
    public List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) { @@3
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0])); @@4,5
        for (int i = 0; i < Math.min(k, nums1.length); i++) @@4
            heap.offer(new int[]{nums1[i] + nums2[0], i, 0}); @@4
        List<List<Integer>> res = new ArrayList<>(); @@6
        while (!heap.isEmpty() && res.size() < k) { @@7
            int[] top = heap.poll(); @@8
            int i = top[1], j = top[2]; @@8
            res.add(List.of(nums1[i], nums2[j])); @@9
            if (j + 1 < nums2.length) @@10
                heap.offer(new int[]{nums1[i] + nums2[j + 1], i, j + 1}); @@11
        }
        return res; @@12
    }
}`,
    js: `function kSmallestPairs(nums1, nums2, k) { @@3
    const less = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; @@4
    const heap = new Heap((a, b) => less(a, b) < 0);   // tuple order, like Python @@4,5
    for (let i = 0; i < Math.min(k, nums1.length); i++) @@4
        heap.push([nums1[i] + nums2[0], i, 0]); @@4
    const res = []; @@6
    while (heap.size && res.length < k) { @@7
        const [, i, j] = heap.pop(); @@8
        res.push([nums1[i], nums2[j]]); @@9
        if (j + 1 < nums2.length) @@10
            heap.push([nums1[i] + nums2[j + 1], i, j + 1]); @@11
    }
    return res; @@12
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn k_smallest_pairs(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> Vec<Vec<i32>> { @@3
        let k = k as usize;
        let mut heap: BinaryHeap<Reverse<(i32, usize, usize)>> = (0..k.min(nums1.len())) @@4,5
            .map(|i| Reverse((nums1[i] + nums2[0], i, 0))) @@4
            .collect(); @@4,5
        let mut res = vec![]; @@6
        while res.len() < k { @@7
            let Some(Reverse((_, i, j))) = heap.pop() else { break }; @@7,8
            res.push(vec![nums1[i], nums2[j]]); @@9
            if j + 1 < nums2.len() { @@10
                heap.push(Reverse((nums1[i] + nums2[j + 1], i, j + 1))); @@11
            }
        }
        res @@12
    }
}`,
    notes: {
      cpp: '`greater<T>` turns `priority_queue` into a min-heap, and tuples compare lexicographically like Python\'s.',
      java: 'Store (sum, i, j) as an `int[]`. The comparator only needs the sum.',
      js: JS_HEAP + ' Comparing the whole tuple gives the same tie-breaking as Python.',
      rust: 'Wrap the entries in `Reverse` to get a min-heap from `BinaryHeap`. Collecting an iterator into a `BinaryHeap` heapifies it.',
    },
  },
  'max-points-on-a-line': {
    cpp: `class Solution {
public:
    int maxPoints(vector<vector<int>>& points) { @@3
        int best = 1; @@4
        for (int i = 0; i < (int)points.size(); i++) { @@5
            map<pair<int, int>, int> slopes; @@6
            for (int j = i + 1; j < (int)points.size(); j++) { @@7
                int dx = points[j][0] - points[i][0], dy = points[j][1] - points[i][1]; @@8
                int g = gcd(dx, dy);           // std::gcd is always non-negative @@9
                dx /= g; dy /= g; @@10
                if (dx < 0 || (dx == 0 && dy < 0)) { @@11
                    dx = -dx; dy = -dy;        // one sign per direction @@12
                }
                best = max(best, ++slopes[{dx, dy}] + 1); @@13,14
            }
        }
        return best; @@15
    }
};`,
    java: `class Solution {
    private int gcd(int a, int b) { @@1
        return b == 0 ? Math.abs(a) : gcd(b, a % b); @@1
    }

    public int maxPoints(int[][] points) { @@3
        int best = 1; @@4
        for (int i = 0; i < points.length; i++) { @@5
            Map<String, Integer> slopes = new HashMap<>(); @@6
            for (int j = i + 1; j < points.length; j++) { @@7
                int dx = points[j][0] - points[i][0], dy = points[j][1] - points[i][1]; @@8
                int g = gcd(dx, dy); @@9
                dx /= g; dy /= g; @@10
                if (dx < 0 || (dx == 0 && dy < 0)) { @@11
                    dx = -dx; dy = -dy;        // one sign per direction @@12
                }
                int count = slopes.merge(dx + "," + dy, 1, Integer::sum); @@13
                best = Math.max(best, count + 1); @@14
            }
        }
        return best; @@15
    }
}`,
    js: `function maxPoints(points) { @@3
    const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b)); @@1
    let best = 1; @@4
    points.forEach(([x1, y1], i) => { @@5
        const slopes = new Map(); @@6
        for (const [x2, y2] of points.slice(i + 1)) { @@7
            let dx = x2 - x1, dy = y2 - y1; @@8
            const g = gcd(dx, dy); @@9
            dx /= g; dy /= g; @@10
            if (dx < 0 || (dx === 0 && dy < 0)) { @@11
                dx = -dx; dy = -dy;    // one sign per direction @@12
            }
            const key = dx + ',' + dy;   // arrays can't be Map keys by value @@13
            slopes.set(key, (slopes.get(key) || 0) + 1); @@13
            best = Math.max(best, slopes.get(key) + 1); @@14
        }
    });
    return best; @@15
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    fn gcd(a: i32, b: i32) -> i32 { @@1
        if b == 0 { a.abs() } else { Self::gcd(b, a % b) } @@1
    }

    pub fn max_points(points: Vec<Vec<i32>>) -> i32 { @@3
        let mut best = 1; @@4
        for (i, p) in points.iter().enumerate() { @@5
            let mut slopes: HashMap<(i32, i32), i32> = HashMap::new(); @@6
            for q in &points[i + 1..] { @@7
                let (mut dx, mut dy) = (q[0] - p[0], q[1] - p[1]); @@8
                let g = Self::gcd(dx, dy); @@9
                dx /= g; dy /= g; @@10
                if dx < 0 || (dx == 0 && dy < 0) { @@11
                    dx = -dx; dy = -dy;        // one sign per direction @@12
                }
                let count = slopes.entry((dx, dy)).or_insert(0); @@13
                *count += 1; @@13
                best = best.max(*count + 1); @@14
            }
        }
        best @@15
    }
}`,
    notes: {
      cpp: '`std::gcd` (from <numeric>, C++17) handles negative arguments. A `map` keyed by `pair` avoids writing a hash.',
      java: '`Map.merge(key, 1, Integer::sum)` increments and returns the new count in one call. A string key stands in for the tuple.',
      js: 'Map keys compare arrays by reference, so build a string key like "1,2".',
      rust: 'Tuples hash out of the box. `entry().or_insert(0)` is the counter idiom.',
    },
  },
  triangle: {
    cpp: `class Solution {
public:
    int minimumTotal(vector<vector<int>>& triangle) { @@1
        vector<int> dp = triangle.back(); @@2
        for (int r = triangle.size() - 2; r >= 0; r--) @@3
            for (int c = 0; c <= r; c++) @@4
                dp[c] = triangle[r][c] + min(dp[c], dp[c + 1]); @@5
        return dp[0]; @@6
    }
};`,
    java: `class Solution {
    public int minimumTotal(List<List<Integer>> triangle) { @@1
        int n = triangle.size(); @@2
        int[] dp = new int[n]; @@2
        for (int c = 0; c < n; c++) dp[c] = triangle.get(n - 1).get(c); @@2
        for (int r = n - 2; r >= 0; r--) @@3
            for (int c = 0; c <= r; c++) @@4
                dp[c] = triangle.get(r).get(c) + Math.min(dp[c], dp[c + 1]); @@5
        return dp[0]; @@6
    }
}`,
    js: `function minimumTotal(triangle) { @@1
    const dp = [...triangle[triangle.length - 1]]; @@2
    for (let r = triangle.length - 2; r >= 0; r--) @@3
        for (let c = 0; c <= r; c++) @@4
            dp[c] = triangle[r][c] + Math.min(dp[c], dp[c + 1]); @@5
    return dp[0]; @@6
}`,
    rust: `impl Solution {
    pub fn minimum_total(triangle: Vec<Vec<i32>>) -> i32 { @@1
        let mut dp = triangle.last().unwrap().clone(); @@2
        for r in (0..triangle.len() - 1).rev() { @@3
            for c in 0..=r { @@4
                dp[c] = triangle[r][c] + dp[c].min(dp[c + 1]); @@5
            }
        }
        dp[0] @@6
    }
}`,
    notes: {
      cpp: '`triangle.back()` copies the last row into `dp`, so the input stays untouched.',
      java: 'LeetCode passes `List<List<Integer>>` here, so copy the last row into an `int[]` for fast arithmetic.',
      js: 'Spread copies the last row.',
      rust: '`(0..len - 1).rev()` walks the rows bottom-up. `clone()` copies the last row.',
    },
  },
  'minimum-path-sum': {
    cpp: `class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) { @@1
        int R = grid.size(), C = grid[0].size(); @@2
        vector<vector<int>> dp(R, vector<int>(C)); @@3
        for (int r = 0; r < R; r++) @@4
            for (int c = 0; c < C; c++) { @@5
                if (r == 0 && c == 0) dp[r][c] = grid[0][0]; @@6,7
                else if (r == 0) dp[r][c] = dp[r][c - 1] + grid[r][c]; @@8,9
                else if (c == 0) dp[r][c] = dp[r - 1][c] + grid[r][c]; @@10,11
                else dp[r][c] = min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]; @@12,13
            }
        return dp[R - 1][C - 1]; @@14
    }
};`,
    java: `class Solution {
    public int minPathSum(int[][] grid) { @@1
        int R = grid.length, C = grid[0].length; @@2
        int[][] dp = new int[R][C]; @@3
        for (int r = 0; r < R; r++) @@4
            for (int c = 0; c < C; c++) { @@5
                if (r == 0 && c == 0) dp[r][c] = grid[0][0]; @@6,7
                else if (r == 0) dp[r][c] = dp[r][c - 1] + grid[r][c]; @@8,9
                else if (c == 0) dp[r][c] = dp[r - 1][c] + grid[r][c]; @@10,11
                else dp[r][c] = Math.min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]; @@12,13
            }
        return dp[R - 1][C - 1]; @@14
    }
}`,
    js: `function minPathSum(grid) { @@1
    const R = grid.length, C = grid[0].length; @@2
    const dp = Array.from({ length: R }, () => Array(C).fill(0)); @@3
    for (let r = 0; r < R; r++) @@4
        for (let c = 0; c < C; c++) { @@5
            if (r === 0 && c === 0) dp[r][c] = grid[0][0]; @@6,7
            else if (r === 0) dp[r][c] = dp[r][c - 1] + grid[r][c]; @@8,9
            else if (c === 0) dp[r][c] = dp[r - 1][c] + grid[r][c]; @@10,11
            else dp[r][c] = Math.min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]; @@12,13
        }
    return dp[R - 1][C - 1]; @@14
}`,
    rust: `impl Solution {
    pub fn min_path_sum(grid: Vec<Vec<i32>>) -> i32 { @@1
        let (rows, cols) = (grid.len(), grid[0].len()); @@2
        let mut dp = vec![vec![0; cols]; rows]; @@3
        for r in 0..rows { @@4
            for c in 0..cols { @@5
                dp[r][c] = grid[r][c] + match (r, c) { @@6
                    (0, 0) => 0, @@7
                    (0, _) => dp[r][c - 1], @@8,9
                    (_, 0) => dp[r - 1][c], @@10,11
                    _ => dp[r - 1][c].min(dp[r][c - 1]), @@12,13
                };
            }
        }
        dp[rows - 1][cols - 1] @@14
    }
}`,
    notes: {
      cpp: '`vector<vector<int>> dp(R, vector<int>(C))` zero-fills a 2D table.',
      java: 'Java zero-initialises `new int[R][C]`.',
      js: 'Build each row with its own `Array(C)`. `Array(R).fill([])` would share one row everywhere.',
      rust: 'A `match` on the `(r, c)` pair handles all four cases at once.',
    },
  },
  'unique-paths-ii': {
    cpp: `class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& obstacleGrid) { @@1
        int C = obstacleGrid[0].size(); @@2
        vector<long long> dp(C, 0); @@3
        dp[0] = 1; @@4
        for (auto& row : obstacleGrid) @@5
            for (int c = 0; c < C; c++) { @@6
                if (row[c] == 1) @@7
                    dp[c] = 0;             // blocked: no paths through here @@8
                else if (c > 0) @@9
                    dp[c] += dp[c - 1];    // from above (old dp[c]) + from the left @@10
            }
        return dp[C - 1]; @@11
    }
};`,
    java: `class Solution {
    public int uniquePathsWithObstacles(int[][] obstacleGrid) { @@1
        int C = obstacleGrid[0].length; @@2
        int[] dp = new int[C]; @@3
        dp[0] = 1; @@4
        for (int[] row : obstacleGrid) @@5
            for (int c = 0; c < C; c++) { @@6
                if (row[c] == 1) @@7
                    dp[c] = 0;             // blocked: no paths through here @@8
                else if (c > 0) @@9
                    dp[c] += dp[c - 1];    // from above (old dp[c]) + from the left @@10
            }
        return dp[C - 1]; @@11
    }
}`,
    js: `function uniquePathsWithObstacles(obstacleGrid) { @@1
    const C = obstacleGrid[0].length; @@2
    const dp = Array(C).fill(0); @@3
    dp[0] = 1; @@4
    for (const row of obstacleGrid) @@5
        for (let c = 0; c < C; c++) { @@6
            if (row[c] === 1) @@7
                dp[c] = 0;             // blocked: no paths through here @@8
            else if (c > 0) @@9
                dp[c] += dp[c - 1];    // from above (old dp[c]) + from the left @@10
        }
    return dp[C - 1]; @@11
}`,
    rust: `impl Solution {
    pub fn unique_paths_with_obstacles(obstacle_grid: Vec<Vec<i32>>) -> i32 { @@1
        let cols = obstacle_grid[0].len(); @@2
        let mut dp = vec![0; cols]; @@3
        dp[0] = 1; @@4
        for row in &obstacle_grid { @@5
            for c in 0..cols { @@6
                if row[c] == 1 { @@7
                    dp[c] = 0;             // blocked: no paths through here @@8
                } else if c > 0 { @@9
                    dp[c] += dp[c - 1];    // from above (old dp[c]) + from the left @@10
                }
            }
        }
        dp[cols - 1] @@11
    }
}`,
    notes: {
      cpp: 'Intermediate counts can exceed `int` even when the final answer fits, so `long long` is the safe choice.',
      java: 'LeetCode guarantees the answer ≤ 2 × 10⁹, and the `int` row holds it.',
      js: 'Numbers are doubles, which are exact up to 2⁵³, far more than needed.',
      rust: 'The same one-row DP. Indexing a `Vec` by `usize` needs no casts.',
    },
  },
  'best-time-to-buy-and-sell-stock-iii': {
    cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) { @@1
        int buy1 = INT_MIN, buy2 = INT_MIN; @@2
        int sell1 = 0, sell2 = 0; @@3
        for (int p : prices) { @@4
            buy1 = max(buy1, -p);          // best balance holding share #1 @@5
            sell1 = max(sell1, buy1 + p);  // ... after selling it @@6
            buy2 = max(buy2, sell1 - p);   // ... holding share #2 @@7
            sell2 = max(sell2, buy2 + p);  // ... after selling it @@8
        }
        return sell2; @@9
    }
};`,
    java: `class Solution {
    public int maxProfit(int[] prices) { @@1
        int buy1 = Integer.MIN_VALUE, buy2 = Integer.MIN_VALUE; @@2
        int sell1 = 0, sell2 = 0; @@3
        for (int p : prices) { @@4
            buy1 = Math.max(buy1, -p);         // best balance holding share #1 @@5
            sell1 = Math.max(sell1, buy1 + p); // ... after selling it @@6
            buy2 = Math.max(buy2, sell1 - p);  // ... holding share #2 @@7
            sell2 = Math.max(sell2, buy2 + p); // ... after selling it @@8
        }
        return sell2; @@9
    }
}`,
    js: `function maxProfit(prices) { @@1
    let buy1 = -Infinity, buy2 = -Infinity; @@2
    let sell1 = 0, sell2 = 0; @@3
    for (const p of prices) { @@4
        buy1 = Math.max(buy1, -p);         // best balance holding share #1 @@5
        sell1 = Math.max(sell1, buy1 + p); // ... after selling it @@6
        buy2 = Math.max(buy2, sell1 - p);  // ... holding share #2 @@7
        sell2 = Math.max(sell2, buy2 + p); // ... after selling it @@8
    }
    return sell2; @@9
}`,
    rust: `impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 { @@1
        let (mut buy1, mut buy2) = (i32::MIN, i32::MIN); @@2
        let (mut sell1, mut sell2) = (0, 0); @@3
        for p in prices { @@4
            buy1 = buy1.max(-p);           // best balance holding share #1 @@5
            sell1 = sell1.max(buy1 + p);   // ... after selling it @@6
            buy2 = buy2.max(sell1 - p);    // ... holding share #2 @@7
            sell2 = sell2.max(buy2 + p);   // ... after selling it @@8
        }
        sell2 @@9
    }
}`,
    notes: {
      cpp: '`INT_MIN` stands in for −∞. Each buy is overwritten with a real value before anything adds to it, so it never overflows.',
      java: '`Integer.MIN_VALUE` works for the same reason: buy1 and buy2 become finite before they are used.',
      js: '`-Infinity` works directly, like Python\'s `float(\'-inf\')`.',
      rust: '`i32::MIN` is safe here, but `i32::MIN + p` would panic in debug builds if it were ever evaluated.',
    },
  },
  'best-time-to-buy-and-sell-stock-iv': {
    cpp: `class Solution {
public:
    int maxProfit(int k, vector<int>& prices) { @@1
        vector<int> buy(k + 1, INT_MIN), sell(k + 1, 0); @@2,3
        for (int p : prices) @@4
            for (int t = 1; t <= k; t++) { @@5
                buy[t] = max(buy[t], sell[t - 1] - p); @@6
                sell[t] = max(sell[t], buy[t] + p); @@7
            }
        return sell[k]; @@8
    }
};`,
    java: `class Solution {
    public int maxProfit(int k, int[] prices) { @@1
        int[] buy = new int[k + 1], sell = new int[k + 1]; @@2,3
        Arrays.fill(buy, Integer.MIN_VALUE); @@2
        for (int p : prices) @@4
            for (int t = 1; t <= k; t++) { @@5
                buy[t] = Math.max(buy[t], sell[t - 1] - p); @@6
                sell[t] = Math.max(sell[t], buy[t] + p); @@7
            }
        return sell[k]; @@8
    }
}`,
    js: `function maxProfit(k, prices) { @@1
    const buy = Array(k + 1).fill(-Infinity); @@2
    const sell = Array(k + 1).fill(0); @@3
    for (const p of prices) @@4
        for (let t = 1; t <= k; t++) { @@5
            buy[t] = Math.max(buy[t], sell[t - 1] - p); @@6
            sell[t] = Math.max(sell[t], buy[t] + p); @@7
        }
    return sell[k]; @@8
}`,
    rust: `impl Solution {
    pub fn max_profit(k: i32, prices: Vec<i32>) -> i32 { @@1
        let k = k as usize;
        let mut buy = vec![i32::MIN; k + 1]; @@2
        let mut sell = vec![0; k + 1]; @@3
        for p in prices { @@4
            for t in 1..=k { @@5
                buy[t] = buy[t].max(sell[t - 1] - p); @@6
                sell[t] = sell[t].max(buy[t] + p); @@7
            }
        }
        sell[k] @@8
    }
}`,
    notes: {
      cpp: 'buy[t] gets a real value from `sell[t - 1] - p` before `buy[t] + p` is computed, so `INT_MIN` never overflows.',
      java: '`Arrays.fill` sets every buy state to −∞. The sell states default to 0.',
      js: '`fill(-Infinity)` mirrors the Python list.',
      rust: '`vec![i32::MIN; k + 1]` builds the buy states. Shadowing `k` as `usize` avoids casts in the loop.',
    },
  },
  'maximal-square': {
    cpp: `class Solution {
public:
    int maximalSquare(vector<vector<char>>& matrix) { @@1
        int R = matrix.size(), C = matrix[0].size(); @@2
        vector<vector<int>> dp(R + 1, vector<int>(C + 1, 0)); @@3
        int best = 0; @@4
        for (int r = 0; r < R; r++) @@5
            for (int c = 0; c < C; c++) @@6
                if (matrix[r][c] == '1') { @@7
                    dp[r + 1][c + 1] = 1 + min({dp[r][c], dp[r][c + 1], dp[r + 1][c]}); @@8
                    best = max(best, dp[r + 1][c + 1]); @@9
                }
        return best * best; @@10
    }
};`,
    java: `class Solution {
    public int maximalSquare(char[][] matrix) { @@1
        int R = matrix.length, C = matrix[0].length; @@2
        int[][] dp = new int[R + 1][C + 1]; @@3
        int best = 0; @@4
        for (int r = 0; r < R; r++) @@5
            for (int c = 0; c < C; c++) @@6
                if (matrix[r][c] == '1') { @@7
                    dp[r + 1][c + 1] = 1 + Math.min(dp[r][c], Math.min(dp[r][c + 1], dp[r + 1][c])); @@8
                    best = Math.max(best, dp[r + 1][c + 1]); @@9
                }
        return best * best; @@10
    }
}`,
    js: `function maximalSquare(matrix) { @@1
    const R = matrix.length, C = matrix[0].length; @@2
    const dp = Array.from({ length: R + 1 }, () => Array(C + 1).fill(0)); @@3
    let best = 0; @@4
    for (let r = 0; r < R; r++) @@5
        for (let c = 0; c < C; c++) @@6
            if (matrix[r][c] === '1') { @@7
                dp[r + 1][c + 1] = 1 + Math.min(dp[r][c], dp[r][c + 1], dp[r + 1][c]); @@8
                best = Math.max(best, dp[r + 1][c + 1]); @@9
            }
    return best * best; @@10
}`,
    rust: `impl Solution {
    pub fn maximal_square(matrix: Vec<Vec<char>>) -> i32 { @@1
        let (rows, cols) = (matrix.len(), matrix[0].len()); @@2
        let mut dp = vec![vec![0; cols + 1]; rows + 1]; @@3
        let mut best = 0; @@4
        for r in 0..rows { @@5
            for c in 0..cols { @@6
                if matrix[r][c] == '1' { @@7
                    dp[r + 1][c + 1] = 1 + dp[r][c].min(dp[r][c + 1]).min(dp[r + 1][c]); @@8
                    best = best.max(dp[r + 1][c + 1]); @@9
                }
            }
        }
        best * best @@10
    }
}`,
    notes: {
      cpp: '`std::min({a, b, c})` takes an initializer list, so three values need one call.',
      java: 'Java\'s `Math.min` takes two arguments, so nest it. The cells are `char`, so compare with `\'1\'`.',
      js: '`Math.min` takes any number of arguments. The cells are the strings "1" and "0".',
      rust: 'The cells are `char`. Chain `.min()` for three values.',
    },
  },
  'maximum-profit-in-job-scheduling': {
    cpp: `class Solution {
public:
    int jobScheduling(vector<int>& startTime, vector<int>& endTime, vector<int>& profit) { @@3
        vector<array<int, 3>> jobs; @@4
        for (int j = 0; j < (int)startTime.size(); j++) jobs.push_back({endTime[j], startTime[j], profit[j]}); @@4
        sort(jobs.begin(), jobs.end()); @@4
        vector<int> ends = {0}, best = {0}; @@5,6
        for (auto [e, s, p] : jobs) { @@7
            int i = upper_bound(ends.begin(), ends.end(), s) - ends.begin() - 1;   // last breakpoint ending by s @@8
            int take = best[i] + p; @@9
            if (take > best.back()) { @@10
                ends.push_back(e); @@11
                best.push_back(take); @@12
            }
        }
        return best.back(); @@13
    }
};`,
    java: `class Solution {
    public int jobScheduling(int[] startTime, int[] endTime, int[] profit) { @@3
        int n = startTime.length; @@4
        Integer[] order = new Integer[n]; @@4
        for (int j = 0; j < n; j++) order[j] = j; @@4
        Arrays.sort(order, (a, b) -> endTime[a] - endTime[b]); @@4
        List<Integer> ends = new ArrayList<>(List.of(0)), best = new ArrayList<>(List.of(0)); @@5,6
        for (int j : order) { @@7
            int lo = 0, hi = ends.size();  // bisect_right: first end > start @@8
            while (lo < hi) { @@8
                int mid = (lo + hi) / 2; @@8
                if (ends.get(mid) <= startTime[j]) lo = mid + 1; else hi = mid; @@8
            }
            int take = best.get(lo - 1) + profit[j]; @@9
            if (take > best.get(best.size() - 1)) { @@10
                ends.add(endTime[j]); @@11
                best.add(take); @@12
            }
        }
        return best.get(best.size() - 1); @@13
    }
}`,
    js: `function jobScheduling(startTime, endTime, profit) { @@3
    const jobs = endTime.map((e, j) => [e, startTime[j], profit[j]]).sort((a, b) => a[0] - b[0]); @@4
    const ends = [0], best = [0]; @@5,6
    for (const [e, s, p] of jobs) { @@7
        let lo = 0, hi = ends.length;  // bisect_right: first end > s @@8
        while (lo < hi) { @@8
            const mid = (lo + hi) >> 1; @@8
            if (ends[mid] <= s) lo = mid + 1; else hi = mid; @@8
        }
        const take = best[lo - 1] + p; @@9
        if (take > best[best.length - 1]) { @@10
            ends.push(e); @@11
            best.push(take); @@12
        }
    }
    return best[best.length - 1]; @@13
}`,
    rust: `impl Solution {
    pub fn job_scheduling(start_time: Vec<i32>, end_time: Vec<i32>, profit: Vec<i32>) -> i32 { @@3
        let mut jobs: Vec<(i32, i32, i32)> = (0..start_time.len()) @@4
            .map(|j| (end_time[j], start_time[j], profit[j])) @@4
            .collect(); @@4
        jobs.sort_unstable(); @@4
        let (mut ends, mut best) = (vec![0], vec![0]); @@5,6
        for (e, s, p) in jobs { @@7
            let i = ends.partition_point(|&x| x <= s) - 1;   // last breakpoint ending by s @@8
            let take = best[i] + p; @@9
            if take > *best.last().unwrap() { @@10
                ends.push(e); @@11
                best.push(take); @@12
            }
        }
        *best.last().unwrap() @@13
    }
}`,
    notes: {
      cpp: '`upper_bound` is `bisect_right`. `array<int, 3>` sorts lexicographically, so end time comes first.',
      java: 'Java\'s `Collections.binarySearch` has no "rightmost" mode, so write the bisect_right loop by hand.',
      js: 'No built-in bisect: the loop finds the first end greater than s, and the breakpoint before it is the one to use.',
      rust: '`partition_point(|&x| x <= s)` is exactly `bisect_right`.',
    },
  },
}
