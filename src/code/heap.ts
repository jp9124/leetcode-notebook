import type { ImplTable } from '../lang'

const JS_HEAP = '`Heap` is the small binary heap written out in full in Merge k Sorted Lists, and on the Heap concept page. JS has no built-in heap, so paste it above this solution on LeetCode.'

export const HEAP: ImplTable = {
  'kth-largest-element-in-an-array': {
    cpp: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> heap;   // min-heap of the k largest so far @@4
        for (int n : nums) { @@5
            heap.push(n); @@6
            if ((int)heap.size() > k) @@7
                heap.pop();                     // drop the smallest @@8
        }
        return heap.top(); @@9
    }
};`,
    java: `class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();   // min-heap of the k largest so far @@4
        for (int n : nums) { @@5
            heap.offer(n); @@6
            if (heap.size() > k) @@7
                heap.poll();                    // drop the smallest @@8
        }
        return heap.peek(); @@9
    }
}`,
    js: `function findKthLargest(nums, k) {
    const heap = new Heap((a, b) => a < b);  // min-heap of the k largest so far @@4
    for (const n of nums) { @@5
        heap.push(n); @@6
        if (heap.size > k) @@7
            heap.pop();                     // drop the smallest @@8
    }
    return heap.peek(); @@9
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_kth_largest(nums: Vec<i32>, k: i32) -> i32 {
        let mut heap = BinaryHeap::new();       // Reverse(..) turns it into a min-heap @@4
        for n in nums { @@5
            heap.push(Reverse(n)); @@6
            if heap.len() > k as usize { @@7
                heap.pop();                     // drop the smallest @@8
            }
        }
        heap.peek().unwrap().0 @@9
    }
}`,
    notes: {
      cpp: '`priority_queue` is a max-heap unless you pass `greater<int>`. For this exact problem, `nth_element(nums.begin(), nums.begin() + k - 1, nums.end(), greater<int>())` is average O(n).',
      java: '`PriorityQueue` is a min-heap by default. `offer`, `poll` and `peek` are the heap operations.',
      js: JS_HEAP,
      rust: '`BinaryHeap` is a max-heap, and `Reverse(x)` flips the ordering. `.0` unwraps the `Reverse` again. Alternative: `nums.select_nth_unstable(n - k)` is quickselect.',
    },
  },
  'last-stone-weight': {
    cpp: `class Solution {
public:
    int lastStoneWeight(vector<int>& stones) {
        priority_queue<int> heap(stones.begin(), stones.end());   // already a max-heap @@4,5
        while (heap.size() > 1) { @@6
            int a = heap.top(); heap.pop();     // heaviest @@7
            int b = heap.top(); heap.pop();     // second heaviest @@8
            if (a != b) @@9
                heap.push(a - b); @@10
        }
        return heap.empty() ? 0 : heap.top(); @@11
    }
};`,
    java: `class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());   // max-heap @@4
        for (int s : stones) heap.offer(s); @@5
        while (heap.size() > 1) { @@6
            int a = heap.poll();                // heaviest @@7
            int b = heap.poll();                // second heaviest @@8
            if (a != b) @@9
                heap.offer(a - b); @@10
        }
        return heap.isEmpty() ? 0 : heap.peek(); @@11
    }
}`,
    js: `function lastStoneWeight(stones) {
    const heap = new Heap((a, b) => a > b); // max-heap: just flip the comparison @@4
    stones.forEach((s) => heap.push(s)); @@5
    while (heap.size > 1) { @@6
        const a = heap.pop();               // heaviest @@7
        const b = heap.pop();               // second heaviest @@8
        if (a !== b) @@9
            heap.push(a - b); @@10
    }
    return heap.size ? heap.peek() : 0; @@11
}`,
    rust: `use std::collections::BinaryHeap;

