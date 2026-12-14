import type { ConceptLangTable } from '../conceptLangs'

/** Per-language notes for the data-structure and built-in concepts. */
export const STRUCTURES: ConceptLangTable = {
  'hash-map': {
    cpp: {
      body: [
        "`std::unordered_map<K, V>` (from <unordered_map>) is the hash map. `std::map<K, V>` is a balanced tree: O(log n) per operation, but it keeps keys sorted, which sometimes saves a separate sort.",
        "Gotcha: `m[k]` *inserts* a default value (0, an empty string, ...) when k is missing. That's handy for counting, and a bug when you only meant to look. Use `m.count(k)`, `m.contains(k)` (C++20) or `m.find(k)` to check without inserting.",
        "Pairs, vectors and tuples have no default hash, so they can't be `unordered_map` keys without a custom hasher. Either encode them (`r * C + c`, a string) or use `std::map`, which only needs `<`.",
      ],
      ops: [["m[k] / m[k] = v", "O(1) avg"], ["m.count(k) / m.contains(k)", "O(1) avg"], ["m.find(k) != m.end()", "O(1) avg"], ["m.erase(k)", "O(1) avg"]],
      snippet: `unordered_map<string, int> seen;
seen["a"] = 1;                       // insert / overwrite
if (seen.count("a"))                 // membership without inserting
    cout << seen["a"];
auto it = seen.find("z");            // like seen.get("z", 0)
int v = it == seen.end() ? 0 : it->second;
for (auto& [k, val] : seen) { }      // structured bindings (C++17)`,
    },
    java: {
      body: [
        "`HashMap<K, V>` (java.util) is the default. `TreeMap` keeps keys sorted (O(log n)), and `LinkedHashMap` keeps insertion order.",
        "Generics need boxed types, so write `Map<Integer, Integer>`, never `Map<int, int>`. Auto-unboxing a `null` (from `get` on a missing key) throws a NullPointerException, so prefer `getOrDefault`.",
        "`merge`, `computeIfAbsent` and `getOrDefault` cover most Python dict idioms in one call each.",
      ],
      ops: [["m.put(k, v) / m.get(k)", "O(1) avg"], ["m.containsKey(k)", "O(1) avg"], ["m.getOrDefault(k, d)", "O(1) avg"], ["m.merge(k, 1, Integer::sum)", "O(1) avg"], ["m.computeIfAbsent(k, x -> new ArrayList<>())", "O(1) avg"]],
      snippet: `Map<String, Integer> seen = new HashMap<>();
seen.put("a", 1);                        // insert / overwrite
if (seen.containsKey("a"))
    System.out.println(seen.get("a"));
int v = seen.getOrDefault("z", 0);       // like seen.get("z", 0)
for (Map.Entry<String, Integer> e : seen.entrySet()) { }`,
    },
    js: {
      body: [
        "Use `Map`. Plain objects `{}` also work, but they turn every key into a string (`obj[1]` and `obj['1']` are the same slot) and inherit prototype keys. A `Map` keeps the key's real type and remembers insertion order.",
        "`Map` keys compare by identity (SameValueZero), so two different `[1, 2]` arrays are different keys. To key by contents, build a string such as `r + ',' + c`.",
      ],
      ops: [["m.set(k, v) / m.get(k)", "O(1) avg"], ["m.has(k)", "O(1) avg"], ["m.delete(k)", "O(1) avg"], ["m.size", "O(1)"]],
      snippet: `const seen = new Map();
seen.set('a', 1);                   // insert / overwrite
if (seen.has('a'))
    console.log(seen.get('a'));
const v = seen.get('z') ?? 0;       // like seen.get("z", 0)
for (const [k, val] of seen) { }    // insertion order`,
    },
    rust: {
      body: [
        "`std::collections::HashMap<K, V>`. `BTreeMap` is the sorted, O(log n) alternative. Keys need `Hash + Eq`, which tuples, `String`s and `Vec`s already have, so `(i32, i32)` keys just work.",
        "The **entry API** is the idiom for update-or-insert: `*m.entry(k).or_insert(0) += 1`. It hashes once and gives a mutable reference to the slot.",
        "`m.get(&k)` returns `Option<&V>`, so missing keys are explicit. Use `copied().unwrap_or(0)` for a default, or `m[&k]` when you know the key exists (it panics otherwise).",
      ],
      ops: [["m.insert(k, v)", "O(1) avg"], ["m.get(&k) → Option<&V>", "O(1) avg"], ["m.contains_key(&k)", "O(1) avg"], ["m.entry(k).or_insert(v)", "O(1) avg"], ["m.remove(&k)", "O(1) avg"]],
      snippet: `use std::collections::HashMap;

let mut seen: HashMap<&str, i32> = HashMap::new();
seen.insert("a", 1);                          // insert / overwrite
if let Some(v) = seen.get("a") { println!("{v}"); }
let v = seen.get("z").copied().unwrap_or(0);  // like seen.get("z", 0)
*seen.entry("b").or_insert(0) += 1;           // update-or-insert
for (k, v) in &seen { }`,
    },
  },
  'hash-set': {
    cpp: {
      body: [
        "`std::unordered_set<T>` for O(1) average membership, or `std::set<T>` for a sorted set with `lower_bound`. `insert` returns a pair whose `.second` says whether the element was new, which is a free duplicate check.",
      ],
      ops: [["s.insert(x)", "O(1) avg"], ["s.count(x) / s.contains(x)", "O(1) avg"], ["s.erase(x)", "O(1) avg"]],
      snippet: `unordered_set<int> s;
s.insert(3); s.insert(3);          // still {3}
bool has = s.count(3);             // 1
if (!s.insert(5).second) { }       // .second == false -> was already there
unordered_set<int> fromVec(nums.begin(), nums.end());   // set(nums)`,
    },
    java: {
      body: [
        "`HashSet<E>`. `add` returns `false` when the element was already present, which makes a one-line duplicate check. `TreeSet` is the sorted variant with `floor`, `ceiling` and similar methods.",
      ],
      ops: [["s.add(x) → boolean", "O(1) avg"], ["s.contains(x)", "O(1) avg"], ["s.remove(x)", "O(1) avg"]],
      snippet: `Set<Integer> s = new HashSet<>();
s.add(3); s.add(3);                 // still [3]
s.contains(3);                      // true
if (!s.add(5)) { }                  // false -> duplicate
Set<Integer> fromList = new HashSet<>(list);`,
    },
    js: {
      body: [
        "`Set` keeps unique values and remembers insertion order. `new Set(arr).size < arr.length` is the duplicate check. As with `Map`, arrays and objects compare by identity, so store a string key for coordinates.",
      ],
      ops: [["s.add(x)", "O(1) avg"], ["s.has(x)", "O(1) avg"], ["s.delete(x)", "O(1) avg"]],
      snippet: `const s = new Set();
s.add(3); s.add(3);                 // still {3}
s.has(3);                           // true
s.delete(9);                        // false, no error
const hasDup = new Set(nums).size < nums.length;`,
    },
    rust: {
      body: [
        "`HashSet<T>`. `insert` returns `false` if the value was already there. Build a set from an iterator with `.collect()`, and `BTreeSet` gives sorted order and range queries.",
      ],
      ops: [["s.insert(x) → bool", "O(1) avg"], ["s.contains(&x)", "O(1) avg"], ["s.remove(&x)", "O(1) avg"]],
      snippet: `use std::collections::HashSet;

let mut s = HashSet::new();
s.insert(3); s.insert(3);           // still {3}
s.contains(&3);                     // true
if !s.insert(5) { }                 // false -> duplicate
let from_vec: HashSet<i32> = nums.iter().copied().collect();`,
    },
  },
  'stack': {
    cpp: {
      body: [
        "Use a `vector` with `push_back`, `back()` and `pop_back()`. `std::stack` exists, but it is a thin wrapper that hides iteration. Note that `pop_back()` returns nothing, so read `back()` first.",
      ],
      ops: [["st.push_back(x)", "O(1) amortized"], ["st.back()", "O(1)"], ["st.pop_back()", "O(1)"], ["st.empty()", "O(1)"]],
      snippet: `vector<int> st;
st.push_back(1); st.push_back(2);
int top = st.back();                // peek (UB if empty!)
st.pop_back();                      // returns void
if (!st.empty()) { }`,
    },
    java: {
      body: [
        "Use `ArrayDeque<E>` as a stack: `push`, `pop` and `peek` all work on the front. The legacy `Stack` class is synchronized and slower, so avoid it. `peek()` returns `null` on an empty deque, while `pop()` throws.",
      ],
      ops: [["st.push(x)", "O(1)"], ["st.peek()", "O(1)"], ["st.pop()", "O(1)"], ["st.isEmpty()", "O(1)"]],
      snippet: `Deque<Integer> st = new ArrayDeque<>();
st.push(1); st.push(2);
int top = st.peek();                // 2
st.pop();                           // returns 2
// ArrayDeque rejects null elements`,
    },
    js: {
      body: [
        "A plain array is the stack: `push`, `pop`, and `at(-1)` to peek. `pop()` on an empty array returns `undefined` instead of throwing, so check `length` when that matters.",
      ],
      ops: [["st.push(x)", "O(1) amortized"], ["st.at(-1)", "O(1)"], ["st.pop()", "O(1)"]],
      snippet: `const st = [];
st.push(1, 2);                      // push accepts several values
const top = st.at(-1);              // 2 (or st[st.length - 1])
st.pop();                           // 2
st.length === 0;                    // empty check`,
    },
    rust: {
      body: [
        "`Vec<T>` with `push`, `pop` and `last`. `pop()` and `last()` return `Option`, so an empty stack is handled explicitly. `while let Some(x) = st.pop()` is the idiomatic drain loop.",
      ],
      ops: [["st.push(x)", "O(1) amortized"], ["st.last() → Option<&T>", "O(1)"], ["st.pop() → Option<T>", "O(1)"]],
      snippet: `let mut st = vec![];
st.push(1); st.push(2);
if let Some(&top) = st.last() { }   // peek
while let Some(x) = st.pop() { }    // drain
st.is_empty();`,
    },
  },
  'linked-list': {
    cpp: {
      body: [
        "LeetCode's `ListNode*` is a raw pointer: `nullptr` is the end. A stack-allocated *dummy* node (`ListNode dummy; ListNode* tail = &dummy;`) removes the head special case. `std::list` is a doubly linked list, and `splice` moves nodes in O(1) (see LRU Cache).",
      ],
      snippet: `ListNode dummy(0);
ListNode* tail = &dummy;
for (int x : {1, 2, 3}) {
    tail->next = new ListNode(x);
    tail = tail->next;
}
ListNode* head = dummy.next;
for (ListNode* p = head; p; p = p->next) { }`,
    },
    java: {
      body: [
        "Nodes are object references, and `null` is the end. Use the same dummy-head trick as in Python. `java.util.LinkedList` is a doubly linked list that also implements `Deque`, but its nodes aren't exposed.",
      ],
      snippet: `ListNode dummy = new ListNode(0), tail = dummy;
for (int x : new int[] {1, 2, 3}) {
    tail.next = new ListNode(x);
    tail = tail.next;
}
ListNode head = dummy.next;
for (ListNode p = head; p != null; p = p.next) { }`,
    },
    js: {
      body: [
        "Nodes are plain objects with `val` and `next`, and `null` marks the end. JS is garbage-collected and has no ownership rules, so pointer juggling translates line by line from Python.",
      ],
      snippet: `class ListNode { constructor(val = 0, next = null) { this.val = val; this.next = next; } }
const dummy = new ListNode();
let tail = dummy;
for (const x of [1, 2, 3]) { tail.next = new ListNode(x); tail = tail.next; }
for (let p = dummy.next; p; p = p.next) { }`,
    },
    rust: {
      body: [
        "LeetCode uses `Option<Box<ListNode>>`: every node has exactly **one owner**, so two pointers can't both point into the list mutably. That rules out the classic \"fast and slow\" walk with mutation. Count the length first, or use `take()` to move nodes out.",
        "Key tools: `Option::take()` detaches the rest of a list and leaves `None` behind, and `as_mut()`/`as_ref()` borrow the node inside an `Option`. A dummy `Box<ListNode>` plus a `&mut` tail reference builds lists.",
        "Structures that really share nodes (cycles, random pointers) need `Rc<RefCell<Node>>`, with `Rc::ptr_eq` to compare identity.",
      ],
      snippet: `let mut dummy = Box::new(ListNode::new(0));
let mut tail = &mut dummy;
for x in [1, 2, 3] {
    tail.next = Some(Box::new(ListNode::new(x)));
    tail = tail.next.as_mut().unwrap();
}
let head = dummy.next;
// reverse: take each node off the front
let (mut prev, mut cur) = (None, head);
while let Some(mut node) = cur {
    cur = node.next.take();
    node.next = prev;
    prev = Some(node);
}`,
    },
  },
  'sorting': {
    cpp: {
      body: [
        "`std::sort(v.begin(), v.end())` sorts in place, in O(n log n), and is not stable. Use `stable_sort` when ties must keep their order. A comparator is a lambda returning `a < b` (a strict weak ordering: never `<=`).",
        "Pairs, tuples and vectors compare lexicographically out of the box, just like Python tuples.",
      ],
      ops: [["sort(b, e)", "O(n log n)"], ["sort(b, e, greater<>())", "descending"], ["sort(b, e, [](auto& x, auto& y){ return x[1] < y[1]; })", "by key"], ["ranges::sort(v)", "C++20"]],
      snippet: `vector<int> v = {3, 1, 2};
sort(v.begin(), v.end());                       // 1 2 3
sort(v.rbegin(), v.rend());                     // 3 2 1 (reverse iterators)
vector<vector<int>> iv = {{1, 3}, {0, 2}};
sort(iv.begin(), iv.end(), [](const auto& a, const auto& b) {
    return a[1] < b[1];                         // like key=lambda x: x[1]
});`,
    },
    java: {
      body: [
        "`Arrays.sort(int[])` sorts primitives with a dual-pivot quicksort. Object arrays and `Collections.sort`/`list.sort` use a stable merge sort (TimSort, like Python).",
        "A comparator works only on objects: `Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]))`. To sort an `int[]` descending, box it or sort ascending and read it backwards. Prefer `Integer.compare` to `a - b`, which can overflow.",
      ],
      ops: [["Arrays.sort(arr)", "O(n log n)"], ["list.sort(Comparator.comparingInt(x -> x[1]))", "by key"], ["Collections.reverseOrder()", "descending"], ["Comparator...thenComparing(...)", "ties"]],
      snippet: `int[] a = {3, 1, 2};
Arrays.sort(a);                                           // 1 2 3
Integer[] b = {3, 1, 2};
Arrays.sort(b, Collections.reverseOrder());               // 3 2 1
int[][] iv = {{1, 3}, {0, 2}};
Arrays.sort(iv, (x, y) -> Integer.compare(x[1], y[1]));  // key = x[1]
List<String> words = new ArrayList<>(List.of("bb", "a"));
words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));`,
    },
    js: {
      body: [
        "**The default sort compares as strings**: `[10, 9, 1].sort()` gives `[1, 10, 9]`. Always pass `(a, b) => a - b` for numbers. `sort` works in place and is stable (guaranteed since ES2019).",
        "`toSorted()` (ES2023) returns a sorted copy, like Python's `sorted()`. `a.localeCompare(b)` compares strings in a comparator.",
      ],
      ops: [["arr.sort((a, b) => a - b)", "O(n log n), in place"], ["arr.toSorted(cmp)", "copy"], ["(a, b) => a[0] - b[0] || a[1] - b[1]", "tuple order"]],
      snippet: `const a = [10, 9, 1];
a.sort();                          // [1, 10, 9]  <- string order!
a.sort((x, y) => x - y);           // [1, 9, 10]
a.sort((x, y) => y - x);           // descending
const iv = [[1, 3], [0, 2]];
iv.sort((x, y) => x[0] - y[0] || x[1] - y[1]);   // like sorting tuples
const copy = a.toSorted((x, y) => x - y);         // sorted(a)`,
    },
    rust: {
      body: [
        "`v.sort()` is stable. `v.sort_unstable()` is faster and doesn't allocate, which is usually what you want for numbers. Keyed variants: `sort_by_key(|x| x.1)` and `sort_by(|a, b| a.cmp(b))`.",
        "Floats don't implement `Ord` (because of NaN), so sort them with `sort_by(|a, b| a.partial_cmp(b).unwrap())` or `total_cmp`. Wrap a key in `std::cmp::Reverse` for descending order.",
      ],
      ops: [["v.sort_unstable()", "O(n log n)"], ["v.sort_by_key(|x| key)", "by key"], ["v.sort_by(|a, b| b.cmp(a))", "descending"], ["a.cmp(b).then(c.cmp(d))", "ties"]],
      snippet: `let mut v = vec![3, 1, 2];
v.sort_unstable();                          // [1, 2, 3]
v.sort_unstable_by(|a, b| b.cmp(a));        // [3, 2, 1]
let mut iv = vec![vec![1, 3], vec![0, 2]];
iv.sort_unstable_by_key(|x| x[1]);          // key = x[1]
v.sort_by_key(|&x| std::cmp::Reverse(x));   // descending by key
let mut f = vec![2.5, 1.0];
f.sort_by(|a, b| a.total_cmp(b));           // floats`,
    },
  },
  'enumerate': {
    cpp: {
      body: [
        "There's no `enumerate` before C++23 (`views::enumerate`), so use an index loop. For the value only, a range-based `for (auto& x : v)` avoids copies. Cast `size()` to `int` before subtracting, because it's unsigned.",
      ],
      snippet: `for (int i = 0; i < (int)v.size(); i++) {
    int x = v[i];
}
for (auto& x : v) { }               // value only, by reference
// C++23: for (auto [i, x] : views::enumerate(v)) { }`,
    },
    java: {
      body: [
        "Use an index loop. The enhanced `for (int x : arr)` gives values only. `IntStream.range(0, n)` exists, but it's clunkier for this.",
      ],
      snippet: `for (int i = 0; i < arr.length; i++) {
    int x = arr[i];
}
for (int x : arr) { }               // value only`,
    },
    js: {
      body: [
        "`for (const [i, x] of arr.entries())` is the closest match. `arr.forEach((x, i) => ...)` also works, but `break` isn't possible inside it. Never use `for...in` on arrays: it iterates string keys.",
      ],
      snippet: `for (const [i, x] of arr.entries()) { }
arr.forEach((x, i) => { });
for (const x of arr) { }            // values (for...of, not for...in)
for (const [i, ch] of [...'abc'].entries()) { }`,
    },
    rust: {
      body: [
        "`.iter().enumerate()` yields `(usize, &T)`, exactly like Python. Pattern-match with `(i, &x)` to copy small values out. `zip` pairs two iterators.",
      ],
      snippet: `for (i, &x) in nums.iter().enumerate() { }
for (i, c) in s.chars().enumerate() { }
for (a, b) in xs.iter().zip(ys.iter()) { }   // zip(xs, ys)`,
    },
  },
  'min-max': {
    cpp: {
      body: [
        "`std::max(a, b)` needs both arguments to have the *same type* (`max(x, 0L)` with `int x` won't compile). `max({a, b, c})` takes an initializer list, and `*max_element(b, e)` scans a range. Use `INT_MAX`/`INT_MIN` (or `numeric_limits<int>::max()`) as ±infinity.",
      ],
      ops: [["max(a, b) / min({a, b, c})", "O(1)"], ["*max_element(v.begin(), v.end())", "O(n)"], ["minmax_element", "O(n), both"]],
      snippet: `int best = INT_MIN;
best = max(best, x);
int m3 = min({a, b, c});
int hi = *max_element(v.begin(), v.end());
auto byLen = *max_element(words.begin(), words.end(),
    [](auto& a, auto& b) { return a.size() < b.size(); });   // max(..., key=len)`,
    },
    java: {
      body: [
        "`Math.max`/`Math.min` take exactly two arguments, so nest them for more. For arrays: `Arrays.stream(a).max().getAsInt()`. For collections: `Collections.max(list)`, or pass a comparator for `key=`.",
      ],
      ops: [["Math.max(a, b)", "O(1)"], ["Arrays.stream(a).max().getAsInt()", "O(n)"], ["Collections.max(list, cmp)", "O(n)"]],
      snippet: `int best = Integer.MIN_VALUE;
best = Math.max(best, x);
int m3 = Math.min(a, Math.min(b, c));
int hi = Arrays.stream(arr).max().getAsInt();
String longest = Collections.max(words, Comparator.comparingInt(String::length));`,
    },
    js: {
      body: [
        "`Math.max(...arr)` spreads the array into arguments. It's fine for normal sizes, but huge arrays can hit the argument limit, so use `reduce` there. Note that `Math.max()` with no arguments returns `-Infinity`.",
      ],
      ops: [["Math.max(a, b, c)", "variadic"], ["Math.max(...arr)", "O(n)"], ["arr.reduce((m, x) => Math.max(m, x), -Infinity)", "O(n), safe"]],
      snippet: `let best = -Infinity;
best = Math.max(best, x);
const hi = Math.max(...nums);
const longest = words.reduce((a, b) => (b.length > a.length ? b : a));   // max(key=len)`,
    },
    rust: {
      body: [
        "Integers have `.max()`/`.min()` methods: `a.max(b)`. Iterators have `.max()`, `.min()`, `.max_by_key()` and `.min_by()`, which return `Option`, since an empty iterator has no max. Infinity stand-ins: `i32::MAX`/`i32::MIN`.",
      ],
      ops: [["a.max(b)", "O(1)"], ["iter.max() → Option", "O(n)"], ["iter.max_by_key(|x| key)", "O(n)"]],
      snippet: `let mut best = i32::MIN;
best = best.max(x);
let hi = *nums.iter().max().unwrap();
let longest = words.iter().max_by_key(|w| w.len());
let lo = nums.iter().copied().min().unwrap_or(0);`,
    },
  },
  'binary-tree': {
    cpp: {
      body: [
        "LeetCode's `TreeNode*` has `val`, `left` and `right`, and `nullptr` is an empty subtree. The recursive solutions read almost exactly like the Python. Use `!root` for the base case.",
      ],
      snippet: `struct TreeNode {
    int val; TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};
int depth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(depth(root->left), depth(root->right));
}`,
    },
    java: {
      body: [
        "`TreeNode` has public `val`, `left` and `right` fields, and `null` is an empty subtree. Recursion translates directly. Helpers with extra state are usually private methods or fields on `Solution`.",
      ],
      snippet: `int depth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(depth(root.left), depth(root.right));
}`,
    },
    js: {
      body: [
        "Nodes are objects `{val, left, right}`, and `null` is an empty subtree. Closures over local variables, like `let best = 0` inside the function, replace Python's `nonlocal`.",
      ],
      snippet: `function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
    },
    rust: {
      body: [
        "LeetCode uses `Option<Rc<RefCell<TreeNode>>>`. `Rc` allows shared ownership, and `RefCell` allows mutating through it. Read a node with `node.borrow()` and mutate it with `node.borrow_mut()`.",
        "Pattern: `if let Some(n) = root { let n = n.borrow(); ... recurse(n.left.clone()) }`. Cloning an `Rc` only bumps a reference count; it doesn't copy the subtree. Taking `&Option<Rc<...>>` parameters avoids even that.",
      ],
      snippet: `use std::cell::RefCell;
use std::rc::Rc;

fn depth(root: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
    match root {
        None => 0,
        Some(n) => {
            let n = n.borrow();
            1 + depth(&n.left).max(depth(&n.right))
        }
    }
}`,
    },
  },
  'deque': {
    cpp: {
      body: [
        "`std::deque<T>` gives O(1) `push_front`/`push_back`/`pop_front`/`pop_back` plus random access. `std::queue<T>` wraps it for plain FIFO use (`push`, `front`, `pop`). As with vector, the `pop_*` functions return `void`.",
      ],
      ops: [["dq.push_back / push_front", "O(1)"], ["dq.pop_back / pop_front", "O(1)"], ["dq.front() / back()", "O(1)"], ["dq[i]", "O(1)"]],
      snippet: `deque<int> dq;
dq.push_back(1); dq.push_front(0);   // [0, 1]
int f = dq.front(); dq.pop_front();
queue<int> q;                        // BFS queue
q.push(1); int x = q.front(); q.pop();`,
    },
    java: {
      body: [
        "`ArrayDeque<E>` is both the queue and the stack. Use `offerLast`/`pollFirst` for FIFO and `offerFirst`/`pollLast` for the other end. `poll*`/`peek*` return `null` when empty, while `remove*`/`get*` throw. Typing it as `Queue<Integer> q = new ArrayDeque<>()` is common for BFS.",
      ],
      ops: [["offerLast / offerFirst", "O(1)"], ["pollFirst / pollLast", "O(1)"], ["peekFirst / peekLast", "O(1)"]],
      snippet: `Deque<Integer> dq = new ArrayDeque<>();
dq.offerLast(1); dq.offerFirst(0);   // [0, 1]
int f = dq.pollFirst();
Queue<int[]> q = new ArrayDeque<>(); // BFS queue
q.offer(new int[] {0, 0}); int[] cell = q.poll();`,
    },
    js: {
      body: [
        "JS has no deque. `arr.shift()` is **O(n)**, because it re-indexes the whole array. For BFS, keep a head index into an array (`q[head++]`), or swap in a fresh array level by level. Either way a dequeue is O(1).",
      ],
      ops: [["q.push(x)", "O(1)"], ["q[head++]", "O(1) dequeue"], ["q.shift()", "O(n): avoid in hot loops"]],
      snippet: `const q = [start];
let head = 0;
while (head < q.length) {
    const node = q[head++];          // O(1) dequeue
    for (const nb of adj[node]) q.push(nb);
}
// level-by-level variant: let level = [root]; level = next;`,
    },
    rust: {
      body: [
        "`std::collections::VecDeque<T>` is a ring buffer with O(1) `push_back`/`push_front`/`pop_front`/`pop_back` (which return `Option`). `while let Some(x) = q.pop_front()` is the BFS loop.",
      ],
      ops: [["q.push_back / push_front", "O(1)"], ["q.pop_front() → Option", "O(1)"], ["q.front() / back()", "O(1)"], ["q[i]", "O(1)"]],
      snippet: `use std::collections::VecDeque;

let mut q = VecDeque::from([start]);
while let Some(node) = q.pop_front() {
    for &nb in &adj[node] { q.push_back(nb); }
}
let mut dq: VecDeque<i32> = VecDeque::new();
dq.push_front(0);`,
    },
  },
  'iter-next': {
    cpp: {
      body: [
        "Iterators are first-class in C++: `auto it = v.begin(); *it; ++it;`. For a token stream such as deserialization, `std::istringstream` with `>>` or `getline(ss, tok, ',')` reads one piece at a time, the counterpart of `next(it)`.",
      ],
      snippet: `istringstream ss("1,2,#,3");
string tok;
while (getline(ss, tok, ',')) {
    if (tok == "#") continue;
    int v = stoi(tok);
}
auto it = v.begin();
int first = *it++;                   // like next(it)`,
    },
    java: {
      body: [
        "`Iterator<T> it = list.iterator(); it.hasNext(); it.next()`. For splitting strings, use `Arrays.asList(s.split(\",\")).iterator()`. A plain index field also works and is often simpler.",
      ],
      snippet: `Iterator<String> it = Arrays.asList(data.split(",")).iterator();
while (it.hasNext()) {
    String tok = it.next();
}`,
    },
    js: {
      body: [
        "Arrays, strings, Maps and Sets are iterable: `const it = arr[Symbol.iterator](); it.next()` returns `{value, done}`. Generators (`function*` with `yield`) build lazy iterators, like Python's.",
      ],
      snippet: `const it = data.split(',')[Symbol.iterator]();
const { value, done } = it.next();
function* count() { let i = 0; while (true) yield i++; }
const g = count(); g.next().value;   // 0`,
    },
    rust: {
      body: [
        "Every `.iter()`, `.chars()` or `.split()` is a lazy iterator. Call `.next()` to get `Option<T>`, which is `None` when exhausted. Pass `&mut impl Iterator` into a recursive helper to consume a token stream (see Serialize/Deserialize). `.peekable()` adds `peek()`.",
      ],
      snippet: `let mut it = "1,2,#,3".split(',');
while let Some(tok) = it.next() {
    if tok == "#" { continue; }
    let v: i32 = tok.parse().unwrap();
}
fn build<'a>(it: &mut impl Iterator<Item = &'a str>) { let _ = it.next(); }`,
    },
  },
  'bit-manipulation': {
    cpp: {
      body: [
        "Operators are the same as Python's (`& | ^ ~ << >>`), but ints have a **fixed width**. Shifting by ≥ the bit width is undefined, and shifting a signed negative number left is risky, so use `unsigned`/`uint32_t` for bit tricks.",
        "Built-ins: `__builtin_popcount(x)` (or C++20 `std::popcount`), `__builtin_ctz` (trailing zeros) and `__builtin_clz`. `std::bitset<N>` gives fixed-size bit sets with `count()`.",
      ],
      ops: [["x & (x - 1)", "clear lowest set bit"], ["x & -x", "lowest set bit"], ["popcount(x)", "count bits"], ["(x >> i) & 1", "test bit i"]],
      snippet: `uint32_t x = 11;                     // 0b1011
int bits = __builtin_popcount(x);    // 3  (C++20: std::popcount(x))
x &= x - 1;                          // drop lowest 1 -> 0b1010
bool b2 = (x >> 2) & 1;
bitset<32> bs(x); bs.count();`,
    },
    java: {
      body: [
        "Ints are 32-bit two's complement. Java has **two right shifts**: `>>` (arithmetic, keeps the sign) and `>>>` (logical, fills with zeros). Use `>>>` when treating the bits as unsigned (Reverse Bits, Number of 1 Bits).",
        "Built-ins: `Integer.bitCount`, `Integer.reverse`, `Integer.toBinaryString`, `Integer.numberOfTrailingZeros`.",
      ],
      ops: [["Integer.bitCount(x)", "count bits"], ["x >>> 1", "unsigned shift"], ["Integer.reverse(x)", "reverse bits"]],
      snippet: `int x = 11;                          // 0b1011
int bits = Integer.bitCount(x);      // 3
x &= x - 1;                          // drop lowest 1
int u = -8 >>> 28;                   // 15: logical shift
String bin = Integer.toBinaryString(x);`,
    },
    js: {
      body: [
        "Bitwise operators convert numbers to **32-bit signed ints** first, so `1 << 31` is negative. Use `>>> 0` to read a result as unsigned. Normal numbers are 64-bit floats, exact up to 2⁵³. Use `BigInt` (`1n << 40n`) beyond that.",
      ],
      ops: [["x >>> 0", "as unsigned 32-bit"], ["x & (x - 1)", "clear lowest set bit"], ["x.toString(2)", "binary string"]],
      snippet: `let x = 11;                          // 0b1011
let bits = 0;
for (let y = x; y; y &= y - 1) bits++;   // popcount
(1 << 31);                           // -2147483648
(1 << 31) >>> 0;                     // 2147483648
x.toString(2);                       // "1011"`,
    },
    rust: {
      body: [
        "Integer types have bit methods built in: `count_ones()`, `trailing_zeros()`, `leading_zeros()`, `reverse_bits()`, `rotate_left()`. Overflowing `+`/`<<` panics in debug builds, so use `wrapping_add`/`wrapping_shl` when wrap-around is intended.",
        "`!x` is bitwise NOT for integers (Rust has no `~`). Right shift is arithmetic on signed types and logical on unsigned types, so cast to `u32` for unsigned behaviour.",
      ],
      ops: [["x.count_ones()", "popcount"], ["x.reverse_bits()", "reverse"], ["!x", "bitwise NOT"], ["x.wrapping_add(y)", "no overflow panic"]],
      snippet: `let x: u32 = 11;                     // 0b1011
let bits = x.count_ones();           // 3
let y = x & (x - 1);                 // drop lowest 1
let r = x.reverse_bits();
let s = (-8i32 as u32) >> 28;        // 15
format!("{:b}", x);                  // "1011"`,
    },
  },
  'heap': {
    cpp: {
      body: [
        "`std::priority_queue<T>` (from <queue>) is a **max-heap** by default, the opposite of Python's `heapq`. For a min-heap write `priority_queue<int, vector<int>, greater<int>>`. Pairs and tuples order lexicographically, so `(dist, node)` works as in Python.",
        "`top()` peeks and `pop()` removes, returning void. A custom comparator is a type: `auto cmp = [](...){...}; priority_queue<T, vector<T>, decltype(cmp)> pq(cmp);`, where `cmp(a, b)` true means a comes out *after* b.",
      ],
      ops: [["pq.push(x)", "O(log n)"], ["pq.top()", "O(1)"], ["pq.pop()", "O(log n)"], ["priority_queue<...>(v.begin(), v.end())", "O(n) heapify"]],
      snippet: `priority_queue<int> maxh;                                  // max on top
priority_queue<int, vector<int>, greater<int>> minh;       // min on top
minh.push(5); minh.push(1);
int smallest = minh.top(); minh.pop();
using P = pair<int, int>;                                  // (dist, node)
priority_queue<P, vector<P>, greater<P>> pq;
pq.push({0, src});
auto [d, u] = pq.top(); pq.pop();`,
    },
    java: {
      body: [
        "`PriorityQueue<E>` is a **min-heap** by default, like `heapq`. For a max-heap pass `Collections.reverseOrder()` or `(a, b) -> b - a`. Use a lambda comparator for arrays: `new PriorityQueue<int[]>((a, b) -> a[0] - b[0])`.",
        "`offer` pushes, `poll` pops (null if empty) and `peek` reads. `remove(Object)` is O(n), so lazy deletion is usually better.",
      ],
      ops: [["pq.offer(x)", "O(log n)"], ["pq.peek()", "O(1)"], ["pq.poll()", "O(log n)"], ["pq.remove(x)", "O(n)"]],
      snippet: `PriorityQueue<Integer> minh = new PriorityQueue<>();
PriorityQueue<Integer> maxh = new PriorityQueue<>(Collections.reverseOrder());
minh.offer(5); minh.offer(1);
int smallest = minh.poll();          // 1
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
pq.offer(new int[] {0, src});`,
    },
    js: {
      body: [
        "JavaScript has **no built-in heap**. LeetCode preloads the `@datastructures-js/priority-queue` package (`MinPriorityQueue`, `MaxPriorityQueue`), but its API has changed between versions, so the solutions here ship a small class instead.",
        "This `Heap` takes a `less(a, b)` function. `(a, b) => a < b` gives a min-heap, `(a, b) => a > b` a max-heap, and `(a, b) => a[0] < b[0]` orders by the first field. Paste it above any solution that uses `new Heap`.",
      ],
      ops: [["h.push(x)", "O(log n)"], ["h.peek()", "O(1)"], ["h.pop()", "O(log n)"], ["h.size", "O(1)"]],
      snippet: `class Heap {
    constructor(less) { this.a = []; this.less = less; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a; a.push(x);
        for (let i = a.length - 1, p; i > 0 && this.less(a[i], a[p = (i - 1) >> 1]); i = p) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ;) {
                let m = i; const l = 2 * i + 1, r = l + 1;
                if (l < a.length && this.less(a[l], a[m])) m = l;
                if (r < a.length && this.less(a[r], a[m])) m = r;
                if (m === i) break;
                [a[i], a[m]] = [a[m], a[i]]; i = m;
            }
        }
        return top;
    }
}
const h = new Heap((a, b) => a[0] < b[0]);   // min-heap on [dist, node]
h.push([0, 'A']); h.pop();`,
    },
    rust: {
      body: [
        "`std::collections::BinaryHeap<T>` is a **max-heap**. Wrap values in `std::cmp::Reverse` for a min-heap: `heap.push(Reverse((dist, node)))`, then `let Reverse((d, u)) = heap.pop().unwrap()`.",
        "`T` must implement `Ord`. Tuples of integers already do, and floats don't. `pop()`/`peek()` return `Option`. `BinaryHeap::from(vec)` heapifies in O(n), and `into_sorted_vec()` gives sorted output.",
      ],
      ops: [["h.push(x)", "O(log n)"], ["h.peek() → Option<&T>", "O(1)"], ["h.pop() → Option<T>", "O(log n)"], ["BinaryHeap::from(vec)", "O(n)"]],
      snippet: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

let mut maxh = BinaryHeap::from(vec![3, 1, 4]);
maxh.peek();                                  // Some(&4)
let mut minh = BinaryHeap::new();
minh.push(Reverse((0, src)));                 // (dist, node)
while let Some(Reverse((d, u))) = minh.pop() { }`,
    },
  },
  'trie': {
    cpp: {
      body: [
        "For lowercase words use a fixed array of 26 child pointers (`TrieNode* kids[26] = {}`) indexed by `c - 'a'`. It's faster and more cache-friendly than a map. Use `unordered_map<char, TrieNode*>` for arbitrary alphabets. LeetCode doesn't penalize leaking the nodes.",
      ],
      snippet: `struct TrieNode {
    TrieNode* kids[26] = {};
    bool end = false;
};
void insert(TrieNode* root, const string& w) {
    TrieNode* n = root;
    for (char c : w) {
        if (!n->kids[c - 'a']) n->kids[c - 'a'] = new TrieNode();
        n = n->kids[c - 'a'];
    }
    n->end = true;
}`,
    },
    java: {
      body: [
        "Use a `TrieNode[] kids = new TrieNode[26]` array, or a `HashMap<Character, TrieNode>` for bigger alphabets. Index with `c - 'a'`, since `char` arithmetic gives an `int`.",
      ],
      snippet: `class TrieNode {
    TrieNode[] kids = new TrieNode[26];
    boolean end;
}
void insert(TrieNode root, String w) {
    TrieNode n = root;
    for (char c : w.toCharArray()) {
        if (n.kids[c - 'a'] == null) n.kids[c - 'a'] = new TrieNode();
        n = n.kids[c - 'a'];
    }
    n.end = true;
}`,
    },
    js: {
      body: [
        "Use plain objects or a `Map` per node. `node.kids[ch] ??= new TrieNode()` creates the child on demand, much like `setdefault`.",
      ],
      snippet: `class TrieNode { constructor() { this.kids = {}; this.end = false; } }
function insert(root, w) {
    let n = root;
    for (const c of w) n = n.kids[c] ??= new TrieNode();
    n.end = true;
}`,
    },
    rust: {
      body: [
        "A trie is a tree with single ownership, so `Box` is enough: `children: [Option<Box<TrieNode>>; 26]`. Walk it with a `&mut` cursor, using `get_or_insert_with` to create children on demand. `#[derive(Default)]` sets up the empty node.",
      ],
      snippet: `#[derive(Default)]
struct TrieNode { kids: [Option<Box<TrieNode>>; 26], end: bool }

fn insert(root: &mut TrieNode, w: &str) {
    let mut n = root;
    for b in w.bytes() {
        n = n.kids[(b - b'a') as usize].get_or_insert_with(Default::default);
    }
    n.end = true;
}`,
    },
  },
  'graph': {
    cpp: {
      body: [
        "When nodes are 0..n-1, use `vector<vector<int>> adj(n)` and `adj[u].push_back(v)`. For string or sparse nodes, use `unordered_map<string, vector<string>>`. Weighted edges are `vector<vector<pair<int,int>>>`.",
      ],
      snippet: `vector<vector<int>> adj(n);
for (auto& e : edges) {
    adj[e[0]].push_back(e[1]);
    adj[e[1]].push_back(e[0]);       // undirected
}
vector<vector<pair<int, int>>> wadj(n);   // (neighbor, weight)`,
    },
    java: {
      body: [
        "Use `List<List<Integer>> adj` filled with `n` empty `ArrayList`s, or `Map<Integer, List<Integer>>` with `computeIfAbsent(u, k -> new ArrayList<>()).add(v)`. Weighted edges are often `int[] {v, w}`.",
      ],
      snippet: `List<List<Integer>> adj = new ArrayList<>();
for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
for (int[] e : edges) {
    adj.get(e[0]).add(e[1]);
    adj.get(e[1]).add(e[0]);
}
Map<String, List<String>> g = new HashMap<>();
g.computeIfAbsent("a", k -> new ArrayList<>()).add("b");`,
    },
    js: {
      body: [
        "Use `Array.from({length: n}, () => [])` for numbered nodes, or a `Map` from node to array. Don't write `new Array(n).fill([])`: every slot would share one array.",
      ],
      snippet: `const adj = Array.from({ length: n }, () => []);
for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
const g = new Map();
if (!g.has('a')) g.set('a', []);
g.get('a').push('b');`,
    },
    rust: {
      body: [
        "Use `vec![vec![]; n]` with `usize` node ids. Convert LeetCode's `i32` ids once with `as usize`. For string nodes, `HashMap<String, Vec<String>>` with `entry(k).or_default().push(v)`.",
      ],
      snippet: `let mut adj = vec![vec![]; n];
for e in &edges {
    let (a, b) = (e[0] as usize, e[1] as usize);
    adj[a].push(b);
    adj[b].push(a);
}
use std::collections::HashMap;
let mut g: HashMap<&str, Vec<&str>> = HashMap::new();
g.entry("a").or_default().push("b");`,
    },
  },
  'counter': {
    cpp: {
      body: [
        "`unordered_map<T, int>` *is* a counter: `cnt[x]++` default-initializes missing keys to 0, the same as `defaultdict(int)`. For lowercase letters, an `int cnt[26]` or `array<int, 26>` is faster and comparable with `==`.",
      ],
      snippet: `unordered_map<int, int> cnt;
for (int x : nums) cnt[x]++;         // Counter(nums)
array<int, 26> a{}, b{};
for (char c : s) a[c - 'a']++;
bool anagram = a == b;               // arrays compare element-wise
unordered_map<string, vector<string>> groups;
groups[key].push_back(word);         // defaultdict(list)`,
    },
    java: {
      body: [
        "`map.merge(x, 1, Integer::sum)` increments or inserts in one call. `computeIfAbsent(k, k -> new ArrayList<>()).add(v)` is `defaultdict(list)`. For letters, `int[26]` compared with `Arrays.equals`.",
      ],
      snippet: `Map<Integer, Integer> cnt = new HashMap<>();
for (int x : nums) cnt.merge(x, 1, Integer::sum);   // Counter(nums)
int[] a = new int[26];
for (char c : s.toCharArray()) a[c - 'a']++;
Map<String, List<String>> groups = new HashMap<>();
groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);`,
    },
    js: {
      body: [
        "`m.set(x, (m.get(x) ?? 0) + 1)` is the counting idiom. For letters, use an `Array(26).fill(0)` indexed by `c.charCodeAt(0) - 97`, and compare with `join()` or a loop.",
      ],
      snippet: `const cnt = new Map();
for (const x of nums) cnt.set(x, (cnt.get(x) ?? 0) + 1);
const a = new Array(26).fill(0);
for (const c of s) a[c.charCodeAt(0) - 97]++;
const groups = new Map();
(groups.get(key) ?? groups.set(key, []).get(key)).push(word);   // defaultdict(list)`,
    },
    rust: {
      body: [
        "`*cnt.entry(x).or_insert(0) += 1` counts, and `entry(k).or_default().push(v)` is `defaultdict(list)`. For letters, `[i32; 26]` (or `[u8; 26]`) arrays implement `==` and `Hash`, so they can even be HashMap keys (as in Group Anagrams).",
      ],
      snippet: `use std::collections::HashMap;

let mut cnt: HashMap<i32, i32> = HashMap::new();
for &x in &nums { *cnt.entry(x).or_insert(0) += 1; }
let mut a = [0u8; 26];
for b in s.bytes() { a[(b - b'a') as usize] += 1; }
let mut groups: HashMap<[u8; 26], Vec<String>> = HashMap::new();
groups.entry(a).or_default().push(word);`,
    },
  },
  'union-find': {
    cpp: {
      body: [
        "Use `vector<int> parent(n)` filled by `iota(parent.begin(), parent.end(), 0)` (from <numeric>). A `find` lambda capturing by reference with path halving keeps it short. Add `rank`/`size` vectors for union by size.",
      ],
      snippet: `vector<int> parent(n);
iota(parent.begin(), parent.end(), 0);
auto find = [&](int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];   // path halving
    return x;
};
auto unite = [&](int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    parent[a] = b; return true;
};`,
    },
    java: {
      body: [
        "Keep an `int[] parent` field with a private `find` method. Java lambdas can't recurse easily and can't reassign captured locals, so a method or a small `DSU` class is the norm.",
      ],
      snippet: `class DSU {
    int[] parent;
    DSU(int n) { parent = new int[n]; for (int i = 0; i < n; i++) parent[i] = i; }
    int find(int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }
    boolean union(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        parent[a] = b; return true;
    }
}`,
    },
    js: {
      body: [
        "`Array.from({length: n}, (_, i) => i)` creates the parent array. Closures can mutate it freely, so `find` can be a local arrow function.",
      ],
      snippet: `const parent = Array.from({ length: n }, (_, i) => i);
const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
};
const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra === rb) return false;
    parent[ra] = rb; return true;
};`,
    },
    rust: {
      body: [
        "Closures that mutate captured state fight the borrow checker. Use a nested `fn find(parent: &mut Vec<usize>, x: usize)` or a small `struct Dsu` with methods. Build `(0..n).collect()` for the parent vector.",
      ],
      snippet: `struct Dsu { parent: Vec<usize> }
impl Dsu {
    fn new(n: usize) -> Self { Dsu { parent: (0..n).collect() } }
    fn find(&mut self, mut x: usize) -> usize {
        while self.parent[x] != x {
            self.parent[x] = self.parent[self.parent[x]];
            x = self.parent[x];
        }
        x
    }
    fn union(&mut self, a: usize, b: usize) -> bool {
        let (ra, rb) = (self.find(a), self.find(b));
        if ra == rb { return false; }
        self.parent[ra] = rb;
        true
    }
}`,
    },
  },
  'bst': {
    cpp: {
      body: [
        "The tree-shaped BST problems use `TreeNode*` as usual. The standard library's own balanced BSTs are `std::set`/`std::map`: `lower_bound(x)` (first ≥ x), `upper_bound(x)` (first > x) and `prev(it)` answer floor and ceiling queries in O(log n).",
      ],
      ops: [["s.lower_bound(x)", "O(log n): first ≥ x"], ["s.upper_bound(x)", "O(log n): first > x"], ["*s.begin() / *s.rbegin()", "min / max"]],
      snippet: `set<int> s = {1, 4, 9};
auto it = s.lower_bound(5);          // -> 9
if (it != s.begin()) {
    int floorVal = *prev(it);        // 4: largest < 5
}
map<int, string> m;                  // ordered keys
auto lt = m.upper_bound(3);`,
    },
    java: {
      body: [
        "`TreeMap`/`TreeSet` are red-black BSTs with handy navigation: `floorKey`, `ceilingKey`, `lowerKey`, `higherKey`, `firstKey`, `lastKey` and `headMap`/`tailMap`. They return `null` when there's no such key. Time Based Key-Value Store becomes one line with `floorEntry`.",
      ],
      ops: [["floorKey(x) / ceilingKey(x)", "O(log n)"], ["firstKey() / lastKey()", "O(log n)"], ["pollFirstEntry()", "O(log n)"]],
      snippet: `TreeMap<Integer, String> m = new TreeMap<>();
m.put(1, "a"); m.put(4, "b"); m.put(9, "c");
Integer fl = m.floorKey(5);          // 4
Integer ce = m.ceilingKey(5);        // 9
Map.Entry<Integer, String> e = m.floorEntry(5);
TreeSet<Integer> s = new TreeSet<>(List.of(1, 4, 9));`,
    },
    js: {
      body: [
        "JS has no built-in sorted map. For BST problems the `TreeNode` objects are all you need. For floor/ceiling over a growing sorted array, binary-search the array yourself (insertion is O(n), which is often fine).",
      ],
      snippet: `// first index with a[i] >= x (like bisect_left)
function lowerBound(a, x) {
    let lo = 0, hi = a.length;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (a[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}`,
    },
    rust: {
      body: [
        "`BTreeMap`/`BTreeSet` are ordered B-trees. `range(..=x).next_back()` is floor and `range(x..).next()` is ceiling. Both return `Option`, and `first_key_value`/`last_key_value`/`pop_first` give the extremes.",
      ],
      ops: [["m.range(..=x).next_back()", "floor, O(log n)"], ["m.range(x..).next()", "ceiling, O(log n)"], ["m.first_key_value() / pop_first()", "min"]],
      snippet: `use std::collections::BTreeMap;

let m = BTreeMap::from([(1, "a"), (4, "b"), (9, "c")]);
let floor = m.range(..=5).next_back();   // Some((&4, &"b"))
let ceil = m.range(5..).next();          // Some((&9, &"c"))
let smallest = m.first_key_value();`,
    },
  },
}
