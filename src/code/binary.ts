import type { ImplTable } from '../lang'

export const BINARY: ImplTable = {
  'binary-search': {
    cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int lo = 0, hi = (int)nums.size() - 1; @@2
        while (lo <= hi) { @@3
            int mid = lo + (hi - lo) / 2; @@4
            if (nums[mid] == target) @@5
                return mid; @@6
            if (nums[mid] < target) @@7
                lo = mid + 1; @@8
            else
                hi = mid - 1; @@10
        }
        return -1; @@11
    }
};`,
    java: `class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1; @@2
        while (lo <= hi) { @@3
            int mid = lo + (hi - lo) / 2; @@4
            if (nums[mid] == target) @@5
                return mid; @@6
            if (nums[mid] < target) @@7
                lo = mid + 1; @@8
            else
                hi = mid - 1; @@10
        }
        return -1; @@11
    }
}`,
    js: `function search(nums, target) {
    let lo = 0, hi = nums.length - 1; @@2
    while (lo <= hi) { @@3
        const mid = (lo + hi) >> 1; @@4
        if (nums[mid] === target) @@5
            return mid; @@6
        if (nums[mid] < target) @@7
            lo = mid + 1; @@8
        else
            hi = mid - 1; @@10
    }
    return -1; @@11
}`,
    rust: `impl Solution {
    pub fn search(nums: Vec<i32>, target: i32) -> i32 {
        // the half-open range [lo, hi) keeps every index a usize with no underflow
        let (mut lo, mut hi) = (0, nums.len()); @@2
        while lo < hi { @@3
            let mid = lo + (hi - lo) / 2; @@4
            if nums[mid] == target { @@5
                return mid as i32; @@6
            }
            if nums[mid] < target { @@7
                lo = mid + 1; @@8
            } else {
                hi = mid; @@10
            }
        }
        -1 @@11
    }
}`,
    notes: {
      cpp: 'The standard library has this built in: `binary_search` returns a bool, and `lower_bound` returns an iterator to the first element ≥ target.',
      java: '`Arrays.binarySearch(nums, target)` returns the index, or `-(insertionPoint) - 1` when the target is missing.',
      rust: '`nums.binary_search(&target)` returns `Ok(index)` or `Err(insertion_point)`. Written by hand, a half-open `[lo, hi)` range avoids `usize` underflow.',
    },
  },
  'search-a-2d-matrix': {
    cpp: `class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int R = matrix.size(), C = matrix[0].size(); @@2
        int lo = 0, hi = R * C - 1;             // treat it as one sorted list @@3
        while (lo <= hi) { @@4
            int mid = lo + (hi - lo) / 2; @@5
            int v = matrix[mid / C][mid % C]; @@6
            if (v == target) @@7
                return true; @@8
            if (v < target) @@9
                lo = mid + 1; @@10
            else
                hi = mid - 1; @@12
        }
        return false; @@13
    }
};`,
    java: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int R = matrix.length, C = matrix[0].length; @@2
        int lo = 0, hi = R * C - 1;             // treat it as one sorted list @@3
        while (lo <= hi) { @@4
            int mid = lo + (hi - lo) / 2; @@5
            int v = matrix[mid / C][mid % C]; @@6
            if (v == target) @@7
                return true; @@8
            if (v < target) @@9
                lo = mid + 1; @@10
            else
                hi = mid - 1; @@12
        }
        return false; @@13
    }
}`,
    js: `function searchMatrix(matrix, target) {
    const R = matrix.length, C = matrix[0].length; @@2
    let lo = 0, hi = R * C - 1;             // treat it as one sorted list @@3
    while (lo <= hi) { @@4
        const mid = (lo + hi) >> 1; @@5
        const v = matrix[Math.floor(mid / C)][mid % C]; @@6
        if (v === target) @@7
            return true; @@8
        if (v < target) @@9
            lo = mid + 1; @@10
        else
            hi = mid - 1; @@12
    }
    return false; @@13
}`,
    rust: `impl Solution {
    pub fn search_matrix(matrix: Vec<Vec<i32>>, target: i32) -> bool {
        let (r, c) = (matrix.len(), matrix[0].len()); @@2
        let (mut lo, mut hi) = (0, r * c);      // half-open [lo, hi) over the flattened list @@3
        while lo < hi { @@4
            let mid = lo + (hi - lo) / 2; @@5
            let v = matrix[mid / c][mid % c]; @@6
            if v == target { @@7
                return true; @@8
            }
            if v < target { @@9
                lo = mid + 1; @@10
            } else {
                hi = mid; @@12
            }
        }
        false @@13
    }
}`,
    notes: { js: '`mid / C` is a float in JS. Wrap it in `Math.floor` to get the row.' },
  },
  'koko-eating-bananas': {
    cpp: `class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int lo = 1, hi = *max_element(piles.begin(), piles.end()); @@4
        while (lo < hi) { @@5
            int k = lo + (hi - lo) / 2; @@6
            long long hours = 0; @@7
            for (int p : piles) hours += (p + k - 1) / k;     // ceil(p / k) @@7
            if (hours <= h) @@8
                hi = k;                         // fast enough; try slower @@9
            else
                lo = k + 1;                     // too slow @@11
        }
        return lo; @@12
    }
};`,
    java: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = Arrays.stream(piles).max().getAsInt(); @@4
        while (lo < hi) { @@5
            int k = lo + (hi - lo) / 2; @@6
            long hours = 0; @@7
            for (int p : piles) hours += (p + k - 1) / k;     // ceil(p / k) @@7
            if (hours <= h) @@8
                hi = k;                         // fast enough; try slower @@9
            else
                lo = k + 1;                     // too slow @@11
        }
        return lo; @@12
    }
}`,
    js: `function minEatingSpeed(piles, h) {
    let lo = 1, hi = Math.max(...piles); @@4
    while (lo < hi) { @@5
        const k = Math.floor((lo + hi) / 2); @@6
        const hours = piles.reduce((s, p) => s + Math.ceil(p / k), 0); @@7
        if (hours <= h) @@8
            hi = k;                         // fast enough; try slower @@9
        else
            lo = k + 1;                     // too slow @@11
    }
    return lo; @@12
}`,
    rust: `impl Solution {
    pub fn min_eating_speed(piles: Vec<i32>, h: i32) -> i32 {
        let (mut lo, mut hi) = (1, *piles.iter().max().unwrap()); @@4
        while lo < hi { @@5
            let k = lo + (hi - lo) / 2; @@6
            let hours: i64 = piles.iter().map(|&p| ((p + k - 1) / k) as i64).sum(); @@7
            if hours <= h as i64 { @@8
                hi = k;                         // fast enough; try slower @@9
            } else {
                lo = k + 1;                     // too slow @@11
            }
        }
        lo @@12
    }
}`,
    notes: {
      cpp: 'Integer ceiling: `(p + k - 1) / k`, which needs no floating point. Sum into a `long long`, because the hours can pass 2³¹.',
      java: 'The total hours can overflow `int` when k is small, so sum into a `long`.',
      rust: '`iter().map(...).sum()` does the summing, with the `i64` type written explicitly. `.max().unwrap()` is safe because `piles` is non-empty.',
    },
  },
  'time-based-key-value-store': {
    cpp: `class TimeMap {
    unordered_map<string, vector<pair<int, string>>> data;   // key -> [(timestamp, value)]
public:
    TimeMap() {}
    void set(string key, string value, int timestamp) {
        data[key].push_back({timestamp, value});              // timestamps only increase @@8
    }
    string get(string key, int timestamp) {
        auto& items = data[key];
        int lo = 0, hi = (int)items.size() - 1; @@12
        string res; @@12
        while (lo <= hi) { @@13
            int mid = lo + (hi - lo) / 2; @@14
            if (items[mid].first <= timestamp) { @@15
                res = items[mid].second;        // candidate; look for a later one @@16
                lo = mid + 1; @@17
            } else {
                hi = mid - 1; @@19
            }
        }
        return res; @@20
    }
};`,
    java: `class TimeMap {
    private final Map<String, List<Integer>> times = new HashMap<>();
    private final Map<String, List<String>> values = new HashMap<>();

    public void set(String key, String value, int timestamp) {
        times.computeIfAbsent(key, k -> new ArrayList<>()).add(timestamp);   // timestamps only increase @@8
        values.computeIfAbsent(key, k -> new ArrayList<>()).add(value); @@8
    }

    public String get(String key, int timestamp) {
        List<Integer> ts = times.getOrDefault(key, List.of());
        int lo = 0, hi = ts.size() - 1; @@12
        String res = ""; @@12
        while (lo <= hi) { @@13
            int mid = lo + (hi - lo) / 2; @@14
            if (ts.get(mid) <= timestamp) { @@15
                res = values.get(key).get(mid);   // candidate; look for a later one @@16
                lo = mid + 1; @@17
            } else {
                hi = mid - 1; @@19
            }
        }
        return res; @@20
    }
}`,
    js: `class TimeMap {
    constructor() {
        this.data = new Map();              // key -> [[timestamp, value]]
    }
    set(key, value, timestamp) {
        if (!this.data.has(key)) this.data.set(key, []); @@8
        this.data.get(key).push([timestamp, value]);   // timestamps only increase @@8
    }
    get(key, timestamp) {
        const items = this.data.get(key) ?? [];
        let lo = 0, hi = items.length - 1, res = ''; @@12
        while (lo <= hi) { @@13
            const mid = (lo + hi) >> 1; @@14
            if (items[mid][0] <= timestamp) { @@15
                res = items[mid][1];        // candidate; look for a later one @@16
                lo = mid + 1; @@17
            } else {
                hi = mid - 1; @@19
            }
        }
        return res; @@20
    }
}`,
    rust: `use std::collections::HashMap;