impl Solution {
    pub fn last_stone_weight(stones: Vec<i32>) -> i32 {
        let mut heap = BinaryHeap::from(stones);   // max-heap by default; O(n) build @@4,5
        while heap.len() > 1 { @@6
            let a = heap.pop().unwrap();        // heaviest @@7
            let b = heap.pop().unwrap();        // second heaviest @@8
            if a != b { @@9
                heap.push(a - b); @@10
            }
        }
        heap.pop().unwrap_or(0) @@11
    }
}`,
    notes: {
      cpp: 'Python only has a min-heap, which is why it negates. C++\'s `priority_queue` is a max-heap already, and its range constructor builds it in O(n).',
      java: '`Collections.reverseOrder()` turns `PriorityQueue` into a max-heap.',
      js: JS_HEAP + ' A max-heap only needs the comparison flipped.',
      rust: '`BinaryHeap` is a max-heap, so no negation is needed. `BinaryHeap::from(vec)` heapifies in O(n).',
    },
  },
  'kth-largest-element-in-a-stream': {
    cpp: `class KthLargest {
    int k;
    priority_queue<int, vector<int>, greater<int>> heap;   // min-heap of the k largest
public:
    KthLargest(int k, vector<int>& nums) : k(k), heap(nums.begin(), nums.end()) { @@6
        while ((int)heap.size() > k) @@7
            heap.pop();                         // keep only the k largest @@8
    }
    int add(int val) {
        heap.push(val); @@11
        if ((int)heap.size() > k) @@12
            heap.pop(); @@13
        return heap.top();                      // smallest of the k largest @@14
    }
};`,
    java: `class KthLargest {
    private final int k;
    private final PriorityQueue<Integer> heap = new PriorityQueue<>();   // min-heap of the k largest

    public KthLargest(int k, int[] nums) {
        this.k = k;
        for (int n : nums) heap.offer(n); @@6
        while (heap.size() > k) @@7
            heap.poll();                        // keep only the k largest @@8
    }

    public int add(int val) {
        heap.offer(val); @@11
        if (heap.size() > k) @@12
            heap.poll(); @@13
        return heap.peek();                     // smallest of the k largest @@14
    }
}`,
    js: `class KthLargest {
    constructor(k, nums) {
        this.k = k;
        this.heap = new Heap((a, b) => a < b);   // min-heap of the k largest
        nums.forEach((n) => this.heap.push(n)); @@6
        while (this.heap.size > k) @@7
            this.heap.pop();                // keep only the k largest @@8
    }
    add(val) {
        this.heap.push(val); @@11
        if (this.heap.size > this.k) @@12
            this.heap.pop(); @@13
        return this.heap.peek();            // smallest of the k largest @@14
    }
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

struct KthLargest {
    k: usize,
    heap: BinaryHeap<Reverse<i32>>,             // min-heap of the k largest
}

impl KthLargest {
    fn new(k: i32, nums: Vec<i32>) -> Self {
        let mut heap: BinaryHeap<_> = nums.into_iter().map(Reverse).collect(); @@6
        while heap.len() > k as usize { @@7
            heap.pop();                         // keep only the k largest @@8
        }
        KthLargest { k: k as usize, heap }
    }

    fn add(&mut self, val: i32) -> i32 {
        self.heap.push(Reverse(val)); @@11
        if self.heap.len() > self.k { @@12
            self.heap.pop(); @@13
        }
        self.heap.peek().unwrap().0             // smallest of the k largest @@14
    }
}`,
    notes: {
      cpp: 'The member initializer `heap(nums.begin(), nums.end())` heapifies in O(n), the same as `heapq.heapify`.',
      js: JS_HEAP,
      rust: '`.map(Reverse).collect()` builds the heap straight from an iterator. `Reverse` works as a function, because tuple-struct constructors are functions.',
    },
  },
  'k-closest-points-to-origin': {
    cpp: `class Solution {
public:
    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
        priority_queue<tuple<int, int, int>> heap;   // max-heap of the k closest so far @@4
        for (auto& p : points) { @@5
            int d = p[0] * p[0] + p[1] * p[1]; @@6
            heap.push({d, p[0], p[1]}); @@7
            if ((int)heap.size() > k) @@8
                heap.pop();                     // drop the farthest @@9
        }
        vector<vector<int>> res; @@10
        for (; !heap.empty(); heap.pop()) { @@10
            auto [d, x, y] = heap.top(); @@10
            res.push_back({x, y}); @@10
        }
        return res; @@10
    }
};`,
    java: `class Solution {
    public int[][] kClosest(int[][] points, int k) {
        // max-heap by squared distance: the farthest of the k closest sits on top @@4
        PriorityQueue<int[]> heap = new PriorityQueue<>( @@4
            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1])); @@4,6
        for (int[] p : points) { @@5
            heap.offer(p); @@7
            if (heap.size() > k) @@8
                heap.poll();                    // drop the farthest @@9
        }
        return heap.toArray(new int[0][]); @@10
    }
}`,
    js: `function kClosest(points, k) {
    const heap = new Heap((a, b) => a[0] > b[0]);   // max-heap on d: farthest on top @@4
    for (const [x, y] of points) { @@5
        const d = x * x + y * y; @@6
        heap.push([d, x, y]); @@7
        if (heap.size > k) @@8
            heap.pop();                     // drop the farthest @@9
    }
    return heap.a.map(([, x, y]) => [x, y]); @@10
}`,
    rust: `use std::collections::BinaryHeap;

