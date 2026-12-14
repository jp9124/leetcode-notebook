import type { ImplTable } from '../lang'

export const GREEDY_BT: ImplTable = {
  'gas-station': {
    cpp: `class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        if (reduce(gas.begin(), gas.end()) < reduce(cost.begin(), cost.end())) @@2
            return -1; @@3
        int tank = 0, start = 0; @@4
        for (int i = 0; i < (int)gas.size(); i++) { @@5
            tank += gas[i] - cost[i]; @@6
            if (tank < 0) {                     // can't get past i from start @@7
                start = i + 1; @@8
                tank = 0; @@8
            }
        }
        return start; @@9
    }
};`,
    java: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        if (Arrays.stream(gas).sum() < Arrays.stream(cost).sum()) @@2
            return -1; @@3
        int tank = 0, start = 0; @@4
        for (int i = 0; i < gas.length; i++) { @@5
            tank += gas[i] - cost[i]; @@6
            if (tank < 0) {                     // can't get past i from start @@7
                start = i + 1; @@8
                tank = 0; @@8
            }
        }
        return start; @@9
    }
}`,
    js: `function canCompleteCircuit(gas, cost) {
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    if (sum(gas) < sum(cost)) @@2
        return -1; @@3
    let tank = 0, start = 0; @@4
    for (let i = 0; i < gas.length; i++) { @@5
        tank += gas[i] - cost[i]; @@6
        if (tank < 0) {                     // can't get past i from start @@7
            start = i + 1; @@8
            tank = 0; @@8
        }
    }
    return start; @@9
}`,
    rust: `impl Solution {
    pub fn can_complete_circuit(gas: Vec<i32>, cost: Vec<i32>) -> i32 {
        if gas.iter().sum::<i32>() < cost.iter().sum::<i32>() { @@2
            return -1; @@3
        }
        let (mut tank, mut start) = (0, 0); @@4
        for i in 0..gas.len() { @@5
            tank += gas[i] - cost[i]; @@6
            if tank < 0 {                       // can't get past i from start @@7
                start = i + 1; @@8
                tank = 0; @@8
            }
        }
        start as i32 @@9
    }
}`,
    notes: {
      cpp: '`std::reduce` (from <numeric>) sums a range. `accumulate(b, e, 0)` does the same thing.',
      java: '`Arrays.stream(int[]).sum()` is the one-line sum.',
      js: 'Arrays have no `sum`. `reduce((x, y) => x + y, 0)` fills in, and the `0` start value makes an empty array safe.',
      rust: '`iter().sum::<i32>()` needs the turbofish so the compiler knows the result type.',
    },
  },
  'hand-of-straights': {
    cpp: `class Solution {
public:
    bool isNStraightHand(vector<int>& hand, int groupSize) {
        if (hand.size() % groupSize) @@4
            return false; @@5
        map<int, int> count;                    // ordered: iterates keys smallest first @@6
        for (int x : hand) count[x]++; @@6
        for (auto& [x, n0] : count) { @@7
            int n = n0; @@8
            if (n) {                            // x must start n groups @@9
                for (int v = x; v < x + groupSize; v++) { @@10
                    auto it = count.find(v); @@11
                    if (it == count.end() || it->second < n) @@11
                        return false; @@12
                    it->second -= n; @@13
                }
            }
        }
        return true; @@14
    }
};`,
    java: `class Solution {
    public boolean isNStraightHand(int[] hand, int groupSize) {
        if (hand.length % groupSize != 0) @@4
            return false; @@5
        TreeMap<Integer, Integer> count = new TreeMap<>();   // sorted keys @@6
        for (int x : hand) count.merge(x, 1, Integer::sum); @@6
        for (int x : count.keySet()) { @@7
            int n = count.get(x); @@8
            if (n > 0) {                        // x must start n groups @@9
                for (int v = x; v < x + groupSize; v++) { @@10
                    if (count.getOrDefault(v, 0) < n) @@11
                        return false; @@12
                    count.put(v, count.get(v) - n); @@13
                }
            }
        }
        return true; @@14
    }
}`,
    js: `function isNStraightHand(hand, groupSize) {
    if (hand.length % groupSize) @@4
        return false; @@5
    const count = new Map(); @@6
    for (const x of hand) count.set(x, (count.get(x) ?? 0) + 1); @@6
    for (const x of [...count.keys()].sort((a, b) => a - b)) { @@7
        const n = count.get(x); @@8
        if (n) {                            // x must start n groups @@9
            for (let v = x; v < x + groupSize; v++) { @@10
                if ((count.get(v) ?? 0) < n) @@11
                    return false; @@12
                count.set(v, count.get(v) - n); @@13
            }
        }
    }
    return true; @@14
}`,
    rust: `use std::collections::BTreeMap;

