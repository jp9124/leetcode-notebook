import type { ImplTable } from '../lang'

const WRAP_CPP = 'Intermediate counts can overflow even when the final answer fits. `unsigned` arithmetic wraps around (modulo 2³²) without undefined behaviour, so the final value still comes out right.'
const WRAP_RUST = 'Intermediate counts can overflow even when the final answer fits. `wrapping_add` on `u32` keeps the arithmetic modulo 2³² instead of panicking in debug builds.'

export const DP: ImplTable = {
  'climbing-stairs': {
    cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) @@2
            return n; @@3
        int a = 1, b = 2;                       // ways to reach step 1, step 2 @@4
        for (int i = 3; i <= n; i++) { @@5
            int c = a + b; @@6
            a = b; @@6
            b = c; @@6
        }
        return b; @@7
    }
};`,
    java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) @@2
            return n; @@3
        int a = 1, b = 2;                       // ways to reach step 1, step 2 @@4
        for (int i = 3; i <= n; i++) { @@5
            int c = a + b; @@6
            a = b; @@6
            b = c; @@6
        }
        return b; @@7
    }
}`,
    js: `function climbStairs(n) {
    if (n <= 2) @@2
        return n; @@3
    let a = 1, b = 2;                       // ways to reach step 1, step 2 @@4
    for (let i = 3; i <= n; i++) @@5
        [a, b] = [b, a + b]; @@6
    return b; @@7
}`,
    rust: `impl Solution {
    pub fn climb_stairs(n: i32) -> i32 {
        if n <= 2 { @@2
            return n; @@3
        }
        let (mut a, mut b) = (1, 2);            // ways to reach step 1, step 2 @@4
        for _ in 3..=n { @@5
            (a, b) = (b, a + b); @@6
        }
        b @@7
    }
}`,
    notes: {
      cpp: 'C++ has no tuple assignment for plain ints, so a temporary holds the new value. (`std::tie(a, b) = pair(b, a + b)` also works.)',
      js: 'Destructuring `[a, b] = [b, a + b]` is the JS version of Python\'s simultaneous assignment.',
      rust: 'Destructuring assignment `(a, b) = (b, a + b)` has been stable since Rust 1.59.',
    },
  },
  'min-cost-climbing-stairs': {
    cpp: `class Solution {
public:
    int minCostClimbingStairs(vector<int>& cost) {
        int n = cost.size(); @@2
        vector<int> dp(n + 1, 0);               // dp[i] = min cost to stand on step i @@3
        for (int i = 2; i <= n; i++) @@4
            dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); @@5
        return dp[n]; @@6
    }
};`,
    java: `class Solution {
    public int minCostClimbingStairs(int[] cost) {
        int n = cost.length; @@2
        int[] dp = new int[n + 1];              // dp[i] = min cost to stand on step i @@3
        for (int i = 2; i <= n; i++) @@4
            dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); @@5
        return dp[n]; @@6
    }
}`,
    js: `function minCostClimbingStairs(cost) {
    const n = cost.length; @@2
    const dp = new Array(n + 1).fill(0);    // dp[i] = min cost to stand on step i @@3
    for (let i = 2; i <= n; i++) @@4
        dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); @@5
    return dp[n]; @@6
}`,
    rust: `impl Solution {
    pub fn min_cost_climbing_stairs(cost: Vec<i32>) -> i32 {
        let n = cost.len(); @@2
        let mut dp = vec![0; n + 1];            // dp[i] = min cost to stand on step i @@3
        for i in 2..=n { @@4
            dp[i] = (dp[i - 1] + cost[i - 1]).min(dp[i - 2] + cost[i - 2]); @@5
        }
        dp[n] @@6
    }
}`,
    notes: { java: 'A new `int[]` starts out all zeros, so the base cases need no explicit fill.' },
  },
  'house-robber': {
    cpp: `class Solution {
public:
    int rob(vector<int>& nums) {
        int prev = 0, cur = 0;                  // best up to i-2, best up to i-1 @@2
        for (int n : nums) { @@3
            int next = max(cur, prev + n); @@4
            prev = cur; @@4
            cur = next; @@4
        }
        return cur; @@5
    }
};`,
    java: `class Solution {
    public int rob(int[] nums) {
        int prev = 0, cur = 0;                  // best up to i-2, best up to i-1 @@2
        for (int n : nums) { @@3
            int next = Math.max(cur, prev + n); @@4
            prev = cur; @@4
            cur = next; @@4
        }
        return cur; @@5
    }
}`,
    js: `function rob(nums) {
    let prev = 0, cur = 0;                  // best up to i-2, best up to i-1 @@2
    for (const n of nums) @@3
        [prev, cur] = [cur, Math.max(cur, prev + n)]; @@4
    return cur; @@5
}`,
    rust: `impl Solution {
    pub fn rob(nums: Vec<i32>) -> i32 {
        let (mut prev, mut cur) = (0, 0);       // best up to i-2, best up to i-1 @@2
        for n in nums { @@3
            (prev, cur) = (cur, cur.max(prev + n)); @@4
        }
        cur @@5
    }
}`,
  },
  'house-robber-ii': {
    cpp: `class Solution {
    int robLine(vector<int>::const_iterator b, vector<int>::const_iterator e) { @@6
        int prev = 0, cur = 0; @@7
        for (; b != e; ++b) { @@8
            int next = max(cur, prev + *b); @@9
            prev = cur; @@9
            cur = next; @@9
        }
        return cur; @@10
    }
public:
    int rob(vector<int>& nums) {
        if (nums.size() == 1) @@2
            return nums[0]; @@3
        return max(robLine(nums.cbegin(), nums.cend() - 1), robLine(nums.cbegin() + 1, nums.cend())); @@4
    }
};`,
    java: `class Solution {
    public int rob(int[] nums) {
        if (nums.length == 1) @@2
            return nums[0]; @@3
        return Math.max(robLine(nums, 0, nums.length - 1), robLine(nums, 1, nums.length)); @@4
    }

    private int robLine(int[] nums, int from, int to) { @@6
        int prev = 0, cur = 0; @@7
        for (int i = from; i < to; i++) { @@8
            int next = Math.max(cur, prev + nums[i]); @@9
            prev = cur; @@9
            cur = next; @@9
        }
        return cur; @@10
    }
}`,
    js: `function rob(nums) {
    if (nums.length === 1) @@2
        return nums[0]; @@3
    return Math.max(robLine(nums.slice(0, -1)), robLine(nums.slice(1))); @@4
}

function robLine(houses) { @@6
    let prev = 0, cur = 0; @@7
    for (const n of houses) @@8
        [prev, cur] = [cur, Math.max(cur, prev + n)]; @@9
    return cur; @@10
}`,
    rust: `impl Solution {
    pub fn rob(nums: Vec<i32>) -> i32 {
        fn rob_line(houses: &[i32]) -> i32 { @@6
            let (mut prev, mut cur) = (0, 0); @@7
            for &n in houses { @@8
                (prev, cur) = (cur, cur.max(prev + n)); @@9
            }
            cur @@10
        }
        if nums.len() == 1 { @@2
            return nums[0]; @@3
        }
        rob_line(&nums[..nums.len() - 1]).max(rob_line(&nums[1..])) @@4
    }
}`,
    notes: {
      cpp: 'Passing an iterator range avoids copying the vector the way `nums[:-1]` does.',
      java: 'Passing `from`/`to` indices avoids `Arrays.copyOfRange`.',
      rust: 'Slices `&nums[..n - 1]` and `&nums[1..]` borrow part of the vector without copying it, which is cheaper than Python\'s slices.',
    },
  },
  'decode-ways': {
    cpp: `class Solution {
public:
    int numDecodings(string s) {
        int n = s.size();
        vector<int> dp(n + 1, 0); @@2
        dp[0] = 1; @@3
        for (int i = 1; i <= n; i++) { @@4
            if (s[i - 1] != '0') @@5
                dp[i] += dp[i - 1]; @@6
            if (i >= 2) { @@7
                string two = s.substr(i - 2, 2); @@7
                if (two >= "10" && two <= "26") @@7
                    dp[i] += dp[i - 2]; @@8
            }
        }
        return dp[n]; @@9
    }
};`,
    java: `class Solution {
    public int numDecodings(String s) {
        int n = s.length();
        int[] dp = new int[n + 1]; @@2
        dp[0] = 1; @@3
        for (int i = 1; i <= n; i++) { @@4
            if (s.charAt(i - 1) != '0') @@5
                dp[i] += dp[i - 1]; @@6
            if (i >= 2) { @@7
                int two = Integer.parseInt(s.substring(i - 2, i)); @@7
                if (two >= 10 && two <= 26) @@7
                    dp[i] += dp[i - 2]; @@8
            }
        }
        return dp[n]; @@9
    }
}`,
    js: `function numDecodings(s) {
    const dp = new Array(s.length + 1).fill(0); @@2
    dp[0] = 1; @@3
    for (let i = 1; i <= s.length; i++) { @@4
        if (s[i - 1] !== '0') @@5
            dp[i] += dp[i - 1]; @@6
        if (i >= 2 && s.slice(i - 2, i) >= '10' && s.slice(i - 2, i) <= '26') @@7
            dp[i] += dp[i - 2]; @@8
    }
    return dp[s.length]; @@9
}`,
    rust: `impl Solution {
    pub fn num_decodings(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len();
        let mut dp = vec![0; n + 1]; @@2
        dp[0] = 1; @@3
        for i in 1..=n { @@4
            if b[i - 1] != b'0' { @@5
                dp[i] += dp[i - 1]; @@6
            }
            if i >= 2 && (b"10".as_slice()..=b"26".as_slice()).contains(&&b[i - 2..i]) { @@7
                dp[i] += dp[i - 2]; @@8
            }
        }
        dp[n] @@9
    }
}`,
    notes: {
      cpp: '`std::string` compares lexicographically with `<=`, just like Python strings, so `"10" <= two <= "26"` carries over.',
      java: 'Java strings can\'t be compared with `<=`. Parse the two digits with `Integer.parseInt` and compare them as numbers.',
      js: 'JS compares strings lexicographically with `<` and `>=`, as Python does.',
      rust: 'A `RangeInclusive` of byte slices supports `contains`, because slices of `u8` are ordered lexicographically.',
    },
  },
  'coin-change': {
    cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1); // amount + 1 acts as infinity @@2
        dp[0] = 0; @@2
        for (int a = 1; a <= amount; a++) @@3
            for (int c : coins) @@4
                if (c <= a) @@5
                    dp[a] = min(dp[a], dp[a - c] + 1); @@6
        return dp[amount] > amount ? -1 : dp[amount]; @@7
    }
};`,
    java: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1]; @@2
        Arrays.fill(dp, amount + 1);            // amount + 1 acts as infinity @@2
        dp[0] = 0; @@2
        for (int a = 1; a <= amount; a++) @@3
            for (int c : coins) @@4
                if (c <= a) @@5
                    dp[a] = Math.min(dp[a], dp[a - c] + 1); @@6
        return dp[amount] > amount ? -1 : dp[amount]; @@7
    }
}`,
    js: `function coinChange(coins, amount) {
    const dp = [0, ...new Array(amount).fill(Infinity)]; @@2
    for (let a = 1; a <= amount; a++) @@3
        for (const c of coins) @@4
            if (c <= a) @@5
                dp[a] = Math.min(dp[a], dp[a - c] + 1); @@6
    return dp[amount] === Infinity ? -1 : dp[amount]; @@7
}`,
    rust: `impl Solution {
    pub fn coin_change(coins: Vec<i32>, amount: i32) -> i32 {
        let amount = amount as usize;
        let mut dp = vec![usize::MAX; amount + 1]; // usize::MAX acts as infinity @@2
        dp[0] = 0; @@2
        for a in 1..=amount { @@3
            for &c in &coins { @@4
                let c = c as usize;
                if c <= a && dp[a - c] != usize::MAX { @@5
                    dp[a] = dp[a].min(dp[a - c] + 1); @@6
                }
            }
        }
        if dp[amount] == usize::MAX { -1 } else { dp[amount] as i32 } @@7
    }
}`,
    notes: {
      cpp: 'Any value above `amount` is impossible, so `amount + 1` works as infinity and `+ 1` can never overflow it. (`INT_MAX + 1` would overflow.)',
      java: 'Using `amount + 1` as infinity avoids the overflow you\'d get from `Integer.MAX_VALUE + 1`.',
      js: '`Infinity` works just like Python\'s `float(\'inf\')`, and `Infinity + 1` is still `Infinity`.',
      rust: 'Skip unreachable amounts before adding 1, because `usize::MAX + 1` would panic in debug builds.',
    },
  },
  'coin-change-ii': {
    cpp: `class Solution {
public:
    int change(int amount, vector<int>& coins) {
        vector<unsigned> dp(amount + 1, 0);     // dp[a] = ways to make a @@2
        dp[0] = 1; @@2
        for (int c : coins)                     // coin loop outside -> combinations, not orders @@3
            for (int a = c; a <= amount; a++) @@4
                dp[a] += dp[a - c]; @@5
        return dp[amount]; @@6
    }
};`,
    java: `class Solution {
    public int change(int amount, int[] coins) {
        int[] dp = new int[amount + 1];         // dp[a] = ways to make a @@2
        dp[0] = 1; @@2
        for (int c : coins)                     // coin loop outside -> combinations, not orders @@3
            for (int a = c; a <= amount; a++) @@4
                dp[a] += dp[a - c]; @@5
        return dp[amount]; @@6
    }
}`,
    js: `function change(amount, coins) {
    const dp = [1, ...new Array(amount).fill(0)]; // dp[a] = ways to make a @@2
    for (const c of coins)                  // coin loop outside -> combinations, not orders @@3
        for (let a = c; a <= amount; a++) @@4
            dp[a] += dp[a - c]; @@5
    return dp[amount]; @@6
}`,
    rust: `impl Solution {
    pub fn change(amount: i32, coins: Vec<i32>) -> i32 {
        let amount = amount as usize;
        let mut dp = vec![0u32; amount + 1];    // dp[a] = ways to make a @@2
        dp[0] = 1; @@2
        for &c in &coins {                      // coin loop outside -> combinations, not orders @@3
            for a in c as usize..=amount { @@4
                dp[a] = dp[a].wrapping_add(dp[a - c as usize]); @@5
            }
        }
        dp[amount] as i32 @@6
    }
}`,
    notes: {
      cpp: WRAP_CPP,
      java: 'Java `int` addition wraps silently on overflow, so intermediate values that overflow still leave the final answer correct.',
      rust: WRAP_RUST,
    },
  },
  'combination-sum-iv': {
    cpp: `class Solution {
public:
    int combinationSum4(vector<int>& nums, int target) {
        vector<unsigned> dp(target + 1, 0);     // dp[t] = orderings that sum to t @@2
        dp[0] = 1; @@2
        for (int t = 1; t <= target; t++) @@3
            for (int n : nums) @@4
                if (n <= t) @@5
                    dp[t] += dp[t - n]; @@6
        return dp[target]; @@7
    }
};`,
    java: `class Solution {
    public int combinationSum4(int[] nums, int target) {
        int[] dp = new int[target + 1];         // dp[t] = orderings that sum to t @@2
        dp[0] = 1; @@2
        for (int t = 1; t <= target; t++) @@3
            for (int n : nums) @@4
                if (n <= t) @@5
                    dp[t] += dp[t - n]; @@6
        return dp[target]; @@7
    }
}`,
    js: `function combinationSum4(nums, target) {
    const dp = [1, ...new Array(target).fill(0)]; // dp[t] = orderings that sum to t @@2
    for (let t = 1; t <= target; t++) @@3
        for (const n of nums) @@4
            if (n <= t) @@5
                dp[t] += dp[t - n]; @@6
    return dp[target]; @@7
}`,
    rust: `impl Solution {
    pub fn combination_sum4(nums: Vec<i32>, target: i32) -> i32 {
        let target = target as usize;
        let mut dp = vec![0u32; target + 1];    // dp[t] = orderings that sum to t @@2
        dp[0] = 1; @@2
        for t in 1..=target { @@3
            for &n in &nums { @@4
                let n = n as usize;
                if n <= t { @@5
                    dp[t] = dp[t].wrapping_add(dp[t - n]); @@6
                }
            }
        }
        dp[target] as i32 @@7
    }
}`,
    notes: { cpp: WRAP_CPP, rust: WRAP_RUST },
  },
  'jump-game': {
    cpp: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int reach = 0; @@2
        for (int i = 0; i < (int)nums.size(); i++) { @@3
            if (i > reach) @@4
                return false; @@5
            reach = max(reach, i + nums[i]); @@6
        }
        return true; @@7
    }
};`,
    java: `class Solution {
    public boolean canJump(int[] nums) {
        int reach = 0; @@2
        for (int i = 0; i < nums.length; i++) { @@3
            if (i > reach) @@4
                return false; @@5
            reach = Math.max(reach, i + nums[i]); @@6
        }
        return true; @@7
    }
}`,
    js: `function canJump(nums) {
    let reach = 0; @@2
    for (const [i, jump] of nums.entries()) { @@3
        if (i > reach) @@4
            return false; @@5
        reach = Math.max(reach, i + jump); @@6
    }
    return true; @@7
}`,
    rust: `impl Solution {
    pub fn can_jump(nums: Vec<i32>) -> bool {
        let mut reach = 0; @@2
        for (i, &jump) in nums.iter().enumerate() { @@3
            if i > reach { @@4
                return false; @@5
            }
            reach = reach.max(i + jump as usize); @@6
        }
        true @@7
    }
}`,
    notes: { js: '`array.entries()` yields `[index, value]` pairs, the JS version of `enumerate`.' },
  },
  'unique-paths': {
    cpp: `class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<vector<int>> dp(m, vector<int>(n, 1)); @@2
        for (int r = 1; r < m; r++) @@3
            for (int c = 1; c < n; c++) @@4
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; @@5
        return dp[m - 1][n - 1]; @@6
    }
};`,
    java: `class Solution {
    public int uniquePaths(int m, int n) {
        int[][] dp = new int[m][n]; @@2
        for (int[] row : dp) Arrays.fill(row, 1); @@2
        for (int r = 1; r < m; r++) @@3
            for (int c = 1; c < n; c++) @@4
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; @@5
        return dp[m - 1][n - 1]; @@6
    }
}`,
    js: `function uniquePaths(m, n) {
    const dp = Array.from({ length: m }, () => new Array(n).fill(1)); @@2
    for (let r = 1; r < m; r++) @@3
        for (let c = 1; c < n; c++) @@4
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; @@5
    return dp[m - 1][n - 1]; @@6
}`,
    rust: `impl Solution {
    pub fn unique_paths(m: i32, n: i32) -> i32 {
        let (m, n) = (m as usize, n as usize);
        let mut dp = vec![vec![1; n]; m]; @@2
        for r in 1..m { @@3
            for c in 1..n { @@4
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; @@5
            }
        }
        dp[m - 1][n - 1] @@6
    }
}`,
    notes: {
      js: 'Use `Array.from({length: m}, () => ...)` for 2-D arrays. `new Array(m).fill(row)` would make every row the same object, the JS version of Python\'s `[[1] * n] * m` bug.',
      rust: '`vec![vec![1; n]; m]` clones the inner vector m times, so the rows are independent. Rust doesn\'t share rows the way that Python bug does.',
    },
  },
  'longest-increasing-subsequence': {
    cpp: `class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> dp(nums.size(), 1);         // LIS ending at i @@2
        for (size_t i = 0; i < nums.size(); i++) @@3
            for (size_t j = 0; j < i; j++) @@4
                if (nums[j] < nums[i]) @@5
                    dp[i] = max(dp[i], dp[j] + 1); @@6
        return *max_element(dp.begin(), dp.end()); @@7
    }
};`,
    java: `class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] dp = new int[nums.length]; @@2
        Arrays.fill(dp, 1);                     // LIS ending at i @@2
        for (int i = 0; i < nums.length; i++) @@3
            for (int j = 0; j < i; j++) @@4
                if (nums[j] < nums[i]) @@5
                    dp[i] = Math.max(dp[i], dp[j] + 1); @@6
        return Arrays.stream(dp).max().getAsInt(); @@7
    }
}`,
    js: `function lengthOfLIS(nums) {
    const dp = new Array(nums.length).fill(1); // LIS ending at i @@2
    for (let i = 0; i < nums.length; i++) @@3
        for (let j = 0; j < i; j++) @@4
            if (nums[j] < nums[i]) @@5
                dp[i] = Math.max(dp[i], dp[j] + 1); @@6
    return Math.max(...dp); @@7
}`,
    rust: `impl Solution {
    pub fn length_of_lis(nums: Vec<i32>) -> i32 {
        let mut dp = vec![1; nums.len()];       // LIS ending at i @@2
        for i in 0..nums.len() { @@3
            for j in 0..i { @@4
                if nums[j] < nums[i] { @@5
                    dp[i] = dp[i].max(dp[j] + 1); @@6
                }
            }
        }
        *dp.iter().max().unwrap() @@7
    }
}`,
    notes: {
      cpp: 'An O(n log n) version uses `lower_bound` on a "tails" vector: replace the first tail ≥ x, or push x if there is none.',
      java: 'O(n log n) alternative: `Arrays.binarySearch` on a tails array (a negative result encodes the insertion point).',
      js: '`Math.max(...dp)` spreads the array into arguments. For very large arrays use `reduce` instead to avoid hitting the argument limit.',
      rust: 'O(n log n) alternative: `tails.partition_point(|&t| t < x)` finds where x goes.',
    },
  },
  'longest-common-subsequence': {
    cpp: `class Solution {
public:
    int longestCommonSubsequence(string text1, string text2) {
        int m = text1.size(), n = text2.size(); @@2
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); @@3
        for (int i = m - 1; i >= 0; i--) @@4
            for (int j = n - 1; j >= 0; j--) @@5
                if (text1[i] == text2[j]) @@6
                    dp[i][j] = 1 + dp[i + 1][j + 1]; @@7
                else @@8
                    dp[i][j] = max(dp[i + 1][j], dp[i][j + 1]); @@9
        return dp[0][0]; @@10
    }
};`,
    java: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length(); @@2
        int[][] dp = new int[m + 1][n + 1]; @@3
        for (int i = m - 1; i >= 0; i--) @@4
            for (int j = n - 1; j >= 0; j--) @@5
                if (text1.charAt(i) == text2.charAt(j)) @@6
                    dp[i][j] = 1 + dp[i + 1][j + 1]; @@7
                else @@8
                    dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]); @@9
        return dp[0][0]; @@10
    }
}`,
    js: `function longestCommonSubsequence(text1, text2) {
    const m = text1.length, n = text2.length; @@2
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); @@3
    for (let i = m - 1; i >= 0; i--) @@4
        for (let j = n - 1; j >= 0; j--) @@5
            if (text1[i] === text2[j]) @@6
                dp[i][j] = 1 + dp[i + 1][j + 1]; @@7
            else @@8
                dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]); @@9
    return dp[0][0]; @@10
}`,
    rust: `impl Solution {
    pub fn longest_common_subsequence(text1: String, text2: String) -> i32 {
        let (a, b) = (text1.as_bytes(), text2.as_bytes());
        let (m, n) = (a.len(), b.len()); @@2
        let mut dp = vec![vec![0; n + 1]; m + 1]; @@3
        for i in (0..m).rev() { @@4
            for j in (0..n).rev() { @@5
                dp[i][j] = if a[i] == b[j] { @@6
                    1 + dp[i + 1][j + 1] @@7
                } else { @@8
                    dp[i + 1][j].max(dp[i][j + 1]) @@9
                };
            }
        }
        dp[0][0] @@10
    }
}`,
    notes: { rust: '`(0..m).rev()` is Rust\'s `range(m - 1, -1, -1)`. Ranges are iterators, so `.rev()` costs nothing.' },
  },
  'word-break': {
    cpp: `class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> words(wordDict.begin(), wordDict.end()); @@2
        int n = s.size();
        vector<bool> dp(n + 1, false); @@3
        dp[0] = true;                           // empty prefix @@4
        for (int i = 1; i <= n; i++) @@5
            for (int j = 0; j < i; j++) @@6
                if (dp[j] && words.count(s.substr(j, i - j))) { @@7
                    dp[i] = true; @@8
                    break; @@9
                }
        return dp[n]; @@10
    }
};`,
    java: `class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict); @@2
        int n = s.length();
        boolean[] dp = new boolean[n + 1]; @@3
        dp[0] = true;                           // empty prefix @@4
        for (int i = 1; i <= n; i++) @@5
            for (int j = 0; j < i; j++) @@6
                if (dp[j] && words.contains(s.substring(j, i))) { @@7
                    dp[i] = true; @@8
                    break; @@9
                }
        return dp[n]; @@10
    }
}`,
    js: `function wordBreak(s, wordDict) {
    const words = new Set(wordDict); @@2
    const dp = new Array(s.length + 1).fill(false); @@3
    dp[0] = true;                           // empty prefix @@4
    for (let i = 1; i <= s.length; i++) @@5
        for (let j = 0; j < i; j++) @@6
            if (dp[j] && words.has(s.slice(j, i))) { @@7
                dp[i] = true; @@8
                break; @@9
            }
    return dp[s.length]; @@10
}`,
    rust: `use std::collections::HashSet;

impl Solution {
    pub fn word_break(s: String, word_dict: Vec<String>) -> bool {
        let words: HashSet<&str> = word_dict.iter().map(|w| w.as_str()).collect(); @@2
        let n = s.len();
        let mut dp = vec![false; n + 1]; @@3
        dp[0] = true;                           // empty prefix @@4
        for i in 1..=n { @@5
            dp[i] = (0..i).any(|j| dp[j] && words.contains(&s[j..i])); @@6,7,8,9
        }
        dp[n] @@10
    }
}`,
    notes: {
      cpp: 'Constructing `unordered_set` from an iterator range is Python\'s `set(wordDict)`. `substr(pos, len)` takes a length, not an end index.',
      java: '`new HashSet<>(collection)` copies the list into a set in one step.',
      rust: 'A `HashSet<&str>` borrows the dictionary words, so nothing is cloned. `any` stops at the first hit, like `break`.',
    },
  },
  'partition-equal-subset-sum': {
    cpp: `class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = reduce(nums.begin(), nums.end()); @@2
        if (total % 2) @@3
            return false; @@4
        int target = total / 2; @@5
        vector<bool> dp(target + 1, false);     // dp[s]: some subset sums to s @@6
        dp[0] = true; @@6
        for (int x : nums) @@7
            for (int s = target; s >= x; s--)   // downward: use x once @@8
                dp[s] = dp[s] || dp[s - x]; @@9
        return dp[target]; @@10
    }
};`,
    java: `class Solution {
    public boolean canPartition(int[] nums) {
        int total = Arrays.stream(nums).sum(); @@2
        if (total % 2 != 0) @@3
            return false; @@4
        int target = total / 2; @@5
        boolean[] dp = new boolean[target + 1]; // dp[s]: some subset sums to s @@6
        dp[0] = true; @@6
        for (int x : nums) @@7
            for (int s = target; s >= x; s--)   // downward: use x once @@8
                dp[s] = dp[s] || dp[s - x]; @@9
        return dp[target]; @@10
    }
}`,
    js: `function canPartition(nums) {
    const total = nums.reduce((a, b) => a + b, 0); @@2
    if (total % 2) @@3
        return false; @@4
    const target = total / 2; @@5
    const dp = [true, ...new Array(target).fill(false)]; // dp[s]: some subset sums to s @@6
    for (const x of nums) @@7
        for (let s = target; s >= x; s--)   // downward: use x once @@8
            dp[s] = dp[s] || dp[s - x]; @@9
    return dp[target]; @@10
}`,
    rust: `impl Solution {
    pub fn can_partition(nums: Vec<i32>) -> bool {
        let total: i32 = nums.iter().sum(); @@2
        if total % 2 != 0 { @@3
            return false; @@4
        }
        let target = (total / 2) as usize; @@5
        let mut dp = vec![false; target + 1];   // dp[s]: some subset sums to s @@6
        dp[0] = true; @@6
        for &x in &nums { @@7
            for s in (x as usize..=target).rev() { // downward: use x once @@8
                dp[s] = dp[s] || dp[s - x as usize]; @@9
            }
        }
        dp[target] @@10
    }
}`,
    notes: {
      cpp: 'For a speedup, `bitset<10001> bits{1}; for (x) bits |= bits << x;` runs the whole DP as shifts on a bitset.',
      js: 'Once `total` is even, `total / 2` is an exact integer. JS has no `//` operator, so for odd values you\'d use `Math.floor`.',
    },
  },
  'best-time-to-buy-and-sell-stock-with-cooldown': {
    cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int hold = INT_MIN / 2, sold = 0, rest = 0;   // INT_MIN / 2: "-inf" that won't overflow @@2
        for (int p : prices) { @@3
            int h = max(hold, rest - p), s = hold + p, r = max(rest, sold); @@4
            hold = h; sold = s; rest = r; @@4
        }
        return max(sold, rest); @@5
    }
};`,
    java: `class Solution {
    public int maxProfit(int[] prices) {
        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;   // "-inf" that won't overflow @@2
        for (int p : prices) { @@3
            int h = Math.max(hold, rest - p), s = hold + p, r = Math.max(rest, sold); @@4
            hold = h; sold = s; rest = r; @@4
        }
        return Math.max(sold, rest); @@5
    }
}`,
    js: `function maxProfit(prices) {
    let hold = -Infinity, sold = 0, rest = 0; @@2
    for (const p of prices) @@3
        [hold, sold, rest] = [Math.max(hold, rest - p), hold + p, Math.max(rest, sold)]; @@4
    return Math.max(sold, rest); @@5
}`,
    rust: `impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let (mut hold, mut sold, mut rest) = (i32::MIN / 2, 0, 0);   // "-inf" that won't overflow @@2
        for p in prices { @@3
            (hold, sold, rest) = (hold.max(rest - p), hold + p, rest.max(sold)); @@4
        }
        sold.max(rest) @@5
    }
}`,
    notes: {
      cpp: 'All three new values have to be computed from the old ones before any is assigned, so temporaries stand in for Python\'s tuple assignment.',
      rust: 'Tuple assignment evaluates the whole right-hand side first, exactly as Python does.',
    },
  },
  'target-sum': {
    cpp: `class Solution {
public:
    int findTargetSumWays(vector<int>& nums, int target) {
        unordered_map<int, int> dp{{0, 1}};     // running sum -> number of ways @@4
        for (int x : nums) { @@5
            unordered_map<int, int> nxt; @@6
            for (auto [s, ways] : dp) { @@7
                nxt[s + x] += ways;             // operator[] default-inits to 0 @@8
                nxt[s - x] += ways; @@9
            }
            dp = move(nxt); @@10
        }
        auto it = dp.find(target); @@11
        return it == dp.end() ? 0 : it->second; @@11
    }
};`,
    java: `class Solution {
    public int findTargetSumWays(int[] nums, int target) {
        Map<Integer, Integer> dp = new HashMap<>(Map.of(0, 1));   // running sum -> ways @@4
        for (int x : nums) { @@5
            Map<Integer, Integer> nxt = new HashMap<>(); @@6
            for (var e : dp.entrySet()) { @@7
                nxt.merge(e.getKey() + x, e.getValue(), Integer::sum); @@8
                nxt.merge(e.getKey() - x, e.getValue(), Integer::sum); @@9
            }
            dp = nxt; @@10
        }
        return dp.getOrDefault(target, 0); @@11
    }
}`,
    js: `function findTargetSumWays(nums, target) {
    let dp = new Map([[0, 1]]);             // running sum -> number of ways @@4
    for (const x of nums) { @@5
        const nxt = new Map(); @@6
        for (const [s, ways] of dp) { @@7
            nxt.set(s + x, (nxt.get(s + x) ?? 0) + ways); @@8
            nxt.set(s - x, (nxt.get(s - x) ?? 0) + ways); @@9
        }
        dp = nxt; @@10
    }
    return dp.get(target) ?? 0; @@11
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn find_target_sum_ways(nums: Vec<i32>, target: i32) -> i32 {
        let mut dp = HashMap::from([(0, 1)]);   // running sum -> number of ways @@4
        for &x in &nums { @@5
            let mut nxt = HashMap::new(); @@6
            for (&s, &ways) in &dp { @@7
                *nxt.entry(s + x).or_insert(0) += ways; @@8
                *nxt.entry(s - x).or_insert(0) += ways; @@9
            }
            dp = nxt; @@10
        }
        *dp.get(&target).unwrap_or(&0) @@11
    }
}`,
    notes: {
      cpp: '`unordered_map::operator[]` inserts a zero for a missing key, which makes it C++\'s `defaultdict(int)`. Use `find` for the read-only lookup at the end so nothing gets inserted.',
      java: '`merge(key, v, Integer::sum)` adds v, inserting it if the key is missing. That is the `defaultdict(int)` pattern.',
      js: '`get(k) ?? 0` stands in for a defaultdict. `??` only falls back on `undefined` or `null`, never on 0.',
      rust: '`entry(k).or_insert(0)` returns a mutable reference to the slot. It\'s the idiomatic counter.',
    },
  },
  'interleaving-string': {
    cpp: `class Solution {
public:
    bool isInterleave(string s1, string s2, string s3) {
        int m = s1.size(), n = s2.size(); @@2
        if (m + n != (int)s3.size()) @@3
            return false; @@4
        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false)); @@5
        dp[0][0] = true; @@6
        for (int i = 0; i <= m; i++) @@7
            for (int j = 0; j <= n; j++) { @@8
                if (i && dp[i - 1][j] && s1[i - 1] == s3[i + j - 1]) @@9
                    dp[i][j] = true; @@10
                if (j && dp[i][j - 1] && s2[j - 1] == s3[i + j - 1]) @@11
                    dp[i][j] = true; @@12
            }
        return dp[m][n]; @@13
    }
};`,
    java: `class Solution {
    public boolean isInterleave(String s1, String s2, String s3) {
        int m = s1.length(), n = s2.length(); @@2
        if (m + n != s3.length()) @@3
            return false; @@4
        boolean[][] dp = new boolean[m + 1][n + 1]; @@5
        dp[0][0] = true; @@6
        for (int i = 0; i <= m; i++) @@7
            for (int j = 0; j <= n; j++) { @@8
                if (i > 0 && dp[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1)) @@9
                    dp[i][j] = true; @@10
                if (j > 0 && dp[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1)) @@11
                    dp[i][j] = true; @@12
            }
        return dp[m][n]; @@13
    }
}`,
    js: `function isInterleave(s1, s2, s3) {
    const m = s1.length, n = s2.length; @@2
    if (m + n !== s3.length) @@3
        return false; @@4
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false)); @@5
    dp[0][0] = true; @@6
    for (let i = 0; i <= m; i++) @@7
        for (let j = 0; j <= n; j++) { @@8
            if (i && dp[i - 1][j] && s1[i - 1] === s3[i + j - 1]) @@9
                dp[i][j] = true; @@10
            if (j && dp[i][j - 1] && s2[j - 1] === s3[i + j - 1]) @@11
                dp[i][j] = true; @@12
        }
    return dp[m][n]; @@13
}`,
    rust: `impl Solution {
    pub fn is_interleave(s1: String, s2: String, s3: String) -> bool {
        let (a, b, c) = (s1.as_bytes(), s2.as_bytes(), s3.as_bytes());
        let (m, n) = (a.len(), b.len()); @@2
        if m + n != c.len() { @@3
            return false; @@4
        }
        let mut dp = vec![vec![false; n + 1]; m + 1]; @@5
        dp[0][0] = true; @@6
        for i in 0..=m { @@7
            for j in 0..=n { @@8
                if i > 0 && dp[i - 1][j] && a[i - 1] == c[i + j - 1] { @@9
                    dp[i][j] = true; @@10
                }
                if j > 0 && dp[i][j - 1] && b[j - 1] == c[i + j - 1] { @@11
                    dp[i][j] = true; @@12
                }
            }
        }
        dp[m][n] @@13
    }
}`,
    notes: { rust: '`i > 0` has to be written out, since integers aren\'t truthy in Rust. Short-circuit `&&` also protects `i - 1` from underflowing.' },
  },
  'longest-increasing-path-in-a-matrix': {
    cpp: `class Solution {
    vector<vector<int>> memo;                   // 0 = not computed yet @@3
    int R, C;
    int dfs(vector<vector<int>>& mat, int r, int c) { @@4
        if (memo[r][c]) @@5
            return memo[r][c]; @@6
        int best = 1; @@7
        int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        for (int d = 0; d < 4; d++) { @@8
            int nr = r + dr[d], nc = c + dc[d]; @@9
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && mat[nr][nc] > mat[r][c]) @@10
                best = max(best, 1 + dfs(mat, nr, nc)); @@11
        }
        return memo[r][c] = best; @@12,13
    }
