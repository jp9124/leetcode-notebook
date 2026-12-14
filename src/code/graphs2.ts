import type { ImplTable } from '../lang'

const JS_HEAP = '`Heap` is the small binary heap written out in Merge k Sorted Lists, and on the Heap concept page. JS has no built-in priority queue.'

export const GRAPHS2: ImplTable = {
  'clone-graph': {
    cpp: `class Solution {
    unordered_map<Node*, Node*> clones;         // original -> copy
public:
    Node* cloneGraph(Node* node) {
        if (!node) @@2
            return nullptr; @@3
        auto it = clones.find(node); @@6
        if (it != clones.end()) @@6
            return it->second; @@7
        Node* copy = new Node(node->val); @@8
        clones[node] = copy;                    // register before recursing: handles cycles @@4,9
        for (Node* nb : node->neighbors) @@10
            copy->neighbors.push_back(cloneGraph(nb)); @@11
        return copy; @@12,13
    }
};`,
    java: `class Solution {
    private final Map<Node, Node> clones = new HashMap<>();   // original -> copy @@4

    public Node cloneGraph(Node node) {
        if (node == null) @@2
            return null; @@3
        if (clones.containsKey(node)) @@6
            return clones.get(node); @@7
        Node copy = new Node(node.val); @@8
        clones.put(node, copy);                 // register before recursing: handles cycles @@9
        for (Node nb : node.neighbors) @@10
            copy.neighbors.add(cloneGraph(nb)); @@11
        return copy; @@12,13
    }
}`,
    js: `function cloneGraph(node) {
    if (!node) @@2
        return null; @@3
    const clones = new Map();               // original -> copy @@4
    const dfs = (n) => { @@5
        if (clones.has(n)) @@6
            return clones.get(n); @@7
        const copy = new Node(n.val); @@8
        clones.set(n, copy); @@9
        for (const nb of n.neighbors) @@10
            copy.neighbors.push(dfs(nb)); @@11
        return copy; @@12
    };
    return dfs(node); @@13
}`,
    rust: `use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

// LeetCode has no Rust version: a graph with cycles needs shared ownership.
pub struct Node { pub val: i32, pub neighbors: Vec<Rc<RefCell<Node>>> }
type Ref = Rc<RefCell<Node>>;

pub fn clone_graph(node: Option<Ref>) -> Option<Ref> {
    fn dfs(n: &Ref, clones: &mut HashMap<*const RefCell<Node>, Ref>) -> Ref { @@5
        if let Some(c) = clones.get(&Rc::as_ptr(n)) { @@6
            return c.clone(); @@7
        }
        let copy = Rc::new(RefCell::new(Node { val: n.borrow().val, neighbors: vec![] })); @@8
        clones.insert(Rc::as_ptr(n), copy.clone()); @@9
        for nb in &n.borrow().neighbors { @@10
            let c = dfs(nb, clones); @@11
            copy.borrow_mut().neighbors.push(c); @@11
        }
        copy @@12
    }
    let mut clones = HashMap::new(); @@4
    node.map(|n| dfs(&n, &mut clones)) @@2,3,13
}`,
    notes: {
      cpp: 'Node pointers are the map keys. The map is a member so that the recursive `cloneGraph` calls share it.',
      java: '`Node` doesn\'t override `equals` or `hashCode`, so the `HashMap` keys by identity, which is what we want.',
      js: 'A `Map` keys objects by identity, so the original nodes themselves are the keys.',
      rust: 'Cyclic graphs need `Rc<RefCell<Node>>`. The clone map is keyed by `Rc::as_ptr`, the node\'s address.',
    },
  },
  'graph-valid-tree': {
    cpp: `class Solution {
public:
    bool validTree(int n, vector<vector<int>>& edges) {
        if ((int)edges.size() != n - 1) @@2
            return false; @@3
        vector<int> parent(n); @@4
        iota(parent.begin(), parent.end(), 0); @@4
        auto find = [&](int x) { @@5
            while (parent[x] != x) { @@6
                parent[x] = parent[parent[x]]; @@7
                x = parent[x]; @@8
            }
            return x; @@9
        };
        for (auto& e : edges) { @@10
            int ra = find(e[0]), rb = find(e[1]); @@11
            if (ra == rb) @@12
                return false;                   // a and b already connected -> cycle @@13
            parent[ra] = rb; @@14
        }
        return true; @@15
    }
};`,
    java: `class Solution {
    private int[] parent;

    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) @@2
            return false; @@3
        parent = new int[n]; @@4
        for (int i = 0; i < n; i++) parent[i] = i; @@4
        for (int[] e : edges) { @@10
            int ra = find(e[0]), rb = find(e[1]); @@11
            if (ra == rb) @@12
                return false;                   // a and b already connected -> cycle @@13
            parent[ra] = rb; @@14
        }
        return true; @@15
    }

    private int find(int x) { @@5
        while (parent[x] != x) { @@6
            parent[x] = parent[parent[x]]; @@7
            x = parent[x]; @@8
        }
        return x; @@9
    }
}`,
    js: `function validTree(n, edges) {
    if (edges.length !== n - 1) @@2
        return false; @@3
    const parent = Array.from({ length: n }, (_, i) => i); @@4
    const find = (x) => { @@5
        while (parent[x] !== x) { @@6
            parent[x] = parent[parent[x]]; @@7
            x = parent[x]; @@8
        }
        return x; @@9
    };
    for (const [a, b] of edges) { @@10
        const ra = find(a), rb = find(b); @@11
        if (ra === rb) @@12
            return false;                   // a and b already connected -> cycle @@13
        parent[ra] = rb; @@14
    }
    return true; @@15
}`,
    rust: `impl Solution {
    pub fn valid_tree(n: i32, edges: Vec<Vec<i32>>) -> bool {
        if edges.len() as i32 != n - 1 { @@2
            return false; @@3
        }
        let mut parent: Vec<usize> = (0..n as usize).collect(); @@4
        fn find(parent: &mut Vec<usize>, mut x: usize) -> usize { @@5
            while parent[x] != x { @@6
                parent[x] = parent[parent[x]]; @@7
                x = parent[x]; @@8
            }
            x @@9
        }
        for e in &edges { @@10
            let (ra, rb) = (find(&mut parent, e[0] as usize), find(&mut parent, e[1] as usize)); @@11
            if ra == rb { @@12
                return false;                   // a and b already connected -> cycle @@13
            }
            parent[ra] = rb; @@14
        }
        true @@15
    }
}`,
  },
  'number-of-connected-components-in-an-undirected-graph': {
    cpp: `class Solution {
public:
    int countComponents(int n, vector<vector<int>>& edges) {
        vector<int> parent(n); @@2
        iota(parent.begin(), parent.end(), 0); @@2
        auto find = [&](int x) { @@3
            while (parent[x] != x) { @@4
                parent[x] = parent[parent[x]]; @@5
                x = parent[x]; @@6
            }
            return x; @@7
        };
        int count = n; @@8
        for (auto& e : edges) { @@9
            int ra = find(e[0]), rb = find(e[1]); @@10
            if (ra != rb) { @@11
                parent[ra] = rb; @@12
                count--; @@13
            }
        }
        return count; @@14
    }
};`,
    java: `class Solution {
    private int[] parent;

    public int countComponents(int n, int[][] edges) {
        parent = new int[n]; @@2
        for (int i = 0; i < n; i++) parent[i] = i; @@2
        int count = n; @@8
        for (int[] e : edges) { @@9
            int ra = find(e[0]), rb = find(e[1]); @@10
            if (ra != rb) { @@11
                parent[ra] = rb; @@12
                count--; @@13
            }
        }
        return count; @@14
    }

    private int find(int x) { @@3
        while (parent[x] != x) { @@4
            parent[x] = parent[parent[x]]; @@5
            x = parent[x]; @@6
        }
        return x; @@7
    }
}`,
    js: `function countComponents(n, edges) {
    const parent = Array.from({ length: n }, (_, i) => i); @@2
    const find = (x) => { @@3
        while (parent[x] !== x) { @@4
            parent[x] = parent[parent[x]]; @@5
            x = parent[x]; @@6
        }
        return x; @@7
    };
    let count = n; @@8
    for (const [a, b] of edges) { @@9
        const ra = find(a), rb = find(b); @@10
        if (ra !== rb) { @@11
            parent[ra] = rb; @@12
            count--; @@13
        }
    }
    return count; @@14
}`,
    rust: `impl Solution {
    pub fn count_components(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let mut parent: Vec<usize> = (0..n as usize).collect(); @@2
        fn find(parent: &mut Vec<usize>, mut x: usize) -> usize { @@3
            while parent[x] != x { @@4
                parent[x] = parent[parent[x]]; @@5
                x = parent[x]; @@6
            }
            x @@7
        }
        let mut count = n; @@8
        for e in &edges { @@9
            let (ra, rb) = (find(&mut parent, e[0] as usize), find(&mut parent, e[1] as usize)); @@10
            if ra != rb { @@11
                parent[ra] = rb; @@12
                count -= 1; @@13
            }
        }
        count @@14
    }
}`,
  },
  'reconstruct-itinerary': {
    cpp: `class Solution {
    unordered_map<string, vector<string>> adj;
    vector<string> route; @@7
    void visit(const string& a) { @@8
        auto& out = adj[a];
        while (!out.empty()) { @@9
            string nxt = out.back(); out.pop_back(); @@10
            visit(nxt); @@10
        }
        route.push_back(a);                     // stuck: a ends what is left @@11
    }
public:
    vector<string> findItinerary(vector<vector<string>>& tickets) {
        sort(tickets.rbegin(), tickets.rend()); @@5
        for (auto& t : tickets) @@5
            adj[t[0]].push_back(t[1]);          // reversed, so back() is the smallest @@6
        visit("JFK"); @@12
        reverse(route.begin(), route.end()); @@13
        return route; @@13
    }
};`,
    java: `class Solution {
    private final Map<String, PriorityQueue<String>> adj = new HashMap<>();
    private final LinkedList<String> route = new LinkedList<>(); @@7

    public List<String> findItinerary(List<List<String>> tickets) {
        for (List<String> t : tickets) @@5
            adj.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).offer(t.get(1));   // smallest first @@6
        visit("JFK"); @@12
        return route; @@13
    }

    private void visit(String a) { @@8
        PriorityQueue<String> out = adj.get(a);
        while (out != null && !out.isEmpty()) @@9
            visit(out.poll()); @@10
        route.addFirst(a);                      // stuck: prepend, so no reversal needed @@11,13
    }
}`,
    js: `function findItinerary(tickets) {
    const adj = new Map(); @@4
    for (const [src, dst] of [...tickets].sort().reverse()) { @@5
        if (!adj.has(src)) adj.set(src, []); @@6
        adj.get(src).push(dst);             // reversed, so pop() gives the smallest @@6
    }
    const route = []; @@7
    const visit = (a) => { @@8
        const out = adj.get(a) ?? [];
        while (out.length) @@9
            visit(out.pop()); @@10
        route.push(a);                      // stuck: a ends what is left @@11
    };
    visit('JFK'); @@12
    return route.reverse(); @@13
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn find_itinerary(mut tickets: Vec<Vec<String>>) -> Vec<String> {
        fn visit(a: &str, adj: &mut HashMap<String, Vec<String>>, route: &mut Vec<String>) { @@8
            while let Some(nxt) = adj.get_mut(a).and_then(|v| v.pop()) { @@9,10
                visit(&nxt, adj, route); @@10
            }
            route.push(a.to_string());          // stuck: a ends what is left @@11
        }
        tickets.sort_unstable_by(|x, y| y.cmp(x)); @@5
        let mut adj: HashMap<String, Vec<String>> = HashMap::new(); @@4
        for t in tickets { @@5
            let mut it = t.into_iter();
            let (src, dst) = (it.next().unwrap(), it.next().unwrap());
            adj.entry(src).or_default().push(dst);   // reversed, so pop() gives the smallest @@6
        }
        let mut route = vec![]; @@7
        visit("JFK", &mut adj, &mut route); @@12
        route.reverse(); @@13
        route @@13
    }
}`,
    notes: {
      cpp: 'Sorting `tickets` in reverse (`rbegin`/`rend`) means each `vector` gives up its smallest destination with `back()`/`pop_back()` in O(1).',
      java: 'A `PriorityQueue<String>` per airport hands out destinations in lexical order. `LinkedList.addFirst` builds the route already reversed.',
      js: 'Arrays sort lexicographically by default, and for `[src, dst]` pairs that is exactly the order you want, so no comparator is needed this time.',
      rust: '`adj.get_mut(a).and_then(|v| v.pop())` takes the next ticket. The mutable borrow ends before the recursive call, so the borrow checker is satisfied.',
    },
  },
  'min-cost-to-connect-all-points': {
    cpp: `class Solution {
public:
    int minCostConnectPoints(vector<vector<int>>& points) {
        int n = points.size(), total = 0; @@4,5
        vector<bool> seen(n); @@5
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;   // (cost, point) @@6
        heap.push({0, 0}); @@6
        for (int added = 0; added < n; ) { @@7
            auto [cost, i] = heap.top(); heap.pop(); @@8
            if (seen[i]) @@9
                continue;                       // stale entry @@10
            seen[i] = true; added++; @@11
            total += cost; @@12
            for (int j = 0; j < n; j++) @@14
                if (!seen[j]) @@15
                    heap.push({abs(points[i][0] - points[j][0]) + abs(points[i][1] - points[j][1]), j}); @@16,17
        }
        return total; @@18
    }
};`,
    java: `class Solution {
    public int minCostConnectPoints(int[][] points) {
        int n = points.length, total = 0, added = 0; @@4,5
        boolean[] seen = new boolean[n]; @@5
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // {cost, point} @@6
        heap.offer(new int[] {0, 0}); @@6
        while (added < n) { @@7
            int[] top = heap.poll(); @@8
            int cost = top[0], i = top[1]; @@8
            if (seen[i]) @@9
                continue;                       // stale entry @@10
            seen[i] = true; added++; @@11
            total += cost; @@12
            for (int j = 0; j < n; j++) @@14
                if (!seen[j]) @@15
                    heap.offer(new int[] {Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]), j}); @@16,17
        }
        return total; @@18
    }
}`,
    js: `function minCostConnectPoints(points) {
    const n = points.length; @@4
    const seen = new Set(); let total = 0; @@5
    const heap = new Heap((a, b) => a[0] < b[0]); @@6
    heap.push([0, 0]);                      // [cost to connect, point] @@6
    while (seen.size < n) { @@7
        const [cost, i] = heap.pop(); @@8
        if (seen.has(i)) @@9
            continue;                       // stale entry @@10
        seen.add(i); @@11
        total += cost; @@12
        const [xi, yi] = points[i]; @@13
        for (let j = 0; j < n; j++) @@14
            if (!seen.has(j)) { @@15
                const [xj, yj] = points[j]; @@16
                heap.push([Math.abs(xi - xj) + Math.abs(yi - yj), j]); @@17
            }
    }
    return total; @@18
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost_connect_points(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len(); @@4
        let (mut seen, mut added, mut total) = (vec![false; n], 0, 0); @@5
        let mut heap = BinaryHeap::from([Reverse((0, 0usize))]);   // (cost, point) @@6
        while added < n { @@7
            let Reverse((cost, i)) = heap.pop().unwrap(); @@8
            if seen[i] { @@9
                continue;                       // stale entry @@10
            }
            seen[i] = true; @@11
            added += 1; @@11
            total += cost; @@12
            for j in 0..n { @@14
                if !seen[j] { @@15
                    let d = (points[i][0] - points[j][0]).abs() + (points[i][1] - points[j][1]).abs(); @@16
                    heap.push(Reverse((d, j))); @@17
                }
            }
        }
        total @@18
    }
}`,
    notes: {
      cpp: 'A `vector<bool> seen` plus a counter stands in for `len(seen)`. `greater<>` turns the pair heap into a min-heap.',
      js: JS_HEAP,
      rust: 'Destructuring `let Reverse((cost, i)) = ...` unwraps the min-heap wrapper and the tuple together.',
    },
  },
  'network-delay-time': {
    cpp: `class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<vector<pair<int, int>>> adj(n + 1); @@5
        for (auto& t : times) @@6
            adj[t[0]].push_back({t[1], t[2]}); @@7
        vector<int> dist(n + 1, -1);            // -1 = not settled yet @@8
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap; @@9
        heap.push({0, k}); @@9
        while (!heap.empty()) { @@10
            auto [d, u] = heap.top(); heap.pop(); @@11
            if (dist[u] != -1) @@12
                continue; @@13
            dist[u] = d;                        // the first pop is the shortest distance @@14
            for (auto [v, w] : adj[u]) @@15
                if (dist[v] == -1) @@16
                    heap.push({d + w, v}); @@17
        }
        int best = 0; @@18
        for (int u = 1; u <= n; u++) { @@18
            if (dist[u] == -1) return -1; @@18
            best = max(best, dist[u]); @@18
        }
        return best; @@18
    }
};`,
    java: `class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> adj = new ArrayList<>(); @@5
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>()); @@5
        for (int[] t : times) @@6
            adj.get(t[0]).add(new int[] {t[1], t[2]}); @@7
        int[] dist = new int[n + 1]; @@8
        Arrays.fill(dist, -1);                  // -1 = not settled yet @@8
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]); @@9
        heap.offer(new int[] {0, k}); @@9
        while (!heap.isEmpty()) { @@10
            int[] top = heap.poll(); @@11
            int d = top[0], u = top[1]; @@11
            if (dist[u] != -1) @@12
                continue; @@13
            dist[u] = d;                        // the first pop is the shortest distance @@14
            for (int[] e : adj.get(u)) @@15
                if (dist[e[0]] == -1) @@16
                    heap.offer(new int[] {d + e[1], e[0]}); @@17
        }
        int best = 0; @@18
        for (int u = 1; u <= n; u++) { @@18
            if (dist[u] == -1) return -1; @@18
            best = Math.max(best, dist[u]); @@18
        }
        return best; @@18
    }
}`,
    js: `function networkDelayTime(times, n, k) {
    const adj = new Map(); @@5
    for (const [u, v, w] of times) { @@6
        if (!adj.has(u)) adj.set(u, []); @@7
        adj.get(u).push([v, w]); @@7
    }
    const dist = new Map(); @@8
    const heap = new Heap((a, b) => a[0] < b[0]); @@9
    heap.push([0, k]); @@9
    while (heap.size) { @@10
        const [d, u] = heap.pop(); @@11
        if (dist.has(u)) @@12
            continue; @@13
        dist.set(u, d);                     // the first pop is the shortest distance @@14
        for (const [v, w] of adj.get(u) ?? []) @@15
            if (!dist.has(v)) @@16
                heap.push([d + w, v]); @@17
    }
    return dist.size === n ? Math.max(...dist.values()) : -1; @@18
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn network_delay_time(times: Vec<Vec<i32>>, n: i32, k: i32) -> i32 {
        let n = n as usize;
        let mut adj = vec![vec![]; n + 1]; @@5
        for t in &times { @@6
            adj[t[0] as usize].push((t[1] as usize, t[2])); @@7
        }
        let mut dist: Vec<Option<i32>> = vec![None; n + 1]; @@8
        let mut heap = BinaryHeap::from([Reverse((0, k as usize))]); @@9
        while let Some(Reverse((d, u))) = heap.pop() { @@10,11
            if dist[u].is_some() { @@12
                continue; @@13
            }
            dist[u] = Some(d);                  // the first pop is the shortest distance @@14
            for &(v, w) in &adj[u] { @@15
                if dist[v].is_none() { @@16
                    heap.push(Reverse((d + w, v))); @@17
                }
            }
        }
        // None anywhere -> some node unreachable; otherwise the max distance @@18
        dist[1..].iter().try_fold(0, |best, d| d.map(|d| best.max(d))).unwrap_or(-1) @@18
    }
}`,
    notes: {
      cpp: 'Nodes are labelled 1..n, so a `vector` of size n + 1 indexed directly replaces the dict. −1 marks "not settled yet".',
      java: '`PriorityQueue<int[]>` with a comparator on index 0 is the standard Dijkstra heap in Java.',
      js: JS_HEAP,
      rust: '`Option<i32>` marks settled nodes without a sentinel value. `try_fold` computes the maximum and stops at the first `None`.',
    },
  },
  'swim-in-rising-water': {
    cpp: `class Solution {
public:
    int swimInWater(vector<vector<int>>& grid) {
        int n = grid.size(); @@4
        priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> heap; @@5
        heap.push({grid[0][0], 0, 0});          // (highest elevation on the path, r, c) @@5
        vector<vector<bool>> seen(n, vector<bool>(n)); @@6
        seen[0][0] = true; @@6
        int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        while (!heap.empty()) { @@7
            auto [t, r, c] = heap.top(); heap.pop(); @@8
            if (r == n - 1 && c == n - 1) @@9
                return t; @@10
            for (int d = 0; d < 4; d++) { @@11
                int nr = r + dr[d], nc = c + dc[d]; @@12
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) { @@13
                    seen[nr][nc] = true; @@14
                    heap.push({max(t, grid[nr][nc]), nr, nc}); @@15
                }
            }
        }
        return -1;
    }
};`,
    java: `class Solution {
    public int swimInWater(int[][] grid) {
        int n = grid.length; @@4
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]); @@5
        heap.offer(new int[] {grid[0][0], 0, 0});   // {highest elevation on the path, r, c} @@5
        boolean[][] seen = new boolean[n][n]; @@6
        seen[0][0] = true; @@6
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!heap.isEmpty()) { @@7
            int[] top = heap.poll(); @@8
            int t = top[0], r = top[1], c = top[2]; @@8
            if (r == n - 1 && c == n - 1) @@9
                return t; @@10
            for (int[] d : dirs) { @@11
                int nr = r + d[0], nc = c + d[1]; @@12
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) { @@13
                    seen[nr][nc] = true; @@14
                    heap.offer(new int[] {Math.max(t, grid[nr][nc]), nr, nc}); @@15
                }
            }
        }
        return -1;
    }
}`,
    js: `function swimInWater(grid) {
    const n = grid.length; @@4
    const heap = new Heap((a, b) => a[0] < b[0]); @@5
    heap.push([grid[0][0], 0, 0]);          // [highest elevation on the path, r, c] @@5
    const seen = new Set(['0,0']); @@6
    while (heap.size) { @@7
        const [t, r, c] = heap.pop(); @@8
        if (r === n - 1 && c === n - 1) @@9
            return t; @@10
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { @@11
            const nr = r + dr, nc = c + dc; @@12
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen.has(nr + ',' + nc)) { @@13
                seen.add(nr + ',' + nc); @@14
                heap.push([Math.max(t, grid[nr][nc]), nr, nc]); @@15
            }
        }
    }
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn swim_in_water(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len() as i32; @@4
        let mut heap = BinaryHeap::from([Reverse((grid[0][0], 0i32, 0i32))]);   // (path max, r, c) @@5
        let mut seen = vec![vec![false; n as usize]; n as usize]; @@6
        seen[0][0] = true; @@6
        while let Some(Reverse((t, r, c))) = heap.pop() { @@7,8
            if r == n - 1 && c == n - 1 { @@9
                return t; @@10
            }
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@11
                let (nr, nc) = (r + dr, c + dc); @@12
                if nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr as usize][nc as usize] { @@13
                    seen[nr as usize][nc as usize] = true; @@14
                    heap.push(Reverse((t.max(grid[nr as usize][nc as usize]), nr, nc))); @@15
                }
            }
        }
        -1
    }
}`,
    notes: {
      cpp: '`tuple<int,int,int>` compares element by element, so `greater<>` orders the heap by the elevation first.',
      js: JS_HEAP,
      rust: 'Tuples inside `Reverse` give a min-heap ordered by the first field.',
    },
  },
  'cheapest-flights-within-k-stops': {
    cpp: `class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        const int INF = INT_MAX; @@2
        vector<int> prices(n, INF); @@3
        prices[src] = 0; @@4
        for (int round = 0; round <= k; round++) {   // at most k stops = k + 1 flights @@5
            vector<int> tmp = prices; @@6
            for (auto& f : flights) { @@7
                int u = f[0], v = f[1], w = f[2]; @@7
                if (prices[u] != INF && prices[u] + w < tmp[v]) @@8
                    tmp[v] = prices[u] + w; @@9
            }
            prices = move(tmp); @@10
        }
        return prices[dst] == INF ? -1 : prices[dst]; @@11
    }
};`,
    java: `class Solution {
    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        final int INF = Integer.MAX_VALUE; @@2
        int[] prices = new int[n]; @@3
        Arrays.fill(prices, INF); @@3
        prices[src] = 0; @@4
        for (int round = 0; round <= k; round++) {   // at most k stops = k + 1 flights @@5
            int[] tmp = prices.clone(); @@6
            for (int[] f : flights) { @@7
                int u = f[0], v = f[1], w = f[2]; @@7
                if (prices[u] != INF && prices[u] + w < tmp[v]) @@8
                    tmp[v] = prices[u] + w; @@9
            }
            prices = tmp; @@10
        }
        return prices[dst] == INF ? -1 : prices[dst]; @@11
    }
}`,
    js: `function findCheapestPrice(n, flights, src, dst, k) {
    let prices = new Array(n).fill(Infinity); @@2,3
    prices[src] = 0; @@4
    for (let round = 0; round <= k; round++) {   // at most k stops = k + 1 flights @@5
        const tmp = [...prices]; @@6
        for (const [u, v, w] of flights) @@7
            if (prices[u] + w < tmp[v]) @@8
                tmp[v] = prices[u] + w; @@9
        prices = tmp; @@10
    }
    return prices[dst] === Infinity ? -1 : prices[dst]; @@11
}`,
    rust: `impl Solution {
    pub fn find_cheapest_price(n: i32, flights: Vec<Vec<i32>>, src: i32, dst: i32, k: i32) -> i32 {
        let mut prices: Vec<Option<i32>> = vec![None; n as usize];   // None = unreachable so far @@2,3
        prices[src as usize] = Some(0); @@4
        for _ in 0..=k {                        // at most k stops = k + 1 flights @@5
            let mut tmp = prices.clone(); @@6
            for f in &flights { @@7
                let (u, v, w) = (f[0] as usize, f[1] as usize, f[2]); @@7
                if let Some(pu) = prices[u] { @@8
                    if tmp[v].map_or(true, |tv| pu + w < tv) { @@8
                        tmp[v] = Some(pu + w); @@9
                    }
                }
            }
            prices = tmp; @@10
        }
        prices[dst as usize].unwrap_or(-1) @@11
    }
}`,
    notes: {
      cpp: 'Check `prices[u] != INF` before adding, because `INT_MAX + w` overflows. `move(tmp)` hands the buffer over without a copy.',
      java: '`int[].clone()` is a shallow copy, and for primitives that is a full copy. The `!= INF` guard prevents overflow.',
      js: '`Infinity + w` is still `Infinity`, so JS needs no overflow guard here.',
      rust: '`Option<i32>` stands for "unreachable" instead of an infinity value, so overflow can\'t happen.',
    },
  },
  'insert-interval': {
    cpp: `class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        vector<vector<int>> res; @@2
        int s = newInterval[0], e = newInterval[1]; @@3
        size_t i = 0; @@4
        for (; i < intervals.size(); i++) { @@4
            int a = intervals[i][0], b = intervals[i][1]; @@4
            if (b < s)                          // entirely before @@5
                res.push_back({a, b}); @@6
            else if (a > e)                     // entirely after: done @@7
                break; @@8
            else {                              // overlap: absorb it @@9
                s = min(s, a); @@10
                e = max(e, b); @@10
            }
        }
        res.push_back({s, e}); @@8,11
        res.insert(res.end(), intervals.begin() + i, intervals.end()); @@8
        return res; @@8,11
    }
};`,
    java: `class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> res = new ArrayList<>(); @@2
        int s = newInterval[0], e = newInterval[1]; @@3
        int i = 0; @@4
        for (; i < intervals.length; i++) { @@4
            int a = intervals[i][0], b = intervals[i][1]; @@4
            if (b < s)                          // entirely before @@5
                res.add(intervals[i]); @@6
            else if (a > e)                     // entirely after: done @@7
                break; @@8
            else {                              // overlap: absorb it @@9
                s = Math.min(s, a); @@10
                e = Math.max(e, b); @@10
            }
        }
        res.add(new int[] {s, e}); @@8,11
        for (; i < intervals.length; i++) res.add(intervals[i]); @@8
        return res.toArray(new int[0][]); @@8,11
    }
}`,
    js: `function insert(intervals, newInterval) {
    const res = []; @@2
    let [s, e] = newInterval; @@3
    for (let i = 0; i < intervals.length; i++) { @@4
        const [a, b] = intervals[i]; @@4
        if (b < s)                          // entirely before @@5
            res.push([a, b]); @@6
        else if (a > e)                     // entirely after: done @@7
            return [...res, [s, e], ...intervals.slice(i)]; @@8
        else {                              // overlap: absorb it @@9
            s = Math.min(s, a); @@10
            e = Math.max(e, b); @@10
        }
    }
    return [...res, [s, e]]; @@11
}`,
    rust: `impl Solution {
    pub fn insert(intervals: Vec<Vec<i32>>, new_interval: Vec<i32>) -> Vec<Vec<i32>> {
        let mut res = vec![]; @@2
        let (mut s, mut e) = (new_interval[0], new_interval[1]); @@3
        let mut rest = intervals.into_iter().peekable(); @@4
        while let Some(iv) = rest.next_if(|iv| iv[0] <= e) { @@4,7
            if iv[1] < s {                      // entirely before @@5
                res.push(iv); @@6
            } else {                            // overlap: absorb it @@9
                s = s.min(iv[0]); @@10
                e = e.max(iv[1]); @@10
            }
        }
        res.push(vec![s, e]); @@8,11
        res.extend(rest);                       // everything entirely after @@8
        res @@8,11
    }
}`,
    notes: {
      cpp: '`res.insert(res.end(), first, last)` appends a whole range, which is C++\'s `res + intervals[i:]`.',
      js: 'Spread syntax `[...res, [s, e], ...intervals.slice(i)]` mirrors Python\'s list concatenation.',
      rust: '`Peekable::next_if` takes elements only while a predicate holds, so the loop stops at the first interval that lies entirely after. `extend` then appends the rest.',
    },
  },
  'merge-intervals': {
    cpp: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end()); @@2
        vector<vector<int>> merged{intervals[0]}; @@3
        for (size_t i = 1; i < intervals.size(); i++) { @@4
            int s = intervals[i][0], e = intervals[i][1]; @@4
            if (s <= merged.back()[1]) @@5
                merged.back()[1] = max(merged.back()[1], e); @@6
            else @@7
                merged.push_back({s, e}); @@8
        }
        return merged; @@9
    }
};`,
    java: `class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); @@2
        List<int[]> merged = new ArrayList<>(); @@3
        merged.add(intervals[0]); @@3
        for (int i = 1; i < intervals.length; i++) { @@4
            int[] last = merged.get(merged.size() - 1); @@5
            if (intervals[i][0] <= last[1]) @@5
                last[1] = Math.max(last[1], intervals[i][1]); @@6
            else @@7
                merged.add(intervals[i]); @@8
        }
        return merged.toArray(new int[0][]); @@9
    }
}`,
    js: `function merge(intervals) {
    intervals.sort((a, b) => a[0] - b[0]); @@2
    const merged = [intervals[0]]; @@3
    for (const [s, e] of intervals.slice(1)) { @@4
        if (s <= merged.at(-1)[1]) @@5
            merged.at(-1)[1] = Math.max(merged.at(-1)[1], e); @@6
        else @@7
            merged.push([s, e]); @@8
    }
    return merged; @@9
}`,
    rust: `impl Solution {
    pub fn merge(mut intervals: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        intervals.sort_unstable_by_key(|iv| iv[0]); @@2
        let mut merged: Vec<Vec<i32>> = vec![intervals[0].clone()]; @@3
        for iv in intervals.into_iter().skip(1) { @@4
            let last = merged.last_mut().unwrap(); @@5
            if iv[0] <= last[1] { @@5
                last[1] = last[1].max(iv[1]); @@6
            } else { @@7
                merged.push(iv); @@8
            }
        }
        merged @@9
    }
}`,
    notes: {
      cpp: '`vector<vector<int>>` sorts lexicographically with no comparator, so by start first.',
      java: '`Arrays.sort` on `int[][]` needs a comparator. `toArray(new int[0][])` converts the list back to an array.',
      rust: '`last_mut()` gives a mutable reference to the last merged interval, which is Rust\'s `merged[-1]`.',
    },
  },
  'non-overlapping-intervals': {
    cpp: `class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end(), [](auto& a, auto& b) { return a[1] < b[1]; }); @@2
        int removed = 0, end = INT_MIN; @@3
        for (auto& iv : intervals) { @@4
            if (iv[0] >= end) @@5
                end = iv[1];                    // keep it @@6
            else @@7
                removed++;                      // overlaps the last kept one @@8
        }
        return removed; @@9
    }
};`,
    java: `class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1])); @@2
        int removed = 0, end = Integer.MIN_VALUE; @@3
        for (int[] iv : intervals) { @@4
            if (iv[0] >= end) @@5
                end = iv[1];                    // keep it @@6
            else @@7
                removed++;                      // overlaps the last kept one @@8
        }
        return removed; @@9
    }
}`,
    js: `function eraseOverlapIntervals(intervals) {
    intervals.sort((a, b) => a[1] - b[1]); @@2
    let removed = 0, end = -Infinity; @@3
    for (const [s, e] of intervals) { @@4
        if (s >= end) @@5
            end = e;                        // keep it @@6
        else @@7
            removed++;                      // overlaps the last kept one @@8
    }
    return removed; @@9
}`,
    rust: `impl Solution {
    pub fn erase_overlap_intervals(mut intervals: Vec<Vec<i32>>) -> i32 {
        intervals.sort_unstable_by_key(|iv| iv[1]); @@2
        let (mut removed, mut end) = (0, i32::MIN); @@3
        for iv in &intervals { @@4
            if iv[0] >= end { @@5
                end = iv[1];                    // keep it @@6
            } else { @@7
                removed += 1;                   // overlaps the last kept one @@8
            }
        }
        removed @@9
    }
}`,
  },
  'meeting-rooms': {
    cpp: `class Solution {
public:
    bool canAttendMeetings(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end()); @@2
        for (size_t i = 1; i < intervals.size(); i++) @@3
            if (intervals[i][0] < intervals[i - 1][1]) @@4
                return false; @@5
        return true; @@6
    }
};`,
    java: `class Solution {
    public boolean canAttendMeetings(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); @@2
        for (int i = 1; i < intervals.length; i++) @@3
            if (intervals[i][0] < intervals[i - 1][1]) @@4
                return false; @@5
        return true; @@6
    }
}`,
    js: `function canAttendMeetings(intervals) {
    intervals.sort((a, b) => a[0] - b[0]); @@2
    for (let i = 1; i < intervals.length; i++) @@3
        if (intervals[i][0] < intervals[i - 1][1]) @@4
            return false; @@5
    return true; @@6
}`,
    rust: `impl Solution {
    pub fn can_attend_meetings(mut intervals: Vec<Vec<i32>>) -> bool {
        intervals.sort_unstable(); @@2
        // windows(2) yields each adjacent pair @@3,4,5,6
        intervals.windows(2).all(|w| w[1][0] >= w[0][1]) @@3,4,5,6
    }
}`,
    notes: { rust: '`slice::windows(2)` yields overlapping pairs, so the loop becomes a single `all(...)`.' },
  },
  'meeting-rooms-ii': {
    cpp: `class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end()); @@4
        priority_queue<int, vector<int>, greater<int>> ends;   // min-heap of end times @@5
        for (auto& iv : intervals) { @@6
            if (!ends.empty() && ends.top() <= iv[0]) @@7
                ends.pop();                     // reuse the room that freed up @@8
            ends.push(iv[1]); @@9
        }
        return ends.size(); @@10
    }
};`,
    java: `class Solution {
    public int minMeetingRooms(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); @@4
        PriorityQueue<Integer> ends = new PriorityQueue<>();   // min-heap of end times @@5
        for (int[] iv : intervals) { @@6
            if (!ends.isEmpty() && ends.peek() <= iv[0]) @@7
                ends.poll();                    // reuse the room that freed up @@8
            ends.offer(iv[1]); @@9
        }
        return ends.size(); @@10
    }
}`,
    js: `function minMeetingRooms(intervals) {
    intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]); @@4
    const ends = new Heap((a, b) => a < b); // min-heap of end times @@5
    for (const [s, e] of intervals) { @@6
        if (ends.size && ends.peek() <= s) @@7
            ends.pop();                     // reuse the room that freed up @@8
        ends.push(e); @@9
    }
    return ends.size; @@10
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_meeting_rooms(mut intervals: Vec<Vec<i32>>) -> i32 {
        intervals.sort_unstable(); @@4
        let mut ends = BinaryHeap::new();       // min-heap of end times (via Reverse) @@5
        for iv in &intervals { @@6
            if ends.peek().map_or(false, |&Reverse(e)| e <= iv[0]) { @@7
                ends.pop();                     // reuse the room that freed up @@8
            }
            ends.push(Reverse(iv[1])); @@9
        }
        ends.len() as i32 @@10
    }
}`,
    notes: {
      js: JS_HEAP + ' `a[0] - b[0] || a[1] - b[1]` sorts by start and then by end, like Python\'s tuple ordering.',
      rust: 'The pattern `|&Reverse(e)|` destructures the wrapper inside the closure parameter.',
    },
  },
  'minimum-interval-to-include-each-query': {
    cpp: `class Solution {
public:
    vector<int> minInterval(vector<vector<int>>& intervals, vector<int>& queries) {
        sort(intervals.begin(), intervals.end()); @@4
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;   // (size, right) @@5
        unordered_map<int, int> res; @@5
        vector<int> qs = queries; @@6
        sort(qs.begin(), qs.end()); @@6
        size_t i = 0; @@5
        for (int q : qs) { @@6
            while (i < intervals.size() && intervals[i][0] <= q) { @@7
                int l = intervals[i][0], r = intervals[i][1]; @@8
                heap.push({r - l + 1, r}); @@9
                i++; @@10
            }
            while (!heap.empty() && heap.top().second < q) @@11
                heap.pop();                     // ends before q, so useless from now on @@12
            res[q] = heap.empty() ? -1 : heap.top().first; @@13
        }
        vector<int> out; @@14
        for (int q : queries) out.push_back(res[q]); @@14
        return out; @@14
    }
};`,
    java: `class Solution {
    public int[] minInterval(int[][] intervals, int[] queries) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); @@4
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // {size, right} @@5
        Map<Integer, Integer> res = new HashMap<>(); @@5
        int[] qs = queries.clone(); @@6
        Arrays.sort(qs); @@6
        int i = 0; @@5
        for (int q : qs) { @@6
            while (i < intervals.length && intervals[i][0] <= q) { @@7
                int l = intervals[i][0], r = intervals[i][1]; @@8
                heap.offer(new int[] {r - l + 1, r}); @@9
                i++; @@10
            }
            while (!heap.isEmpty() && heap.peek()[1] < q) @@11
                heap.poll();                    // ends before q, so useless from now on @@12
            res.put(q, heap.isEmpty() ? -1 : heap.peek()[0]); @@13
        }
        int[] out = new int[queries.length]; @@14
        for (int k = 0; k < queries.length; k++) out[k] = res.get(queries[k]); @@14
        return out; @@14
    }
}`,
    js: `function minInterval(intervals, queries) {
    intervals.sort((a, b) => a[0] - b[0]); @@4
    const heap = new Heap((a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1])); @@5
    const res = new Map(); let i = 0; @@5
    for (const q of [...queries].sort((a, b) => a - b)) { @@6
        while (i < intervals.length && intervals[i][0] <= q) { @@7
            const [l, r] = intervals[i]; @@8
            heap.push([r - l + 1, r]); @@9
            i++; @@10
        }
        while (heap.size && heap.peek()[1] < q) @@11
            heap.pop();                     // ends before q, so useless from now on @@12
        res.set(q, heap.size ? heap.peek()[0] : -1); @@13
    }
    return queries.map((q) => res.get(q)); @@14
}`,
    rust: `use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn min_interval(mut intervals: Vec<Vec<i32>>, queries: Vec<i32>) -> Vec<i32> {
        intervals.sort_unstable(); @@4
        let mut heap = BinaryHeap::new();       // Reverse((size, right)) @@5
        let mut res = HashMap::new(); @@5
        let mut qs = queries.clone(); @@6
        qs.sort_unstable(); @@6
        let mut i = 0; @@5
        for q in qs { @@6
            while i < intervals.len() && intervals[i][0] <= q { @@7
                let (l, r) = (intervals[i][0], intervals[i][1]); @@8
                heap.push(Reverse((r - l + 1, r))); @@9
                i += 1; @@10
            }
            while heap.peek().map_or(false, |&Reverse((_, r))| r < q) { @@11
                heap.pop();                     // ends before q, so useless from now on @@12
            }
            res.insert(q, heap.peek().map_or(-1, |&Reverse((size, _))| size)); @@13
        }
        queries.iter().map(|q| res[q]).collect() @@14
    }
}`,
    notes: {
      cpp: 'Sort a copy of the queries for the sweep and keep the original order for the output. `pair` comparison orders the heap by size.',
      java: '`queries.clone()` keeps the original order intact for the final mapping.',
      js: JS_HEAP + ' Spread before sorting, `[...queries].sort(...)`, because `sort` works in place.',
      rust: 'Patterns like `|&Reverse((_, r))|` read the heap top without unwrapping it by hand.',
    },
  },
}
