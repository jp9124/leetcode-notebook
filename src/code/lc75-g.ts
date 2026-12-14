import type { ImplTable } from '../lang'

/** LeetCode 75: Backtracking, DP, Bit Manipulation, Trie, Intervals, Monotonic Stack. */
export const LC75_G: ImplTable = {
  'combination-sum-iii': {
    cpp: `class Solution {
    vector<vector<int>> res; @@2
    vector<int> path; @@2

    void bt(int start, int remaining, int k) { @@3
        if ((int)path.size() == k) { @@4
            if (remaining == 0) @@5
                res.push_back(path);       // k digits that hit the target (copied) @@6
            return; @@7
        }
        for (int d = start; d <= 9; d++) { @@8
            if (d > remaining)             // digits only grow from here @@9
                break; @@10
            path.push_back(d); @@11
            bt(d + 1, remaining - d, k); @@12
            path.pop_back(); @@13
        }
    }
public:
    vector<vector<int>> combinationSum3(int k, int n) {
        bt(1, n, k); @@14
        return res; @@15
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@2
    private final Deque<Integer> path = new ArrayDeque<>(); @@2

    private void bt(int start, int remaining, int k) { @@3
        if (path.size() == k) { @@4
            if (remaining == 0) @@5
                res.add(new ArrayList<>(path));   // k digits that hit the target @@6
            return; @@7
        }
        for (int d = start; d <= 9; d++) { @@8
            if (d > remaining)             // digits only grow from here @@9
                break; @@10
            path.addLast(d); @@11
            bt(d + 1, remaining - d, k); @@12
            path.removeLast(); @@13
        }
    }

    public List<List<Integer>> combinationSum3(int k, int n) {
        bt(1, n, k); @@14
        return res; @@15
    }
}`,
    js: `function combinationSum3(k, n) {
    const res = [], path = []; @@2
    const bt = (start, remaining) => { @@3
        if (path.length === k) { @@4
            if (remaining === 0) @@5
                res.push([...path]);       // k digits that hit the target @@6
            return; @@7
        }
        for (let d = start; d <= 9; d++) { @@8
            if (d > remaining)             // digits only grow from here @@9
                break; @@10
            path.push(d); @@11
            bt(d + 1, remaining - d); @@12
            path.pop(); @@13
        }
    };
    bt(1, n); @@14
    return res; @@15
}`,
    rust: `impl Solution {
    fn bt(start: i32, remaining: i32, k: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@3
        if path.len() == k { @@4
            if remaining == 0 { @@5
                res.push(path.clone());    // k digits that hit the target @@6
            }
            return; @@7
        }
        for d in start..=9 { @@8
            if d > remaining {             // digits only grow from here @@9
                break; @@10
            }
            path.push(d); @@11
            Self::bt(d + 1, remaining - d, k, path, res); @@12
            path.pop(); @@13
        }
    }

    pub fn combination_sum3(k: i32, n: i32) -> Vec<Vec<i32>> {
        let (mut path, mut res) = (vec![], vec![]); @@2
        Self::bt(1, n, k as usize, &mut path, &mut res); @@14
        res @@15
    }
}`,
    notes: {
      cpp: '`res.push_back(path)` copies the vector, so later changes to `path` don\'t affect what was recorded.',
      java: '`new ArrayList<>(path)` snapshots the deque. Adding `path` itself would record a reference that keeps changing.',
      js: 'Spread `[...path]` makes the copy, the equivalent of Python\'s `path[:]`.',
      rust: 'Pass `path` and `res` as `&mut` into an associated fn. `path.clone()` takes the snapshot.',
    },
  },
  'n-th-tribonacci-number': {
    cpp: `class Solution {
public:
    int tribonacci(int n) { @@1
        if (n == 0) @@2
            return 0; @@3
        int a = 0, b = 1, c = 1;           // T0, T1, T2 @@4
        for (int i = 0; i < n - 2; i++) { @@5
            int next = a + b + c;          // slide the window of three @@6
            a = b; b = c; c = next; @@6
        }
        return c; @@7
    }
};`,
    java: `class Solution {
    public int tribonacci(int n) { @@1
        if (n == 0) @@2
            return 0; @@3
        int a = 0, b = 1, c = 1;           // T0, T1, T2 @@4
        for (int i = 0; i < n - 2; i++) { @@5
            int next = a + b + c;          // slide the window of three @@6
            a = b; b = c; c = next; @@6
        }
        return c; @@7
    }
}`,
    js: `function tribonacci(n) { @@1
    if (n === 0) @@2
        return 0; @@3
    let a = 0, b = 1, c = 1;           // T0, T1, T2 @@4
    for (let i = 0; i < n - 2; i++) { @@5
        [a, b, c] = [b, c, a + b + c]; // slide the window of three @@6
    }
    return c; @@7
}`,
    rust: `impl Solution {
    pub fn tribonacci(n: i32) -> i32 { @@1
        if n == 0 { @@2
            return 0; @@3
        }
        let (mut a, mut b, mut c) = (0, 1, 1);   // T0, T1, T2 @@4
        for _ in 2..n { @@5
            (a, b, c) = (b, c, a + b + c);       // slide the window of three @@6
        }
        c @@7
    }
}`,
    notes: {
      cpp: 'C++ has no tuple assignment for plain ints, so use a temporary. T₃₇ still fits in 32 bits.',
      java: 'A temporary is the simplest way to shift three variables at once.',
      js: 'Destructuring `[a, b, c] = [b, c, a + b + c]` evaluates the right side first, just like Python.',
      rust: 'Destructuring assignment `(a, b, c) = (...)` (Rust 1.59+) works like Python. `2..n` runs n − 2 times and is empty when n ≤ 2.',
    },
  },
  'domino-and-tromino-tiling': {
    cpp: `class Solution {
public:
    int numTilings(int n) {
        const long long MOD = 1e9 + 7; @@2
        vector<long long> dp(max(n + 1, 3)); @@3
        dp[0] = 1; dp[1] = 1; dp[2] = 2;   // dp[i] = tilings of a 2 x i board @@3
        for (int i = 3; i <= n; i++) @@4
            dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; @@5
        return dp[n]; @@6
    }
};`,
    java: `class Solution {
    public int numTilings(int n) {
        final long MOD = 1_000_000_007L; @@2
        long[] dp = new long[Math.max(n + 1, 3)]; @@3
        dp[0] = 1; dp[1] = 1; dp[2] = 2;   // dp[i] = tilings of a 2 x i board @@3
        for (int i = 3; i <= n; i++) @@4
            dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; @@5
        return (int) dp[n]; @@6
    }
}`,
    js: `function numTilings(n) {
    const MOD = 1000000007; @@2
    const dp = [1, 1, 2];              // dp[i] = tilings of a 2 x i board @@3
    for (let i = 3; i <= n; i++) @@4
        dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; @@5
    return dp[n]; @@6
}`,
    rust: `impl Solution {
    pub fn num_tilings(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007; @@2
        let n = n as usize;
        let mut dp = vec![0i64; (n + 1).max(3)]; @@3
        dp[0] = 1; dp[1] = 1; dp[2] = 2;   // dp[i] = tilings of a 2 x i board @@3
        for i in 3..=n { @@4
            dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; @@5
        }
        dp[n] as i32 @@6
    }
}`,
    notes: {
      cpp: 'Each value is below 10⁹ + 7, so 2·dp + dp fits easily in `long long`. With `int` it could overflow before the mod.',
      java: 'Use `long` for the intermediate 2·dp[i−1] + dp[i−3], then cast back once the result is reduced.',
      js: '3 × 10⁹ is far below 2⁵³, so plain numbers stay exact through each mod.',
      rust: 'Size the vector at least 3 so the base cases fit even when n is 1.',
    },
  },
  'best-time-to-buy-and-sell-stock-with-transaction-fee': {
    cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices, int fee) {
        int hold = -prices[0], cash = 0;   // best profit holding a share / holding none @@2
        for (int i = 1; i < (int)prices.size(); i++) { @@3
            hold = max(hold, cash - prices[i]);          // keep holding, or buy today @@4
            cash = max(cash, hold + prices[i] - fee);    // keep cash, or sell today (pay the fee) @@5
        }
        return cash; @@6
    }
};`,
    java: `class Solution {
    public int maxProfit(int[] prices, int fee) {
        int hold = -prices[0], cash = 0;   // best profit holding a share / holding none @@2
        for (int i = 1; i < prices.length; i++) { @@3
            hold = Math.max(hold, cash - prices[i]);         // keep holding, or buy today @@4
            cash = Math.max(cash, hold + prices[i] - fee);   // keep cash, or sell today (pay the fee) @@5
        }
        return cash; @@6
    }
}`,
    js: `function maxProfit(prices, fee) {
    let hold = -prices[0], cash = 0;   // best profit holding a share / holding none @@2
    for (const p of prices.slice(1)) { @@3
        hold = Math.max(hold, cash - p);       // keep holding, or buy today @@4
        cash = Math.max(cash, hold + p - fee); // keep cash, or sell today (pay the fee) @@5
    }
    return cash; @@6
}`,
    rust: `impl Solution {
    pub fn max_profit(prices: Vec<i32>, fee: i32) -> i32 {
        let (mut hold, mut cash) = (-prices[0], 0);   // best profit holding a share / holding none @@2
        for &p in &prices[1..] { @@3
            hold = hold.max(cash - p);             // keep holding, or buy today @@4
            cash = cash.max(hold + p - fee);       // keep cash, or sell today (pay the fee) @@5
        }
        cash @@6
    }
}`,
    notes: {
      cpp: 'The same two-state machine extends to cooldowns and k-transaction limits by adding more states.',
      java: 'No arrays are needed: each day only reads yesterday\'s `hold` and `cash`.',
      js: '`prices.slice(1)` copies the array, which is fine here. An index loop avoids the copy.',
      rust: 'Slicing `&prices[1..]` borrows without copying. `for &p` destructures each `&i32`.',
    },
  },
  'minimum-flips-to-make-a-or-b-equal-to-c': {
    cpp: `class Solution {
public:
    int minFlips(int a, int b, int c) {
        int flips = 0; @@2
        while (a || b || c) { @@3
            int x = a & 1, y = b & 1, z = c & 1; @@4
            if (z == 0) @@5
                flips += x + y;            // both bits must become 0 @@6
            else if (x == 0 && y == 0) @@7
                flips += 1;                // need at least one 1 @@8
            a >>= 1; b >>= 1; c >>= 1; @@9
        }
        return flips; @@10
    }
};`,
    java: `class Solution {
    public int minFlips(int a, int b, int c) {
        int flips = 0; @@2
        while ((a | b | c) != 0) { @@3
            int x = a & 1, y = b & 1, z = c & 1; @@4
            if (z == 0) @@5
                flips += x + y;            // both bits must become 0 @@6
            else if (x == 0 && y == 0) @@7
                flips += 1;                // need at least one 1 @@8
            a >>= 1; b >>= 1; c >>= 1; @@9
        }
        return flips; @@10
    }
}`,
    js: `function minFlips(a, b, c) {
    let flips = 0; @@2
    while (a || b || c) { @@3
        const x = a & 1, y = b & 1, z = c & 1; @@4
        if (z === 0) @@5
            flips += x + y;            // both bits must become 0 @@6
        else if (x === 0 && y === 0) @@7
            flips += 1;                // need at least one 1 @@8
        a >>= 1; b >>= 1; c >>= 1; @@9
    }
    return flips; @@10
}`,
    rust: `impl Solution {
    pub fn min_flips(mut a: i32, mut b: i32, mut c: i32) -> i32 {
        let mut flips = 0; @@2
        while a | b | c != 0 { @@3
            let (x, y, z) = (a & 1, b & 1, c & 1); @@4
            if z == 0 { @@5
                flips += x + y;            // both bits must become 0 @@6
            } else if x == 0 && y == 0 { @@7
                flips += 1;                // need at least one 1 @@8
            }
            a >>= 1; b >>= 1; c >>= 1; @@9
        }
        flips @@10
        // one-liner: ((a | b) ^ c).count_ones() + (a & b & !c).count_ones()
    }
}`,
    notes: {
      cpp: 'A loop-free version: `__builtin_popcount((a | b) ^ c) + __builtin_popcount(a & b & ~c)`.',
      java: 'Java ints aren\'t booleans, so the loop condition must be an explicit `!= 0`. `Integer.bitCount` gives the popcount one-liner.',
      js: 'Bitwise operators work on 32-bit ints, which covers the problem\'s range (≤ 10⁹).',
      rust: 'In Rust, `!` on an integer is bitwise NOT. `count_ones()` is the popcount.',
    },
  },
  'search-suggestions-system': {
    cpp: `class Solution {
    struct Node { Node* kids[26] = {}; vector<string> words; };
public:
    vector<vector<string>> suggestedProducts(vector<string>& products, string searchWord) {
        sort(products.begin(), products.end()); @@2
        Node* root = new Node(); @@3
        for (auto& w : products) { @@4
            Node* node = root; @@5
            for (char ch : w) { @@6
                if (!node->kids[ch - 'a']) node->kids[ch - 'a'] = new Node(); @@7,8
                node = node->kids[ch - 'a']; @@7
                if (node->words.size() < 3)    // sorted order: the first 3 are the smallest @@9
                    node->words.push_back(w); @@10
            }
        }
        vector<vector<string>> out; @@11
        Node* node = root; @@11
        for (char ch : searchWord) { @@12
            node = node ? node->kids[ch - 'a'] : nullptr;   // null once the prefix falls off @@13
            out.push_back(node ? node->words : vector<string>{}); @@14
        }
        return out; @@15
    }
};`,
    java: `class Solution {
    static class Node { Node[] kids = new Node[26]; List<String> words = new ArrayList<>(); }

    public List<List<String>> suggestedProducts(String[] products, String searchWord) {
        Arrays.sort(products); @@2
        Node root = new Node(); @@3
        for (String w : products) { @@4
            Node node = root; @@5
            for (char ch : w.toCharArray()) { @@6
                if (node.kids[ch - 'a'] == null) node.kids[ch - 'a'] = new Node(); @@7,8
                node = node.kids[ch - 'a']; @@7
                if (node.words.size() < 3)     // sorted order: the first 3 are the smallest @@9
                    node.words.add(w); @@10
            }
        }
        List<List<String>> out = new ArrayList<>(); @@11
        Node node = root; @@11
        for (char ch : searchWord.toCharArray()) { @@12
            node = node == null ? null : node.kids[ch - 'a'];   // null once the prefix falls off @@13
            out.add(node == null ? new ArrayList<>() : node.words); @@14
        }
        return out; @@15
    }
}`,
    js: `function suggestedProducts(products, searchWord) {
    products.sort(); @@2
    const root = {}; @@3
    for (const w of products) { @@4
        let node = root; @@5
        for (const ch of w) { @@6
            node = node[ch] ??= {}; @@7
            node.$ ??= []; @@8
            if (node.$.length < 3)         // sorted order: the first 3 are the smallest @@9
                node.$.push(w); @@10
        }
    }
    const out = []; @@11
    let node = root; @@11
    for (const ch of searchWord) { @@12
        node = node[ch] ?? {};         // {} once the prefix falls off the trie @@13
        out.push(node.$ ?? []); @@14
    }
    return out; @@15
}`,
    rust: `#[derive(Default)]