public:
    int longestIncreasingPath(vector<vector<int>>& matrix) {
        R = matrix.size(); C = matrix[0].size(); @@2
        memo.assign(R, vector<int>(C, 0)); @@3
        int ans = 0; @@14
        for (int r = 0; r < R; r++) @@14
            for (int c = 0; c < C; c++) @@14
                ans = max(ans, dfs(matrix, r, c)); @@14
        return ans; @@14
    }
};`,
    java: `class Solution {
    private int[][] memo;                       // 0 = not computed yet @@3
    private int R, C;
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public int longestIncreasingPath(int[][] matrix) {
        R = matrix.length; C = matrix[0].length; @@2
        memo = new int[R][C]; @@3
        int ans = 0; @@14
        for (int r = 0; r < R; r++) @@14
            for (int c = 0; c < C; c++) @@14
                ans = Math.max(ans, dfs(matrix, r, c)); @@14
        return ans; @@14
    }

    private int dfs(int[][] mat, int r, int c) { @@4
        if (memo[r][c] != 0) @@5
            return memo[r][c]; @@6
        int best = 1; @@7
        for (int[] d : DIRS) { @@8
            int nr = r + d[0], nc = c + d[1]; @@9
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && mat[nr][nc] > mat[r][c]) @@10
                best = Math.max(best, 1 + dfs(mat, nr, nc)); @@11
        }
        return memo[r][c] = best; @@12,13
    }
}`,
    js: `function longestIncreasingPath(matrix) {
    const R = matrix.length, C = matrix[0].length; @@2
    const memo = new Map(); @@3
    const dfs = (r, c) => {                 // longest increasing path starting at (r, c) @@4
        const key = r * C + c;
        if (memo.has(key)) @@5
            return memo.get(key); @@6
        let best = 1; @@7
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { @@8
            const nr = r + dr, nc = c + dc; @@9
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && matrix[nr][nc] > matrix[r][c]) @@10
                best = Math.max(best, 1 + dfs(nr, nc)); @@11
        }
        memo.set(key, best); @@12
        return best; @@13
    };
    let ans = 0; @@14
    for (let r = 0; r < R; r++) @@14
        for (let c = 0; c < C; c++) @@14
            ans = Math.max(ans, dfs(r, c)); @@14
    return ans; @@14
}`,
    rust: `impl Solution {
    pub fn longest_increasing_path(matrix: Vec<Vec<i32>>) -> i32 {
        let (rows, cols) = (matrix.len(), matrix[0].len()); @@2
        let mut memo = vec![vec![0; cols]; rows];   // 0 = not computed yet @@3
        fn dfs(m: &[Vec<i32>], memo: &mut Vec<Vec<i32>>, r: usize, c: usize) -> i32 { @@4
            if memo[r][c] != 0 { @@5
                return memo[r][c]; @@6
            }
            let mut best = 1; @@7
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@8
                let (nr, nc) = (r as i32 + dr, c as i32 + dc); @@9
                if nr >= 0 && nc >= 0 && (nr as usize) < m.len() && (nc as usize) < m[0].len() @@10
                    && m[nr as usize][nc as usize] > m[r][c] { @@10
                    best = best.max(1 + dfs(m, memo, nr as usize, nc as usize)); @@11
                }
            }
            memo[r][c] = best; @@12
            best @@13
        }
        let mut ans = 0; @@14
        for r in 0..rows { @@14
            for c in 0..cols { @@14
                ans = ans.max(dfs(&matrix, &mut memo, r, c)); @@14
            }
        }
        ans @@14
    }
}`,
    notes: {
      cpp: 'Every path has length ≥ 1, so a 2-D `vector<int>` of zeros doubles as "not computed". That beats hashing (r, c) pairs.',
      java: '`return memo[r][c] = best;` stores and returns in one statement, because an assignment in Java is an expression.',
      js: 'Tuples can\'t be `Map` keys by value, so the cell is encoded as one number, `r * C + c`.',
      rust: 'The memo grid is passed in as `&mut`. Convert to `i32` for the bounds check, because a `usize` can\'t go below zero.',
    },
  },
  'distinct-subsequences': {
    cpp: `class Solution {
public:
    int numDistinct(string s, string t) {
        int m = s.size(), n = t.size(); @@2
        vector<vector<unsigned>> dp(m + 1, vector<unsigned>(n + 1, 0));   // ways s[i:] forms t[j:] @@3
        for (int i = 0; i <= m; i++) @@4
            dp[i][n] = 1;                       // an empty t matches in one way @@5
        for (int i = m - 1; i >= 0; i--) @@6
            for (int j = n - 1; j >= 0; j--) { @@7
                dp[i][j] = dp[i + 1][j];        // skip s[i] @@8
                if (s[i] == t[j]) @@9
                    dp[i][j] += dp[i + 1][j + 1];   // use s[i] for t[j] @@10
            }
        return dp[0][0]; @@11
    }
};`,
    java: `class Solution {
    public int numDistinct(String s, String t) {
        int m = s.length(), n = t.length(); @@2
        int[][] dp = new int[m + 1][n + 1];     // ways s[i:] can form t[j:] @@3
        for (int i = 0; i <= m; i++) @@4
            dp[i][n] = 1;                       // an empty t matches in one way @@5
        for (int i = m - 1; i >= 0; i--) @@6
            for (int j = n - 1; j >= 0; j--) { @@7
                dp[i][j] = dp[i + 1][j];        // skip s[i] @@8
                if (s.charAt(i) == t.charAt(j)) @@9
                    dp[i][j] += dp[i + 1][j + 1];   // use s[i] for t[j] @@10
            }
        return dp[0][0]; @@11
    }
}`,
    js: `function numDistinct(s, t) {
    const m = s.length, n = t.length; @@2
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); // ways s[i:] forms t[j:] @@3
    for (let i = 0; i <= m; i++) @@4
        dp[i][n] = 1;                       // an empty t matches in one way @@5
    for (let i = m - 1; i >= 0; i--) @@6
        for (let j = n - 1; j >= 0; j--) { @@7
            dp[i][j] = dp[i + 1][j];        // skip s[i] @@8
            if (s[i] === t[j]) @@9
                dp[i][j] += dp[i + 1][j + 1];   // use s[i] for t[j] @@10
        }
    return dp[0][0]; @@11
}`,
    rust: `impl Solution {
    pub fn num_distinct(s: String, t: String) -> i32 {
        let (a, b) = (s.as_bytes(), t.as_bytes());
        let (m, n) = (a.len(), b.len()); @@2
        let mut dp = vec![vec![0u32; n + 1]; m + 1];   // ways s[i:] can form t[j:] @@3
        for i in 0..=m { @@4
            dp[i][n] = 1;                       // an empty t matches in one way @@5
        }
        for i in (0..m).rev() { @@6
            for j in (0..n).rev() { @@7
                dp[i][j] = dp[i + 1][j];        // skip s[i] @@8
                if a[i] == b[j] { @@9
                    dp[i][j] = dp[i][j].wrapping_add(dp[i + 1][j + 1]);   // use s[i] for t[j] @@10
                }
            }
        }
        dp[0][0] as i32 @@11
    }
}`,
    notes: { cpp: WRAP_CPP, rust: WRAP_RUST },
  },
  'edit-distance': {
    cpp: `class Solution {
public:
    int minDistance(string word1, string word2) {
        int m = word1.size(), n = word2.size(); @@2
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));   // cost for word1[i:] -> word2[j:] @@3
        for (int i = 0; i <= m; i++) @@4
            dp[i][n] = m - i;                   // delete the rest @@5
        for (int j = 0; j <= n; j++) @@6
            dp[m][j] = n - j;                   // insert the rest @@7
        for (int i = m - 1; i >= 0; i--) @@8
            for (int j = n - 1; j >= 0; j--) @@9
                if (word1[i] == word2[j]) @@10
                    dp[i][j] = dp[i + 1][j + 1]; @@11
                else @@12
                    dp[i][j] = 1 + min({dp[i + 1][j], dp[i][j + 1], dp[i + 1][j + 1]}); @@13,14,15
        return dp[0][0]; @@16
    }
};`,
    java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length(); @@2
        int[][] dp = new int[m + 1][n + 1];     // cost for word1[i:] -> word2[j:] @@3
        for (int i = 0; i <= m; i++) @@4
            dp[i][n] = m - i;                   // delete the rest @@5
        for (int j = 0; j <= n; j++) @@6
            dp[m][j] = n - j;                   // insert the rest @@7
        for (int i = m - 1; i >= 0; i--) @@8
            for (int j = n - 1; j >= 0; j--) @@9
                if (word1.charAt(i) == word2.charAt(j)) @@10
                    dp[i][j] = dp[i + 1][j + 1]; @@11
                else @@12
                    dp[i][j] = 1 + Math.min(dp[i + 1][j], Math.min(dp[i][j + 1], dp[i + 1][j + 1])); @@13,14,15
        return dp[0][0]; @@16
    }
}`,
    js: `function minDistance(word1, word2) {
    const m = word1.length, n = word2.length; @@2
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); @@3
    for (let i = 0; i <= m; i++) @@4
        dp[i][n] = m - i;                   // delete the rest @@5
    for (let j = 0; j <= n; j++) @@6
        dp[m][j] = n - j;                   // insert the rest @@7
    for (let i = m - 1; i >= 0; i--) @@8
        for (let j = n - 1; j >= 0; j--) @@9
            if (word1[i] === word2[j]) @@10
                dp[i][j] = dp[i + 1][j + 1]; @@11
            else @@12
                dp[i][j] = 1 + Math.min(dp[i + 1][j],       // delete @@13
                                        dp[i][j + 1],       // insert @@14
                                        dp[i + 1][j + 1]);  // replace @@15
    return dp[0][0]; @@16
}`,
    rust: `impl Solution {
    pub fn min_distance(word1: String, word2: String) -> i32 {
        let (a, b) = (word1.as_bytes(), word2.as_bytes());
        let (m, n) = (a.len(), b.len()); @@2
        let mut dp = vec![vec![0; n + 1]; m + 1];   // cost for word1[i:] -> word2[j:] @@3
        for i in 0..=m { @@4
            dp[i][n] = (m - i) as i32;          // delete the rest @@5
        }
        for j in 0..=n { @@6
            dp[m][j] = (n - j) as i32;          // insert the rest @@7
        }
        for i in (0..m).rev() { @@8
            for j in (0..n).rev() { @@9
                dp[i][j] = if a[i] == b[j] { @@10
                    dp[i + 1][j + 1] @@11
                } else { @@12
                    1 + dp[i + 1][j].min(dp[i][j + 1]).min(dp[i + 1][j + 1]) @@13,14,15
                };
            }
        }
        dp[0][0] @@16
    }
}`,
    notes: {
      cpp: '`std::min` with an initializer list, `min({a, b, c})`, takes the minimum of any number of values.',
      java: '`Math.min` takes only two arguments, so nest it for three.',
      js: '`Math.min` is variadic, so it takes all three values directly, like Python\'s `min`.',
      rust: 'Chain `.min()` calls: `a.min(b).min(c)`.',
    },
  },
  'burst-balloons': {
    cpp: `class Solution {
public:
    int maxCoins(vector<int>& nums) {
        nums.insert(nums.begin(), 1); @@2
        nums.push_back(1); @@2
        int n = nums.size(); @@3
        vector<vector<int>> dp(n, vector<int>(n, 0));   // best for balloons strictly between l and r @@4
        for (int length = 2; length < n; length++) @@5
            for (int l = 0; l + length < n; l++) { @@6
                int r = l + length; @@7
                for (int k = l + 1; k < r; k++)     // k = the LAST balloon burst in (l, r) @@8
                    dp[l][r] = max(dp[l][r], @@9
                                   dp[l][k] + nums[l] * nums[k] * nums[r] + dp[k][r]); @@10
            }
        return dp[0][n - 1]; @@11
    }
};`,
    java: `class Solution {
    public int maxCoins(int[] input) {
        int n = input.length + 2; @@3
        int[] nums = new int[n]; @@2
        nums[0] = nums[n - 1] = 1; @@2
        System.arraycopy(input, 0, nums, 1, input.length); @@2
        int[][] dp = new int[n][n];             // best for balloons strictly between l and r @@4
        for (int length = 2; length < n; length++) @@5
            for (int l = 0; l + length < n; l++) { @@6
                int r = l + length; @@7
                for (int k = l + 1; k < r; k++)     // k = the LAST balloon burst in (l, r) @@8
                    dp[l][r] = Math.max(dp[l][r], @@9
                                        dp[l][k] + nums[l] * nums[k] * nums[r] + dp[k][r]); @@10
            }
        return dp[0][n - 1]; @@11
    }
}`,
    js: `function maxCoins(nums) {
    nums = [1, ...nums, 1]; @@2
    const n = nums.length; @@3
    const dp = Array.from({ length: n }, () => new Array(n).fill(0)); // best strictly between l and r @@4
    for (let length = 2; length < n; length++) @@5
        for (let l = 0; l < n - length; l++) { @@6
            const r = l + length; @@7
            for (let k = l + 1; k < r; k++) // k = the LAST balloon burst in (l, r) @@8
                dp[l][r] = Math.max(dp[l][r], @@9
                                    dp[l][k] + nums[l] * nums[k] * nums[r] + dp[k][r]); @@10
        }
    return dp[0][n - 1]; @@11
}`,
    rust: `impl Solution {
    pub fn max_coins(nums: Vec<i32>) -> i32 {
        let nums: Vec<i32> = [1].into_iter().chain(nums).chain([1]).collect(); @@2
        let n = nums.len(); @@3
        let mut dp = vec![vec![0; n]; n];       // best for balloons strictly between l and r @@4
        for length in 2..n { @@5
            for l in 0..n - length { @@6
                let r = l + length; @@7
                for k in l + 1..r {             // k = the LAST balloon burst in (l, r) @@8
                    dp[l][r] = dp[l][r].max( @@9
                        dp[l][k] + nums[l] * nums[k] * nums[r] + dp[k][r]); @@10
                }
            }
        }
        dp[0][n - 1] @@11
    }
}`,
    notes: {
      cpp: '`insert(begin(), 1)` is O(n), which is fine once. It mutates the caller\'s vector, as LeetCode allows.',
      java: 'Java arrays can\'t grow. Allocate n + 2 slots and `System.arraycopy` the input into the middle.',
      rust: '`chain` joins iterators, the Rust version of `[1] + nums + [1]`.',
    },
  },
  'regular-expression-matching': {
    cpp: `class Solution {
public:
    bool isMatch(string s, string p) {
        int m = s.size(), n = p.size(); @@2
        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));   // s[i:] matches p[j:] @@3
        dp[m][n] = true; @@4
        for (int i = m; i >= 0; i--) @@5
            for (int j = n - 1; j >= 0; j--) { @@6
                bool first = i < m && (p[j] == s[i] || p[j] == '.'); @@7
                if (j + 1 < n && p[j + 1] == '*') @@8
                    dp[i][j] = dp[i][j + 2] || (first && dp[i + 1][j]); @@9
                else @@10
                    dp[i][j] = first && dp[i + 1][j + 1]; @@11
            }
        return dp[0][0]; @@12
    }
};`,
    java: `class Solution {
    public boolean isMatch(String s, String p) {
        int m = s.length(), n = p.length(); @@2
        boolean[][] dp = new boolean[m + 1][n + 1];   // s[i:] matches p[j:] @@3
        dp[m][n] = true; @@4
        for (int i = m; i >= 0; i--) @@5
            for (int j = n - 1; j >= 0; j--) { @@6
                boolean first = i < m && (p.charAt(j) == s.charAt(i) || p.charAt(j) == '.'); @@7
                if (j + 1 < n && p.charAt(j + 1) == '*') @@8
                    dp[i][j] = dp[i][j + 2] || (first && dp[i + 1][j]); @@9
                else @@10
                    dp[i][j] = first && dp[i + 1][j + 1]; @@11
            }
        return dp[0][0]; @@12
    }
}`,
    js: `function isMatch(s, p) {
    const m = s.length, n = p.length; @@2
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false)); // s[i:] ~ p[j:] @@3
    dp[m][n] = true; @@4
    for (let i = m; i >= 0; i--) @@5
        for (let j = n - 1; j >= 0; j--) { @@6
            const first = i < m && (p[j] === s[i] || p[j] === '.'); @@7
            if (j + 1 < n && p[j + 1] === '*') @@8
                dp[i][j] = dp[i][j + 2] || (first && dp[i + 1][j]); @@9
            else @@10
                dp[i][j] = first && dp[i + 1][j + 1]; @@11
        }
    return dp[0][0]; @@12
}`,
    rust: `impl Solution {
    pub fn is_match(s: String, p: String) -> bool {
        let (s, p) = (s.as_bytes(), p.as_bytes());
        let (m, n) = (s.len(), p.len()); @@2
        let mut dp = vec![vec![false; n + 1]; m + 1];   // s[i:] matches p[j:] @@3
        dp[m][n] = true; @@4
        for i in (0..=m).rev() { @@5
            for j in (0..n).rev() { @@6
                let first = i < m && (p[j] == s[i] || p[j] == b'.'); @@7
                dp[i][j] = if j + 1 < n && p[j + 1] == b'*' { @@8
                    dp[i][j + 2] || (first && dp[i + 1][j]) @@9
                } else { @@10
                    first && dp[i + 1][j + 1] @@11
                };
            }
        }
        dp[0][0] @@12
    }
}`,
    notes: {
      cpp: '`dp[i + 1][j]` is only read when `first` is true, which implies `i < m`, so short-circuit `&&` keeps it in bounds.',
      rust: 'The same short-circuit applies: `first && dp[i + 1][j]` never indexes row m + 1.',
    },
  },
}