impl Solution {
    pub fn k_closest(points: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let mut heap = BinaryHeap::new();       // max-heap of (d, x, y): farthest on top @@4
        for p in &points { @@5
            let d = p[0] * p[0] + p[1] * p[1]; @@6
            heap.push((d, p[0], p[1])); @@7
            if heap.len() > k as usize { @@8
                heap.pop();                     // drop the farthest @@9
            }
        }
        heap.into_iter().map(|(_, x, y)| vec![x, y]).collect() @@10
    }
}`,
    notes: {
      cpp: 'Tuples compare element by element, so `priority_queue<tuple<int,int,int>>` orders by distance first. It\'s a max-heap with no negation. `nth_element` would also solve this in average O(n).',
      java: 'The comparator computes squared distance directly from each `int[]`. `toArray(new int[0][])` turns the heap\'s contents into the `int[][]` answer.',
      js: JS_HEAP + ' Its internal array `heap.a` already holds the k answers, in heap order, which LeetCode accepts.',
      rust: 'Tuples implement `Ord` element by element, so `BinaryHeap<(i32, i32, i32)>` is a max-heap by distance. `into_iter()` drains it in arbitrary order.',
    },
  },
  'task-scheduler': {
    cpp: `class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        int freq[26] = {}; @@5
        for (char t : tasks) freq[t - 'A']++; @@5
        priority_queue<int> heap;               // max-heap of remaining counts @@5,6
        for (int c : freq) if (c) heap.push(c); @@6
        queue<pair<int, int>> cooling;          // (count, time it becomes available) @@7
        int time = 0; @@8
        while (!heap.empty() || !cooling.empty()) { @@9
            time++; @@10
            if (!heap.empty()) { @@11
                int c = heap.top() - 1;         // run the most frequent task @@12
                heap.pop(); @@12
                if (c) @@13
                    cooling.push({c, time + n}); @@14
            }
            if (!cooling.empty() && cooling.front().second == time) { @@15
                heap.push(cooling.front().first); @@16
                cooling.pop(); @@16
            }
        }
        return time; @@17
    }
};`,
    java: `class Solution {
    public int leastInterval(char[] tasks, int n) {
        int[] freq = new int[26]; @@5
        for (char t : tasks) freq[t - 'A']++; @@5
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder()); @@5,6
        for (int c : freq) if (c > 0) heap.offer(c); @@6
        Deque<int[]> cooling = new ArrayDeque<>();   // {count, time it becomes available} @@7
        int time = 0; @@8
        while (!heap.isEmpty() || !cooling.isEmpty()) { @@9
            time++; @@10
            if (!heap.isEmpty()) { @@11
                int c = heap.poll() - 1;        // run the most frequent task @@12
                if (c > 0) @@13
                    cooling.offer(new int[] {c, time + n}); @@14
            }
            if (!cooling.isEmpty() && cooling.peek()[1] == time) @@15
                heap.offer(cooling.poll()[0]); @@16
        }
        return time; @@17
    }
}`,
    js: `function leastInterval(tasks, n) {
    const freq = new Map(); @@5
    for (const t of tasks) freq.set(t, (freq.get(t) ?? 0) + 1); @@5
    const heap = new Heap((a, b) => a > b); // max-heap of remaining counts @@5,6
    for (const c of freq.values()) heap.push(c); @@6
    const cooling = []; let head = 0;      // [count, time it becomes available] @@7
    let time = 0; @@8
    while (heap.size || head < cooling.length) { @@9
        time++; @@10
        if (heap.size) { @@11
            const c = heap.pop() - 1;       // run the most frequent task @@12
            if (c) @@13
                cooling.push([c, time + n]); @@14
        }
        if (head < cooling.length && cooling[head][1] === time) @@15
            heap.push(cooling[head++][0]); @@16
    }
    return time; @@17
}`,
    rust: `use std::collections::{BinaryHeap, VecDeque};

