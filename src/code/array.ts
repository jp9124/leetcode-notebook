import type { ImplTable } from '../lang'

export const ARRAY: ImplTable = {
  'two-sum': {
    cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;          // value -> index @@2
        for (int i = 0; i < (int)nums.size(); i++) { @@3
            int need = target - nums[i]; @@4
            auto it = seen.find(need); @@5
            if (it != seen.end()) @@5
                return {it->second, i}; @@6
            seen[nums[i]] = i; @@7
        }
        return {}; @@8
    }
};`,
    java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();   // value -> index @@2
        for (int i = 0; i < nums.length; i++) { @@3
            int need = target - nums[i]; @@4
            if (seen.containsKey(need)) @@5
                return new int[] {seen.get(need), i}; @@6
            seen.put(nums[i], i); @@7
        }
        return new int[0]; @@8
    }
}`,
    js: `function twoSum(nums, target) {
    const seen = new Map();                 // value -> index @@2
    for (let i = 0; i < nums.length; i++) { @@3
        const need = target - nums[i]; @@4
        if (seen.has(need)) @@5
            return [seen.get(need), i]; @@6
        seen.set(nums[i], i); @@7
    }
    return []; @@8
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut seen: HashMap<i32, i32> = HashMap::new();   // value -> index @@2
        for (i, &n) in nums.iter().enumerate() { @@3
            let need = target - n; @@4
            if let Some(&j) = seen.get(&need) { @@5
                return vec![j, i as i32]; @@6
            }
            seen.insert(n, i as i32); @@7
        }
        vec![] @@8
    }
}`,
    notes: {
      cpp: '`find` looks the key up once and hands back an iterator. `seen[need]` would quietly insert a 0 when the key is missing, so don\'t use it to test.',
      java: 'Maps hold boxed `Integer`s. `containsKey` followed by `get` is two lookups but reads clearly. You could also call `get` once and check for `null`.',
      js: 'Use a `Map` rather than a plain object. Keys keep their type (an object would turn 3 into "3"), and `has` is unambiguous.',
      rust: '`if let Some(&j) = seen.get(&need)` does the lookup and the destructuring in one step. Indices are `usize`, so cast to `i32` to match the signature.',
    },
  },
  'contains-duplicate': {
    cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen; @@2
        for (int n : nums) { @@3
            if (seen.count(n)) @@4
                return true; @@5
            seen.insert(n); @@6
        }
        return false; @@7
    }
};`,
    java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>(); @@2
        for (int n : nums) { @@3
            if (!seen.add(n))          // add() returns false if n was already there @@4,6
                return true; @@5
        }
        return false; @@7
    }
}`,
    js: `function containsDuplicate(nums) {
    const seen = new Set(); @@2
    for (const n of nums) { @@3
        if (seen.has(n)) @@4
            return true; @@5
        seen.add(n); @@6
    }
    return false; @@7
}`,
    rust: `use std::collections::HashSet;

impl Solution {
    pub fn contains_duplicate(nums: Vec<i32>) -> bool {
        let mut seen = HashSet::new(); @@2
        for n in nums { @@3
            if !seen.insert(n) {       // insert() returns false for a repeat @@4,6
                return true; @@5
            }
        }
        false @@7
    }
}`,
    notes: {
      java: '`Set.add` returns whether the element was new, so the check and the insert are one call.',
      rust: '`HashSet::insert` returns `false` when the value was already present, so the check and the insert happen together.',
      js: 'For a one-liner: `new Set(nums).size < nums.length`.',
      cpp: 'For a one-liner: `unordered_set<int>(nums.begin(), nums.end()).size() < nums.size()`.',
    },
  },
  'best-time-to-buy-and-sell-stock': {
    cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int lowest = prices[0]; @@2
        int best = 0; @@3
        for (size_t i = 1; i < prices.size(); i++) { @@4
            lowest = min(lowest, prices[i]); @@5
            best = max(best, prices[i] - lowest); @@6
        }
        return best; @@7
    }
};`,
    java: `class Solution {
    public int maxProfit(int[] prices) {
        int lowest = prices[0]; @@2
        int best = 0; @@3
        for (int i = 1; i < prices.length; i++) { @@4
            lowest = Math.min(lowest, prices[i]); @@5
            best = Math.max(best, prices[i] - lowest); @@6
        }
        return best; @@7
    }
}`,
    js: `function maxProfit(prices) {
    let lowest = prices[0]; @@2
    let best = 0; @@3
    for (let i = 1; i < prices.length; i++) { @@4
        lowest = Math.min(lowest, prices[i]); @@5
        best = Math.max(best, prices[i] - lowest); @@6
    }
    return best; @@7
}`,
    rust: `impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let mut lowest = prices[0]; @@2
        let mut best = 0; @@3
        for &p in &prices[1..] { @@4
            lowest = lowest.min(p); @@5
            best = best.max(p - lowest); @@6
        }
        best @@7
    }
}`,
    notes: { rust: '`&prices[1..]` borrows a slice without copying, just like `prices[1:]` without the copy. `min` and `max` are methods on the integer types.' },
  },
  'product-of-array-except-self': {
    cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size(); @@2
        vector<int> ans(n, 1); @@3
        int prefix = 1; @@4
        for (int i = 0; i < n; i++) { @@5
            ans[i] = prefix; @@6
            prefix *= nums[i]; @@7
        }
        int suffix = 1; @@8
        for (int i = n - 1; i >= 0; i--) { @@9
            ans[i] *= suffix; @@10
            suffix *= nums[i]; @@11
        }
        return ans; @@12
    }
};`,
    java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length; @@2
        int[] ans = new int[n]; @@3
        Arrays.fill(ans, 1); @@3
        int prefix = 1; @@4
        for (int i = 0; i < n; i++) { @@5
            ans[i] = prefix; @@6
            prefix *= nums[i]; @@7
        }
        int suffix = 1; @@8
        for (int i = n - 1; i >= 0; i--) { @@9
            ans[i] *= suffix; @@10
            suffix *= nums[i]; @@11
        }
        return ans; @@12
    }
}`,
    js: `function productExceptSelf(nums) {
    const n = nums.length; @@2
    const ans = new Array(n).fill(1); @@3
    let prefix = 1; @@4
    for (let i = 0; i < n; i++) { @@5
        ans[i] = prefix; @@6
        prefix *= nums[i]; @@7
    }
    let suffix = 1; @@8
    for (let i = n - 1; i >= 0; i--) { @@9
        ans[i] *= suffix; @@10
        suffix *= nums[i]; @@11
    }
    return ans; @@12
}`,
    rust: `impl Solution {
    pub fn product_except_self(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len(); @@2
        let mut ans = vec![1; n]; @@3
        let mut prefix = 1; @@4
        for i in 0..n { @@5
            ans[i] = prefix; @@6
            prefix *= nums[i]; @@7
        }
        let mut suffix = 1; @@8
        for i in (0..n).rev() { @@9
            ans[i] *= suffix; @@10
            suffix *= nums[i]; @@11
        }
        ans @@12
    }
}`,
    notes: {
      java: 'A new `int[]` is all zeros, so `Arrays.fill` sets it to 1 first.',
      rust: '`(0..n).rev()` counts down. Writing `n - 1` down to `0` by hand with `usize` underflows past zero.',
    },
  },
  'maximum-subarray': {
    cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int cur = nums[0], best = nums[0]; @@2
        for (size_t i = 1; i < nums.size(); i++) { @@3
            cur = max(nums[i], cur + nums[i]); @@4
            best = max(best, cur); @@5
        }
        return best; @@6
    }
};`,
    java: `class Solution {
    public int maxSubArray(int[] nums) {
        int cur = nums[0], best = nums[0]; @@2
        for (int i = 1; i < nums.length; i++) { @@3
            cur = Math.max(nums[i], cur + nums[i]); @@4
            best = Math.max(best, cur); @@5
        }
        return best; @@6
    }
}`,
    js: `function maxSubArray(nums) {
    let cur = nums[0], best = nums[0]; @@2
    for (let i = 1; i < nums.length; i++) { @@3
        cur = Math.max(nums[i], cur + nums[i]); @@4
        best = Math.max(best, cur); @@5
    }
    return best; @@6
}`,
    rust: `impl Solution {
    pub fn max_sub_array(nums: Vec<i32>) -> i32 {
        let (mut cur, mut best) = (nums[0], nums[0]); @@2
        for &n in &nums[1..] { @@3
            cur = n.max(cur + n); @@4
            best = best.max(cur); @@5
        }
        best @@6
    }
}`,
  },
  'maximum-product-subarray': {
    cpp: `class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int best = nums[0], hi = nums[0], lo = nums[0]; @@2
        for (size_t i = 1; i < nums.size(); i++) { @@3
            int n = nums[i], a = hi * n, b = lo * n; @@4
            hi = max({n, a, b}); @@5
            lo = min({n, a, b}); @@5
            best = max(best, hi); @@6
        }
        return best; @@7
    }
};`,
    java: `class Solution {
    public int maxProduct(int[] nums) {
        int best = nums[0], hi = nums[0], lo = nums[0]; @@2
        for (int i = 1; i < nums.length; i++) { @@3
            int n = nums[i], a = hi * n, b = lo * n; @@4
            hi = Math.max(n, Math.max(a, b)); @@5
            lo = Math.min(n, Math.min(a, b)); @@5
            best = Math.max(best, hi); @@6
        }
        return best; @@7
    }
}`,
    js: `function maxProduct(nums) {
    let best = nums[0], hi = nums[0], lo = nums[0]; @@2
    for (let i = 1; i < nums.length; i++) { @@3
        const n = nums[i], a = hi * n, b = lo * n; @@4
        hi = Math.max(n, a, b); @@5
        lo = Math.min(n, a, b); @@5
        best = Math.max(best, hi); @@6
    }
    return best; @@7
}`,
    rust: `impl Solution {
    pub fn max_product(nums: Vec<i32>) -> i32 {
        let (mut best, mut hi, mut lo) = (nums[0], nums[0], nums[0]); @@2
        for &n in &nums[1..] { @@3
            let (a, b) = (hi * n, lo * n); @@4
            hi = n.max(a).max(b); @@5
            lo = n.min(a).min(b); @@5
            best = best.max(hi); @@6
        }
        best @@7
    }
}`,
    notes: {
      cpp: '`max({a, b, c})` takes an initializer list, so you can compare three values in one call.',
      java: 'Both products are computed from the old `hi` and `lo` before either is overwritten. Python\'s tuple assignment does this automatically.',
    },
  },
  'find-minimum-in-rotated-sorted-array': {
    cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        int lo = 0, hi = nums.size() - 1; @@2
        while (lo < hi) { @@3
            int mid = lo + (hi - lo) / 2; @@4
            if (nums[mid] > nums[hi]) @@5
                lo = mid + 1; @@6
            else @@7
                hi = mid; @@8
        }
        return nums[lo]; @@9
    }
};`,
    java: `class Solution {
    public int findMin(int[] nums) {
        int lo = 0, hi = nums.length - 1; @@2
        while (lo < hi) { @@3
            int mid = lo + (hi - lo) / 2; @@4
            if (nums[mid] > nums[hi]) @@5
                lo = mid + 1; @@6
            else @@7
                hi = mid; @@8
        }
        return nums[lo]; @@9
    }
}`,
    js: `function findMin(nums) {
    let lo = 0, hi = nums.length - 1; @@2
    while (lo < hi) { @@3
        const mid = (lo + hi) >> 1; @@4
        if (nums[mid] > nums[hi]) @@5
            lo = mid + 1; @@6
        else @@7
            hi = mid; @@8
    }
    return nums[lo]; @@9
}`,
    rust: `impl Solution {
    pub fn find_min(nums: Vec<i32>) -> i32 {
        let (mut lo, mut hi) = (0, nums.len() - 1); @@2
        while lo < hi { @@3
            let mid = lo + (hi - lo) / 2; @@4
            if nums[mid] > nums[hi] { @@5
                lo = mid + 1; @@6
            } else { @@7
                hi = mid; @@8
            }
        }
        nums[lo] @@9
    }
}`,
    notes: {
      cpp: '`lo + (hi - lo) / 2` can\'t overflow, unlike `(lo + hi) / 2`. Make it a habit in fixed-width languages.',
      js: '`(lo + hi) >> 1` is integer halving. In JS, `/` alone would give a fraction.',
    },
  },
  'search-in-rotated-sorted-array': {
    cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int lo = 0, hi = nums.size() - 1; @@2
        while (lo <= hi) { @@3
            int mid = lo + (hi - lo) / 2; @@4
            if (nums[mid] == target) @@5
                return mid; @@6
            if (nums[lo] <= nums[mid]) {              // left half sorted @@7
                if (nums[lo] <= target && target < nums[mid]) @@8
                    hi = mid - 1; @@9
                else
                    lo = mid + 1; @@11
            } else {                                  // right half sorted @@12
                if (nums[mid] < target && target <= nums[hi]) @@13
                    lo = mid + 1; @@14
                else
                    hi = mid - 1; @@16
            }
        }
        return -1; @@17
    }
};`,
    java: `class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1; @@2
        while (lo <= hi) { @@3
            int mid = lo + (hi - lo) / 2; @@4
            if (nums[mid] == target) @@5
                return mid; @@6
            if (nums[lo] <= nums[mid]) {              // left half sorted @@7
                if (nums[lo] <= target && target < nums[mid]) @@8
                    hi = mid - 1; @@9
                else
                    lo = mid + 1; @@11
            } else {                                  // right half sorted @@12
                if (nums[mid] < target && target <= nums[hi]) @@13
                    lo = mid + 1; @@14
                else
                    hi = mid - 1; @@16
            }
        }
        return -1; @@17
    }
}`,
    js: `function search(nums, target) {
    let lo = 0, hi = nums.length - 1; @@2
    while (lo <= hi) { @@3
        const mid = (lo + hi) >> 1; @@4
        if (nums[mid] === target) @@5
            return mid; @@6
        if (nums[lo] <= nums[mid]) {              // left half sorted @@7
            if (nums[lo] <= target && target < nums[mid]) @@8
                hi = mid - 1; @@9
            else
                lo = mid + 1; @@11
        } else {                                  // right half sorted @@12
            if (nums[mid] < target && target <= nums[hi]) @@13
                lo = mid + 1; @@14
            else
                hi = mid - 1; @@16
        }
    }
    return -1; @@17
}`,
    rust: `impl Solution {
    pub fn search(nums: Vec<i32>, target: i32) -> i32 {
        let (mut lo, mut hi) = (0i32, nums.len() as i32 - 1); @@2
        while lo <= hi { @@3
            let mid = lo + (hi - lo) / 2; @@4
            let (l, m, h) = (nums[lo as usize], nums[mid as usize], nums[hi as usize]);
            if m == target { @@5
                return mid; @@6
            }
            if l <= m {                               // left half sorted @@7
                if l <= target && target < m { hi = mid - 1; } else { lo = mid + 1; } @@8,9,11
            } else {                                  // right half sorted @@12
                if m < target && target <= h { lo = mid + 1; } else { hi = mid - 1; } @@13,14,16
            }
        }
        -1 @@17
    }
}`,
    notes: {
      cpp: 'Python lets you chain `a <= x < b`. In C-family languages, `a <= x < b` compiles but means `(a <= x) < b`, which is wrong. Spell it out with `&&`.',
      rust: 'The indices are `i32` here because `hi = mid - 1` can go to −1. With `usize` that underflows and panics in debug builds.',
    },
  },
  '3sum': {
    cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end()); @@2
        vector<vector<int>> res; @@3
        int n = nums.size();
        for (int i = 0; i + 2 < n; i++) { @@4
            if (i > 0 && nums[i] == nums[i - 1]) @@5
                continue; @@6
            int l = i + 1, r = n - 1; @@7
            while (l < r) { @@8
                int s = nums[i] + nums[l] + nums[r]; @@9
                if (s < 0) @@10
                    l++; @@11
                else if (s > 0) @@12
                    r--; @@13
                else {
                    res.push_back({nums[i], nums[l], nums[r]}); @@15
                    l++; @@16
                    while (l < r && nums[l] == nums[l - 1]) @@17
                        l++; @@18
                }
            }
        }
        return res; @@19
    }
};`,
    java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums); @@2
        List<List<Integer>> res = new ArrayList<>(); @@3
        int n = nums.length;
        for (int i = 0; i + 2 < n; i++) { @@4
            if (i > 0 && nums[i] == nums[i - 1]) @@5
                continue; @@6
            int l = i + 1, r = n - 1; @@7
            while (l < r) { @@8
                int s = nums[i] + nums[l] + nums[r]; @@9
                if (s < 0) @@10
                    l++; @@11
                else if (s > 0) @@12
                    r--; @@13
                else {
                    res.add(List.of(nums[i], nums[l], nums[r])); @@15
                    l++; @@16
                    while (l < r && nums[l] == nums[l - 1]) @@17
                        l++; @@18
                }
            }
        }
        return res; @@19
    }
}`,
    js: `function threeSum(nums) {
    nums.sort((a, b) => a - b); @@2
    const res = []; @@3
    const n = nums.length;
    for (let i = 0; i + 2 < n; i++) { @@4
        if (i > 0 && nums[i] === nums[i - 1]) @@5
            continue; @@6
        let l = i + 1, r = n - 1; @@7
        while (l < r) { @@8
            const s = nums[i] + nums[l] + nums[r]; @@9
            if (s < 0) @@10
                l++; @@11
            else if (s > 0) @@12
                r--; @@13
            else {
                res.push([nums[i], nums[l], nums[r]]); @@15
                l++; @@16
                while (l < r && nums[l] === nums[l - 1]) @@17
                    l++; @@18
            }
        }
    }
    return res; @@19
}`,
    rust: `impl Solution {
    pub fn three_sum(mut nums: Vec<i32>) -> Vec<Vec<i32>> {
        nums.sort_unstable(); @@2
        let mut res = vec![]; @@3
        let n = nums.len();
        for i in 0..n.saturating_sub(2) { @@4
            if i > 0 && nums[i] == nums[i - 1] { @@5
                continue; @@6
            }
            let (mut l, mut r) = (i + 1, n - 1); @@7
            while l < r { @@8
                let s = nums[i] + nums[l] + nums[r]; @@9
                if s < 0 { @@10
                    l += 1; @@11
                } else if s > 0 { @@12
                    r -= 1; @@13
                } else {
                    res.push(vec![nums[i], nums[l], nums[r]]); @@15
                    l += 1; @@16
                    while l < r && nums[l] == nums[l - 1] { @@17
                        l += 1; @@18
                    }
                }
            }
        }
        res @@19
    }
}`,
    notes: {
      js: 'Always give `sort` a comparator. Without one, JS sorts numbers as strings, so -1 would come after -10.',
      java: '`Arrays.sort` on an `int[]` is a dual-pivot quicksort. `List.of(...)` builds an immutable list, which is fine for answers.',
      rust: '`n.saturating_sub(2)` clamps at 0, so arrays shorter than 3 don\'t underflow the `usize`.',
    },
  },
  'container-with-most-water': {
    cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = height.size() - 1; @@2
        int best = 0; @@3
        while (l < r) { @@4
            int area = (r - l) * min(height[l], height[r]); @@5
            best = max(best, area); @@6
            if (height[l] < height[r]) @@7
                l++; @@8
            else @@9
                r--; @@10
        }
        return best; @@11
    }
};`,
    java: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1; @@2
        int best = 0; @@3
        while (l < r) { @@4
            int area = (r - l) * Math.min(height[l], height[r]); @@5
            best = Math.max(best, area); @@6
            if (height[l] < height[r]) @@7
                l++; @@8
            else @@9
                r--; @@10
        }
        return best; @@11
    }
}`,
    js: `function maxArea(height) {
    let l = 0, r = height.length - 1; @@2
    let best = 0; @@3
    while (l < r) { @@4
        const area = (r - l) * Math.min(height[l], height[r]); @@5
        best = Math.max(best, area); @@6
        if (height[l] < height[r]) @@7
            l++; @@8
        else @@9
            r--; @@10
    }
    return best; @@11
}`,
    rust: `impl Solution {
    pub fn max_area(height: Vec<i32>) -> i32 {
        let (mut l, mut r) = (0, height.len() - 1); @@2
        let mut best = 0; @@3
        while l < r { @@4
            let area = (r - l) as i32 * height[l].min(height[r]); @@5
            best = best.max(area); @@6
            if height[l] < height[r] { @@7
                l += 1; @@8
            } else { @@9
                r -= 1; @@10
            }
        }
        best @@11
    }
}`,
  },
  'valid-sudoku': {
    cpp: `class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        bool rows[9][9] = {}, cols[9][9] = {}, boxes[9][9] = {}; @@2,3,4
        for (int r = 0; r < 9; r++) { @@5
            for (int c = 0; c < 9; c++) { @@6
                char v = board[r][c]; @@7
                if (v == '.') @@8
                    continue; @@9
                int d = v - '1', b = (r / 3) * 3 + c / 3; @@10
                if (rows[r][d] || cols[c][d] || boxes[b][d]) @@11
                    return false; @@12
                rows[r][d] = cols[c][d] = boxes[b][d] = true; @@13,14,15
            }
        }
        return true; @@16
    }
};`,
    java: `class Solution {
    public boolean isValidSudoku(char[][] board) {
        boolean[][] rows = new boolean[9][9], cols = new boolean[9][9], boxes = new boolean[9][9]; @@2,3,4
        for (int r = 0; r < 9; r++) { @@5
            for (int c = 0; c < 9; c++) { @@6
                char v = board[r][c]; @@7
                if (v == '.') @@8
                    continue; @@9
                int d = v - '1', b = (r / 3) * 3 + c / 3; @@10
                if (rows[r][d] || cols[c][d] || boxes[b][d]) @@11
                    return false; @@12
                rows[r][d] = cols[c][d] = boxes[b][d] = true; @@13,14,15
            }
        }
        return true; @@16
    }
}`,
    js: `function isValidSudoku(board) {
    const rows = Array.from({ length: 9 }, () => new Set()); @@2
    const cols = Array.from({ length: 9 }, () => new Set()); @@3
    const boxes = Array.from({ length: 9 }, () => new Set()); @@4
    for (let r = 0; r < 9; r++) { @@5
        for (let c = 0; c < 9; c++) { @@6
            const v = board[r][c]; @@7
            if (v === '.') @@8
                continue; @@9
            const b = Math.floor(r / 3) * 3 + Math.floor(c / 3); @@10
            if (rows[r].has(v) || cols[c].has(v) || boxes[b].has(v)) @@11
                return false; @@12
            rows[r].add(v); @@13
            cols[c].add(v); @@14
            boxes[b].add(v); @@15
        }
    }
    return true; @@16
}`,
    rust: `impl Solution {
    pub fn is_valid_sudoku(board: Vec<Vec<char>>) -> bool {
        let (mut rows, mut cols, mut boxes) = ([[false; 9]; 9], [[false; 9]; 9], [[false; 9]; 9]); @@2,3,4
        for r in 0..9 { @@5
            for c in 0..9 { @@6
                let v = board[r][c]; @@7
                if v == '.' { @@8
                    continue; @@9
                }
                let (d, b) = (v as usize - '1' as usize, (r / 3) * 3 + c / 3); @@10
                if rows[r][d] || cols[c][d] || boxes[b][d] { @@11
                    return false; @@12
                }
                rows[r][d] = true; @@13
                cols[c][d] = true; @@14
                boxes[b][d] = true; @@15
            }
        }
        true @@16
    }
}`,
    notes: {
      cpp: 'There are only 9 possible digits, so fixed `bool[9][9]` tables do the job of sets with no hashing at all. `= {}` zero-initializes them.',
      js: 'Build the array with `Array.from({length: 9}, () => new Set())`. `Array(9).fill(new Set())` would share one set between all nine slots.',
      rust: '`[[false; 9]; 9]` is a stack-allocated 2-D array, and `char as usize` gives the code point.',
    },
  },
}
