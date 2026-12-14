import type { ImplTable } from '../lang'

/** LeetCode 75: Sliding Window, Prefix Sum, Hash Map / Set. */
export const LC75_B: ImplTable = {
  'maximum-average-subarray-i': {
    cpp: `class Solution {
public:
    double findMaxAverage(vector<int>& nums, int k) {
        int window = accumulate(nums.begin(), nums.begin() + k, 0); @@2
        int best = window; @@3
        for (int i = k; i < (int)nums.size(); i++) { @@4
            window += nums[i] - nums[i - k];    // slide: add the new, drop the old @@5
            best = max(best, window); @@6
        }
        return (double)best / k; @@7
    }
};`,
    java: `class Solution {
    public double findMaxAverage(int[] nums, int k) {
        int window = 0; @@2
        for (int i = 0; i < k; i++) window += nums[i]; @@2
        int best = window; @@3
        for (int i = k; i < nums.length; i++) { @@4
            window += nums[i] - nums[i - k];    // slide: add the new, drop the old @@5
            best = Math.max(best, window); @@6
        }
        return (double) best / k; @@7
    }
}`,
    js: `function findMaxAverage(nums, k) {
    let window = nums.slice(0, k).reduce((a, b) => a + b, 0); @@2
    let best = window; @@3
    for (let i = k; i < nums.length; i++) { @@4
        window += nums[i] - nums[i - k];    // slide: add the new, drop the old @@5
        best = Math.max(best, window); @@6
    }
    return best / k; @@7
}`,
    rust: `impl Solution {
    pub fn find_max_average(nums: Vec<i32>, k: i32) -> f64 {
        let k = k as usize;
        let mut window: i32 = nums[..k].iter().sum(); @@2
        let mut best = window; @@3
        for i in k..nums.len() { @@4
            window += nums[i] - nums[i - k];    // slide: add the new, drop the old @@5
            best = best.max(window); @@6
        }
        best as f64 / k as f64 @@7
    }
}`,
    notes: {
      cpp: 'Cast before dividing. `best / k` with two `int`s truncates. `accumulate` (from <numeric>) sums the first window.',
      java: '`(double) best / k` casts first, then divides. Writing `(double) (best / k)` would truncate before the cast.',
      js: 'JS has only floating-point numbers, so `/` already gives the exact average.',
      rust: 'Integer and float types never mix implicitly, so convert both sides with `as f64`.',
    },
  },
  'maximum-number-of-vowels-in-a-substring-of-given-length': {
    cpp: `class Solution {
public:
    int maxVowels(string s, int k) {
        auto vowel = [](char c) { return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'; }; @@2
        int count = 0; @@3
        for (int i = 0; i < k; i++) count += vowel(s[i]); @@3
        int best = count; @@4
        for (int i = k; i < (int)s.size(); i++) { @@5
            count += vowel(s[i]) - vowel(s[i - k]); @@6
            best = max(best, count); @@7
        }
        return best; @@8
    }
};`,
    java: `class Solution {
    public int maxVowels(String s, int k) {
        String vowels = "aeiou"; @@2
        int count = 0; @@3
        for (int i = 0; i < k; i++) if (vowels.indexOf(s.charAt(i)) >= 0) count++; @@3
        int best = count; @@4
        for (int i = k; i < s.length(); i++) { @@5
            if (vowels.indexOf(s.charAt(i)) >= 0) count++; @@6
            if (vowels.indexOf(s.charAt(i - k)) >= 0) count--; @@6
            best = Math.max(best, count); @@7
        }
        return best; @@8
    }
}`,
    js: `function maxVowels(s, k) {
    const vowels = new Set('aeiou'); @@2
    let count = 0; @@3
    for (let i = 0; i < k; i++) count += vowels.has(s[i]); @@3
    let best = count; @@4
    for (let i = k; i < s.length; i++) { @@5
        count += vowels.has(s[i]) - vowels.has(s[i - k]); @@6
        best = Math.max(best, count); @@7
    }
    return best; @@8
}`,
    rust: `impl Solution {
    pub fn max_vowels(s: String, k: i32) -> i32 {
        let (b, k) = (s.as_bytes(), k as usize);
        let vowel = |c: u8| matches!(c, b'a' | b'e' | b'i' | b'o' | b'u') as i32; @@2
        let mut count: i32 = b[..k].iter().map(|&c| vowel(c)).sum(); @@3
        let mut best = count; @@4
        for i in k..b.len() { @@5
            count += vowel(b[i]) - vowel(b[i - k]); @@6
            best = best.max(count); @@7
        }
        best @@8
    }
}`,
    notes: {
      cpp: 'A `bool` converts to 0 or 1 in arithmetic, so `vowel(a) - vowel(b)` works just as it does in Python.',
      java: 'Java booleans aren\'t numbers, so the +1 and −1 become two separate `if`s.',
      js: 'Booleans coerce to 0 and 1 under `+` and `-`, so `has(a) - has(b)` is the change in the count.',
      rust: '`matches!` tests a value against a pattern. `as i32` turns the bool into 0 or 1.',
    },
  },
  'max-consecutive-ones-iii': {
    cpp: `class Solution {
public:
    int longestOnes(vector<int>& nums, int k) {
        int l = 0, zeros = 0, best = 0; @@2
        for (int r = 0; r < (int)nums.size(); r++) { @@3
            if (nums[r] == 0) @@4
                zeros++; @@5
            while (zeros > k) {                 // too many flips: shrink from the left @@6
                if (nums[l] == 0) @@7
                    zeros--; @@8
                l++; @@9
            }
            best = max(best, r - l + 1); @@10
        }
        return best; @@11
    }
};`,
    java: `class Solution {
    public int longestOnes(int[] nums, int k) {
        int l = 0, zeros = 0, best = 0; @@2
        for (int r = 0; r < nums.length; r++) { @@3
            if (nums[r] == 0) @@4
                zeros++; @@5
            while (zeros > k) {                 // too many flips: shrink from the left @@6
                if (nums[l] == 0) @@7
                    zeros--; @@8
                l++; @@9
            }
            best = Math.max(best, r - l + 1); @@10
        }
        return best; @@11
    }
}`,
    js: `function longestOnes(nums, k) {
    let l = 0, zeros = 0, best = 0; @@2
    for (let r = 0; r < nums.length; r++) { @@3
        if (nums[r] === 0) @@4
            zeros++; @@5
        while (zeros > k) {                 // too many flips: shrink from the left @@6
            if (nums[l] === 0) @@7
                zeros--; @@8
            l++; @@9
        }
        best = Math.max(best, r - l + 1); @@10
    }
    return best; @@11
}`,
    rust: `impl Solution {
    pub fn longest_ones(nums: Vec<i32>, k: i32) -> i32 {
        let (mut l, mut zeros, mut best) = (0, 0, 0); @@2
        for r in 0..nums.len() { @@3
            if nums[r] == 0 { @@4
                zeros += 1; @@5
            }
            while zeros > k {                   // too many flips: shrink from the left @@6
                if nums[l] == 0 { @@7
                    zeros -= 1; @@8
                }
                l += 1; @@9
            }
            best = best.max(r - l + 1); @@10
        }
        best as i32 @@11
    }
}`,
  },
  'longest-subarray-of-1s-after-deleting-one-element': {
    cpp: `class Solution {
public:
    int longestSubarray(vector<int>& nums) {
        int l = 0, zeros = 0, best = 0; @@2
        for (int r = 0; r < (int)nums.size(); r++) { @@3
            if (nums[r] == 0) @@4
                zeros++; @@5
            while (zeros > 1) {                 // at most one zero may be deleted @@6
                if (nums[l] == 0) @@7
                    zeros--; @@8
                l++; @@9
            }
            best = max(best, r - l);            // window minus the deleted element @@10
        }
        return best; @@11
    }
};`,
    java: `class Solution {
    public int longestSubarray(int[] nums) {
        int l = 0, zeros = 0, best = 0; @@2
        for (int r = 0; r < nums.length; r++) { @@3
            if (nums[r] == 0) @@4
                zeros++; @@5
            while (zeros > 1) {                 // at most one zero may be deleted @@6
                if (nums[l] == 0) @@7
                    zeros--; @@8
                l++; @@9
            }
            best = Math.max(best, r - l);       // window minus the deleted element @@10
        }
        return best; @@11
    }
}`,
    js: `function longestSubarray(nums) {
    let l = 0, zeros = 0, best = 0; @@2
    for (let r = 0; r < nums.length; r++) { @@3
        if (nums[r] === 0) @@4
            zeros++; @@5
        while (zeros > 1) {                 // at most one zero may be deleted @@6
            if (nums[l] === 0) @@7
                zeros--; @@8
            l++; @@9
        }
        best = Math.max(best, r - l);       // window minus the deleted element @@10
    }
    return best; @@11
}`,
    rust: `impl Solution {
    pub fn longest_subarray(nums: Vec<i32>) -> i32 {
        let (mut l, mut zeros, mut best) = (0, 0, 0); @@2
        for r in 0..nums.len() { @@3
            if nums[r] == 0 { @@4
                zeros += 1; @@5
            }
            while zeros > 1 {                   // at most one zero may be deleted @@6
                if nums[l] == 0 { @@7
                    zeros -= 1; @@8
                }
                l += 1; @@9
            }
            best = best.max(r - l);             // window minus the deleted element @@10
        }
        best as i32 @@11
    }
}`,
  },
  'find-the-highest-altitude': {
    cpp: `class Solution {
public:
    int largestAltitude(vector<int>& gain) {
        int alt = 0, best = 0; @@2
        for (int g : gain) { @@3
            alt += g; @@4
            best = max(best, alt); @@5
        }
        return best; @@6
    }
};`,
    java: `class Solution {
    public int largestAltitude(int[] gain) {
        int alt = 0, best = 0; @@2
        for (int g : gain) { @@3
            alt += g; @@4
            best = Math.max(best, alt); @@5
        }
        return best; @@6
    }
}`,
    js: `function largestAltitude(gain) {
    let alt = 0, best = 0; @@2
    for (const g of gain) { @@3
        alt += g; @@4
        best = Math.max(best, alt); @@5
    }
    return best; @@6
}`,
    rust: `impl Solution {
    pub fn largest_altitude(gain: Vec<i32>) -> i32 {
        let (mut alt, mut best) = (0, 0); @@2
        for g in gain { @@3
            alt += g; @@4
            best = best.max(alt); @@5
        }
        best @@6
    }
}`,
    notes: { rust: 'As a single expression: `gain.iter().scan(0, |a, &g| { *a += g; Some(*a) }).fold(0, i32::max)`.' },
  },
  'find-pivot-index': {
    cpp: `class Solution {
public:
    int pivotIndex(vector<int>& nums) {
        int total = accumulate(nums.begin(), nums.end(), 0), left = 0; @@2
        for (int i = 0; i < (int)nums.size(); i++) { @@3
            if (left == total - left - nums[i]) // left sum == right sum @@4
                return i; @@5
            left += nums[i]; @@6
        }
        return -1; @@7
    }
};`,
    java: `class Solution {
    public int pivotIndex(int[] nums) {
        int total = Arrays.stream(nums).sum(), left = 0; @@2
        for (int i = 0; i < nums.length; i++) { @@3
            if (left == total - left - nums[i]) // left sum == right sum @@4
                return i; @@5
            left += nums[i]; @@6
        }
        return -1; @@7
    }
}`,
    js: `function pivotIndex(nums) {
    const total = nums.reduce((a, b) => a + b, 0); @@2
    let left = 0; @@2
    for (let i = 0; i < nums.length; i++) { @@3
        if (left === total - left - nums[i]) // left sum == right sum @@4
            return i; @@5
        left += nums[i]; @@6
    }
    return -1; @@7
}`,
    rust: `impl Solution {
    pub fn pivot_index(nums: Vec<i32>) -> i32 {
        let (total, mut left) = (nums.iter().sum::<i32>(), 0); @@2
        for (i, &x) in nums.iter().enumerate() { @@3
            if left == total - left - x {       // left sum == right sum @@4
                return i as i32; @@5
            }
            left += x; @@6
        }
        -1 @@7
    }
}`,
  },
  'find-the-difference-of-two-arrays': {
    cpp: `class Solution {
public:
    vector<vector<int>> findDifference(vector<int>& nums1, vector<int>& nums2) {
        unordered_set<int> s1(nums1.begin(), nums1.end()), s2(nums2.begin(), nums2.end()); @@2
        vector<int> only1, only2; @@3
        for (int x : s1) if (!s2.count(x)) only1.push_back(x); @@3
        for (int x : s2) if (!s1.count(x)) only2.push_back(x); @@4
        return {only1, only2}; @@5
    }
};`,
    java: `class Solution {
    public List<List<Integer>> findDifference(int[] nums1, int[] nums2) {
        Set<Integer> s1 = new HashSet<>(), s2 = new HashSet<>(); @@2
        for (int x : nums1) s1.add(x); @@2
        for (int x : nums2) s2.add(x); @@2
        List<Integer> only1 = new ArrayList<>(s1), only2 = new ArrayList<>(s2); @@3
        only1.removeAll(s2); @@3
        only2.removeAll(s1); @@4
        return List.of(only1, only2); @@5
    }
}`,
    js: `function findDifference(nums1, nums2) {
    const s1 = new Set(nums1), s2 = new Set(nums2); @@2
    const only1 = [...s1].filter((x) => !s2.has(x)); @@3
    const only2 = [...s2].filter((x) => !s1.has(x)); @@4
    return [only1, only2]; @@5
}`,
    rust: `use std::collections::HashSet;

impl Solution {
    pub fn find_difference(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<Vec<i32>> {
        let s1: HashSet<i32> = nums1.into_iter().collect(); @@2
        let s2: HashSet<i32> = nums2.into_iter().collect(); @@2
        let only1 = s1.difference(&s2).copied().collect(); @@3
        let only2 = s2.difference(&s1).copied().collect(); @@4
        vec![only1, only2] @@5
    }
}`,
    notes: {
      cpp: '`unordered_set` can be built straight from an iterator range. There\'s also `std::set_difference`, but it needs sorted input.',
      java: '`removeAll` on a copy of the set is the in-place version of Python\'s `s1 - s2`.',
      rust: '`HashSet::difference` returns a lazy iterator of references. `copied()` turns them into owned `i32`s.',
    },
  },
  'unique-number-of-occurrences': {
    cpp: `class Solution {
public:
    bool uniqueOccurrences(vector<int>& arr) {
        unordered_map<int, int> counts; @@4
        for (int x : arr) counts[x]++; @@4
        unordered_set<int> seen; @@5
        for (auto& [x, c] : counts) { @@6
            if (!seen.insert(c).second)         // insert fails: count already seen @@7,9
                return false; @@8
        }
        return true; @@10
    }
};`,
    java: `class Solution {
    public boolean uniqueOccurrences(int[] arr) {
        Map<Integer, Integer> counts = new HashMap<>(); @@4
        for (int x : arr) counts.merge(x, 1, Integer::sum); @@4
        Set<Integer> seen = new HashSet<>(); @@5
        for (int c : counts.values()) { @@6
            if (!seen.add(c))                   // add returns false: count already seen @@7,9
                return false; @@8
        }
        return true; @@10
    }
}`,
    js: `function uniqueOccurrences(arr) {
    const counts = new Map(); @@4
    for (const x of arr) counts.set(x, (counts.get(x) ?? 0) + 1); @@4
    const seen = new Set(); @@5
    for (const c of counts.values()) { @@6
        if (seen.has(c))                    // two values share this count @@7
            return false; @@8
        seen.add(c); @@9
    }
    return true; @@10
}`,
    rust: `use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn unique_occurrences(arr: Vec<i32>) -> bool {
        let mut counts = HashMap::new(); @@4
        for x in arr { @@4
            *counts.entry(x).or_insert(0) += 1; @@4
        }
        let mut seen = HashSet::new(); @@5
        counts.values().all(|&c| seen.insert(c)) // insert returns false on a repeat @@6,7,8,9,10
    }
}`,
    notes: {
      cpp: '`insert(c).second` is false when c was already present, so checking and adding happen in one step.',
      java: '`Set.add` returns false for a duplicate, which merges the check and the insert.',
      rust: '`all` stops at the first `false`, and `HashSet::insert` returns false for a repeat, so the whole loop is one line.',
    },
  },
  'determine-if-two-strings-are-close': {
    cpp: `class Solution {
public:
    bool closeStrings(string word1, string word2) {
        array<int, 26> c1{}, c2{}; @@4
        for (char ch : word1) c1[ch - 'a']++; @@4
        for (char ch : word2) c2[ch - 'a']++; @@4
        for (int i = 0; i < 26; i++) @@5
            if ((c1[i] > 0) != (c2[i] > 0))     // op 2 can't invent new letters @@5
                return false; @@6
        sort(c1.begin(), c1.end()); @@7
        sort(c2.begin(), c2.end()); @@7
        return c1 == c2;                        // op 2 swaps counts @@7
    }
};`,
    java: `class Solution {
    public boolean closeStrings(String word1, String word2) {
        int[] c1 = new int[26], c2 = new int[26]; @@4
        for (char ch : word1.toCharArray()) c1[ch - 'a']++; @@4
        for (char ch : word2.toCharArray()) c2[ch - 'a']++; @@4
        for (int i = 0; i < 26; i++) @@5
            if ((c1[i] > 0) != (c2[i] > 0))     // op 2 can't invent new letters @@5
                return false; @@6
        Arrays.sort(c1); @@7
        Arrays.sort(c2); @@7
        return Arrays.equals(c1, c2);           // op 2 swaps counts @@7
    }
}`,
    js: `function closeStrings(word1, word2) {
    const count = (w) => { const m = new Map(); for (const ch of w) m.set(ch, (m.get(ch) ?? 0) + 1); return m; };
    const c1 = count(word1), c2 = count(word2); @@4
    if (c1.size !== c2.size || [...c1.keys()].some((ch) => !c2.has(ch))) // same letters? @@5
        return false; @@6
    const sorted = (m) => [...m.values()].sort((a, b) => a - b).join(); @@7
    return sorted(c1) === sorted(c2);       // op 2 swaps counts @@7
}`,
    rust: `impl Solution {
    pub fn close_strings(word1: String, word2: String) -> bool {
        let count = |w: &str| { let mut c = [0; 26]; for b in w.bytes() { c[(b - b'a') as usize] += 1; } c };
        let (mut c1, mut c2) = (count(&word1), count(&word2)); @@4
        if c1.iter().zip(&c2).any(|(a, b)| (*a > 0) != (*b > 0)) { // op 2 can't invent new letters @@5
            return false; @@6
        }
        c1.sort_unstable(); @@7
        c2.sort_unstable(); @@7
        c1 == c2                                // op 2 swaps counts @@7
    }
}`,
    notes: {
      cpp: 'With only 26 letters, fixed `array<int, 26>`s beat hash maps, and they compare element by element with `==`.',
      java: '`Arrays.equals` compares the contents. `==` on arrays only compares references.',
      js: 'Arrays don\'t compare by value, so the sorted counts are joined into strings first.',
      rust: 'Arrays implement `==` and `sort_unstable`. A closure returning `[i32; 26]` keeps the counting tidy.',
    },
  },
  'equal-row-and-column-pairs': {
    cpp: `class Solution {
public:
    int equalPairs(vector<vector<int>>& grid) {
        int n = grid.size(); @@4
        map<vector<int>, int> rows;             // vectors compare with <, so std::map works @@4
        for (auto& row : grid) rows[row]++; @@4
        int pairs = 0; @@5
        for (int c = 0; c < n; c++) { @@6
            vector<int> col(n); @@6
            for (int r = 0; r < n; r++) col[r] = grid[r][c]; @@6
            auto it = rows.find(col); @@7
            if (it != rows.end()) pairs += it->second; @@7
        }
        return pairs; @@8
    }
};`,
    java: `class Solution {
    public int equalPairs(int[][] grid) {
        int n = grid.length; @@4
        Map<String, Integer> rows = new HashMap<>(); @@4
        for (int[] row : grid) rows.merge(Arrays.toString(row), 1, Integer::sum); @@4
        int pairs = 0; @@5
        for (int c = 0; c < n; c++) { @@6
            int[] col = new int[n]; @@6
            for (int r = 0; r < n; r++) col[r] = grid[r][c]; @@6
            pairs += rows.getOrDefault(Arrays.toString(col), 0); @@7
        }
        return pairs; @@8
    }
}`,
    js: `function equalPairs(grid) {
    const rows = new Map(); @@4
    for (const row of grid) rows.set(row.join(','), (rows.get(row.join(',')) ?? 0) + 1); @@4
    let pairs = 0; @@5
    for (let c = 0; c < grid.length; c++) { @@6
        const col = grid.map((row) => row[c]).join(','); @@6
        pairs += rows.get(col) ?? 0; @@7
    }
    return pairs; @@8
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn equal_pairs(grid: Vec<Vec<i32>>) -> i32 {
        let mut rows: HashMap<&[i32], i32> = HashMap::new(); @@4
        for row in &grid { @@4
            *rows.entry(row.as_slice()).or_insert(0) += 1; @@4
        }
        let mut pairs = 0; @@5
        for c in 0..grid.len() { @@6
            let col: Vec<i32> = grid.iter().map(|row| row[c]).collect(); @@6
            pairs += rows.get(col.as_slice()).copied().unwrap_or(0); @@7
        }
        pairs @@8
    }
}`,
    notes: {
      cpp: '`vector<int>` has no built-in hash, but it does have `<`, so a `std::map<vector<int>, int>` keyed by whole rows works (O(log n) per lookup).',
      java: 'Arrays use identity-based `hashCode`, so key the map by `Arrays.toString(row)`, or wrap rows in a `List<Integer>`, whose `equals` compares contents.',
      js: '`Map` compares array keys by reference, so encode each row as a string with `join(\',\')`.',
      rust: 'Slices `&[i32]` implement `Hash` and `Eq`, so the map can borrow the rows as keys without copying them.',
    },
  },
}