impl Solution {
    pub fn least_interval(tasks: Vec<char>, n: i32) -> i32 {
        let mut freq = [0; 26]; @@5
        for t in tasks { freq[(t as u8 - b'A') as usize] += 1; } @@5
        let mut heap: BinaryHeap<i32> = freq.into_iter().filter(|&c| c > 0).collect(); @@5,6
        let mut cooling: VecDeque<(i32, i32)> = VecDeque::new();   // (count, available at) @@7
        let mut time = 0; @@8
        while !heap.is_empty() || !cooling.is_empty() { @@9
            time += 1; @@10
            if let Some(top) = heap.pop() { @@11,12
                let c = top - 1;                // run the most frequent task @@12
                if c > 0 { @@13
                    cooling.push_back((c, time + n)); @@14
                }
            }
            if cooling.front().map_or(false, |&(_, t)| t == time) { @@15
                heap.push(cooling.pop_front().unwrap().0); @@16
            }
        }
        time @@17
    }
}`,
    notes: {
      cpp: 'Counts sit in a max-heap of positive numbers, so the Python negation tricks go away: "run a task" is just `top() - 1`.',
      java: '`Collections.reverseOrder()` gives a max-heap, and an `ArrayDeque<int[]>` holds the cooling queue.',
      js: JS_HEAP + ' The cooling queue is an array with a head index, which gives O(1) dequeues.',
      rust: '`collect()` straight into a `BinaryHeap` heapifies. `front().map_or(...)` peeks the queue safely.',
    },
  },
  'design-twitter': {
    cpp: `class Twitter {
    int time = 0;
    unordered_map<int, vector<pair<int, int>>> tweets;   // user -> [(time, tweetId)]
    unordered_map<int, unordered_set<int>> follows;
public:
    Twitter() {}
    void postTweet(int userId, int tweetId) {
        tweets[userId].push_back({++time, tweetId}); @@12
    }
    vector<int> getNewsFeed(int userId) {
        auto users = follows[userId];
        users.insert(userId);
        vector<pair<int, int>> feed;
        for (int u : users) {
            auto& t = tweets[u];
            feed.insert(feed.end(), t.size() > 10 ? t.end() - 10 : t.begin(), t.end());
        }
        int k = min<int>(10, feed.size());
        partial_sort(feed.begin(), feed.begin() + k, feed.end(), greater<>());   // like heapq.nlargest @@17
        vector<int> res; @@17
        for (int i = 0; i < k; i++) res.push_back(feed[i].second); @@17
        return res; @@17
    }
    void follow(int followerId, int followeeId) {
        follows[followerId].insert(followeeId); @@20
    }
    void unfollow(int followerId, int followeeId) {
        follows[followerId].erase(followeeId); @@23
    }
};`,
    java: `class Twitter {
    private int time = 0;
    private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [{time, tweetId}]
    private final Map<Integer, Set<Integer>> follows = new HashMap<>();

    public void postTweet(int userId, int tweetId) {
        tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[] {++time, tweetId}); @@12
    }

    public List<Integer> getNewsFeed(int userId) {
        Set<Integer> users = new HashSet<>(follows.getOrDefault(userId, Set.of()));
        users.add(userId);
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // keeps the 10 newest @@17
        for (int u : users)
            for (int[] t : tweets.getOrDefault(u, List.of())) {
                heap.offer(t); @@17
                if (heap.size() > 10) heap.poll(); @@17
            }
        LinkedList<Integer> res = new LinkedList<>(); @@17
        while (!heap.isEmpty()) res.addFirst(heap.poll()[1]);   // newest first @@17
        return res; @@17
    }

    public void follow(int followerId, int followeeId) {
        follows.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId); @@20
    }

    public void unfollow(int followerId, int followeeId) {
        follows.getOrDefault(followerId, new HashSet<>()).remove(followeeId); @@23
    }
}`,
    js: `class Twitter {
    constructor() {
        this.time = 0;
        this.tweets = new Map();            // user -> [[time, tweetId]]
        this.follows = new Map();           // user -> Set of followees
    }
    postTweet(userId, tweetId) {
        if (!this.tweets.has(userId)) this.tweets.set(userId, []); @@12
        this.tweets.get(userId).push([++this.time, tweetId]); @@12
    }
    getNewsFeed(userId) {
        const users = new Set(this.follows.get(userId) ?? []).add(userId);
        const feed = [...users].flatMap((u) => (this.tweets.get(u) ?? []).slice(-10));
        return feed.sort((a, b) => b[0] - a[0]).slice(0, 10).map(([, id]) => id); @@17
    }
    follow(followerId, followeeId) {
        if (!this.follows.has(followerId)) this.follows.set(followerId, new Set()); @@20
        this.follows.get(followerId).add(followeeId); @@20
    }
    unfollow(followerId, followeeId) {
        this.follows.get(followerId)?.delete(followeeId); @@23
    }
}`,
    rust: `use std::collections::{HashMap, HashSet};