struct Node { kids: [Option<Box<Node>>; 26], words: Vec<String> }

impl Solution {
    pub fn suggested_products(mut products: Vec<String>, search_word: String) -> Vec<Vec<String>> {
        products.sort(); @@2
        let mut root = Node::default(); @@3
        for w in &products { @@4
            let mut node = &mut root; @@5
            for b in w.bytes() { @@6
                node = node.kids[(b - b'a') as usize].get_or_insert_with(Default::default); @@7,8
                if node.words.len() < 3 {      // sorted order: the first 3 are the smallest @@9
                    node.words.push(w.clone()); @@10
                }
            }
        }
        let mut out = vec![]; @@11
        let mut node = Some(&root); @@11
        for b in search_word.bytes() { @@12
            node = node.and_then(|n| n.kids[(b - b'a') as usize].as_deref());   // None once off the trie @@13
            out.push(node.map_or(vec![], |n| n.words.clone())); @@14
        }
        out @@15
    }
}`,
    notes: {
      cpp: 'A fixed `Node* kids[26]` beats a map for lowercase letters. `= {}` zero-initializes the pointers.',
      java: 'A missing child shows up as `null` in `node.kids`, because Java arrays start out full of nulls.',
      js: '`??=` assigns only if the key is missing. It\'s the JS twin of `setdefault`. The default `sort()` is lexicographic, which is right for strings.',
      rust: '`get_or_insert_with` walks down and creates nodes as needed. `as_deref()` turns `&Option<Box<Node>>` into `Option<&Node>` for the read-only walk.',
    },
  },
  'minimum-number-of-arrows-to-burst-balloons': {
    cpp: `class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        sort(points.begin(), points.end(), [](auto& p, auto& q) { return p[1] < q[1]; });   // by right end @@2
        int arrows = 0; @@3
        long long arrow = LLONG_MIN; @@3
        for (auto& p : points) { @@4
            if (p[0] > arrow) {            // this balloon isn't hit by the last arrow @@5
                arrows++; @@6
                arrow = p[1];              // shoot at its right end @@7
            }
        }
        return arrows; @@8
    }
};`,
    java: `class Solution {
    public int findMinArrowShots(int[][] points) {
        Arrays.sort(points, (p, q) -> Integer.compare(p[1], q[1]));   // by right end @@2
        int arrows = 0; @@3
        long arrow = Long.MIN_VALUE; @@3
        for (int[] p : points) { @@4
            if (p[0] > arrow) {            // this balloon isn't hit by the last arrow @@5
                arrows++; @@6
                arrow = p[1];              // shoot at its right end @@7
            }
        }
        return arrows; @@8
    }
}`,
    js: `function findMinArrowShots(points) {
    points.sort((p, q) => p[1] - q[1]);    // by right end @@2
    let arrows = 0, arrow = -Infinity; @@3
    for (const [s, e] of points) { @@4
        if (s > arrow) {               // this balloon isn't hit by the last arrow @@5
            arrows++; @@6
            arrow = e;                 // shoot at its right end @@7
        }
    }
    return arrows; @@8
}`,
    rust: `impl Solution {
    pub fn find_min_arrow_shots(mut points: Vec<Vec<i32>>) -> i32 {
        points.sort_unstable_by_key(|p| p[1]);   // by right end @@2
        let (mut arrows, mut arrow) = (0, i64::MIN); @@3
        for p in &points { @@4
            if p[0] as i64 > arrow {       // this balloon isn't hit by the last arrow @@5
                arrows += 1; @@6
                arrow = p[1] as i64;       // shoot at its right end @@7
            }
        }
        arrows @@8
    }
}`,
    notes: {
      cpp: 'Coordinates can be INT_MIN, so start `arrow` below every int with a `long long` sentinel.',
      java: '`(p, q) -> p[1] - q[1]` overflows for ends near ±2³¹ and sorts wrongly. `Integer.compare` is safe.',
      js: '`-Infinity` is a natural "before everything" sentinel. Subtraction in the comparator can\'t overflow in JS.',
      rust: '`sort_unstable_by_key` with the end as key is concise. Widen to i64 so `i64::MIN` sits below every i32 start.',
    },
  },
  'online-stock-span': {
    cpp: `class StockSpanner { @@1
    vector<pair<int, int>> stack;          // (price, span), prices strictly decreasing @@3
public:
    StockSpanner() {} @@2
    int next(int price) { @@4
        int span = 1; @@5
        while (!stack.empty() && stack.back().first <= price) { @@6
            span += stack.back().second;   // absorb the smaller day's span @@7
            stack.pop_back(); @@7
        }
        stack.push_back({price, span}); @@8
        return span; @@9
    }
};`,
    java: `class StockSpanner { @@1
    private final Deque<int[]> stack = new ArrayDeque<>();   // (price, span), prices strictly decreasing @@3

    public StockSpanner() {} @@2

    public int next(int price) { @@4
        int span = 1; @@5
        while (!stack.isEmpty() && stack.peek()[0] <= price) { @@6
            span += stack.pop()[1];        // absorb the smaller day's span @@7
        }
        stack.push(new int[]{price, span}); @@8
        return span; @@9
    }
}`,
    js: `class StockSpanner { @@1
    constructor() { @@2
        this.stack = [];                   // [price, span], prices strictly decreasing @@3
    }
    next(price) { @@4
        let span = 1; @@5
        while (this.stack.length && this.stack[this.stack.length - 1][0] <= price) { @@6
            span += this.stack.pop()[1];   // absorb the smaller day's span @@7
        }
        this.stack.push([price, span]); @@8
        return span; @@9
    }
}`,
    rust: `struct StockSpanner { @@1
    stack: Vec<(i32, i32)>,                // (price, span), prices strictly decreasing @@3
}

impl StockSpanner {
    fn new() -> Self { @@2
        StockSpanner { stack: vec![] } @@3
    }

    fn next(&mut self, price: i32) -> i32 { @@4
        let mut span = 1; @@5
        while let Some(&(p, s)) = self.stack.last() { @@6
            if p > price { break; } @@6
            span += s;                     // absorb the smaller day's span @@7
            self.stack.pop(); @@7
        }
        self.stack.push((price, span)); @@8
        span @@9
    }
}`,
    notes: {
      cpp: 'A `vector<pair>` used through `back()`/`pop_back()` is the usual stack. `std::stack` works too, but it hides iteration.',
      java: '`ArrayDeque.peek()` reads the top without removing it. Each entry is a two-element `int[]`.',
      js: 'JS arrays have no `last()`, so `stack[stack.length - 1]` reads the top. In modern runtimes, `stack.at(-1)` does the same.',
      rust: '`while let Some(&(p, s)) = self.stack.last()` copies the top tuple out, so the borrow ends before `pop()`.',
    },
  },
}
