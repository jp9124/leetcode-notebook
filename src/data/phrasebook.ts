import type { Lang } from '../lang'

export type Row = { task: string; note?: string } & Record<Lang, string>
export const PHRASEBOOK: { group: string; rows: Row[] }[] = [
  {
    group: 'Hash maps & sets',
    rows: [
      { task: 'Create a map', python: 'd = {}', cpp: 'unordered_map<string, int> d;', java: 'Map<String, Integer> d = new HashMap<>();', js: 'const d = new Map();', rust: 'let mut d: HashMap<String, i32> = HashMap::new();' },
      { task: 'Look up with a default', note: 'In C++, d[k] inserts a 0 when the key is missing, so check with count first if that matters.', python: 'd.get(k, 0)', cpp: 'd.count(k) ? d[k] : 0', java: 'd.getOrDefault(k, 0)', js: 'd.get(k) ?? 0', rust: '*d.get(&k).unwrap_or(&0)' },
      { task: 'Count occurrences', python: 'cnt = Counter(xs)\ncnt[x] += 1', cpp: 'cnt[x]++;', java: 'cnt.merge(x, 1, Integer::sum);', js: 'cnt.set(x, (cnt.get(x) ?? 0) + 1);', rust: '*cnt.entry(x).or_insert(0) += 1;' },
      { task: 'Membership', python: 'k in d', cpp: 'd.count(k)   // C++20: d.contains(k)', java: 'd.containsKey(k)', js: 'd.has(k)', rust: 'd.contains_key(&k)' },
      { task: 'Group into lists', python: 'g = defaultdict(list)\ng[key].append(x)', cpp: 'g[key].push_back(x);', java: 'g.computeIfAbsent(key, k -> new ArrayList<>()).add(x);', js: 'if (!g.has(key)) g.set(key, []);\ng.get(key).push(x);', rust: 'g.entry(key).or_default().push(x);' },
      { task: 'Composite keys (r, c)', note: 'JS Map compares arrays by identity, so use a string key. unordered_map has no hash for pair, so use std::map or encode the pair as one number.', python: 'd[(r, c)] = 1', cpp: 'map<pair<int, int>, int> d;\nd[{r, c}] = 1;', java: 'd.put(r + "," + c, 1);', js: 'd.set(`${r},${c}`, 1);', rust: 'd.insert((r, c), 1);' },
      { task: 'Set: add and check', python: 's = set()\ns.add(x); x in s', cpp: 'unordered_set<int> s;\ns.insert(x); s.count(x);', java: 'Set<Integer> s = new HashSet<>();\ns.add(x); s.contains(x);', js: 'const s = new Set();\ns.add(x); s.has(x);', rust: 'let mut s = HashSet::new();\ns.insert(x); s.contains(&x);' },
      { task: 'Insert and learn whether it was new', python: 'new = x not in s\ns.add(x)', cpp: 'bool fresh = s.insert(x).second;', java: 'boolean fresh = s.add(x);', js: 'const fresh = !s.has(x);\ns.add(x);', rust: 'let fresh = s.insert(x);' },
    ],
  },
  {
    group: 'Stacks, queues & heaps',
    rows: [
      { task: 'Stack push / top / pop', note: 'In C++, pop_back() returns nothing, so read back() first. In Rust, pop() returns an Option.', python: 'st.append(x)\nst[-1]\nst.pop()', cpp: 'st.push_back(x);\nst.back();\nst.pop_back();', java: 'Deque<Integer> st = new ArrayDeque<>();\nst.push(x); st.peek(); st.pop();', js: 'st.push(x);\nst.at(-1);\nst.pop();', rust: 'st.push(x);\nst.last();\nst.pop(); // Option<T>' },
      { task: 'Queue / deque', note: 'JS has no deque, and Array.shift() is O(n). Keep a head index instead.', python: 'q = deque([s])\nq.append(x); q.popleft()', cpp: 'deque<int> q{s};\nq.push_back(x); q.front(); q.pop_front();', java: 'Deque<Integer> q = new ArrayDeque<>();\nq.offer(x); q.poll();', js: 'const q = [s]; let head = 0;\nq.push(x); q[head++];', rust: 'let mut q = VecDeque::from([s]);\nq.push_back(x); q.pop_front();' },
      { task: 'Min-heap', note: 'JS has no built-in heap. LeetCode ships @datastructures-js/priority-queue, but its API has changed between versions, so these solutions use a small hand-written heap.', python: 'heapq.heappush(h, x)\nh[0]\nheapq.heappop(h)', cpp: 'priority_queue<int, vector<int>, greater<int>> pq;\npq.push(x); pq.top(); pq.pop();', java: 'PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.offer(x); pq.peek(); pq.poll();', js: 'class MinHeap { /* push, pop, peek */ }', rust: 'let mut h = BinaryHeap::new();\nh.push(Reverse(x)); h.pop();' },
      { task: 'Max-heap', python: 'heapq.heappush(h, -x)\n-heapq.heappop(h)', cpp: 'priority_queue<int> pq;   // max by default', java: 'new PriorityQueue<Integer>(Collections.reverseOrder())', js: 'new Heap((a, b) => b - a)', rust: 'BinaryHeap::<i32>::new()   // max by default' },
      { task: 'Heap ordered by a key', python: 'heappush(h, (dist, node))', cpp: 'priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;\npq.push({dist, node});', java: 'new PriorityQueue<int[]>((a, b) -> a[0] - b[0])', js: 'new Heap((a, b) => a[0] - b[0])', rust: 'h.push(Reverse((dist, node)));' },
    ],
  },
  {
    group: 'Sorting & searching',
    rows: [
      { task: 'Sort numbers', note: 'JavaScript\'s default sort compares as strings, so [10, 9].sort() gives [10, 9]. Always pass a comparator.', python: 'a.sort()', cpp: 'sort(a.begin(), a.end());', java: 'Arrays.sort(a);', js: 'a.sort((x, y) => x - y);', rust: 'a.sort();   // or sort_unstable()' },
      { task: 'Sort by a key', python: 'a.sort(key=lambda p: p[0])', cpp: 'sort(a.begin(), a.end(), [](auto& x, auto& y) { return x[0] < y[0]; });', java: 'Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));', js: 'a.sort((x, y) => x[0] - y[0]);', rust: 'a.sort_by_key(|p| p[0]);' },
      { task: 'Sort descending', python: 'a.sort(reverse=True)', cpp: 'sort(a.rbegin(), a.rend());', java: 'list.sort(Collections.reverseOrder());', js: 'a.sort((x, y) => y - x);', rust: 'a.sort_by(|x, y| y.cmp(x));' },
      { task: 'First index ≥ x (lower bound)', python: 'bisect_left(a, x)', cpp: 'lower_bound(a.begin(), a.end(), x) - a.begin()', java: '// Arrays.binarySearch only finds exact matches;\n// write the loop yourself', js: '// no built-in: write the loop', rust: 'a.partition_point(|&v| v < x)' },
    ],
  },
  {
    group: 'Strings & characters',
    rows: [
      { task: 'Index a character', note: 'Rust strings are UTF-8 and can\'t be indexed by position. For ASCII input, work with as_bytes().', python: 's[i]', cpp: 's[i]', java: 's.charAt(i)', js: 's[i]', rust: 's.as_bytes()[i]   // u8' },
      { task: 'Letter → 0..25', python: 'ord(c) - ord("a")', cpp: "c - 'a'", java: "c - 'a'", js: 'c.charCodeAt(0) - 97', rust: "(b - b'a') as usize" },
      { task: 'Build a string', python: '"".join(parts)', cpp: 'string s;\ns += c;', java: 'StringBuilder sb = new StringBuilder();\nsb.append(c); sb.toString();', js: 'parts.join("")', rust: 'let mut s = String::new();\ns.push(c);' },
      { task: 'Substring [i, j)', note: 'The second argument to C++ substr is a length, not an end index.', python: 's[i:j]', cpp: 's.substr(i, j - i)', java: 's.substring(i, j)', js: 's.slice(i, j)', rust: '&s[i..j]' },
      { task: 'Reverse', python: 's[::-1]', cpp: 'string(s.rbegin(), s.rend())', java: 'new StringBuilder(s).reverse().toString()', js: '[...s].reverse().join("")', rust: 's.chars().rev().collect::<String>()' },
      { task: 'Alphanumeric / lowercase', python: 'c.isalnum()\nc.lower()', cpp: 'isalnum(c)\ntolower(c)', java: 'Character.isLetterOrDigit(c)\nCharacter.toLowerCase(c)', js: '/[a-z0-9]/i.test(c)\nc.toLowerCase()', rust: 'c.is_ascii_alphanumeric()\nc.to_ascii_lowercase()' },
      { task: 'Sorted letters as a key', python: '"".join(sorted(s))', cpp: 'string k = s; sort(k.begin(), k.end());', java: 'char[] k = s.toCharArray(); Arrays.sort(k);\nString key = new String(k);', js: '[...s].sort().join("")', rust: 'let mut k: Vec<u8> = s.bytes().collect(); k.sort();' },
    ],
  },
  {
    group: 'Arrays & numbers',
    rows: [
      { task: '2-D grid of zeros', note: 'In JS, Array(R).fill([]) makes every row the same array. Use Array.from.', python: '[[0] * C for _ in range(R)]', cpp: 'vector<vector<int>> g(R, vector<int>(C));', java: 'int[][] g = new int[R][C];', js: 'Array.from({ length: R }, () => Array(C).fill(0))', rust: 'vec![vec![0; C]; R]' },
      { task: 'Iterate with index', python: 'for i, x in enumerate(a):', cpp: 'for (int i = 0; i < (int)a.size(); i++)', java: 'for (int i = 0; i < a.length; i++)', js: 'for (const [i, x] of a.entries())', rust: 'for (i, &x) in a.iter().enumerate()' },
      { task: '"Infinity"', python: 'float("inf")', cpp: 'INT_MAX   // or LLONG_MAX', java: 'Integer.MAX_VALUE', js: 'Infinity', rust: 'i32::MAX' },
      { task: 'Min / max', python: 'min(a, b)\nmax(arr)', cpp: 'min(a, b)\n*max_element(v.begin(), v.end())', java: 'Math.min(a, b)\nArrays.stream(arr).max().getAsInt()', js: 'Math.min(a, b)\nMath.max(...arr)', rust: 'a.min(b)\n*v.iter().max().unwrap()' },
      { task: 'Sum', python: 'sum(a)', cpp: 'accumulate(v.begin(), v.end(), 0)   // 0LL for long long', java: 'Arrays.stream(a).sum()', js: 'a.reduce((x, y) => x + y, 0)', rust: 'v.iter().sum::<i32>()' },
      { task: 'Floor division and modulo', note: 'Only Python floors. The others truncate toward zero, so -7 / 2 is -3 and -7 % 2 is -1.', python: 'a // b\na % b', cpp: 'a / b\n((a % b) + b) % b', java: 'Math.floorDiv(a, b)\nMath.floorMod(a, b)', js: 'Math.floor(a / b)\n((a % b) + b) % b', rust: 'a.div_euclid(b)\na.rem_euclid(b)' },
      { task: 'Overflow', python: '# ints never overflow', cpp: 'long long x = 1LL * a * b;', java: 'long x = (long) a * b;', js: '// exact up to 2^53; BigInt beyond', rust: 'a.checked_mul(b)   // None on overflow' },
      { task: 'Count set bits', python: 'bin(x).count("1")', cpp: '__builtin_popcount(x)', java: 'Integer.bitCount(x)', js: 'let c = 0; for (; x; x &= x - 1) c++;', rust: 'x.count_ones()' },
    ],
  },
  {
    group: 'Nodes, recursion & memory',
    rows: [
      { task: 'Tree node type', note: 'LeetCode\'s Rust TreeNode is Option<Rc<RefCell<TreeNode>>>: shared ownership with runtime borrow checks.', python: 'node.left', cpp: 'node->left', java: 'node.left', js: 'node.left', rust: 'node.borrow().left.clone()' },
      { task: 'Null check', python: 'if not node:', cpp: 'if (!node)', java: 'if (node == null)', js: 'if (!node)', rust: 'if let Some(n) = node { … }' },
      { task: 'Closure that recurses', note: 'Rust closures can\'t call themselves, so write a nested fn and pass the state in as &mut.', python: 'def dfs(i): …', cpp: 'function<int(int)> dfs = [&](int i) { … };', java: '// a private method; fields hold the shared state', js: 'const dfs = (i) => { … };', rust: 'fn dfs(i: usize, memo: &mut Vec<i32>) -> i32 { … }' },
      { task: 'Memoize', python: '@cache\ndef f(i, j): …', cpp: 'vector<vector<int>> memo(m, vector<int>(n, -1));', java: 'int[][] memo = new int[m][n]; // fill with -1', js: 'const memo = new Map();   // key `${i},${j}`', rust: 'let mut memo = vec![vec![-1; n]; m];' },
    ],
  },
]