struct Twitter {
    time: i32,
    tweets: HashMap<i32, Vec<(i32, i32)>>,      // user -> [(time, tweetId)]
    follows: HashMap<i32, HashSet<i32>>,
}

impl Twitter {
    fn new() -> Self {
        Twitter { time: 0, tweets: HashMap::new(), follows: HashMap::new() }
    }

    fn post_tweet(&mut self, user_id: i32, tweet_id: i32) {
        self.time += 1; @@12
        self.tweets.entry(user_id).or_default().push((self.time, tweet_id)); @@12
    }

    fn get_news_feed(&self, user_id: i32) -> Vec<i32> {
        let mut users: HashSet<i32> = self.follows.get(&user_id).cloned().unwrap_or_default();
        users.insert(user_id);
        let mut feed: Vec<(i32, i32)> = users.iter()
            .flat_map(|u| self.tweets.get(u).map_or(&[][..], |t| &t[t.len().saturating_sub(10)..]))
            .copied().collect();
        feed.sort_unstable_by(|a, b| b.cmp(a)); @@17
        feed.into_iter().take(10).map(|(_, id)| id).collect() @@17
    }

    fn follow(&mut self, follower_id: i32, followee_id: i32) {
        self.follows.entry(follower_id).or_default().insert(followee_id); @@20
    }

