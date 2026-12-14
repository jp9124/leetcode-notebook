import type { ImplTable } from '../lang'

/** LeetCode 75: Graphs (DFS / BFS). */
export const LC75_E: ImplTable = {
  'keys-and-rooms': {
    cpp: `class Solution {
public:
    bool canVisitAllRooms(vector<vector<int>>& rooms) {
        vector<bool> seen(rooms.size(), false); @@2
        seen[0] = true; @@2
        vector<int> stack = {0}; @@3
        int count = 1;
        while (!stack.empty()) { @@4
            int room = stack.back(); stack.pop_back(); @@5
            for (int key : rooms[room]) { @@6
                if (!seen[key]) {              // a new room unlocked @@7
                    seen[key] = true; count++; @@8
                    stack.push_back(key); @@9
                }
            }
        }
        return count == (int)rooms.size(); @@10
    }
};`,
    java: `class Solution {
    public boolean canVisitAllRooms(List<List<Integer>> rooms) {
        boolean[] seen = new boolean[rooms.size()]; @@2
        seen[0] = true; @@2
        Deque<Integer> stack = new ArrayDeque<>(List.of(0)); @@3
        int count = 1;
        while (!stack.isEmpty()) { @@4
            int room = stack.pop(); @@5
            for (int key : rooms.get(room)) { @@6
                if (!seen[key]) {              // a new room unlocked @@7
                    seen[key] = true; count++; @@8
                    stack.push(key); @@9
                }
            }
        }
        return count == rooms.size(); @@10
    }
}`,
    js: `function canVisitAllRooms(rooms) {
    const seen = new Set([0]); @@2
    const stack = [0]; @@3
    while (stack.length) { @@4
        const room = stack.pop(); @@5
        for (const key of rooms[room]) { @@6
            if (!seen.has(key)) {          // a new room unlocked @@7
                seen.add(key); @@8
                stack.push(key); @@9
            }
        }
    }
    return seen.size === rooms.length; @@10
}`,
    rust: `impl Solution {
    pub fn can_visit_all_rooms(rooms: Vec<Vec<i32>>) -> bool {
        let mut seen = vec![false; rooms.len()]; @@2
        seen[0] = true; @@2
        let mut stack = vec![0usize]; @@3
        let mut count = 1;
        while let Some(room) = stack.pop() { @@4,5
            for &key in &rooms[room] { @@6
                let key = key as usize;
                if !seen[key] {                // a new room unlocked @@7
                    seen[key] = true; count += 1; @@8
                    stack.push(key); @@9
                }
            }
        }
        count == rooms.len() @@10
    }
}`,
    notes: {
      cpp: 'Room numbers run from 0 to n − 1, so a `vector<bool>` plus a counter replaces the set.',
      java: '`ArrayDeque` used through `push`/`pop` is the standard stack. The legacy `Stack` class is synchronized and slower.',
      js: 'A `Set` and an array stack match the Python one-for-one, and `size` is the reached-room count.',
      rust: '`while let Some(room) = stack.pop()` pops and checks for an empty stack in one step.',
    },
  },
  'number-of-provinces': {
    cpp: `class Solution {
public:
    int findCircleNum(vector<vector<int>>& isConnected) {
        int n = isConnected.size(); @@2
        vector<bool> seen(n, false); @@3
        function<void(int)> dfs = [&](int i) { @@4
            for (int j = 0; j < n; j++) { @@5
                if (isConnected[i][j] && !seen[j]) { @@6
                    seen[j] = true; @@7
                    dfs(j); @@8
                }
            }
        };
        int provinces = 0; @@9
        for (int i = 0; i < n; i++) { @@10
            if (!seen[i]) {                    // a city no earlier province reached @@11
                seen[i] = true; @@12
                dfs(i); @@13
                provinces++; @@14
            }
        }
        return provinces; @@15
    }
};`,
    java: `class Solution {
    private int[][] g;
    private boolean[] seen;

    private void dfs(int i) { @@4
        for (int j = 0; j < g.length; j++) { @@5
            if (g[i][j] == 1 && !seen[j]) { @@6
                seen[j] = true; @@7
                dfs(j); @@8
            }
        }
    }

    public int findCircleNum(int[][] isConnected) {
        g = isConnected; @@2
        seen = new boolean[g.length]; @@3
        int provinces = 0; @@9
        for (int i = 0; i < g.length; i++) { @@10
            if (!seen[i]) {                    // a city no earlier province reached @@11
                seen[i] = true; @@12
                dfs(i); @@13
                provinces++; @@14
            }
        }
        return provinces; @@15
    }
}`,
    js: `function findCircleNum(isConnected) {
    const n = isConnected.length; @@2
    const seen = new Array(n).fill(false); @@3
    const dfs = (i) => { @@4
        for (let j = 0; j < n; j++) { @@5
            if (isConnected[i][j] && !seen[j]) { @@6
                seen[j] = true; @@7
                dfs(j); @@8
            }
        }
    };
    let provinces = 0; @@9
    for (let i = 0; i < n; i++) { @@10
        if (!seen[i]) {                    // a city no earlier province reached @@11
            seen[i] = true; @@12
            dfs(i); @@13
            provinces++; @@14
        }
    }
    return provinces; @@15
}`,
    rust: `impl Solution {
    fn dfs(g: &Vec<Vec<i32>>, seen: &mut Vec<bool>, i: usize) { @@4
        for j in 0..g.len() { @@5
            if g[i][j] == 1 && !seen[j] { @@6
                seen[j] = true; @@7
                Self::dfs(g, seen, j); @@8
            }
        }
    }

    pub fn find_circle_num(is_connected: Vec<Vec<i32>>) -> i32 {
        let n = is_connected.len(); @@2
        let mut seen = vec![false; n]; @@3
        let mut provinces = 0; @@9
        for i in 0..n { @@10
            if !seen[i] {                      // a city no earlier province reached @@11
                seen[i] = true; @@12
                Self::dfs(&is_connected, &mut seen, i); @@13
                provinces += 1; @@14
            }
        }
        provinces @@15
    }
}`,
    notes: {
      cpp: 'A recursive lambda needs a `std::function` (or a C++23 deducing-this lambda) to call itself.',
      java: 'Store the matrix and `seen` in fields so the helper method doesn\'t need them as parameters.',
      js: 'An arrow function closes over `n`, `seen` and `isConnected`, just like the nested Python `def`.',
      rust: 'A closure can\'t call itself recursively, so the DFS is an associated fn that takes `&mut seen`.',
    },
  },
  'reorder-routes-to-make-all-paths-lead-to-the-city-zero': {
    cpp: `class Solution {
public:
    int minReorder(int n, vector<vector<int>>& connections) {
        vector<vector<pair<int, int>>> adj(n); @@2
        for (auto& e : connections) { @@3
            adj[e[0]].push_back({e[1], 1});    // original direction a → b: needs flipping @@4
            adj[e[1]].push_back({e[0], 0});    // the reverse direction is free @@5
        }
        vector<bool> seen(n, false); @@6
        seen[0] = true; @@6
        vector<int> stack = {0}; @@7
        int flips = 0; @@8
        while (!stack.empty()) { @@9
            int city = stack.back(); stack.pop_back(); @@10
            for (auto [nxt, cost] : adj[city]) { @@11
                if (!seen[nxt]) {              // edges point away from 0: flip them @@12
                    seen[nxt] = true; @@13
                    flips += cost; @@14
                    stack.push_back(nxt); @@15
                }
            }
        }
        return flips; @@16
    }
};`,
    java: `class Solution {
    public int minReorder(int n, int[][] connections) {
        List<List<int[]>> adj = new ArrayList<>(); @@2
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); @@2
        for (int[] e : connections) { @@3
            adj.get(e[0]).add(new int[]{e[1], 1});   // original direction a → b: needs flipping @@4
            adj.get(e[1]).add(new int[]{e[0], 0});   // the reverse direction is free @@5
        }
        boolean[] seen = new boolean[n]; @@6
        seen[0] = true; @@6
        Deque<Integer> stack = new ArrayDeque<>(List.of(0)); @@7
        int flips = 0; @@8
        while (!stack.isEmpty()) { @@9
            int city = stack.pop(); @@10
            for (int[] p : adj.get(city)) { @@11
                if (!seen[p[0]]) {             // edges point away from 0: flip them @@12
                    seen[p[0]] = true; @@13
                    flips += p[1]; @@14
                    stack.push(p[0]); @@15
                }
            }
        }
        return flips; @@16
    }
}`,
    js: `function minReorder(n, connections) {
    const adj = Array.from({ length: n }, () => []); @@2
    for (const [a, b] of connections) { @@3
        adj[a].push([b, 1]);               // original direction a → b: needs flipping @@4
        adj[b].push([a, 0]);               // the reverse direction is free @@5
    }
    const seen = new Set([0]); @@6
    const stack = [0]; @@7
    let flips = 0; @@8
    while (stack.length) { @@9
        const city = stack.pop(); @@10
        for (const [nxt, cost] of adj[city]) { @@11
            if (!seen.has(nxt)) {          // edges point away from 0: flip them @@12
                seen.add(nxt); @@13
                flips += cost; @@14
                stack.push(nxt); @@15
            }
        }
    }
    return flips; @@16
}`,
    rust: `impl Solution {
    pub fn min_reorder(n: i32, connections: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut adj: Vec<Vec<(usize, i32)>> = vec![vec![]; n]; @@2
        for e in &connections { @@3
            let (a, b) = (e[0] as usize, e[1] as usize);
            adj[a].push((b, 1));               // original direction a → b: needs flipping @@4
            adj[b].push((a, 0));               // the reverse direction is free @@5
        }
        let mut seen = vec![false; n]; @@6
        seen[0] = true; @@6
        let mut stack = vec![0usize]; @@7
        let mut flips = 0; @@8
        while let Some(city) = stack.pop() { @@9,10
            for &(nxt, cost) in &adj[city] { @@11
                if !seen[nxt] {                // edges point away from 0: flip them @@12
                    seen[nxt] = true; @@13
                    flips += cost; @@14
                    stack.push(nxt); @@15
                }
            }
        }
        flips @@16
    }
}`,
    notes: {
      cpp: 'Structured bindings (`auto [nxt, cost]`) unpack the pair just like the Python tuple.',
      java: 'Java has no tuple type, so a two-element `int[]` holds (neighbour, cost).',
      js: 'Array destructuring in the `for...of` header unpacks each [neighbour, cost] pair.',
      rust: 'Store (usize, i32) tuples so neighbours can index vectors without casting.',
    },
  },
  'evaluate-division': {
    cpp: `class Solution {
    unordered_map<string, unordered_map<string, double>> graph;

    double dfs(const string& cur, const string& target, unordered_set<string>& seen) { @@8
        if (cur == target) return 1.0; @@9,10
        seen.insert(cur); @@11
        for (auto& [nxt, w] : graph[cur]) { @@12
            if (!seen.count(nxt)) { @@13
                double r = dfs(nxt, target, seen); @@14
                if (r != -1) return w * r; @@15,16
            }
        }
        return -1.0; @@17
    }
public:
    vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values, vector<vector<string>>& queries) {
        for (int i = 0; i < (int)equations.size(); i++) { @@5
            auto& a = equations[i][0]; auto& b = equations[i][1];
            graph[a][b] = values[i];           // a / b = v @@6
            graph[b][a] = 1 / values[i]; @@7
        }
        vector<double> out;
        for (auto& q : queries) { @@18
            unordered_set<string> seen;
            out.push_back(graph.count(q[0]) && graph.count(q[1]) ? dfs(q[0], q[1], seen) : -1.0); @@18
        }
        return out;
    }
};`,
    java: `class Solution {
    private final Map<String, Map<String, Double>> graph = new HashMap<>(); @@4

    private double dfs(String cur, String target, Set<String> seen) { @@8
        if (cur.equals(target)) return 1.0; @@9,10
        seen.add(cur); @@11
        for (var e : graph.get(cur).entrySet()) { @@12
            if (!seen.contains(e.getKey())) { @@13
                double r = dfs(e.getKey(), target, seen); @@14
                if (r != -1) return e.getValue() * r; @@15,16
            }
        }
        return -1.0; @@17
    }

    public double[] calcEquation(List<List<String>> equations, double[] values, List<List<String>> queries) {
        for (int i = 0; i < values.length; i++) { @@5
            String a = equations.get(i).get(0), b = equations.get(i).get(1);
            graph.computeIfAbsent(a, k -> new HashMap<>()).put(b, values[i]);      // a / b = v @@6
            graph.computeIfAbsent(b, k -> new HashMap<>()).put(a, 1 / values[i]); @@7
        }
        double[] out = new double[queries.size()];
        for (int i = 0; i < out.length; i++) { @@18
            String a = queries.get(i).get(0), b = queries.get(i).get(1);
            out[i] = graph.containsKey(a) && graph.containsKey(b) ? dfs(a, b, new HashSet<>()) : -1.0; @@18
        }
        return out;
    }
}`,
    js: `function calcEquation(equations, values, queries) {
    const graph = new Map(); @@4
    const add = (a, b, w) => {
        if (!graph.has(a)) graph.set(a, new Map());
        graph.get(a).set(b, w);
    };
    equations.forEach(([a, b], i) => { @@5
        add(a, b, values[i]);              // a / b = v @@6
        add(b, a, 1 / values[i]); @@7
    });
    const dfs = (cur, target, seen) => { @@8
        if (cur === target) return 1.0; @@9,10
        seen.add(cur); @@11
        for (const [nxt, w] of graph.get(cur)) { @@12
            if (!seen.has(nxt)) { @@13
                const r = dfs(nxt, target, seen); @@14
                if (r !== -1) return w * r; @@15,16
            }
        }
        return -1.0; @@17
    };
    return queries.map(([a, b]) => (graph.has(a) && graph.has(b) ? dfs(a, b, new Set()) : -1.0)); @@18
}`,
    rust: `use std::collections::{HashMap, HashSet};

impl Solution {
    fn dfs(g: &HashMap<String, HashMap<String, f64>>, cur: &str, target: &str, seen: &mut HashSet<String>) -> f64 { @@8
        if cur == target { return 1.0; } @@9,10
        seen.insert(cur.to_string()); @@11
        for (nxt, &w) in &g[cur] { @@12
            if !seen.contains(nxt) { @@13
                let r = Self::dfs(g, nxt, target, seen); @@14
                if r != -1.0 { return w * r; } @@15,16
            }
        }
        -1.0 @@17
    }

    pub fn calc_equation(equations: Vec<Vec<String>>, values: Vec<f64>, queries: Vec<Vec<String>>) -> Vec<f64> {
        let mut g: HashMap<String, HashMap<String, f64>> = HashMap::new(); @@4
        for (e, &v) in equations.iter().zip(&values) { @@5
            g.entry(e[0].clone()).or_default().insert(e[1].clone(), v);       // a / b = v @@6
            g.entry(e[1].clone()).or_default().insert(e[0].clone(), 1.0 / v); @@7
        }
        queries.iter().map(|q| { @@18
            if g.contains_key(&q[0]) && g.contains_key(&q[1]) { @@18
                Self::dfs(&g, &q[0], &q[1], &mut HashSet::new())
            } else { -1.0 }
        }).collect()
    }
}`,
    notes: {
      cpp: '`graph.count(x)` checks that a key exists without inserting it. `graph[x]` would silently create an empty entry.',
      java: '`computeIfAbsent` creates each inner map on first use, which is Java\'s answer to `defaultdict(dict)`.',
      js: 'A `Map` of `Map`s keeps insertion order, so the search tries neighbours in the same order as the Python.',
      rust: '`entry(..).or_default()` stands in for defaultdict. Indexing `g[cur]` panics on a missing key, but the caller checked first.',
    },
  },
  'nearest-exit-from-entrance-in-maze': {
    cpp: `class Solution {
public:
    int nearestExit(vector<vector<char>>& maze, vector<int>& entrance) {
        int R = maze.size(), C = maze[0].size(); @@4
        queue<array<int, 3>> q; @@5
        q.push({entrance[0], entrance[1], 0}); @@5
        maze[entrance[0]][entrance[1]] = '+';  // mark visited by walling it off @@6
        int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.empty()) { @@7
            auto [r, c, steps] = q.front(); q.pop(); @@8
            for (auto& d : dirs) { @@9
                int nr = r + d[0], nc = c + d[1]; @@10
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] == '.') { @@11
                    if (nr == 0 || nr == R - 1 || nc == 0 || nc == C - 1) @@12
                        return steps + 1;      // first border cell reached is the nearest exit @@13
                    maze[nr][nc] = '+'; @@14
                    q.push({nr, nc, steps + 1}); @@15
                }
            }
        }
        return -1; @@16
    }
};`,
    java: `class Solution {
    public int nearestExit(char[][] maze, int[] entrance) {
        int R = maze.length, C = maze[0].length; @@4
        Deque<int[]> q = new ArrayDeque<>(); @@5
        q.add(new int[]{entrance[0], entrance[1], 0}); @@5
        maze[entrance[0]][entrance[1]] = '+';  // mark visited by walling it off @@6
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) { @@7
            int[] cur = q.poll(); @@8
            for (int[] d : dirs) { @@9
                int nr = cur[0] + d[0], nc = cur[1] + d[1]; @@10
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] == '.') { @@11
                    if (nr == 0 || nr == R - 1 || nc == 0 || nc == C - 1) @@12
                        return cur[2] + 1;     // first border cell reached is the nearest exit @@13
                    maze[nr][nc] = '+'; @@14
                    q.add(new int[]{nr, nc, cur[2] + 1}); @@15
                }
            }
        }
        return -1; @@16
    }
}`,
    js: `function nearestExit(maze, entrance) {
    const R = maze.length, C = maze[0].length; @@4
    let q = [[entrance[0], entrance[1], 0]]; @@5
    maze[entrance[0]][entrance[1]] = '+';  // mark visited by walling it off @@6
    let head = 0;
    while (head < q.length) { @@7
        const [r, c, steps] = q[head++]; @@8
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { @@9
            const nr = r + dr, nc = c + dc; @@10
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] === '.') { @@11
                if (nr === 0 || nr === R - 1 || nc === 0 || nc === C - 1) @@12
                    return steps + 1;      // first border cell reached is the nearest exit @@13
                maze[nr][nc] = '+'; @@14
                q.push([nr, nc, steps + 1]); @@15
            }
        }
    }
    return -1; @@16
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn nearest_exit(mut maze: Vec<Vec<char>>, entrance: Vec<i32>) -> i32 {
        let (rows, cols) = (maze.len() as i32, maze[0].len() as i32); @@4
        let mut q = VecDeque::from([(entrance[0], entrance[1], 0)]); @@5
        maze[entrance[0] as usize][entrance[1] as usize] = '+';   // mark visited by walling it off @@6
        while let Some((r, c, steps)) = q.pop_front() { @@7,8
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@9
                let (nr, nc) = (r + dr, c + dc); @@10
                if nr >= 0 && nr < rows && nc >= 0 && nc < cols && maze[nr as usize][nc as usize] == '.' { @@11
                    if nr == 0 || nr == rows - 1 || nc == 0 || nc == cols - 1 { @@12
                        return steps + 1;      // first border cell reached is the nearest exit @@13
                    }
                    maze[nr as usize][nc as usize] = '+'; @@14
                    q.push_back((nr, nc, steps + 1)); @@15
                }
            }
        }
        -1 @@16
    }
}`,
    notes: {
      cpp: '`std::queue` is the BFS queue. A `std::array<int, 3>` with structured bindings unpacks (r, c, steps).',
      java: '`ArrayDeque` with `add`/`poll` gives O(1) FIFO. `LinkedList` also works but allocates a node per element.',
      js: '`Array.shift()` is O(n), so a head index turns a plain array into an O(1) queue.',
      rust: 'Keep coordinates as `i32` so `r + dr` can go negative for the bounds check. Cast to `usize` only when indexing.',
    },
  },
}