struct TimeMap {
    data: HashMap<String, Vec<(i32, String)>>,   // key -> [(timestamp, value)]
}

impl TimeMap {
    fn new() -> Self {
        TimeMap { data: HashMap::new() }
    }

    fn set(&mut self, key: String, value: String, timestamp: i32) {
        self.data.entry(key).or_default().push((timestamp, value));   // timestamps only increase @@8
    }

    fn get(&self, key: String, timestamp: i32) -> String {
        let Some(items) = self.data.get(&key) else { return String::new() }; @@12
        // partition_point = number of entries with ts <= timestamp (a binary search) @@13,14,15,17,19
        let n = items.partition_point(|(t, _)| *t <= timestamp); @@13,14,15,17,19
        if n == 0 { String::new() } else { items[n - 1].1.clone() } @@16,20
    }
}`,
    notes: {
      cpp: 'A `vector<pair<int,string>>` per key. For a library call, use `upper_bound` with a comparator on `.first`, then step back one.',
      java: 'Two parallel lists keep the timestamps unboxed and easy to search. A `TreeMap<Integer,String>` per key with `floorEntry(timestamp)` also works, at O(log n) per call.',
      js: 'Class fields live on `this`. JS has no `bisect`, so the binary search is written out.',
      rust: '`slice::partition_point(pred)` is a built-in binary search that returns the first index where `pred` turns false. Here that is the count of entries with timestamp ≤ the query.',
    },
  },
  'median-of-two-sorted-arrays': {
    cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& A, vector<int>& B) {
        if (A.size() > B.size()) @@2
            return findMedianSortedArrays(B, A);  // binary search the shorter one @@3
        int m = A.size(), n = B.size();
        int total = m + n, half = total / 2; @@4,5
        int lo = 0, hi = m; @@6
        while (true) { @@7
            int i = (lo + hi) / 2;                 // take i from A ... @@8
            int j = half - i;                      // ... and the rest from B @@9
            double Aleft = i > 0 ? A[i - 1] : -INFINITY; @@10
            double Aright = i < m ? A[i] : INFINITY; @@11
            double Bleft = j > 0 ? B[j - 1] : -INFINITY; @@12
            double Bright = j < n ? B[j] : INFINITY; @@13
            if (Aleft <= Bright && Bleft <= Aright) {   // valid partition @@14
                if (total % 2) @@15
                    return min(Aright, Bright); @@16
                return (max(Aleft, Bleft) + min(Aright, Bright)) / 2; @@17
            }
            if (Aleft > Bright) @@18
                hi = i - 1; @@19
            else
                lo = i + 1; @@21
        }
    }
};`,
    java: `class Solution {
    public double findMedianSortedArrays(int[] A, int[] B) {
        if (A.length > B.length) @@2
            return findMedianSortedArrays(B, A);   // binary search the shorter one @@3
        int m = A.length, n = B.length;
        int total = m + n, half = total / 2; @@4,5
        int lo = 0, hi = m; @@6
        while (true) { @@7
            int i = (lo + hi) / 2;                 // take i from A ... @@8
            int j = half - i;                      // ... and the rest from B @@9
            double Aleft = i > 0 ? A[i - 1] : Double.NEGATIVE_INFINITY; @@10
            double Aright = i < m ? A[i] : Double.POSITIVE_INFINITY; @@11
            double Bleft = j > 0 ? B[j - 1] : Double.NEGATIVE_INFINITY; @@12
            double Bright = j < n ? B[j] : Double.POSITIVE_INFINITY; @@13
            if (Aleft <= Bright && Bleft <= Aright) {   // valid partition @@14
                if (total % 2 == 1) @@15
                    return Math.min(Aright, Bright); @@16
                return (Math.max(Aleft, Bleft) + Math.min(Aright, Bright)) / 2; @@17
            }
            if (Aleft > Bright) @@18
                hi = i - 1; @@19
            else
                lo = i + 1; @@21
        }
    }
}`,
    js: `function findMedianSortedArrays(A, B) {
    if (A.length > B.length) @@2
        [A, B] = [B, A];                    // binary search the shorter one @@3
    const total = A.length + B.length; @@4
    const half = total >> 1; @@5
    let lo = 0, hi = A.length; @@6
    while (true) { @@7
        const i = (lo + hi) >> 1;           // take i from A ... @@8
        const j = half - i;                 // ... and the rest from B @@9
        const Aleft = i > 0 ? A[i - 1] : -Infinity; @@10
        const Aright = i < A.length ? A[i] : Infinity; @@11
        const Bleft = j > 0 ? B[j - 1] : -Infinity; @@12
        const Bright = j < B.length ? B[j] : Infinity; @@13
        if (Aleft <= Bright && Bleft <= Aright) {   // valid partition @@14
            if (total % 2) @@15
                return Math.min(Aright, Bright); @@16
            return (Math.max(Aleft, Bleft) + Math.min(Aright, Bright)) / 2; @@17
        }
        if (Aleft > Bright) @@18
            hi = i - 1; @@19
        else
            lo = i + 1; @@21
    }
}`,
    rust: `impl Solution {
    pub fn find_median_sorted_arrays(a: Vec<i32>, b: Vec<i32>) -> f64 {
        let (a, b) = if a.len() > b.len() { (b, a) } else { (a, b) };   // search the shorter one @@2,3
        let (m, n) = (a.len(), b.len());
        let total = m + n; @@4
        let half = total / 2; @@5
        let (mut lo, mut hi) = (0, m); @@6
        loop { @@7
            let i = (lo + hi) / 2;                 // take i from A ... @@8
            let j = half - i;                      // ... and the rest from B @@9
            let a_left = if i > 0 { a[i - 1] as f64 } else { f64::NEG_INFINITY }; @@10
            let a_right = if i < m { a[i] as f64 } else { f64::INFINITY }; @@11
            let b_left = if j > 0 { b[j - 1] as f64 } else { f64::NEG_INFINITY }; @@12
            let b_right = if j < n { b[j] as f64 } else { f64::INFINITY }; @@13
            if a_left <= b_right && b_left <= a_right {   // valid partition @@14
                if total % 2 == 1 { @@15
                    return a_right.min(b_right); @@16
                }
                return (a_left.max(b_left) + a_right.min(b_right)) / 2.0; @@17
            }
            if a_left > b_right { @@18
                hi = i - 1; @@19
            } else {
                lo = i + 1; @@21
            }
        }
    }
}`,
    notes: {
      cpp: 'Holding the four boundary values as `double` lets `±INFINITY` act as sentinels without overflow.',
      rust: '`f64::INFINITY` and `NEG_INFINITY` are the sentinels. Shadowing `(a, b)` with a swapped tuple moves the vectors, so nothing is copied.',
    },
  },
  'counting-bits': {
    cpp: `class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> ans(n + 1, 0); @@2
        for (int i = 1; i <= n; i++) @@3
            ans[i] = ans[i >> 1] + (i & 1); @@4
        return ans; @@5
    }
};`,
    java: `class Solution {
    public int[] countBits(int n) {
        int[] ans = new int[n + 1]; @@2
        for (int i = 1; i <= n; i++) @@3
            ans[i] = ans[i >> 1] + (i & 1); @@4
        return ans; @@5
    }
}`,
    js: `function countBits(n) {
    const ans = new Array(n + 1).fill(0); @@2
    for (let i = 1; i <= n; i++) @@3
        ans[i] = ans[i >> 1] + (i & 1); @@4
    return ans; @@5
}`,
    rust: `impl Solution {
    pub fn count_bits(n: i32) -> Vec<i32> {
        let n = n as usize;
        let mut ans = vec![0; n + 1]; @@2
        for i in 1..=n { @@3
            ans[i] = ans[i >> 1] + (i & 1) as i32; @@4
        }
        ans @@5
    }
}`,
    notes: { cpp: '`__builtin_popcount(i)` counts the bits of one number directly. The DP shown here fills the whole table in O(n).', rust: '`i.count_ones()` is the built-in popcount, if you just want one number\'s bit count.' },
  },
  'number-of-1-bits': {
    cpp: `class Solution {
public:
    int hammingWeight(uint32_t n) {
        int count = 0; @@2
        while (n) { @@3
            n &= n - 1;                          // clear the lowest set bit @@4
            count++; @@5
        }
        return count; @@6
    }
};`,
    java: `public class Solution {
    public int hammingWeight(int n) {
        int count = 0; @@2
        while (n != 0) { @@3
            n &= n - 1;                          // clear the lowest set bit @@4
            count++; @@5
        }
        return count; @@6
    }
}`,
    js: `function hammingWeight(n) {
    let count = 0; @@2
    while (n !== 0) { @@3
        n &= n - 1;                          // clear the lowest set bit @@4
        count++; @@5
    }
    return count; @@6
}`,
    rust: `impl Solution {
    pub fn hammingWeight(mut n: u32) -> i32 {
        let mut count = 0; @@2
        while n != 0 { @@3
            n &= n - 1;                          // clear the lowest set bit @@4
            count += 1; @@5
        }
        count @@6
    }
}`,
    notes: {
      cpp: 'The built-in is `__builtin_popcount(n)`, or `std::popcount(n)` in C++20.',
      java: 'Java has no unsigned int, but `n &= n - 1` works on the bit pattern regardless. The built-in is `Integer.bitCount(n)`.',
      js: 'Bitwise operators work on signed 32-bit values. `n &= n - 1` still clears exactly one bit, so the loop ends.',
      rust: 'The built-in is `n.count_ones()`.',
    },
  },
  'missing-number': {
    cpp: `class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int x = nums.size(); @@2
        for (int i = 0; i < (int)nums.size(); i++) @@3
            x ^= i ^ nums[i]; @@4
        return x; @@5
    }
};`,
    java: `class Solution {
    public int missingNumber(int[] nums) {
        int x = nums.length; @@2
        for (int i = 0; i < nums.length; i++) @@3
            x ^= i ^ nums[i]; @@4
        return x; @@5
    }
}`,
    js: `function missingNumber(nums) {
    let x = nums.length; @@2
    nums.forEach((n, i) => { x ^= i ^ n; }); @@3,4
    return x; @@5
}`,
    rust: `impl Solution {
    pub fn missing_number(nums: Vec<i32>) -> i32 {
        let mut x = nums.len() as i32; @@2
        for (i, &n) in nums.iter().enumerate() { @@3
            x ^= i as i32 ^ n; @@4
        }
        x @@5
    }
}`,
  },
  'reverse-bits': {
    cpp: `class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        uint32_t res = 0; @@2
        for (int i = 0; i < 32; i++) { @@3
            uint32_t bit = (n >> i) & 1; @@4
            res |= bit << (31 - i); @@5
        }
        return res; @@6
    }
};`,
    java: `public class Solution {
    public int reverseBits(int n) {
        int res = 0; @@2
        for (int i = 0; i < 32; i++) { @@3
            int bit = (n >>> i) & 1; @@4
            res |= bit << (31 - i); @@5
        }
        return res; @@6
    }
}`,
    js: `function reverseBits(n) {
    let res = 0; @@2
    for (let i = 0; i < 32; i++) { @@3
        const bit = (n >>> i) & 1; @@4
        res |= bit << (31 - i); @@5
    }
    return res >>> 0;                       // reinterpret as unsigned @@6
}`,
    rust: `impl Solution {
    pub fn reverse_bits(x: u32) -> u32 {
        let mut res = 0u32; @@2
        for i in 0..32 { @@3
            let bit = (x >> i) & 1; @@4
            res |= bit << (31 - i); @@5
        }
        res @@6
    }
}`,
    notes: {
      cpp: 'Use `uint32_t` so that shifts are logical. Built-in alternative: `std::bitset<32>`.',
      java: '`>>>` is the unsigned right shift, and plain `>>` would copy the sign bit. `Integer.reverse(n)` is the one-call built-in.',
      js: '`>>>` shifts in zeros, and `res >>> 0` converts the signed result back to an unsigned number.',
      rust: '`x.reverse_bits()` is the built-in.',
    },
  },
  'sum-of-two-integers': {
    cpp: `class Solution {
public:
    int getSum(int a, int b) {
        // 32-bit ints already wrap, so no mask is needed @@2
        while (b != 0) { @@3
            int carry = (unsigned)(a & b) << 1; @@4
            a ^= b; @@5
            b = carry; @@6
        }
        return a; @@7
    }
};`,
    java: `class Solution {
    public int getSum(int a, int b) {
        // Java ints are 32-bit two's complement, so no mask is needed @@2
        while (b != 0) { @@3
            int carry = (a & b) << 1; @@4
            a ^= b; @@5
            b = carry; @@6
        }
        return a; @@7
    }
}`,
    js: `function getSum(a, b) {
    // bitwise ops in JS act on 32-bit ints, so no mask is needed @@2
    while (b !== 0) { @@3
        const carry = (a & b) << 1; @@4
        a ^= b; @@5
        b = carry; @@6
    }
    return a; @@7
}`,
    rust: `impl Solution {
    pub fn get_sum(a: i32, b: i32) -> i32 {
        let (mut a, mut b) = (a as u32, b as u32);   // u32 wraps freely; no mask needed @@2
        while b != 0 { @@3
            let carry = (a & b) << 1; @@4
            a ^= b; @@5
            b = carry; @@6
        }
        a as i32 @@7
    }
}`,
    notes: {
      cpp: 'Shifting a negative `int` left is undefined before C++20, so shift it as `unsigned`.',
      rust: 'Do the bit work in `u32` so that overflow is well-defined wrapping, then cast back with `as i32`.',
    },
  },
  'single-number': {
    cpp: `class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int x = 0; @@2
        for (int n : nums) @@3
            x ^= n;                              // pairs cancel: a ^ a = 0 @@4
        return x; @@5
    }
};`,
    java: `class Solution {
    public int singleNumber(int[] nums) {
        int x = 0; @@2
        for (int n : nums) @@3
            x ^= n;                              // pairs cancel: a ^ a = 0 @@4
        return x; @@5
    }
}`,
    js: `function singleNumber(nums) {
    let x = 0; @@2
    for (const n of nums) @@3
        x ^= n;                              // pairs cancel: a ^ a = 0 @@4
    return x; @@5
}`,
    rust: `impl Solution {
    pub fn single_number(nums: Vec<i32>) -> i32 {
        let mut x = 0; @@2
        for n in nums { @@3
            x ^= n;                              // pairs cancel: a ^ a = 0 @@4
        }
        x @@5
    }
}`,
    notes: {
      cpp: 'In one line: `accumulate(nums.begin(), nums.end(), 0, bit_xor<int>())`.',
      js: 'In one line: `nums.reduce((a, b) => a ^ b, 0)`.',
      rust: 'In one line: `nums.into_iter().fold(0, |a, b| a ^ b)`.',
    },
  },
  'reverse-integer': {
    cpp: `class Solution {
public:
    int reverse(int x) {
        long long rev = 0;
        // C++ % truncates toward zero, so the sign rides along: no abs() needed @@3
        while (x != 0) { @@4
            rev = rev * 10 + x % 10;             // pop the last digit and push it @@5
            x /= 10; @@6
        }
        return (rev < INT_MIN || rev > INT_MAX) ? 0 : (int)rev; @@8
    }
};`,
    java: `class Solution {
    public int reverse(int x) {
        long rev = 0;
        // Java % truncates toward zero, so the sign rides along: no abs() needed @@3
        while (x != 0) { @@4
            rev = rev * 10 + x % 10;             // pop the last digit and push it @@5
            x /= 10; @@6
        }
        return (rev < Integer.MIN_VALUE || rev > Integer.MAX_VALUE) ? 0 : (int) rev; @@8
    }
}`,
    js: `function reverse(x) {
    const sign = x < 0 ? -1 : 1; @@2
    let rev = 0; @@3
    x = Math.abs(x); @@3
    while (x) { @@4
        rev = rev * 10 + (x % 10);           // pop the last digit and push it @@5
        x = Math.floor(x / 10); @@6
    }
    rev *= sign; @@7
    return rev < -(2 ** 31) || rev > 2 ** 31 - 1 ? 0 : rev; @@8
}`,
    rust: `impl Solution {
    pub fn reverse(mut x: i32) -> i32 {
        let mut rev: i32 = 0; @@3
        while x != 0 { @@4
            // checked_* returns None on overflow, which becomes the answer 0 @@5
            rev = match rev.checked_mul(10).and_then(|r| r.checked_add(x % 10)) { @@5
                Some(r) => r, @@5
                None => return 0, @@8
            };
            x /= 10; @@6
        }
        rev @@8
    }
}`,
    notes: {
      cpp: 'In C++ and Java, `-123 % 10` is −3, because the remainder takes the dividend\'s sign. So negative numbers reverse correctly with no sign handling. A `long long` holds the result long enough to range-check it.',
      java: 'Same trick as C++: `%` keeps the sign, and a `long` accumulator makes the overflow check easy. `Math.multiplyExact` would throw on overflow instead.',
      rust: '`checked_mul` and `checked_add` return `None` on overflow. That handles the 32-bit limit exactly, without using a wider type.',
    },
  },
}