    fn unfollow(&mut self, follower_id: i32, followee_id: i32) {
        if let Some(s) = self.follows.get_mut(&follower_id) { s.remove(&followee_id); } @@23
    }
}`,
    notes: {
      cpp: '`partial_sort` with `greater<>()` puts the 10 largest (newest) at the front in O(n log 10), which is the C++ counterpart of `heapq.nlargest`.',
      java: 'A size-capped min-heap keeps the 10 newest tweets: push each one and pop whenever the size passes 10. `addFirst` on a `LinkedList` reverses them to newest-first.',
      js: 'With at most 10 tweets per user, sorting the small merged feed is simpler than a heap. `flatMap` merges the per-user slices.',
      rust: '`entry(..).or_default()` stands in for `defaultdict`. `&t[len - 10..]` borrows the last 10 tweets without copying them.',
    },
  },
  'find-median-from-data-stream': {
    cpp: `class MedianFinder {
    priority_queue<int> small;                              // max-heap: lower half
    priority_queue<int, vector<int>, greater<int>> large;   // min-heap: upper half
public:
    MedianFinder() {}
    void addNum(int num) {
        small.push(num); @@9
        large.push(small.top()); small.pop(); @@10
        if (large.size() > small.size()) { @@11
            small.push(large.top()); large.pop(); @@12
        }
    }
    double findMedian() {
        if (small.size() > large.size()) @@15
            return small.top(); @@16
        return (small.top() + (double)large.top()) / 2; @@17
    }
};`,
    java: `class MedianFinder {
    private final PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder());   // lower half
    private final PriorityQueue<Integer> large = new PriorityQueue<>();                            // upper half

    public void addNum(int num) {
        small.offer(num); @@9
        large.offer(small.poll()); @@10
        if (large.size() > small.size()) @@11
            small.offer(large.poll()); @@12
    }

    public double findMedian() {
        if (small.size() > large.size()) @@15
            return small.peek(); @@16
        return (small.peek() + (double) large.peek()) / 2; @@17
    }
}`,
    js: `class MedianFinder {
    constructor() {
        this.small = new Heap((a, b) => a > b);   // max-heap: lower half
        this.large = new Heap((a, b) => a < b);   // min-heap: upper half
    }
    addNum(num) {
        this.small.push(num); @@9
        this.large.push(this.small.pop()); @@10
        if (this.large.size > this.small.size) @@11
            this.small.push(this.large.pop()); @@12
    }
    findMedian() {
        if (this.small.size > this.large.size) @@15
            return this.small.peek(); @@16
        return (this.small.peek() + this.large.peek()) / 2; @@17
    }
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

struct MedianFinder {
    small: BinaryHeap<i32>,                     // max-heap: lower half
    large: BinaryHeap<Reverse<i32>>,            // min-heap: upper half
}

impl MedianFinder {
    fn new() -> Self {
        MedianFinder { small: BinaryHeap::new(), large: BinaryHeap::new() }
    }

    fn add_num(&mut self, num: i32) {
        self.small.push(num); @@9
        self.large.push(Reverse(self.small.pop().unwrap())); @@10
        if self.large.len() > self.small.len() { @@11
            self.small.push(self.large.pop().unwrap().0); @@12
        }
    }

    fn find_median(&self) -> f64 {
        if self.small.len() > self.large.len() { @@15
            return *self.small.peek().unwrap() as f64; @@16
        }
        (*self.small.peek().unwrap() as f64 + self.large.peek().unwrap().0 as f64) / 2.0 @@17
    }
}`,
    notes: {
      cpp: 'There are two different heap types: `priority_queue<int>` is a max-heap and `greater<int>` gives a min-heap, so neither needs negation. Cast to `double` before adding to avoid integer overflow and truncation.',
      java: 'Two `PriorityQueue`s, one with `reverseOrder()`. The `(double)` cast makes the average a real division.',
      js: JS_HEAP + ' Two instances with opposite comparators make the two halves.',
      rust: '`BinaryHeap<i32>` (max) and `BinaryHeap<Reverse<i32>>` (min) are different types, so the compiler won\'t let you mix the halves up.',
    },
  },
  'top-k-frequent-elements': {
    cpp: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count; @@4
        for (int n : nums) count[n]++; @@4
        vector<vector<int>> buckets(nums.size() + 1);   // index = frequency @@5
        for (auto& [num, freq] : count) @@6
            buckets[freq].push_back(num); @@7
        vector<int> res; @@8
        for (int freq = buckets.size() - 1; freq > 0; freq--) @@9
            for (int num : buckets[freq]) { @@10
                res.push_back(num); @@11
                if ((int)res.size() == k) @@12
                    return res; @@13
            }
        return res;
    }
};`,
    java: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>(); @@4
        for (int n : nums) count.merge(n, 1, Integer::sum); @@4
        List<List<Integer>> buckets = new ArrayList<>();   // index = frequency @@5
        for (int i = 0; i <= nums.length; i++) buckets.add(new ArrayList<>()); @@5
        count.forEach((num, freq) -> buckets.get(freq).add(num)); @@6,7
        int[] res = new int[k]; @@8
        int i = 0;
        for (int freq = nums.length; freq > 0; freq--) @@9
            for (int num : buckets.get(freq)) { @@10
                res[i++] = num; @@11
                if (i == k) @@12
                    return res; @@13
            }
        return res;
    }
}`,
    js: `function topKFrequent(nums, k) {
    const count = new Map(); @@4
    for (const n of nums) count.set(n, (count.get(n) ?? 0) + 1); @@4
    const buckets = Array.from({ length: nums.length + 1 }, () => []);   // index = frequency @@5
    for (const [num, freq] of count) @@6
        buckets[freq].push(num); @@7
    const res = []; @@8
    for (let freq = buckets.length - 1; freq > 0; freq--) @@9
        for (const num of buckets[freq]) { @@10
            res.push(num); @@11
            if (res.length === k) @@12
                return res; @@13
        }
    return res;
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn top_k_frequent(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut count: HashMap<i32, usize> = HashMap::new(); @@4
        for &n in &nums { *count.entry(n).or_insert(0) += 1; } @@4
        let mut buckets = vec![vec![]; nums.len() + 1];   // index = frequency @@5
        for (num, freq) in count { @@6
            buckets[freq].push(num); @@7
        }
        // walk frequencies from high to low, flattening buckets, and take k @@8,9,10,11,12,13
        buckets.into_iter().rev().flatten().take(k as usize).collect() @@9,10,11,12,13
    }
}`,
    notes: {
      cpp: '`count[n]++` creates the entry at 0 the first time a key appears. That makes `unordered_map` a `Counter`.',
      java: '`merge(n, 1, Integer::sum)` is Java\'s counter idiom. Arrays of generic lists are awkward in Java, so the buckets are a `List<List<Integer>>`.',
      rust: 'The iterator chain `rev().flatten().take(k)` replaces both loops and the early return.',
    },
  },
}