impl Solution {
    pub fn is_n_straight_hand(hand: Vec<i32>, group_size: i32) -> bool {
        if hand.len() % group_size as usize != 0 { @@4
            return false; @@5
        }
        let mut count = BTreeMap::new();        // sorted keys @@6
        for &x in &hand { @@6
            *count.entry(x).or_insert(0) += 1; @@6
        }
        let keys: Vec<i32> = count.keys().copied().collect(); @@7
        for x in keys { @@7
            let n = count[&x]; @@8
            if n > 0 {                          // x must start n groups @@9
                for v in x..x + group_size { @@10
                    match count.get_mut(&v) { @@11
                        Some(c) if *c >= n => *c -= n, @@13
                        _ => return false, @@12
                    }
                }
            }
        }
        true @@14
    }
}`,
    notes: {
      cpp: '`std::map` keeps its keys sorted, so it acts as both `Counter` and `sorted(count)`. Changing values while iterating is fine, because only the values change, never the keys.',
      java: '`TreeMap` iterates in key order. `merge(x, 1, Integer::sum)` is the counting idiom.',
      js: '`Map` keeps insertion order, not sorted order, so sort the keys with a numeric comparator.',
      rust: 'Copy the keys out first: you can\'t mutate a `BTreeMap` while iterating over it. A `match` with a guard checks and decrements in one place.',
    },
  },
  'jump-game-ii': {
    cpp: `class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, end = 0, far = 0; @@2
        for (int i = 0; i + 1 < (int)nums.size(); i++) { @@3
            far = max(far, i + nums[i]);        // farthest reachable with one more jump @@4
            if (i == end) {                     // the current jump's range is used up @@5
                jumps++; @@6
                end = far; @@7
            }
        }
        return jumps; @@8
    }
};`,
    java: `class Solution {
    public int jump(int[] nums) {
        int jumps = 0, end = 0, far = 0; @@2
        for (int i = 0; i < nums.length - 1; i++) { @@3
            far = Math.max(far, i + nums[i]);   // farthest reachable with one more jump @@4
            if (i == end) {                     // the current jump's range is used up @@5
                jumps++; @@6
                end = far; @@7
            }
        }
        return jumps; @@8
    }
}`,
    js: `function jump(nums) {
    let jumps = 0, end = 0, far = 0; @@2
    for (let i = 0; i < nums.length - 1; i++) { @@3
        far = Math.max(far, i + nums[i]);   // farthest reachable with one more jump @@4
        if (i === end) {                    // the current jump's range is used up @@5
            jumps++; @@6
            end = far; @@7
        }
    }
    return jumps; @@8
}`,
    rust: `impl Solution {
    pub fn jump(nums: Vec<i32>) -> i32 {
        let (mut jumps, mut end, mut far) = (0, 0, 0); @@2
        for i in 0..nums.len() - 1 { @@3
            far = far.max(i + nums[i] as usize); // farthest reachable with one more jump @@4
            if i == end {                       // the current jump's range is used up @@5
                jumps += 1; @@6
                end = far; @@7
            }
        }
        jumps @@8
    }
}`,
    notes: { cpp: 'Write the bound as `i + 1 < size()`. With `i < size() - 1`, an empty vector would underflow, because `size()` is unsigned.' },
  },
  'merge-triplets-to-form-target-triplet': {
    cpp: `class Solution {
public:
    bool mergeTriplets(vector<vector<int>>& triplets, vector<int>& target) {
        bitset<3> good; @@2
        for (auto& t : triplets) { @@3
            if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {   // safe to merge @@4
                for (int i = 0; i < 3; i++) @@5
                    if (t[i] == target[i]) @@6
                        good.set(i); @@7
            }
        }
        return good.all(); @@8
    }
};`,
    java: `class Solution {
    public boolean mergeTriplets(int[][] triplets, int[] target) {
        Set<Integer> good = new HashSet<>(); @@2
        for (int[] t : triplets) { @@3
            if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {   // safe to merge @@4
                for (int i = 0; i < 3; i++) @@5
                    if (t[i] == target[i]) @@6
                        good.add(i); @@7
            }
        }
        return good.size() == 3; @@8
    }
}`,
    js: `function mergeTriplets(triplets, target) {
    const good = new Set(); @@2
    for (const t of triplets) { @@3
        if (t.every((v, i) => v <= target[i])) {   // safe to merge @@4
            for (let i = 0; i < 3; i++) @@5
                if (t[i] === target[i]) @@6
                    good.add(i); @@7
        }
    }
    return good.size === 3; @@8
}`,
    rust: `impl Solution {
    pub fn merge_triplets(triplets: Vec<Vec<i32>>, target: Vec<i32>) -> bool {
        let mut good = [false; 3]; @@2
        for t in &triplets { @@3
            if t.iter().zip(&target).all(|(a, b)| a <= b) {   // safe to merge @@4
                for i in 0..3 { @@5
                    if t[i] == target[i] { @@6
                        good[i] = true; @@7
                    }
                }
            }
        }
        good.iter().all(|&g| g) @@8
    }
}`,
    notes: {
      cpp: 'A `bitset<3>` is a tiny fixed set of flags. `all()` checks that all three are set.',
      js: '`Array.prototype.every` is Python\'s `all(...)`.',
      rust: '`zip` pairs each value with its target, and `all` short-circuits, like Python\'s generator version.',
    },
  },
  'partition-labels': {
    cpp: `class Solution {
public:
    vector<int> partitionLabels(string s) {
        int last[26]; @@2
        for (int i = 0; i < (int)s.size(); i++) @@2
            last[s[i] - 'a'] = i; @@2
        vector<int> sizes; @@3
        int start = 0, end = 0; @@3
        for (int i = 0; i < (int)s.size(); i++) { @@4
            end = max(end, last[s[i] - 'a']);   // this part must reach s[i]'s last spot @@5
            if (i == end) { @@6
                sizes.push_back(end - start + 1); @@7
                start = i + 1; @@8
            }
        }
        return sizes; @@9
    }
};`,
    java: `class Solution {
    public List<Integer> partitionLabels(String s) {
        int[] last = new int[26]; @@2
        for (int i = 0; i < s.length(); i++) @@2
            last[s.charAt(i) - 'a'] = i; @@2
        List<Integer> sizes = new ArrayList<>(); @@3
        int start = 0, end = 0; @@3
        for (int i = 0; i < s.length(); i++) { @@4
            end = Math.max(end, last[s.charAt(i) - 'a']);   // must reach this char's last spot @@5
            if (i == end) { @@6
                sizes.add(end - start + 1); @@7
                start = i + 1; @@8
            }
        }
        return sizes; @@9
    }
}`,
    js: `function partitionLabels(s) {
    const last = new Map(); @@2
    for (let i = 0; i < s.length; i++) last.set(s[i], i); @@2
    const sizes = []; let start = 0, end = 0; @@3
    for (let i = 0; i < s.length; i++) { @@4
        end = Math.max(end, last.get(s[i])); // this part must reach s[i]'s last spot @@5
        if (i === end) { @@6
            sizes.push(end - start + 1); @@7
            start = i + 1; @@8
        }
    }
    return sizes; @@9
}`,
    rust: `impl Solution {
    pub fn partition_labels(s: String) -> Vec<i32> {
        let b = s.as_bytes();
        let mut last = [0usize; 26]; @@2
        for (i, &c) in b.iter().enumerate() { @@2
            last[(c - b'a') as usize] = i; @@2
        }
        let (mut sizes, mut start, mut end) = (vec![], 0, 0); @@3
        for (i, &c) in b.iter().enumerate() { @@4
            end = end.max(last[(c - b'a') as usize]); // must reach c's last spot @@5
            if i == end { @@6
                sizes.push((end - start + 1) as i32); @@7
                start = i + 1; @@8
            }
        }
        sizes @@9
    }
}`,
    notes: {
      cpp: 'With only lowercase letters, a fixed `int[26]` indexed by `c - \'a\'` replaces the dict.',
      rust: 'Work on `as_bytes()`: indexing a `String` by position isn\'t allowed, but a byte slice is.',
    },
  },
  'valid-parenthesis-string': {
    cpp: `class Solution {
public:
    bool checkValidString(string s) {
        int lo = 0, hi = 0;                     // range of possible open counts @@2
        for (char ch : s) { @@3
            if (ch == '(') { lo++; hi++; } @@4,5
            else if (ch == ')') { lo--; hi--; } @@6,7
            else { lo--; hi++; }                // '*' could be ')', '' or '(' @@8,9
            if (hi < 0) @@10
                return false;                   // too many ')' whatever the stars are @@11
            lo = max(lo, 0); @@12
        }
        return lo == 0; @@13
    }
};`,
    java: `class Solution {
    public boolean checkValidString(String s) {
        int lo = 0, hi = 0;                     // range of possible open counts @@2
        for (char ch : s.toCharArray()) { @@3
            if (ch == '(') { lo++; hi++; } @@4,5
            else if (ch == ')') { lo--; hi--; } @@6,7
            else { lo--; hi++; }                // '*' could be ')', '' or '(' @@8,9
            if (hi < 0) @@10
                return false;                   // too many ')' whatever the stars are @@11
            lo = Math.max(lo, 0); @@12
        }
        return lo == 0; @@13
    }
}`,
    js: `function checkValidString(s) {
    let lo = 0, hi = 0;                     // range of possible open counts @@2
    for (const ch of s) { @@3
        if (ch === '(') { lo++; hi++; } @@4,5
        else if (ch === ')') { lo--; hi--; } @@6,7
        else { lo--; hi++; }                // '*' could be ')', '' or '(' @@8,9
        if (hi < 0) @@10
            return false;                   // too many ')' whatever the stars are @@11
        lo = Math.max(lo, 0); @@12
    }
    return lo === 0; @@13
}`,
    rust: `impl Solution {
    pub fn check_valid_string(s: String) -> bool {
        let (mut lo, mut hi) = (0i32, 0i32);    // range of possible open counts @@2
        for ch in s.chars() { @@3
            match ch { @@4,6,8
                '(' => { lo += 1; hi += 1; } @@5
                ')' => { lo -= 1; hi -= 1; } @@7
                _ => { lo -= 1; hi += 1; }      // '*' could be ')', '' or '(' @@9
            }
            if hi < 0 { @@10
                return false;                   // too many ')' whatever the stars are @@11
            }
            lo = lo.max(0); @@12
        }
        lo == 0 @@13
    }
}`,
  },
  'subsets': {
    cpp: `class Solution {
    vector<vector<int>> res; @@2
    vector<int> path; @@2
    void bt(vector<int>& nums, int i) { @@3
        if (i == (int)nums.size()) { @@4
            res.push_back(path);                // copies the vector @@5
            return; @@6
        }
        path.push_back(nums[i]);                // include nums[i] @@7
        bt(nums, i + 1); @@8
        path.pop_back();                        // exclude nums[i] @@9
        bt(nums, i + 1); @@10
    }
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        bt(nums, 0); @@11
        return res; @@12
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@2
    private final List<Integer> path = new ArrayList<>(); @@2

    public List<List<Integer>> subsets(int[] nums) {
        bt(nums, 0); @@11
        return res; @@12
    }

    private void bt(int[] nums, int i) { @@3
        if (i == nums.length) { @@4
            res.add(new ArrayList<>(path));     // snapshot, not the live list @@5
            return; @@6
        }
        path.add(nums[i]);                      // include nums[i] @@7
        bt(nums, i + 1); @@8
        path.remove(path.size() - 1);           // exclude nums[i] @@9
        bt(nums, i + 1); @@10
    }
}`,
    js: `function subsets(nums) {
    const res = [], path = []; @@2
    const bt = (i) => { @@3
        if (i === nums.length) { @@4
            res.push([...path]); @@5
            return; @@6
        }
        path.push(nums[i]);                 // include nums[i] @@7
        bt(i + 1); @@8
        path.pop();                         // exclude nums[i] @@9
        bt(i + 1); @@10
    };
    bt(0); @@11
    return res; @@12
}`,
    rust: `impl Solution {
    pub fn subsets(nums: Vec<i32>) -> Vec<Vec<i32>> {
        fn bt(nums: &[i32], i: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@3
            if i == nums.len() { @@4
                res.push(path.clone()); @@5
                return; @@6
            }
            path.push(nums[i]);                 // include nums[i] @@7
            bt(nums, i + 1, path, res); @@8
            path.pop();                         // exclude nums[i] @@9
            bt(nums, i + 1, path, res); @@10
        }
        let (mut res, mut path) = (vec![], vec![]); @@2
        bt(&nums, 0, &mut path, &mut res); @@11
        res @@12
    }
}`,
    notes: {
      cpp: '`res.push_back(path)` copies the vector by value, so no explicit `path[:]` is needed.',
      java: 'Add `new ArrayList<>(path)`, a copy. Adding `path` itself would store the same list that later gets emptied.',
      js: '`[...path]` is the snapshot copy, Python\'s `path[:]`.',
      rust: 'Nested `fn`s can\'t capture variables, so `path` and `res` are passed in as `&mut`. `path.clone()` is the snapshot.',
    },
  },
  'subsets-ii': {
    cpp: `class Solution {
    vector<vector<int>> res; @@3
    vector<int> path; @@3
    void bt(vector<int>& nums, int start) { @@4
        res.push_back(path);                    // every node is a subset @@5
        for (int i = start; i < (int)nums.size(); i++) { @@6
            if (i > start && nums[i] == nums[i - 1]) @@7
                continue;                       // same value at this depth: skip @@8
            path.push_back(nums[i]); @@9
            bt(nums, i + 1); @@10
            path.pop_back(); @@11
        }
    }
public:
    vector<vector<int>> subsetsWithDup(vector<int>& nums) {
        sort(nums.begin(), nums.end()); @@2
        bt(nums, 0); @@12
        return res; @@13
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@3
    private final List<Integer> path = new ArrayList<>(); @@3

    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums); @@2
        bt(nums, 0); @@12
        return res; @@13
    }

    private void bt(int[] nums, int start) { @@4
        res.add(new ArrayList<>(path));         // every node is a subset @@5
        for (int i = start; i < nums.length; i++) { @@6
            if (i > start && nums[i] == nums[i - 1]) @@7
                continue;                       // same value at this depth: skip @@8
            path.add(nums[i]); @@9
            bt(nums, i + 1); @@10
            path.remove(path.size() - 1); @@11
        }
    }
}`,
    js: `function subsetsWithDup(nums) {
    nums.sort((a, b) => a - b); @@2
    const res = [], path = []; @@3
    const bt = (start) => { @@4
        res.push([...path]);                // every node is a subset @@5
        for (let i = start; i < nums.length; i++) { @@6
            if (i > start && nums[i] === nums[i - 1]) @@7
                continue;                   // same value at this depth: skip @@8
            path.push(nums[i]); @@9
            bt(i + 1); @@10
            path.pop(); @@11
        }
    };
    bt(0); @@12
    return res; @@13
}`,
    rust: `impl Solution {
    pub fn subsets_with_dup(mut nums: Vec<i32>) -> Vec<Vec<i32>> {
        nums.sort_unstable(); @@2
        fn bt(nums: &[i32], start: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@4
            res.push(path.clone());             // every node is a subset @@5
            for i in start..nums.len() { @@6
                if i > start && nums[i] == nums[i - 1] { @@7
                    continue;                   // same value at this depth: skip @@8
                }
                path.push(nums[i]); @@9
                bt(nums, i + 1, path, res); @@10
                path.pop(); @@11
            }
        }
        let (mut res, mut path) = (vec![], vec![]); @@3
        bt(&nums, 0, &mut path, &mut res); @@12
        res @@13
    }
}`,
    notes: { js: 'Sort numbers with `(a, b) => a - b`. The default sort compares them as strings, so 10 would come before 9.' },
  },
  'combination-sum': {
    cpp: `class Solution {
    vector<vector<int>> res; @@2
    vector<int> path; @@2
    void bt(vector<int>& cand, int start, int remaining) { @@3
        if (remaining == 0) { @@4
            res.push_back(path); @@5
            return; @@6
        }
        for (int i = start; i < (int)cand.size(); i++) { @@7
            int c = cand[i]; @@8
            if (c > remaining) @@9
                continue; @@10
            path.push_back(c); @@11
            bt(cand, i, remaining - c);         // i, not i + 1: c may be reused @@12
            path.pop_back(); @@13
        }
    }
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        bt(candidates, 0, target); @@14
        return res; @@15
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@2
    private final List<Integer> path = new ArrayList<>(); @@2

    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        bt(candidates, 0, target); @@14
        return res; @@15
    }

    private void bt(int[] cand, int start, int remaining) { @@3
        if (remaining == 0) { @@4
            res.add(new ArrayList<>(path)); @@5
            return; @@6
        }
        for (int i = start; i < cand.length; i++) { @@7
            int c = cand[i]; @@8
            if (c > remaining) @@9
                continue; @@10
            path.add(c); @@11
            bt(cand, i, remaining - c);         // i, not i + 1: c may be reused @@12
            path.remove(path.size() - 1); @@13
        }
    }
}`,
    js: `function combinationSum(candidates, target) {
    const res = [], path = []; @@2
    const bt = (start, remaining) => { @@3
        if (remaining === 0) { @@4
            res.push([...path]); @@5
            return; @@6
        }
        for (let i = start; i < candidates.length; i++) { @@7
            const c = candidates[i]; @@8
            if (c > remaining) @@9
                continue; @@10
            path.push(c); @@11
            bt(i, remaining - c);           // i, not i + 1: c may be reused @@12
            path.pop(); @@13
        }
    };
    bt(0, target); @@14
    return res; @@15
}`,
    rust: `impl Solution {
    pub fn combination_sum(candidates: Vec<i32>, target: i32) -> Vec<Vec<i32>> {
        fn bt(cand: &[i32], start: usize, remaining: i32, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@3
            if remaining == 0 { @@4
                res.push(path.clone()); @@5
                return; @@6
            }
            for i in start..cand.len() { @@7
                let c = cand[i]; @@8
                if c > remaining { @@9
                    continue; @@10
                }
                path.push(c); @@11
                bt(cand, i, remaining - c, path, res); // i, not i + 1: c may be reused @@12
                path.pop(); @@13
            }
        }
        let (mut res, mut path) = (vec![], vec![]); @@2
        bt(&candidates, 0, target, &mut path, &mut res); @@14
        res @@15
    }
}`,
  },
  'combination-sum-ii': {
    cpp: `class Solution {
    vector<vector<int>> res; @@3
    vector<int> path; @@3
    void bt(vector<int>& cand, int start, int remaining) { @@4
        if (remaining == 0) { @@5
            res.push_back(path); @@6
            return; @@7
        }
        for (int i = start; i < (int)cand.size(); i++) { @@8
            if (i > start && cand[i] == cand[i - 1]) @@9
                continue;                       // skip duplicate choices at this depth @@10
            if (cand[i] > remaining) @@11
                break;                          // sorted: nothing later fits either @@12
            path.push_back(cand[i]); @@13
            bt(cand, i + 1, remaining - cand[i]); @@14
            path.pop_back(); @@15
        }
    }
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end()); @@2
        bt(candidates, 0, target); @@16
        return res; @@17
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@3
    private final List<Integer> path = new ArrayList<>(); @@3

    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates); @@2
        bt(candidates, 0, target); @@16
        return res; @@17
    }

    private void bt(int[] cand, int start, int remaining) { @@4
        if (remaining == 0) { @@5
            res.add(new ArrayList<>(path)); @@6
            return; @@7
        }
        for (int i = start; i < cand.length; i++) { @@8
            if (i > start && cand[i] == cand[i - 1]) @@9
                continue;                       // skip duplicate choices at this depth @@10
            if (cand[i] > remaining) @@11
                break;                          // sorted: nothing later fits either @@12
            path.add(cand[i]); @@13
            bt(cand, i + 1, remaining - cand[i]); @@14
            path.remove(path.size() - 1); @@15
        }
    }
}`,
    js: `function combinationSum2(candidates, target) {
    candidates.sort((a, b) => a - b); @@2
    const res = [], path = []; @@3
    const bt = (start, remaining) => { @@4
        if (remaining === 0) { @@5
            res.push([...path]); @@6
            return; @@7
        }
        for (let i = start; i < candidates.length; i++) { @@8
            if (i > start && candidates[i] === candidates[i - 1]) @@9
                continue;                   // skip duplicate choices at this depth @@10
            if (candidates[i] > remaining) @@11
                break;                      // sorted: nothing later fits either @@12
            path.push(candidates[i]); @@13
            bt(i + 1, remaining - candidates[i]); @@14
            path.pop(); @@15
        }
    };
    bt(0, target); @@16
    return res; @@17
}`,
    rust: `impl Solution {
    pub fn combination_sum2(mut candidates: Vec<i32>, target: i32) -> Vec<Vec<i32>> {
        candidates.sort_unstable(); @@2
        fn bt(cand: &[i32], start: usize, remaining: i32, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@4
            if remaining == 0 { @@5
                res.push(path.clone()); @@6
                return; @@7
            }
            for i in start..cand.len() { @@8
                if i > start && cand[i] == cand[i - 1] { @@9
                    continue;                   // skip duplicate choices at this depth @@10
                }
                if cand[i] > remaining { @@11
                    break;                      // sorted: nothing later fits either @@12
                }
                path.push(cand[i]); @@13
                bt(cand, i + 1, remaining - cand[i], path, res); @@14
                path.pop(); @@15
            }
        }
        let (mut res, mut path) = (vec![], vec![]); @@3
        bt(&candidates, 0, target, &mut path, &mut res); @@16
        res @@17
    }
}`,
  },
  'permutations': {
    cpp: `class Solution {
    vector<vector<int>> res; @@2
    vector<int> path; @@2
    vector<bool> used; @@2
    void bt(vector<int>& nums) { @@3
        if (path.size() == nums.size()) { @@4
            res.push_back(path); @@5
            return; @@6
        }
        for (size_t i = 0; i < nums.size(); i++) { @@7
            if (used[i]) @@8
                continue; @@9
            used[i] = true; @@10
            path.push_back(nums[i]); @@11
            bt(nums); @@12
            path.pop_back(); @@13
            used[i] = false; @@14
        }
    }
public:
    vector<vector<int>> permute(vector<int>& nums) {
        used.assign(nums.size(), false); @@2
        bt(nums); @@15
        return res; @@16
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@2
    private final List<Integer> path = new ArrayList<>(); @@2
    private boolean[] used;

    public List<List<Integer>> permute(int[] nums) {
        used = new boolean[nums.length]; @@2
        bt(nums); @@15
        return res; @@16
    }

    private void bt(int[] nums) { @@3
        if (path.size() == nums.length) { @@4
            res.add(new ArrayList<>(path)); @@5
            return; @@6
        }
        for (int i = 0; i < nums.length; i++) { @@7
            if (used[i]) @@8
                continue; @@9
            used[i] = true; @@10
            path.add(nums[i]); @@11
            bt(nums); @@12
            path.remove(path.size() - 1); @@13
            used[i] = false; @@14
        }
    }
}`,
    js: `function permute(nums) {
    const res = [], path = [], used = new Array(nums.length).fill(false); @@2
    const bt = () => { @@3
        if (path.length === nums.length) { @@4
            res.push([...path]); @@5
            return; @@6
        }
        nums.forEach((x, i) => { @@7
            if (used[i]) @@8
                return;                     // 'continue' inside forEach @@9
            used[i] = true; @@10
            path.push(x); @@11
            bt(); @@12
            path.pop(); @@13
            used[i] = false; @@14
        });
    };
    bt(); @@15
    return res; @@16
}`,
    rust: `impl Solution {
    pub fn permute(nums: Vec<i32>) -> Vec<Vec<i32>> {
        fn bt(nums: &[i32], used: &mut Vec<bool>, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@3
            if path.len() == nums.len() { @@4
                res.push(path.clone()); @@5
                return; @@6
            }
            for (i, &x) in nums.iter().enumerate() { @@7
                if used[i] { @@8
                    continue; @@9
                }
                used[i] = true; @@10
                path.push(x); @@11
                bt(nums, used, path, res); @@12
                path.pop(); @@13
                used[i] = false; @@14
            }
        }
        let (mut res, mut path, mut used) = (vec![], vec![], vec![false; nums.len()]); @@2
        bt(&nums, &mut used, &mut path, &mut res); @@15
        res @@16
    }
}`,
    notes: {
      cpp: 'C++ also has `std::next_permutation`: sort the vector, then loop `do { res.push_back(nums); } while (next_permutation(...))` to get every ordering.',
      js: 'Inside a `forEach` callback, `return` skips to the next element, like `continue`. A plain `for` loop works just as well.',
    },
  },
  'palindrome-partitioning': {
    cpp: `class Solution {
    vector<vector<string>> res; @@2
    vector<string> path; @@2
    void bt(const string& s, int start) { @@3
        if (start == (int)s.size()) { @@4
            res.push_back(path); @@5
            return; @@6
        }
        for (int end = start + 1; end <= (int)s.size(); end++) { @@7
            string piece = s.substr(start, end - start); @@8
            if (equal(piece.begin(), piece.end(), piece.rbegin())) {   // only cut off palindromes @@9
                path.push_back(piece); @@10
                bt(s, end); @@11
                path.pop_back(); @@12
            }
        }
    }
public:
    vector<vector<string>> partition(string s) {
        bt(s, 0); @@13
        return res; @@14
    }
};`,
    java: `class Solution {
    private final List<List<String>> res = new ArrayList<>(); @@2
    private final List<String> path = new ArrayList<>(); @@2

    public List<List<String>> partition(String s) {
        bt(s, 0); @@13
        return res; @@14
    }

    private void bt(String s, int start) { @@3
        if (start == s.length()) { @@4
            res.add(new ArrayList<>(path)); @@5
            return; @@6
        }
        for (int end = start + 1; end <= s.length(); end++) { @@7
            String piece = s.substring(start, end); @@8
            if (new StringBuilder(piece).reverse().toString().equals(piece)) {   // only palindromes @@9
                path.add(piece); @@10
                bt(s, end); @@11
                path.remove(path.size() - 1); @@12
            }
        }
    }
}`,
    js: `function partition(s) {
    const res = [], path = []; @@2
    const bt = (start) => { @@3
        if (start === s.length) { @@4
            res.push([...path]); @@5
            return; @@6
        }
        for (let end = start + 1; end <= s.length; end++) { @@7
            const piece = s.slice(start, end); @@8
            if (piece === [...piece].reverse().join('')) {   // only cut off palindromes @@9
                path.push(piece); @@10
                bt(end); @@11
                path.pop(); @@12
            }
        }
    };
    bt(0); @@13
    return res; @@14
}`,
    rust: `impl Solution {
    pub fn partition(s: String) -> Vec<Vec<String>> {
        fn bt(s: &str, start: usize, path: &mut Vec<String>, res: &mut Vec<Vec<String>>) { @@3
            if start == s.len() { @@4
                res.push(path.clone()); @@5
                return; @@6
            }
            for end in start + 1..=s.len() { @@7
                let piece = &s[start..end]; @@8
                if piece.bytes().eq(piece.bytes().rev()) {   // only cut off palindromes @@9
                    path.push(piece.to_string()); @@10
                    bt(s, end, path, res); @@11
                    path.pop(); @@12
                }
            }
        }
        let (mut res, mut path) = (vec![], vec![]); @@2
        bt(&s, 0, &mut path, &mut res); @@13
        res @@14
    }
}`,
    notes: {
      cpp: '`std::equal(b, e, rbegin)` compares the string with its reverse without building a reversed copy.',
      java: '`StringBuilder.reverse()` is the standard way to reverse a string. Compare with `equals`, never `==`.',
      js: 'Strings have no `reverse`. Spread into an array, reverse, then `join(\'\')`.',
      rust: '`&s[start..end]` slices by byte, which is fine for ASCII. `Iterator::eq` compares the bytes with their reverse lazily.',
    },
  },
  'letter-combinations-of-a-phone-number': {
    cpp: `class Solution {
    const vector<string> phone{"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}; @@4,5
    vector<string> res; @@6
    void bt(const string& digits, int i, string& cur) { @@7
        if (i == (int)digits.size()) { @@8
            res.push_back(cur); @@9
            return; @@10
        }
        for (char ch : phone[digits[i] - '0']) { @@11
            cur.push_back(ch); @@12
            bt(digits, i + 1, cur); @@12
            cur.pop_back(); @@12
        }
    }
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) @@2
            return {}; @@3
        string cur; @@13
        bt(digits, 0, cur); @@13
        return res; @@14
    }
};`,
    java: `class Solution {
    private static final String[] PHONE = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}; @@4,5
    private final List<String> res = new ArrayList<>(); @@6

    public List<String> letterCombinations(String digits) {
        if (digits.isEmpty()) @@2
            return res; @@3
        bt(digits, 0, new StringBuilder()); @@13
        return res; @@14
    }

    private void bt(String digits, int i, StringBuilder cur) { @@7
        if (i == digits.length()) { @@8
            res.add(cur.toString()); @@9
            return; @@10
        }
        for (char ch : PHONE[digits.charAt(i) - '0'].toCharArray()) { @@11
            cur.append(ch); @@12
            bt(digits, i + 1, cur); @@12
            cur.deleteCharAt(cur.length() - 1); @@12
        }
    }
}`,
    js: `function letterCombinations(digits) {
    if (!digits) @@2
        return []; @@3
    const phone = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', @@4
                    6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' }; @@5
    const res = []; @@6
    const bt = (i, cur) => { @@7
        if (i === digits.length) { @@8
            res.push(cur); @@9
            return; @@10
        }
        for (const ch of phone[digits[i]]) @@11
            bt(i + 1, cur + ch); @@12
    };
    bt(0, ''); @@13
    return res; @@14
}`,
    rust: `impl Solution {
    pub fn letter_combinations(digits: String) -> Vec<String> {
        if digits.is_empty() { @@2
            return vec![]; @@3
        }
        const PHONE: [&str; 10] = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]; @@4,5
        fn bt(d: &[u8], i: usize, cur: &mut String, res: &mut Vec<String>) { @@7
            if i == d.len() { @@8
                res.push(cur.clone()); @@9
                return; @@10
            }
            for ch in PHONE[(d[i] - b'0') as usize].chars() { @@11
                cur.push(ch); @@12
                bt(d, i + 1, cur, res); @@12
                cur.pop(); @@12
            }
        }
        let mut res = vec![]; @@6
        bt(digits.as_bytes(), 0, &mut String::new(), &mut res); @@13
        res @@14
    }
}`,
    notes: {
      cpp: 'An array indexed by `digit - \'0\'` replaces the dict. Building `cur` in place with push/pop avoids allocating a new string at every step.',
      java: 'One shared `StringBuilder` (append, then `deleteCharAt`) beats `cur + ch`, which allocates a new String each time.',
      rust: 'A nested `fn` can use a `const` from the enclosing scope, because items, unlike local variables, are visible there.',
    },
  },
  'n-queens': {
    cpp: `class Solution {
    vector<vector<string>> res; @@2
    vector<string> board; @@2
    vector<bool> cols, diag, anti; @@3
    int n;
    void bt(int r) { @@4
        if (r == n) { @@5
            res.push_back(board);               // rows are already strings @@6
            return; @@7
        }
        for (int c = 0; c < n; c++) { @@8
            if (cols[c] || diag[r - c + n - 1] || anti[r + c]) @@9
                continue;                       // attacked @@10
            cols[c] = diag[r - c + n - 1] = anti[r + c] = true; @@11
            board[r][c] = 'Q'; @@12
            bt(r + 1); @@13
            board[r][c] = '.'; @@14
            cols[c] = diag[r - c + n - 1] = anti[r + c] = false; @@15
        }
    }
public:
    vector<vector<string>> solveNQueens(int n) {
        this->n = n;
        board.assign(n, string(n, '.')); @@2
        cols.assign(n, false); diag.assign(2 * n - 1, false); anti.assign(2 * n - 1, false); @@3
        bt(0); @@16
        return res; @@17
    }
};`,
    java: `class Solution {
    private final List<List<String>> res = new ArrayList<>(); @@2
    private char[][] board; @@2
    private final Set<Integer> cols = new HashSet<>(), diag = new HashSet<>(), anti = new HashSet<>(); @@3
    private int n;

    public List<List<String>> solveNQueens(int n) {
        this.n = n;
        board = new char[n][n]; @@2
        for (char[] row : board) Arrays.fill(row, '.'); @@2
        bt(0); @@16
        return res; @@17
    }

    private void bt(int r) { @@4
        if (r == n) { @@5
            List<String> snap = new ArrayList<>(); @@6
            for (char[] row : board) snap.add(new String(row)); @@6
            res.add(snap); @@6
            return; @@7
        }
        for (int c = 0; c < n; c++) { @@8
            if (cols.contains(c) || diag.contains(r - c) || anti.contains(r + c)) @@9
                continue;                       // attacked @@10
            cols.add(c); diag.add(r - c); anti.add(r + c); @@11
            board[r][c] = 'Q'; @@12
            bt(r + 1); @@13
            board[r][c] = '.'; @@14
            cols.remove(c); diag.remove(r - c); anti.remove(r + c); @@15
        }
    }
}`,
    js: `function solveNQueens(n) {
    const res = [], board = Array.from({ length: n }, () => new Array(n).fill('.')); @@2
    const cols = new Set(), diag = new Set(), anti = new Set(); @@3
    const bt = (r) => { @@4
        if (r === n) { @@5
            res.push(board.map((row) => row.join(''))); @@6
            return; @@7
        }
        for (let c = 0; c < n; c++) { @@8
            if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) @@9
                continue;                   // attacked @@10
            cols.add(c); diag.add(r - c); anti.add(r + c); @@11
            board[r][c] = 'Q'; @@12
            bt(r + 1); @@13
            board[r][c] = '.'; @@14
            cols.delete(c); diag.delete(r - c); anti.delete(r + c); @@15
        }
    };
    bt(0); @@16
    return res; @@17
}`,
    rust: `impl Solution {
    pub fn solve_n_queens(n: i32) -> Vec<Vec<String>> {
        struct St { n: usize, board: Vec<Vec<u8>>, cols: Vec<bool>, diag: Vec<bool>, anti: Vec<bool>, res: Vec<Vec<String>> }
        fn bt(st: &mut St, r: usize) { @@4
            if r == st.n { @@5
                let snap = st.board.iter().map(|row| String::from_utf8(row.clone()).unwrap()).collect(); @@6
                st.res.push(snap); @@6
                return; @@7
            }
            for c in 0..st.n { @@8
                let (d, a) = (r + st.n - 1 - c, r + c);   // shift r - c so it's never negative
                if st.cols[c] || st.diag[d] || st.anti[a] { @@9
                    continue;                   // attacked @@10
                }
                st.cols[c] = true; st.diag[d] = true; st.anti[a] = true; @@11
                st.board[r][c] = b'Q'; @@12
                bt(st, r + 1); @@13
                st.board[r][c] = b'.'; @@14
                st.cols[c] = false; st.diag[d] = false; st.anti[a] = false; @@15
            }
        }
        let n = n as usize;
        let mut st = St { n, board: vec![vec![b'.'; n]; n], cols: vec![false; n], @@2,3
                          diag: vec![false; 2 * n], anti: vec![false; 2 * n], res: vec![] }; @@3
        bt(&mut st, 0); @@16
        st.res @@17
    }
}`,
    notes: {
      cpp: 'Each board row is a `std::string`, which is mutable, so `board[r][c] = \'Q\'` works and the board copies straight into the result. Fixed-size `vector<bool>`s replace the sets, offsetting `r - c` by `n - 1` to keep the index non-negative.',
      java: '`char[][]` lets you assign cells. `new String(row)` takes a snapshot of a row.',
      js: 'The board is an array of char arrays. `row.join(\'\')` turns each row into a string for the answer.',
      rust: 'The shared state is bundled into one struct and passed as `&mut`, which avoids threading five arguments through every call.',
    },
  },
}
