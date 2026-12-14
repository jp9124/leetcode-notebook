import type { ImplTable } from '../lang'

/** Top Interview 150: Array / String (part 1). */
export const TI150_A: ImplTable = {
  'merge-sorted-array': {
    cpp: `class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) { @@1
        int i = m - 1, j = n - 1, k = m + n - 1;   // fill from the back @@2
        while (j >= 0) { @@3
            if (i >= 0 && nums1[i] > nums2[j]) @@4
                nums1[k--] = nums1[i--]; @@5,6,10
            else @@7
                nums1[k--] = nums2[j--]; @@8,9,10
        }
    }
};`,
    java: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) { @@1
        int i = m - 1, j = n - 1, k = m + n - 1;   // fill from the back @@2
        while (j >= 0) { @@3
            if (i >= 0 && nums1[i] > nums2[j]) @@4
                nums1[k--] = nums1[i--]; @@5,6,10
            else @@7
                nums1[k--] = nums2[j--]; @@8,9,10
        }
    }
}`,
    js: `function merge(nums1, m, nums2, n) { @@1
    let i = m - 1, j = n - 1, k = m + n - 1;   // fill from the back @@2
    while (j >= 0) { @@3
        if (i >= 0 && nums1[i] > nums2[j]) @@4
            nums1[k--] = nums1[i--]; @@5,6,10
        else @@7
            nums1[k--] = nums2[j--]; @@8,9,10
    }
}`,
    rust: `impl Solution {
    pub fn merge(nums1: &mut Vec<i32>, m: i32, nums2: &mut Vec<i32>, n: i32) { @@1
        let (mut i, mut j, mut k) = (m as isize - 1, n as isize - 1, (m + n) as isize - 1);   // fill from the back @@2
        while j >= 0 { @@3
            if i >= 0 && nums1[i as usize] > nums2[j as usize] { @@4
                nums1[k as usize] = nums1[i as usize]; @@5
                i -= 1; @@6
            } else { @@7
                nums1[k as usize] = nums2[j as usize]; @@8
                j -= 1; @@9
            }
            k -= 1; @@10
        }
    }
}`,
    notes: {
      cpp: '`nums1[k--] = nums1[i--]` uses both indices and then decrements them, which packs three Python lines into one.',
      java: 'The postfix `--` idiom works the same way in Java. Arrays are passed by reference, so the caller sees the changes.',
      js: 'The function mutates `nums1` in place and returns nothing, like the Python.',
      rust: 'Indices go to −1, so keep them as `isize` and cast to `usize` only when indexing.',
    },
  },
  'remove-element': {
    cpp: `class Solution {
public:
    int removeElement(vector<int>& nums, int val) { @@1
        int k = 0;                         // next slot for a kept value @@2
        for (int x : nums) @@3
            if (x != val) @@4
                nums[k++] = x; @@5,6
        return k; @@7
    }
};`,
    java: `class Solution {
    public int removeElement(int[] nums, int val) { @@1
        int k = 0;                         // next slot for a kept value @@2
        for (int x : nums) @@3
            if (x != val) @@4
                nums[k++] = x; @@5,6
        return k; @@7
    }
}`,
    js: `function removeElement(nums, val) { @@1
    let k = 0;                         // next slot for a kept value @@2
    for (const x of nums) @@3
        if (x !== val) @@4
            nums[k++] = x; @@5,6
    return k; @@7
}`,
    rust: `impl Solution {
    pub fn remove_element(nums: &mut Vec<i32>, val: i32) -> i32 { @@1
        let mut k = 0;                     // next slot for a kept value @@2
        for i in 0..nums.len() { @@3
            if nums[i] != val { @@4
                nums[k] = nums[i]; @@5
                k += 1; @@6
            }
        }
        k as i32 @@7
        // or simply: nums.retain(|&x| x != val); nums.len() as i32
    }
}`,
    notes: {
      cpp: '`std::remove(nums.begin(), nums.end(), val) - nums.begin()` is the library version of this exact two-pointer idea.',
      java: 'Writing into the array while the enhanced `for` reads it is safe, because k never passes the read position.',
      js: '`nums.filter(...)` would build a new array, but the problem asks for in-place changes.',
      rust: 'You can\'t mutate `nums` while iterating over `&nums`, so loop over indices. `Vec::retain` is the idiomatic one-liner.',
    },
  },
  'remove-duplicates-from-sorted-array': {
    cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) { @@1
        int k = 1;                         // nums[0..k) holds the unique values so far @@2
        for (int i = 1; i < (int)nums.size(); i++) @@3
            if (nums[i] != nums[k - 1]) @@4
                nums[k++] = nums[i]; @@5,6
        return k; @@7
    }
};`,
    java: `class Solution {
    public int removeDuplicates(int[] nums) { @@1
        int k = 1;                         // nums[0..k) holds the unique values so far @@2
        for (int i = 1; i < nums.length; i++) @@3
            if (nums[i] != nums[k - 1]) @@4
                nums[k++] = nums[i]; @@5,6
        return k; @@7
    }
}`,
    js: `function removeDuplicates(nums) { @@1
    let k = 1;                         // nums[0..k) holds the unique values so far @@2
    for (let i = 1; i < nums.length; i++) @@3
        if (nums[i] !== nums[k - 1]) @@4
            nums[k++] = nums[i]; @@5,6
    return k; @@7
}`,
    rust: `impl Solution {
    pub fn remove_duplicates(nums: &mut Vec<i32>) -> i32 { @@1
        let mut k = 1;                     // nums[..k] holds the unique values so far @@2
        for i in 1..nums.len() { @@3
            if nums[i] != nums[k - 1] { @@4
                nums[k] = nums[i]; @@5
                k += 1; @@6
            }
        }
        k as i32 @@7
        // or: nums.dedup(); nums.len() as i32
    }
}`,
    notes: {
      cpp: '`std::unique` does the same compaction: `return unique(nums.begin(), nums.end()) - nums.begin();`.',
      java: 'The written part is only the first k slots. LeetCode ignores whatever is left after them.',
      js: '`new Set(nums)` would give the unique values, but not in place.',
      rust: '`Vec::dedup` removes consecutive duplicates in place, which is exactly this problem.',
    },
  },
  'remove-duplicates-from-sorted-array-ii': {
    cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) { @@1
        int k = 0; @@2
        for (int x : nums) @@3
            if (k < 2 || x != nums[k - 2]) // at most two copies of any value @@4
                nums[k++] = x; @@5,6
        return k; @@7
    }
};`,
    java: `class Solution {
    public int removeDuplicates(int[] nums) { @@1
        int k = 0; @@2
        for (int x : nums) @@3
            if (k < 2 || x != nums[k - 2]) // at most two copies of any value @@4
                nums[k++] = x; @@5,6
        return k; @@7
    }
}`,
    js: `function removeDuplicates(nums) { @@1
    let k = 0; @@2
    for (const x of nums) @@3
        if (k < 2 || x !== nums[k - 2]) // at most two copies of any value @@4
            nums[k++] = x; @@5,6
    return k; @@7
}`,
    rust: `impl Solution {
    pub fn remove_duplicates(nums: &mut Vec<i32>) -> i32 { @@1
        let mut k = 0; @@2
        for i in 0..nums.len() { @@3
            let x = nums[i];
            if k < 2 || x != nums[k - 2] { // at most two copies of any value @@4
                nums[k] = x; @@5
                k += 1; @@6
            }
        }
        k as i32 @@7
    }
}`,
    notes: {
      cpp: 'The range-for reads `x` before `nums[k++]` writes, and k ≤ the read position, so it\'s safe.',
      java: 'The short-circuit `k < 2 ||` keeps `nums[k - 2]` from being read with a negative index.',
      js: 'The same code works for "at most m copies" by changing 2 to m.',
      rust: 'Copy `nums[i]` into `x` first. Because `i32` is `Copy`, no borrow is held during the write.',
    },
  },
  'majority-element': {
    cpp: `class Solution {
public:
    int majorityElement(vector<int>& nums) { @@1
        int candidate = 0, count = 0; @@2
        for (int x : nums) { @@3
            if (count == 0) @@4
                candidate = x;             // previous candidate cancelled out @@5
            count += (x == candidate) ? 1 : -1; @@6
        }
        return candidate; @@7
    }
};`,
    java: `class Solution {
    public int majorityElement(int[] nums) { @@1
        int candidate = 0, count = 0; @@2
        for (int x : nums) { @@3
            if (count == 0) @@4
                candidate = x;             // previous candidate cancelled out @@5
            count += (x == candidate) ? 1 : -1; @@6
        }
        return candidate; @@7
    }
}`,
    js: `function majorityElement(nums) { @@1
    let candidate = null, count = 0; @@2
    for (const x of nums) { @@3
        if (count === 0) @@4
            candidate = x;             // previous candidate cancelled out @@5
        count += x === candidate ? 1 : -1; @@6
    }
    return candidate; @@7
}`,
    rust: `impl Solution {
    pub fn majority_element(nums: Vec<i32>) -> i32 { @@1
        let (mut candidate, mut count) = (0, 0); @@2
        for x in nums { @@3
            if count == 0 { @@4
                candidate = x;             // previous candidate cancelled out @@5
            }
            count += if x == candidate { 1 } else { -1 }; @@6
        }
        candidate @@7
    }
}`,
    notes: {
      cpp: 'The initial candidate value doesn\'t matter, because count = 0 replaces it on the first element.',
      java: 'Sorting and returning `nums[n / 2]` also works, in O(n log n) time.',
      js: 'Starting with `null` mirrors the Python `None`. It\'s overwritten on the first iteration.',
      rust: '`if` is an expression in Rust, so `if x == candidate { 1 } else { -1 }` acts as the ternary.',
    },
  },
  'rotate-array': {
    cpp: `class Solution {
public:
    void rotate(vector<int>& nums, int k) { @@1
        int n = nums.size(); @@2
        k %= n; @@3
        reverse(nums.begin(), nums.end());              // whole array @@4,5,6,7,8
        reverse(nums.begin(), nums.begin() + k);        // first k @@9
        reverse(nums.begin() + k, nums.end());          // the rest @@10
    }
};`,
    java: `class Solution {
    private void reverse(int[] a, int lo, int hi) { @@4
        while (lo < hi) { @@5
            int t = a[lo]; a[lo] = a[hi]; a[hi] = t; @@6
            lo++; hi--; @@7
        }
    }

    public void rotate(int[] nums, int k) { @@1
        int n = nums.length; @@2
        k %= n; @@3
        reverse(nums, 0, n - 1);           // whole array @@8
        reverse(nums, 0, k - 1);           // first k @@9
        reverse(nums, k, n - 1);           // the rest @@10
    }
}`,
    js: `function rotate(nums, k) { @@1
    const n = nums.length; @@2
    k %= n; @@3
    const reverse = (lo, hi) => { @@4
        while (lo < hi) { @@5
            [nums[lo], nums[hi]] = [nums[hi], nums[lo]]; @@6
            lo++; hi--; @@7
        }
    };
    reverse(0, n - 1);                 // whole array @@8
    reverse(0, k - 1);                 // first k @@9
    reverse(k, n - 1);                 // the rest @@10
}`,
    rust: `impl Solution {
    pub fn rotate(nums: &mut Vec<i32>, k: i32) { @@1
        let n = nums.len(); @@2
        let k = k as usize % n; @@3
        nums.reverse();                    // whole array @@4,5,6,7,8
        nums[..k].reverse();               // first k @@9
        nums[k..].reverse();               // the rest @@10
        // or simply: nums.rotate_right(k);
    }
}`,
    notes: {
      cpp: '`std::reverse` takes iterator ranges, and `std::rotate(nums.begin(), nums.end() - k, nums.end())` does the whole job.',
      java: 'Java has no in-place reverse for a sub-range of a primitive array, so write the two-pointer helper.',
      js: 'Destructuring swap `[a[i], a[j]] = [a[j], a[i]]` is the idiomatic JS swap.',
      rust: 'Slices have `reverse()`, so `nums[..k].reverse()` reverses just that part. `rotate_right` is built in.',
    },
  },
  'best-time-to-buy-and-sell-stock-ii': {
    cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) { @@1
        int profit = 0; @@2
        for (int i = 1; i < (int)prices.size(); i++) @@3
            if (prices[i] > prices[i - 1]) // bank every upward step @@4
                profit += prices[i] - prices[i - 1]; @@5
        return profit; @@6
    }
};`,
    java: `class Solution {
    public int maxProfit(int[] prices) { @@1
        int profit = 0; @@2
        for (int i = 1; i < prices.length; i++) @@3
            if (prices[i] > prices[i - 1]) // bank every upward step @@4
                profit += prices[i] - prices[i - 1]; @@5
        return profit; @@6
    }
}`,
    js: `function maxProfit(prices) { @@1
    let profit = 0; @@2
    for (let i = 1; i < prices.length; i++) @@3
        if (prices[i] > prices[i - 1]) // bank every upward step @@4
            profit += prices[i] - prices[i - 1]; @@5
    return profit; @@6
}`,
    rust: `impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 { @@1
        prices.windows(2) @@2,3
            .map(|w| (w[1] - w[0]).max(0)) // bank every upward step @@4,5
            .sum() @@6
    }
}`,
    notes: {
      cpp: 'Adding `max(0, prices[i] - prices[i-1])` without the `if` is equivalent.',
      java: 'The loop starts at 1, so `i - 1` is always valid.',
      js: 'The loop reads each pair of neighbouring days.',
      rust: '`windows(2)` yields each overlapping pair of days as a slice, so the whole algorithm becomes a short iterator chain.',
    },
  },
  'h-index': {
    cpp: `class Solution {
public:
    int hIndex(vector<int>& citations) { @@1
        sort(citations.rbegin(), citations.rend()); @@2
        int h = 0; @@3
        while (h < (int)citations.size() && citations[h] > h)   // paper h+1 has at least h+1 citations @@4
            h++; @@5
        return h; @@6
    }
};`,
    java: `class Solution {
    public int hIndex(int[] citations) { @@1
        Arrays.sort(citations);                         // ascending: read from the end @@2
        int n = citations.length, h = 0; @@3
        while (h < n && citations[n - 1 - h] > h)       // paper h+1 has at least h+1 citations @@4
            h++; @@5
        return h; @@6
    }
}`,
    js: `function hIndex(citations) { @@1
    citations.sort((a, b) => b - a); @@2
    let h = 0; @@3
    while (h < citations.length && citations[h] > h)   // paper h+1 has at least h+1 citations @@4
        h++; @@5
    return h; @@6
}`,
    rust: `impl Solution {
    pub fn h_index(mut citations: Vec<i32>) -> i32 { @@1
        citations.sort_unstable_by(|a, b| b.cmp(a)); @@2
        let mut h = 0; @@3
        while h < citations.len() && citations[h] > h as i32 {   // paper h+1 has at least h+1 citations @@4
            h += 1; @@5
        }
        h as i32 @@6
    }
}`,
    notes: {
      cpp: 'Reverse iterators (`rbegin`, `rend`) sort in descending order without a comparator.',
      java: '`Arrays.sort` on `int[]` can\'t take a comparator, so sort ascending and index from the end.',
      js: 'Pass a numeric comparator. The default sort compares numbers as strings.',
      rust: '`b.cmp(a)` reverses the order. `sort_unstable` is faster and fine for plain integers.',
    },
  },
  candy: {
    cpp: `class Solution {
public:
    int candy(vector<int>& ratings) { @@1
        int n = ratings.size(); @@2
        vector<int> c(n, 1); @@3
        for (int i = 1; i < n; i++)                      // left neighbour rule @@4
            if (ratings[i] > ratings[i - 1]) @@5
                c[i] = c[i - 1] + 1; @@6
        for (int i = n - 2; i >= 0; i--)                 // right neighbour rule @@7
            if (ratings[i] > ratings[i + 1]) @@8
                c[i] = max(c[i], c[i + 1] + 1); @@9
        return accumulate(c.begin(), c.end(), 0); @@10
    }
};`,
    java: `class Solution {
    public int candy(int[] ratings) { @@1
        int n = ratings.length; @@2
        int[] c = new int[n]; @@3
        Arrays.fill(c, 1); @@3
        for (int i = 1; i < n; i++)                      // left neighbour rule @@4
            if (ratings[i] > ratings[i - 1]) @@5
                c[i] = c[i - 1] + 1; @@6
        for (int i = n - 2; i >= 0; i--)                 // right neighbour rule @@7
            if (ratings[i] > ratings[i + 1]) @@8
                c[i] = Math.max(c[i], c[i + 1] + 1); @@9
        return Arrays.stream(c).sum(); @@10
    }
}`,
    js: `function candy(ratings) { @@1
    const n = ratings.length; @@2
    const c = new Array(n).fill(1); @@3
    for (let i = 1; i < n; i++)                      // left neighbour rule @@4
        if (ratings[i] > ratings[i - 1]) @@5
            c[i] = c[i - 1] + 1; @@6
    for (let i = n - 2; i >= 0; i--)                 // right neighbour rule @@7
        if (ratings[i] > ratings[i + 1]) @@8
            c[i] = Math.max(c[i], c[i + 1] + 1); @@9
    return c.reduce((a, b) => a + b, 0); @@10
}`,
    rust: `impl Solution {
    pub fn candy(ratings: Vec<i32>) -> i32 { @@1
        let n = ratings.len(); @@2
        let mut c = vec![1; n]; @@3
        for i in 1..n {                                  // left neighbour rule @@4
            if ratings[i] > ratings[i - 1] { @@5
                c[i] = c[i - 1] + 1; @@6
            }
        }
        for i in (0..n.saturating_sub(1)).rev() {        // right neighbour rule @@7
            if ratings[i] > ratings[i + 1] { @@8
                c[i] = c[i].max(c[i + 1] + 1); @@9
            }
        }
        c.iter().sum() @@10
    }
}`,
    notes: {
      cpp: '`accumulate` (from <numeric>) sums the vector. Its third argument sets both the start value and the result type.',
      java: '`Arrays.fill` sets every element to 1. Java arrays otherwise start at 0.',
      js: '`new Array(n).fill(1)` creates and fills the array in one step.',
      rust: '`(0..n - 1).rev()` would underflow when n = 0, so `saturating_sub` keeps it safe.',
    },
  },
  'roman-to-integer': {
    cpp: `class Solution {
public:
    int romanToInt(string s) { @@1
        unordered_map<char, int> val = {{'I', 1}, {'V', 5}, {'X', 10}, {'L', 50}, {'C', 100}, {'D', 500}, {'M', 1000}}; @@2
        int total = 0; @@3
        for (int i = 0; i < (int)s.size(); i++) { @@4
            if (i + 1 < (int)s.size() && val[s[i]] < val[s[i + 1]])   // IV, IX, XL ...: subtract @@5
                total -= val[s[i]]; @@6
            else @@7
                total += val[s[i]]; @@8
        }
        return total; @@9
    }
};`,
    java: `class Solution {
    public int romanToInt(String s) { @@1
        Map<Character, Integer> val = Map.of('I', 1, 'V', 5, 'X', 10, 'L', 50, 'C', 100, 'D', 500, 'M', 1000); @@2
        int total = 0; @@3
        for (int i = 0; i < s.length(); i++) { @@4
            int v = val.get(s.charAt(i));
            if (i + 1 < s.length() && v < val.get(s.charAt(i + 1)))   // IV, IX, XL ...: subtract @@5
                total -= v; @@6
            else @@7
                total += v; @@8
        }
        return total; @@9
    }
}`,
    js: `function romanToInt(s) { @@1
    const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; @@2
    let total = 0; @@3
    for (let i = 0; i < s.length; i++) { @@4
        if (i + 1 < s.length && val[s[i]] < val[s[i + 1]])   // IV, IX, XL ...: subtract @@5
            total -= val[s[i]]; @@6
        else @@7
            total += val[s[i]]; @@8
    }
    return total; @@9
}`,
    rust: `impl Solution {
    pub fn roman_to_int(s: String) -> i32 { @@1
        let val = |c: u8| match c { b'I' => 1, b'V' => 5, b'X' => 10, b'L' => 50, b'C' => 100, b'D' => 500, _ => 1000 }; @@2
        let b = s.as_bytes();
        let mut total = 0; @@3
        for i in 0..b.len() { @@4
            if i + 1 < b.len() && val(b[i]) < val(b[i + 1]) {   // IV, IX, XL ...: subtract @@5
                total -= val(b[i]); @@6
            } else { @@7
                total += val(b[i]); @@8
            }
        }
        total @@9
    }
}`,
    notes: {
      cpp: 'A `switch` or a 128-entry array indexed by char would be faster than `unordered_map`, but this mirrors the Python.',
      java: '`Map.of` (Java 9+) builds an immutable map with up to 10 pairs. The char keys are autoboxed to `Character`.',
      js: 'A plain object works as the lookup table, since the keys are single letters.',
      rust: 'A closure with `match` is a zero-allocation lookup table. `as_bytes()` gives O(1) indexing into an ASCII string.',
    },
  },
  'integer-to-roman': {
    cpp: `class Solution {
public:
    string intToRoman(int num) { @@1
        vector<pair<int, string>> pairs = {{1000, "M"}, {900, "CM"}, {500, "D"}, {400, "CD"}, {100, "C"}, {90, "XC"}, @@2
                                           {50, "L"}, {40, "XL"}, {10, "X"}, {9, "IX"}, {5, "V"}, {4, "IV"}, {1, "I"}}; @@3
        string out; @@4
        for (auto& [v, sym] : pairs) @@5
            while (num >= v) {             // take the biggest symbol that fits @@6
                out += sym; @@7
                num -= v; @@8
            }
        return out; @@9
    }
};`,
    java: `class Solution {
    public String intToRoman(int num) { @@1
        int[] vals = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1}; @@2
        String[] syms = {"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"}; @@3
        StringBuilder out = new StringBuilder(); @@4
        for (int i = 0; i < vals.length; i++) @@5
            while (num >= vals[i]) {       // take the biggest symbol that fits @@6
                out.append(syms[i]); @@7
                num -= vals[i]; @@8
            }
        return out.toString(); @@9
    }
}`,
    js: `function intToRoman(num) { @@1
    const pairs = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], @@2
                   [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; @@3
    const out = []; @@4
    for (const [v, sym] of pairs) @@5
        while (num >= v) {             // take the biggest symbol that fits @@6
            out.push(sym); @@7
            num -= v; @@8
        }
    return out.join(''); @@9
}`,
    rust: `impl Solution {
    pub fn int_to_roman(mut num: i32) -> String { @@1
        const PAIRS: [(i32, &str); 13] = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"), @@2
            (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]; @@3
        let mut out = String::new(); @@4
        for &(v, sym) in PAIRS.iter() { @@5
            while num >= v {               // take the biggest symbol that fits @@6
                out.push_str(sym); @@7
                num -= v; @@8
            }
        }
        out @@9
    }
}`,
    notes: {
      cpp: '`std::string` grows efficiently with `+=`, so there\'s no need to collect pieces and join them.',
      java: 'Two parallel arrays avoid a pair class. `StringBuilder` avoids building a new string on every append.',
      js: 'Collecting pieces in an array and calling `join` mirrors the Python. String `+=` is just as fast in modern engines.',
      rust: 'A `const` array of `(i32, &str)` tuples lives in static memory. `push_str` appends a string slice.',
    },
  },
}
