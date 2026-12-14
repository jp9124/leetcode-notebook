import type { ImplTable } from '../lang'

/** LeetCode 75: Heap / Priority Queue, Binary Search. */
export const LC75_F: ImplTable = {
  'smallest-number-in-infinite-set': {
    cpp: `class SmallestInfiniteSet { @@3
    int next = 1;                          // every number >= next is still in the set @@5
    set<int> added;                        // numbers below next that were added back @@6,7
public:
    SmallestInfiniteSet() {} @@4
    int popSmallest() { @@8
        if (!added.empty()) {              // added-back numbers are all smaller than next @@9
            int x = *added.begin(); @@10
            added.erase(added.begin()); @@11
            return x; @@12
        }
        return next++; @@13,14
    }
    void addBack(int num) { @@15
        if (num < next) added.insert(num); // set ignores duplicates @@16,17,18
    }
};`,
    java: `class SmallestInfiniteSet { @@3
    private int next = 1;                  // every number >= next is still in the set @@5
    private final PriorityQueue<Integer> heap = new PriorityQueue<>(); @@6
    private final Set<Integer> inHeap = new HashSet<>(); @@7

    public SmallestInfiniteSet() {} @@4

    public int popSmallest() { @@8
        if (!heap.isEmpty()) {             // added-back numbers are all smaller than next @@9
            int x = heap.poll(); @@10
            inHeap.remove(x); @@11
            return x; @@12
        }
        return next++; @@13,14
    }

    public void addBack(int num) { @@15
        if (num < next && inHeap.add(num)) // add() returns false if already present @@16,17
            heap.offer(num); @@18
    }
}`,
    js: `class SmallestInfiniteSet { @@3
    constructor() { @@4
        this.next = 1;                     // every number >= next is still in the set @@5
        this.heap = new Heap((a, b) => a < b);   // numbers below next that were added back @@6
        this.inHeap = new Set(); @@7
    }
    popSmallest() { @@8
        if (this.heap.size) {              // added-back numbers are all smaller than next @@9
            const x = this.heap.pop(); @@10
            this.inHeap.delete(x); @@11
            return x; @@12
        }
        return this.next++; @@13,14
    }
    addBack(num) { @@15
        if (num < this.next && !this.inHeap.has(num)) { @@16
            this.inHeap.add(num); @@17
            this.heap.push(num); @@18
        }
    }
}`,
    rust: `use std::collections::BTreeSet;

struct SmallestInfiniteSet { @@3
    next: i32,                             // every number >= next is still in the set @@5
    added: BTreeSet<i32>,                  // numbers below next that were added back @@6,7
}

impl SmallestInfiniteSet {
    fn new() -> Self { @@4
        SmallestInfiniteSet { next: 1, added: BTreeSet::new() } @@5,6
    }

    fn pop_smallest(&mut self) -> i32 { @@8
        if let Some(x) = self.added.pop_first() { @@9,10,11
            return x; @@12
        }
        self.next += 1; @@13
        self.next - 1 @@14
    }

    fn add_back(&mut self, num: i32) { @@15
        if num < self.next { @@16
            self.added.insert(num);        // a set ignores duplicates @@17,18
        }
    }
}`,
    notes: {
      cpp: 'An ordered `std::set` acts as both the min-heap and the membership set: `begin()` is the minimum and `insert` ignores duplicates.',
      java: '`Set.add` returns false when the element was already there, so one call both checks and inserts.',
      js: '`this.next++` returns the old value and then increments, which matches the Python `next += 1; return next - 1`.',
      rust: '`BTreeSet::pop_first` (stable since 1.66) removes and returns the minimum, so one ordered set replaces the heap and the set.',
    },
  },
  'maximum-subsequence-score': {
    cpp: `class Solution {
public:
    long long maxScore(vector<int>& nums1, vector<int>& nums2, int k) {
        vector<pair<int, int>> pairs; @@4
        for (int i = 0; i < (int)nums1.size(); i++) pairs.push_back({nums2[i], nums1[i]}); @@4
        sort(pairs.rbegin(), pairs.rend());               // biggest multiplier first @@4
        priority_queue<int, vector<int>, greater<int>> heap; @@5
        long long total = 0, best = 0; @@5
        for (auto [b, a] : pairs) { @@6
            heap.push(a); @@7
            total += a; @@8
            if ((int)heap.size() > k) { @@9
                total -= heap.top(); heap.pop();          // drop the smallest nums1 value @@10
            }
            if ((int)heap.size() == k) @@11
                best = max(best, total * b);              // b is the min nums2 among the chosen @@12
        }
        return best; @@13
    }
};`,
    java: `class Solution {
    public long maxScore(int[] nums1, int[] nums2, int k) {
        int n = nums1.length;
        Integer[] idx = new Integer[n]; @@4
        for (int i = 0; i < n; i++) idx[i] = i; @@4
        Arrays.sort(idx, (x, y) -> nums2[y] - nums2[x]);  // biggest multiplier first @@4
        PriorityQueue<Integer> heap = new PriorityQueue<>(); @@5
        long total = 0, best = 0; @@5
        for (int i : idx) { @@6
            heap.offer(nums1[i]); @@7
            total += nums1[i]; @@8
            if (heap.size() > k) { @@9
                total -= heap.poll();                     // drop the smallest nums1 value @@10
            }
            if (heap.size() == k) @@11
                best = Math.max(best, total * nums2[i]);  // nums2[i] is the min among the chosen @@12
        }
        return best; @@13
    }
}`,
    js: `function maxScore(nums1, nums2, k) {
    const pairs = nums1.map((a, i) => [a, nums2[i]]).sort((p, q) => q[1] - p[1]);   // biggest multiplier first @@4
    const heap = new Heap((a, b) => a < b); @@5
    let total = 0, best = 0; @@5
    for (const [a, b] of pairs) { @@6
        heap.push(a); @@7
        total += a; @@8
        if (heap.size > k) { @@9
            total -= heap.pop();               // drop the smallest nums1 value @@10
        }
        if (heap.size === k) { @@11
            best = Math.max(best, total * b);  // b is the min nums2 among the chosen @@12
        }
    }
    return best; @@13
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_score(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> i64 {
        let mut pairs: Vec<(i32, i32)> = nums1.into_iter().zip(nums2).collect(); @@4
        pairs.sort_by(|p, q| q.1.cmp(&p.1));             // biggest multiplier first @@4
        let mut heap = BinaryHeap::new(); @@5
        let (mut total, mut best) = (0i64, 0i64); @@5
        for (a, b) in pairs { @@6
            heap.push(Reverse(a)); @@7
            total += a as i64; @@8
            if heap.len() > k as usize { @@9
                let Reverse(x) = heap.pop().unwrap();     // drop the smallest nums1 value @@10
                total -= x as i64; @@10
            }
            if heap.len() == k as usize { @@11
                best = best.max(total * b as i64);        // b is the min nums2 among the chosen @@12
            }
        }
        best @@13
    }
}`,
    notes: {
      cpp: 'Store pairs as (nums2, nums1) so the default pair comparison sorts by nums2. Reverse iterators sort descending. The product can overflow `int`, so use `long long`.',
      java: 'Sorting an index array with a comparator avoids building pair objects. Return `long`, because sum × min can exceed 2³¹.',
      js: 'Numbers are exact up to 2⁵³, so the product needs no special handling here.',
      rust: '`BinaryHeap` is a max-heap. Wrapping values in `Reverse` turns it into a min-heap.',
    },
  },
  'total-cost-to-hire-k-workers': {
    cpp: `class Solution {
public:
    long long totalCost(vector<int>& costs, int k, int candidates) {
        priority_queue<int, vector<int>, greater<int>> left, right; @@4
        int i = 0, j = costs.size() - 1; @@5
        long long total = 0; @@6
        for (int r = 0; r < k; r++) { @@7
            while ((int)left.size() < candidates && i <= j) left.push(costs[i++]); @@8,9
            while ((int)right.size() < candidates && i <= j) right.push(costs[j--]); @@10,11
            if (right.empty() || (!left.empty() && left.top() <= right.top())) {   // tie goes to the lower index @@12
                total += left.top(); left.pop(); @@13
            } else { @@14
                total += right.top(); right.pop(); @@15
            }
        }
        return total; @@16
    }
};`,
    java: `class Solution {
    public long totalCost(int[] costs, int k, int candidates) {
        PriorityQueue<Integer> left = new PriorityQueue<>(), right = new PriorityQueue<>(); @@4
        int i = 0, j = costs.length - 1; @@5
        long total = 0; @@6
        for (int r = 0; r < k; r++) { @@7
            while (left.size() < candidates && i <= j) left.offer(costs[i++]); @@8,9
            while (right.size() < candidates && i <= j) right.offer(costs[j--]); @@10,11
            if (right.isEmpty() || (!left.isEmpty() && left.peek() <= right.peek())) {   // tie goes to the lower index @@12
                total += left.poll(); @@13
            } else { @@14
                total += right.poll(); @@15
            }
        }
        return total; @@16
    }
}`,
    js: `function totalCost(costs, k, candidates) {
    const left = new Heap((a, b) => a < b), right = new Heap((a, b) => a < b); @@4
    let i = 0, j = costs.length - 1; @@5
    let total = 0; @@6
    for (let r = 0; r < k; r++) { @@7
        while (left.size < candidates && i <= j) left.push(costs[i++]); @@8,9
        while (right.size < candidates && i <= j) right.push(costs[j--]); @@10,11
        if (!right.size || (left.size && left.peek() <= right.peek())) {   // tie goes to the lower index @@12
            total += left.pop(); @@13
        } else { @@14
            total += right.pop(); @@15
        }
    }
    return total; @@16
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn total_cost(costs: Vec<i32>, k: i32, candidates: i32) -> i64 {
        let c = candidates as usize;
        let (mut left, mut right) = (BinaryHeap::new(), BinaryHeap::new()); @@4
        let (mut i, mut j) = (0i32, costs.len() as i32 - 1); @@5
        let mut total = 0i64; @@6
        for _ in 0..k { @@7
            while left.len() < c && i <= j { left.push(Reverse(costs[i as usize])); i += 1; } @@8,9
            while right.len() < c && i <= j { right.push(Reverse(costs[j as usize])); j -= 1; } @@10,11
            let take_left = match (left.peek(), right.peek()) { @@12
                (Some(Reverse(l)), Some(Reverse(r))) => l <= r,   // tie goes to the lower index @@12
                (Some(_), None) => true,
                _ => false,
            };
            if take_left { @@12
                total += left.pop().unwrap().0 as i64; @@13
            } else { @@14
                total += right.pop().unwrap().0 as i64; @@15
            }
        }
        total @@16
    }
}`,
    notes: {
      cpp: '`costs[i++]` uses i and then advances it, which matches the Python `push(...); i += 1`.',
      java: '`peek()` returns an `Integer`, and `<=` unboxes both sides, so the comparison is numeric (unlike `==` on boxed values).',
      js: 'The injected `Heap` exposes `peek()` and a `size` getter, mirroring `left[0]` and `len(left)`.',
      rust: 'Matching on both `peek()` results at once handles the empty cases without unwrapping. Keep j as `i32`, because it can drop to −1.',
    },
  },
  'guess-number-higher-or-lower': {
    cpp: `/** Forward declaration of the guess API: returns -1 (too high), 1 (too low) or 0. */
int guess(int num);

class Solution {
public:
    int guessNumber(int n) { @@1
        int lo = 1, hi = n; @@2
        while (lo <= hi) { @@3
            int mid = lo + (hi - lo) / 2;  // avoids overflow of lo + hi @@4
            int res = guess(mid); @@5
            if (res == 0) @@6
                return mid; @@7
            if (res < 0)                   // mid is too high @@8
                hi = mid - 1; @@9
            else                           // mid is too low @@10
                lo = mid + 1; @@11
        }
        return -1;
    }
};`,
    java: `/** guess(num) is inherited from GuessGame: -1 (too high), 1 (too low) or 0. */
public class Solution extends GuessGame {
    public int guessNumber(int n) { @@1
        int lo = 1, hi = n; @@2
        while (lo <= hi) { @@3
            int mid = lo + (hi - lo) / 2;  // avoids overflow of lo + hi @@4
            int res = guess(mid); @@5
            if (res == 0) @@6
                return mid; @@7
            if (res < 0)                   // mid is too high @@8
                hi = mid - 1; @@9
            else                           // mid is too low @@10
                lo = mid + 1; @@11
        }
        return -1;
    }
}`,
    js: `/** guess(num) is provided globally: -1 (too high), 1 (too low) or 0. */
function guessNumber(n) { @@1
    let lo = 1, hi = n; @@2
    while (lo <= hi) { @@3
        const mid = Math.floor((lo + hi) / 2); @@4
        const res = guess(mid); @@5
        if (res === 0) @@6
            return mid; @@7
        if (res < 0)                   // mid is too high @@8
            hi = mid - 1; @@9
        else                           // mid is too low @@10
            lo = mid + 1; @@11
    }
    return -1;
}`,
    rust: `// guess(num) is provided by LeetCode as an unsafe fn: -1 (too high), 1 (too low) or 0.
impl Solution {
    #[allow(non_snake_case)]
    unsafe fn guessNumber(n: i32) -> i32 { @@1
        let (mut lo, mut hi) = (1, n); @@2
        while lo <= hi { @@3
            let mid = lo + (hi - lo) / 2;  // avoids overflow of lo + hi @@4
            match guess(mid) { @@5
                0 => return mid, @@6,7
                r if r < 0 => hi = mid - 1, // mid is too high @@8,9
                _ => lo = mid + 1,         // mid is too low @@10,11
            }
        }
        -1
    }
}`,
    notes: {
      cpp: 'With n up to 2³¹ − 1, `(lo + hi) / 2` overflows `int`. `lo + (hi - lo) / 2` never does.',
      java: 'LeetCode\'s Java template makes `Solution` extend `GuessGame`, which is where `guess` comes from.',
      js: 'Numbers are doubles, so `lo + hi` can\'t overflow at this size, but `Math.floor` is needed for integer division.',
      rust: 'LeetCode declares this method `unsafe` with a camelCase name because `guess` is an FFI-style API. A `match` with a guard covers the three outcomes.',
    },
  },
  'successful-pairs-of-spells-and-potions': {
    cpp: `class Solution {
public:
    vector<int> successfulPairs(vector<int>& spells, vector<int>& potions, long long success) {
        sort(potions.begin(), potions.end()); @@2
        int m = potions.size(); @@3
        vector<int> out; @@4
        for (int s : spells) { @@5
            int lo = 0, hi = m;            // find the first potion with s * p >= success @@6
            while (lo < hi) { @@7
                int mid = (lo + hi) / 2; @@8
                if ((long long)s * potions[mid] >= success) @@9
                    hi = mid; @@10
                else @@11
                    lo = mid + 1; @@12
            }
            out.push_back(m - lo);         // everything from lo onward works @@13
        }
        return out; @@14
    }
};`,
    java: `class Solution {
    public int[] successfulPairs(int[] spells, int[] potions, long success) {
        Arrays.sort(potions); @@2
        int m = potions.length; @@3
        int[] out = new int[spells.length]; @@4
        for (int t = 0; t < spells.length; t++) { @@5
            long s = spells[t];
            int lo = 0, hi = m;            // find the first potion with s * p >= success @@6
            while (lo < hi) { @@7
                int mid = (lo + hi) >>> 1; @@8
                if (s * potions[mid] >= success) @@9
                    hi = mid; @@10
                else @@11
                    lo = mid + 1; @@12
            }
            out[t] = m - lo;               // everything from lo onward works @@13
        }
        return out; @@14
    }
}`,
    js: `function successfulPairs(spells, potions, success) {
    potions.sort((a, b) => a - b); @@2
    const m = potions.length; @@3
    const out = []; @@4
    for (const s of spells) { @@5
        let lo = 0, hi = m;            // find the first potion with s * p >= success @@6
        while (lo < hi) { @@7
            const mid = (lo + hi) >> 1; @@8
            if (s * potions[mid] >= success) @@9
                hi = mid; @@10
            else @@11
                lo = mid + 1; @@12
        }
        out.push(m - lo);              // everything from lo onward works @@13
    }
    return out; @@14
}`,
    rust: `impl Solution {
    pub fn successful_pairs(spells: Vec<i32>, mut potions: Vec<i32>, success: i64) -> Vec<i32> {
        potions.sort_unstable(); @@2
        let m = potions.len(); @@3
        spells.iter().map(|&s| { @@4,5
            let i = potions.partition_point(|&p| (s as i64) * (p as i64) < success); @@6,7,8,9,10,11,12
            (m - i) as i32                 // everything from i onward works @@13
        }).collect() @@14
    }
}`,
    notes: {
      cpp: '`std::lower_bound` with a comparator would also work. The hand-written loop shows the search. Cast to `long long` before multiplying.',
      java: '`>>> 1` is an unsigned shift that halves without overflow. Making `s` a `long` promotes the whole product.',
      js: 'Without a comparator, `sort()` compares numbers as strings, so [10, 9] stays in that order. Always pass `(a, b) => a - b`.',
      rust: '`partition_point(pred)` returns the first index where `pred` is false, which is exactly this lower-bound search in one call.',
    },
  },
  'find-peak-element': {
    cpp: `class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int lo = 0, hi = nums.size() - 1; @@2
        while (lo < hi) { @@3
            int mid = (lo + hi) / 2; @@4
            if (nums[mid] < nums[mid + 1]) // uphill to the right: a peak lies right @@5
                lo = mid + 1; @@6
            else                           // downhill: mid or something left is a peak @@7
                hi = mid; @@8
        }
        return lo; @@9
    }
};`,
    java: `class Solution {
    public int findPeakElement(int[] nums) {
        int lo = 0, hi = nums.length - 1; @@2
        while (lo < hi) { @@3
            int mid = (lo + hi) >>> 1; @@4
            if (nums[mid] < nums[mid + 1]) // uphill to the right: a peak lies right @@5
                lo = mid + 1; @@6
            else                           // downhill: mid or something left is a peak @@7
                hi = mid; @@8
        }
        return lo; @@9
    }
}`,
    js: `function findPeakElement(nums) {
    let lo = 0, hi = nums.length - 1; @@2
    while (lo < hi) { @@3
        const mid = (lo + hi) >> 1; @@4
        if (nums[mid] < nums[mid + 1]) // uphill to the right: a peak lies right @@5
            lo = mid + 1; @@6
        else                           // downhill: mid or something left is a peak @@7
            hi = mid; @@8
    }
    return lo; @@9
}`,
    rust: `impl Solution {
    pub fn find_peak_element(nums: Vec<i32>) -> i32 {
        let (mut lo, mut hi) = (0, nums.len() - 1); @@2
        while lo < hi { @@3
            let mid = (lo + hi) / 2; @@4
            if nums[mid] < nums[mid + 1] { // uphill to the right: a peak lies right @@5
                lo = mid + 1; @@6
            } else {                       // downhill: mid or something left is a peak @@7
                hi = mid; @@8
            }
        }
        lo as i32 @@9
    }
}`,
    notes: {
      cpp: 'Because `lo < hi`, mid < hi, so `mid + 1` is always a valid index.',
      java: '`(lo + hi) >>> 1` is the overflow-safe midpoint idiom from `Arrays.binarySearch`.',
      js: '`>> 1` floors for non-negative ints. It works for indices but only below 2³¹.',
      rust: 'usize indices are safe here because hi = mid never goes below lo, so nothing underflows.',
    },
  },
}
