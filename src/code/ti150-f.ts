import type { ImplTable } from '../lang'

/** Top Interview 150 graph BFS and backtracking, plus Grind 75 graph problems. */
export const TI150_F: ImplTable = {
  'flood-fill': {
    cpp: `class Solution {
    void dfs(vector<vector<int>>& img, int r, int c, int start, int color) { @@6
        if (r < 0 || r >= (int)img.size() || c < 0 || c >= (int)img[0].size() || img[r][c] != start) @@7
            return; @@8
        img[r][c] = color;                 // painting also marks it visited @@9
        dfs(img, r + 1, c, start, color); dfs(img, r - 1, c, start, color); @@10,11
        dfs(img, r, c + 1, start, color); dfs(img, r, c - 1, start, color); @@10,11
    }
public:
    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) { @@1
        int start = image[sr][sc]; @@2
        if (start != color) @@3
            dfs(image, sr, sc, start, color); @@12
        return image; @@4,13
    }
};`,
    java: `class Solution {
    private void dfs(int[][] img, int r, int c, int start, int color) { @@6
        if (r < 0 || r >= img.length || c < 0 || c >= img[0].length || img[r][c] != start) @@7
            return; @@8
        img[r][c] = color;                 // painting also marks it visited @@9
        dfs(img, r + 1, c, start, color); dfs(img, r - 1, c, start, color); @@10,11
        dfs(img, r, c + 1, start, color); dfs(img, r, c - 1, start, color); @@10,11
    }

    public int[][] floodFill(int[][] image, int sr, int sc, int color) { @@1
        int start = image[sr][sc]; @@2
        if (start != color) @@3
            dfs(image, sr, sc, start, color); @@12
        return image; @@4,13
    }
}`,
    js: `function floodFill(image, sr, sc, color) { @@1
    const start = image[sr][sc]; @@2
    if (start === color) @@3
        return image; @@4
    const R = image.length, C = image[0].length; @@5
    const dfs = (r, c) => { @@6
        if (r < 0 || r >= R || c < 0 || c >= C || image[r][c] !== start) @@7
            return; @@8
        image[r][c] = color;           // painting also marks it visited @@9
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) @@10
            dfs(r + dr, c + dc); @@11
    };
    dfs(sr, sc); @@12
    return image; @@13
}`,
    rust: `impl Solution {
    fn dfs(img: &mut Vec<Vec<i32>>, r: i32, c: i32, start: i32, color: i32) { @@6
        if r < 0 || c < 0 || r as usize >= img.len() || c as usize >= img[0].len() || img[r as usize][c as usize] != start { @@7
            return; @@8
        }
        img[r as usize][c as usize] = color;   // painting also marks it visited @@9
        for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@10
            Self::dfs(img, r + dr, c + dc, start, color); @@11
        }
    }

    pub fn flood_fill(mut image: Vec<Vec<i32>>, sr: i32, sc: i32, color: i32) -> Vec<Vec<i32>> { @@1
        let start = image[sr as usize][sc as usize]; @@2
        if start != color { @@3
            Self::dfs(&mut image, sr, sc, start, color); @@12
        }
        image @@4,13
    }
}`,
    notes: {
      cpp: 'Pass the image by reference so the recursion paints the caller\'s grid. Casting `size()` to `int` keeps the bounds checks signed.',
      java: 'Arrays are references, so `dfs` paints the original image.',
      js: 'Destructuring `[dr, dc]` in a `for…of` loop mirrors the Python tuple loop.',
      rust: 'Keep coordinates as `i32` so `-1` is representable. Check for negatives before casting to `usize`.',
    },
  },
  '01-matrix': {
    cpp: `class Solution {
public:
    vector<vector<int>> updateMatrix(vector<vector<int>>& mat) { @@3
        int R = mat.size(), C = mat[0].size(); @@4
        vector<vector<int>> dist(R, vector<int>(C, -1)); @@5
        queue<pair<int, int>> q; @@6
        for (int r = 0; r < R; r++) @@7
            for (int c = 0; c < C; c++) @@8
                if (mat[r][c] == 0) { @@9
                    dist[r][c] = 0; @@10
                    q.push({r, c}); @@11
                }
        int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        while (!q.empty()) { @@12
            auto [r, c] = q.front(); q.pop(); @@13
            for (int d = 0; d < 4; d++) { @@14
                int nr = r + dr[d], nc = c + dc[d]; @@15
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && dist[nr][nc] == -1) { @@16
                    dist[nr][nc] = dist[r][c] + 1; @@17
                    q.push({nr, nc}); @@18
                }
            }
        }
        return dist; @@19
    }
};`,
    java: `class Solution {
    public int[][] updateMatrix(int[][] mat) { @@3
        int R = mat.length, C = mat[0].length; @@4
        int[][] dist = new int[R][C]; @@5
        Deque<int[]> q = new ArrayDeque<>(); @@6
        for (int r = 0; r < R; r++) @@7
            for (int c = 0; c < C; c++) { @@8
                dist[r][c] = mat[r][c] == 0 ? 0 : -1; @@9,10
                if (mat[r][c] == 0) q.add(new int[]{r, c}); @@11
            }
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) { @@12
            int[] cur = q.poll(); @@13
            for (int[] d : dirs) { @@14
                int nr = cur[0] + d[0], nc = cur[1] + d[1]; @@15
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && dist[nr][nc] == -1) { @@16
                    dist[nr][nc] = dist[cur[0]][cur[1]] + 1; @@17
                    q.add(new int[]{nr, nc}); @@18
                }
            }
        }
        return dist; @@19
    }
}`,
    js: `function updateMatrix(mat) { @@3
    const R = mat.length, C = mat[0].length; @@4
    const dist = mat.map((row) => row.map((x) => (x === 0 ? 0 : -1))); @@5,10
    const q = []; @@6
    for (let r = 0; r < R; r++) @@7
        for (let c = 0; c < C; c++) @@8
            if (mat[r][c] === 0) q.push([r, c]); @@9,11
    for (let h = 0; h < q.length; h++) {   // a head index instead of shift() @@12
        const [r, c] = q[h]; @@13
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { @@14
            const nr = r + dr, nc = c + dc; @@15
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && dist[nr][nc] === -1) { @@16
                dist[nr][nc] = dist[r][c] + 1; @@17
                q.push([nr, nc]); @@18
            }
        }
    }
    return dist; @@19
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn update_matrix(mat: Vec<Vec<i32>>) -> Vec<Vec<i32>> { @@3
        let (rows, cols) = (mat.len() as i32, mat[0].len() as i32); @@4
        let mut dist = vec![vec![-1; cols as usize]; rows as usize]; @@5
        let mut q = VecDeque::new(); @@6
        for r in 0..rows as usize { @@7
            for c in 0..cols as usize { @@8
                if mat[r][c] == 0 { @@9
                    dist[r][c] = 0; @@10
                    q.push_back((r as i32, c as i32)); @@11
                }
            }
        }
        while let Some((r, c)) = q.pop_front() { @@12,13
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@14
                let (nr, nc) = (r + dr, c + dc); @@15
                if nr >= 0 && nr < rows && nc >= 0 && nc < cols && dist[nr as usize][nc as usize] == -1 { @@16
                    dist[nr as usize][nc as usize] = dist[r as usize][c as usize] + 1; @@17
                    q.push_back((nr, nc)); @@18
                }
            }
        }
        dist @@19
    }
}`,
    notes: {
      cpp: '`std::queue<pair<int,int>>` with structured bindings (`auto [r, c]`) reads like the Python tuple unpacking.',
      java: '`ArrayDeque<int[]>` is the usual BFS queue. Store coordinates as small arrays.',
      js: '`Array.shift()` is O(n), so walk a head index over a growing array instead.',
      rust: '`VecDeque` is the BFS queue. `while let Some(..) = q.pop_front()` both checks and pops.',
    },
  },
  'snakes-and-ladders': {
    cpp: `class Solution {
public:
    int snakesAndLadders(vector<vector<int>>& board) { @@3
        int n = board.size(); @@4
        auto cell = [&](int s) { @@5
            int r = (s - 1) / n, c = (s - 1) % n; @@6
            return pair{n - 1 - r, r % 2 == 0 ? c : n - 1 - c}; @@7,8,9
        };
        vector<int> dist(n * n + 1, -1); @@10
        dist[1] = 0; @@10
        queue<int> q; q.push(1); @@11
        while (!q.empty()) { @@12
            int s = q.front(); q.pop(); @@13
            if (s == n * n) @@14
                return dist[s]; @@15
            for (int nxt = s + 1; nxt <= min(s + 6, n * n); nxt++) { @@16
                auto [r, c] = cell(nxt); @@17
                int dest = board[r][c] != -1 ? board[r][c] : nxt;   // forced snake or ladder @@18,19
                if (dist[dest] == -1) { @@20
                    dist[dest] = dist[s] + 1; @@21
                    q.push(dest); @@22
                }
            }
        }
        return -1; @@23
    }
};`,
    java: `class Solution {
    public int snakesAndLadders(int[][] board) { @@3
        int n = board.length; @@4
        int[] dist = new int[n * n + 1]; @@10
        Arrays.fill(dist, -1); @@10
        dist[1] = 0; @@10
        Deque<Integer> q = new ArrayDeque<>(List.of(1)); @@11
        while (!q.isEmpty()) { @@12
            int s = q.poll(); @@13
            if (s == n * n) @@14
                return dist[s]; @@15
            for (int nxt = s + 1; nxt <= Math.min(s + 6, n * n); nxt++) { @@16
                int r = (nxt - 1) / n, c = (nxt - 1) % n; @@5,6,17
                int row = n - 1 - r, col = r % 2 == 0 ? c : n - 1 - c; @@7,8,9
                int dest = board[row][col] != -1 ? board[row][col] : nxt;   // forced snake or ladder @@18,19
                if (dist[dest] == -1) { @@20
                    dist[dest] = dist[s] + 1; @@21
                    q.add(dest); @@22
                }
            }
        }
        return -1; @@23
    }
}`,
    js: `function snakesAndLadders(board) { @@3
    const n = board.length; @@4
    const cell = (s) => { @@5
        const r = Math.floor((s - 1) / n), c = (s - 1) % n; @@6
        return [n - 1 - r, r % 2 === 0 ? c : n - 1 - c]; @@7,8,9
    };
    const dist = new Map([[1, 0]]); @@10
    const q = [1]; @@11
    for (let h = 0; h < q.length; h++) { @@12
        const s = q[h]; @@13
        if (s === n * n) @@14
            return dist.get(s); @@15
        for (let nxt = s + 1; nxt <= Math.min(s + 6, n * n); nxt++) { @@16
            const [r, c] = cell(nxt); @@17
            const dest = board[r][c] !== -1 ? board[r][c] : nxt;   // forced snake or ladder @@18,19
            if (!dist.has(dest)) { @@20
                dist.set(dest, dist.get(s) + 1); @@21
                q.push(dest); @@22
            }
        }
    }
    return -1; @@23
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn snakes_and_ladders(board: Vec<Vec<i32>>) -> i32 { @@3
        let n = board.len(); @@4
        let cell = |s: usize| { @@5
            let (r, c) = ((s - 1) / n, (s - 1) % n); @@6
            (n - 1 - r, if r % 2 == 0 { c } else { n - 1 - c }) @@7,8,9
        };
        let mut dist = vec![-1; n * n + 1]; @@10
        dist[1] = 0; @@10
        let mut q = VecDeque::from([1usize]); @@11
        while let Some(s) = q.pop_front() { @@12,13
            if s == n * n { @@14
                return dist[s]; @@15
            }
            for nxt in s + 1..=(s + 6).min(n * n) { @@16
                let (r, c) = cell(nxt); @@17
                let dest = if board[r][c] != -1 { board[r][c] as usize } else { nxt };   // forced snake or ladder @@18,19
                if dist[dest] == -1 { @@20
                    dist[dest] = dist[s] + 1; @@21
                    q.push_back(dest); @@22
                }
            }
        }
        -1 @@23
    }
}`,
    notes: {
      cpp: 'A lambda that returns `pair{row, col}` keeps the zigzag maths in one place. A `vector<int>` of size n² + 1 replaces the dict.',
      java: 'An `int[]` filled with −1 serves as both the distance table and the visited check.',
      js: 'A `Map` works as the visited dict. `Math.floor` does Python\'s `//` for positive numbers.',
      rust: 'A closure captures `n`. Square numbers fit `usize`, so no signed casts are needed.',
    },
  },
  'minimum-genetic-mutation': {
    cpp: `class Solution {
public:
    int minMutation(string startGene, string endGene, vector<string>& bankList) { @@3
        unordered_set<string> bank(bankList.begin(), bankList.end()); @@4
        if (!bank.count(endGene)) @@5
            return -1; @@6
        queue<pair<string, int>> q; @@7
        q.push({startGene, 0}); @@7
        unordered_set<string> seen = {startGene}; @@8
        while (!q.empty()) { @@9
            auto [gene, steps] = q.front(); q.pop(); @@10
            if (gene == endGene) @@11
                return steps; @@12
            for (int i = 0; i < (int)gene.size(); i++) @@13
                for (char ch : string("ACGT")) { @@14
                    string nxt = gene; @@15
                    nxt[i] = ch; @@15
                    if (bank.count(nxt) && !seen.count(nxt)) { @@16
                        seen.insert(nxt); @@17
                        q.push({nxt, steps + 1}); @@18
                    }
                }
        }
        return -1; @@19
    }
};`,
    java: `class Solution {
    public int minMutation(String startGene, String endGene, String[] bankArr) { @@3
        Set<String> bank = new HashSet<>(Arrays.asList(bankArr)); @@4
        if (!bank.contains(endGene)) @@5
            return -1; @@6
        Deque<String> q = new ArrayDeque<>(List.of(startGene)); @@7
        Map<String, Integer> steps = new HashMap<>(Map.of(startGene, 0));   // also the seen set @@8
        while (!q.isEmpty()) { @@9
            String gene = q.poll(); @@10
            if (gene.equals(endGene)) @@11
                return steps.get(gene); @@12
            char[] g = gene.toCharArray();
            for (int i = 0; i < g.length; i++) { @@13
                char orig = g[i];
                for (char ch : "ACGT".toCharArray()) { @@14
                    g[i] = ch; @@15
                    String nxt = new String(g); @@15
                    if (bank.contains(nxt) && !steps.containsKey(nxt)) { @@16
                        steps.put(nxt, steps.get(gene) + 1); @@17
                        q.add(nxt); @@18
                    }
                }
                g[i] = orig;
            }
        }
        return -1; @@19
    }
}`,
    js: `function minMutation(startGene, endGene, bank) { @@3
    const inBank = new Set(bank); @@4
    if (!inBank.has(endGene)) @@5
        return -1; @@6
    const q = [[startGene, 0]]; @@7
    const seen = new Set([startGene]); @@8
    for (let h = 0; h < q.length; h++) { @@9
        const [gene, steps] = q[h]; @@10
        if (gene === endGene) @@11
            return steps; @@12
        for (let i = 0; i < gene.length; i++) @@13
            for (const ch of 'ACGT') { @@14
                const nxt = gene.slice(0, i) + ch + gene.slice(i + 1); @@15
                if (inBank.has(nxt) && !seen.has(nxt)) { @@16
                    seen.add(nxt); @@17
                    q.push([nxt, steps + 1]); @@18
                }
            }
    }
    return -1; @@19
}`,
    rust: `use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn min_mutation(start_gene: String, end_gene: String, bank: Vec<String>) -> i32 { @@3
        let bank: HashSet<Vec<u8>> = bank.into_iter().map(String::into_bytes).collect(); @@4
        let end = end_gene.into_bytes();
        if !bank.contains(&end) { @@5
            return -1; @@6
        }
        let start = start_gene.into_bytes();
        let mut seen = HashSet::from([start.clone()]); @@8
        let mut q = VecDeque::from([(start, 0)]); @@7
        while let Some((gene, steps)) = q.pop_front() { @@9,10
            if gene == end { @@11
                return steps; @@12
            }
            for i in 0..gene.len() { @@13
                for &ch in b"ACGT" { @@14
                    let mut nxt = gene.clone(); @@15
                    nxt[i] = ch; @@15
                    if bank.contains(&nxt) && seen.insert(nxt.clone()) { @@16,17
                        q.push_back((nxt, steps + 1)); @@18
                    }
                }
            }
        }
        -1 @@19
    }
}`,
    notes: {
      cpp: 'Copy the string and overwrite one character. `std::string` is mutable, unlike Python\'s.',
      java: 'Mutate a `char[]` in place and restore it after each position, building a `String` only for lookups.',
      js: 'Strings are immutable, so `slice` and concatenation build each candidate, just as the Python does.',
      rust: 'Work with byte vectors (`Vec<u8>`), since the alphabet is ASCII. `HashSet::insert` returns false when the item was already there, which merges "check seen" and "add to seen".',
    },
  },
  combinations: {
    cpp: `class Solution {
    vector<vector<int>> res; @@2
    vector<int> path; @@2
    void bt(int start, int n, int k) { @@3
        if ((int)path.size() == k) { @@4
            res.push_back(path);           // push_back copies the vector @@5
            return; @@6
        }
        for (int x = start; x <= n; x++) { @@7
            path.push_back(x); @@8
            bt(x + 1, n, k); @@9
            path.pop_back(); @@10
        }
    }
public:
    vector<vector<int>> combine(int n, int k) { @@1
        bt(1, n, k); @@11
        return res; @@12
    }
};`,
    java: `class Solution {
    private final List<List<Integer>> res = new ArrayList<>(); @@2
    private final List<Integer> path = new ArrayList<>(); @@2

    private void bt(int start, int n, int k) { @@3
        if (path.size() == k) { @@4
            res.add(new ArrayList<>(path)); // copy, since path keeps changing @@5
            return; @@6
        }
        for (int x = start; x <= n; x++) { @@7
            path.add(x); @@8
            bt(x + 1, n, k); @@9
            path.remove(path.size() - 1); @@10
        }
    }

    public List<List<Integer>> combine(int n, int k) { @@1
        bt(1, n, k); @@11
        return res; @@12
    }
}`,
    js: `function combine(n, k) { @@1
    const res = [], path = []; @@2
    const bt = (start) => { @@3
        if (path.length === k) { @@4
            res.push([...path]);       // copy, since path keeps changing @@5
            return; @@6
        }
        for (let x = start; x <= n; x++) { @@7
            path.push(x); @@8
            bt(x + 1); @@9
            path.pop(); @@10
        }
    };
    bt(1); @@11
    return res; @@12
}`,
    rust: `impl Solution {
    fn bt(start: i32, n: i32, k: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) { @@3
        if path.len() == k { @@4
            res.push(path.clone());        // copy, since path keeps changing @@5
            return; @@6
        }
        for x in start..=n { @@7
            path.push(x); @@8
            Self::bt(x + 1, n, k, path, res); @@9
            path.pop(); @@10
        }
    }

    pub fn combine(n: i32, k: i32) -> Vec<Vec<i32>> { @@1
        let (mut res, mut path) = (vec![], vec![]); @@2
        Self::bt(1, n, k as usize, &mut path, &mut res); @@11
        res @@12
    }
}`,
    notes: {
      cpp: '`res.push_back(path)` copies the vector, which is the C++ form of `path[:]`.',
      java: '`path.remove(path.size() - 1)` removes by index. With an `Integer` argument it would remove by value.',
      js: 'Spread `[...path]` makes the copy.',
      rust: '`path.clone()` makes the copy. `&mut` parameters stand in for the closure-captured lists.',
    },
  },
  'n-queens-ii': {
    cpp: `class Solution {
    int n; @@1
    vector<bool> cols, diag, anti; @@2
    int bt(int r) { @@3
        if (r == n) @@4
            return 1; @@5
        int count = 0; @@6
        for (int c = 0; c < n; c++) { @@7
            if (cols[c] || diag[r - c + n] || anti[r + c]) @@8
                continue; @@9
            cols[c] = diag[r - c + n] = anti[r + c] = true; @@10
            count += bt(r + 1); @@11
            cols[c] = diag[r - c + n] = anti[r + c] = false; @@12
        }
        return count; @@13
    }
public:
    int totalNQueens(int n) { @@1
        this->n = n; @@1
        cols.assign(n, false); diag.assign(2 * n, false); anti.assign(2 * n, false); @@2
        return bt(0); @@14
    }
};`,
    java: `class Solution {
    private int n; @@1
    private boolean[] cols, diag, anti; @@2

    private int bt(int r) { @@3
        if (r == n) @@4
            return 1; @@5
        int count = 0; @@6
        for (int c = 0; c < n; c++) { @@7
            if (cols[c] || diag[r - c + n] || anti[r + c]) @@8
                continue; @@9
            cols[c] = diag[r - c + n] = anti[r + c] = true; @@10
            count += bt(r + 1); @@11
            cols[c] = diag[r - c + n] = anti[r + c] = false; @@12
        }
        return count; @@13
    }

    public int totalNQueens(int n) { @@1
        this.n = n; @@1
        cols = new boolean[n]; diag = new boolean[2 * n]; anti = new boolean[2 * n]; @@2
        return bt(0); @@14
    }
}`,
    js: `function totalNQueens(n) { @@1
    const cols = new Set(), diag = new Set(), anti = new Set(); @@2
    const bt = (r) => { @@3
        if (r === n) @@4
            return 1; @@5
        let count = 0; @@6
        for (let c = 0; c < n; c++) { @@7
            if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) @@8
                continue; @@9
            cols.add(c); diag.add(r - c); anti.add(r + c); @@10
            count += bt(r + 1); @@11
            cols.delete(c); diag.delete(r - c); anti.delete(r + c); @@12
        }
        return count; @@13
    };
    return bt(0); @@14
}`,
    rust: `impl Solution {
    fn bt(r: usize, n: usize, cols: &mut [bool], diag: &mut [bool], anti: &mut [bool]) -> i32 { @@3
        if r == n { @@4
            return 1; @@5
        }
        let mut count = 0; @@6
        for c in 0..n { @@7
            let d = r + n - c;             // r - c, shifted to stay non-negative
            if cols[c] || diag[d] || anti[r + c] { @@8
                continue; @@9
            }
            cols[c] = true; diag[d] = true; anti[r + c] = true; @@10
            count += Self::bt(r + 1, n, cols, diag, anti); @@11
            cols[c] = false; diag[d] = false; anti[r + c] = false; @@12
        }
        count @@13
    }

    pub fn total_n_queens(n: i32) -> i32 { @@1
        let n = n as usize;
        let (mut cols, mut diag, mut anti) = (vec![false; n], vec![false; 2 * n], vec![false; 2 * n]); @@2
        Self::bt(0, n, &mut cols, &mut diag, &mut anti) @@14
    }
}`,
    notes: {
      cpp: 'Boolean vectors beat sets here. Shift r − c by n so the diagonal index is never negative.',
      java: '`boolean[]` arrays with the same + n shift. Chained assignment marks all three at once.',
      js: 'Sets handle negative r − c keys directly, like Python\'s.',
      rust: 'With `usize`, compute r + n − c instead of r − c, which would underflow.',
    },
  },
  'accounts-merge': {
    cpp: `class Solution {
    unordered_map<string, string> parent; @@2
    string find(string x) { @@3
        while (parent[x] != x) { @@4
            parent[x] = parent[parent[x]];   // path halving @@5
            x = parent[x]; @@6
        }
        return x; @@7
    }
public:
    vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) { @@1
        unordered_map<string, string> owner; @@8
        for (auto& acc : accounts) @@9
            for (int i = 1; i < (int)acc.size(); i++) { @@10,11
                parent.try_emplace(acc[i], acc[i]); @@12
                owner[acc[i]] = acc[0]; @@13
                string rf = find(acc[1]); @@14
                parent[find(acc[i])] = rf; @@14
            }
        unordered_map<string, vector<string>> groups; @@15
        for (auto& [email, _] : parent) @@16
            groups[find(email)].push_back(email); @@17
        vector<vector<string>> res; @@18
        for (auto& [root, emails] : groups) { @@18
            sort(emails.begin(), emails.end()); @@18
            emails.insert(emails.begin(), owner[root]); @@18
            res.push_back(emails); @@18
        }
        return res; @@18
    }
};`,
    java: `class Solution {
    private final Map<String, String> parent = new HashMap<>(); @@2

    private String find(String x) { @@3
        while (!parent.get(x).equals(x)) { @@4
            parent.put(x, parent.get(parent.get(x)));   // path halving @@5
            x = parent.get(x); @@6
        }
        return x; @@7
    }

    public List<List<String>> accountsMerge(List<List<String>> accounts) { @@1
        Map<String, String> owner = new HashMap<>(); @@8
        for (List<String> acc : accounts) @@9
            for (String email : acc.subList(1, acc.size())) { @@10,11
                parent.putIfAbsent(email, email); @@12
                owner.put(email, acc.get(0)); @@13
                String rf = find(acc.get(1)); @@14
                parent.put(find(email), rf); @@14
            }
        Map<String, List<String>> groups = new LinkedHashMap<>(); @@15
        for (String email : parent.keySet()) @@16
            groups.computeIfAbsent(find(email), r -> new ArrayList<>()).add(email); @@17
        List<List<String>> res = new ArrayList<>(); @@18
        for (var e : groups.entrySet()) { @@18
            List<String> emails = e.getValue(); @@18
            Collections.sort(emails); @@18
            emails.add(0, owner.get(e.getKey())); @@18
            res.add(emails); @@18
        }
        return res; @@18
    }
}`,
    js: `function accountsMerge(accounts) { @@1
    const parent = new Map(); @@2
    const find = (x) => { @@3
        while (parent.get(x) !== x) { @@4
            parent.set(x, parent.get(parent.get(x)));   // path halving @@5
            x = parent.get(x); @@6
        }
        return x; @@7
    };
    const owner = new Map(); @@8
    for (const acc of accounts) { @@9
        const [name, first] = acc; @@10
        for (const email of acc.slice(1)) { @@11
            if (!parent.has(email)) parent.set(email, email); @@12
            owner.set(email, name); @@13
            const rf = find(first); @@14
            parent.set(find(email), rf); @@14
        }
    }
    const groups = new Map(); @@15
    for (const email of parent.keys()) { @@16
        const r = find(email); @@17
        if (!groups.has(r)) groups.set(r, []); @@17
        groups.get(r).push(email); @@17
    }
    return [...groups].map(([r, emails]) => [owner.get(r), ...emails.sort()]); @@18
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    fn find(parent: &mut HashMap<String, String>, mut x: String) -> String { @@3
        while parent[&x] != x { @@4
            let gp = parent[&parent[&x]].clone(); @@5
            parent.insert(x.clone(), gp.clone());   // path halving @@5
            x = gp; @@6
        }
        x @@7
    }

    pub fn accounts_merge(accounts: Vec<Vec<String>>) -> Vec<Vec<String>> { @@1
        let mut parent: HashMap<String, String> = HashMap::new(); @@2
        let mut owner: HashMap<String, String> = HashMap::new(); @@8
        for acc in &accounts { @@9
            for email in &acc[1..] { @@10,11
                parent.entry(email.clone()).or_insert_with(|| email.clone()); @@12
                owner.insert(email.clone(), acc[0].clone()); @@13
                let rf = Self::find(&mut parent, acc[1].clone()); @@14
                let re = Self::find(&mut parent, email.clone()); @@14
                parent.insert(re, rf); @@14
            }
        }
        let mut groups: HashMap<String, Vec<String>> = HashMap::new(); @@15
        let emails: Vec<String> = parent.keys().cloned().collect(); @@16
        for email in emails { @@16
            let r = Self::find(&mut parent, email.clone()); @@17
            groups.entry(r).or_default().push(email); @@17
        }
        groups.into_iter().map(|(root, mut emails)| { @@18
            emails.sort(); @@18
            let mut row = vec![owner[&root].clone()]; @@18
            row.extend(emails); @@18
            row @@18
        }).collect() @@18
    }
}`,
    notes: {
      cpp: '`try_emplace` inserts only when the key is missing, like `setdefault`. The output order differs from Python\'s, which LeetCode allows.',
      java: '`LinkedHashMap` keeps the groups in first-seen order. `subList(1, n)` skips the name without copying.',
      js: 'A `Map` remembers insertion order like a Python dict, so the output order matches exactly.',
      rust: 'Copy the keys out before the grouping loop, because `find` needs `&mut parent` while you\'d otherwise be iterating it.',
    },
  },
  'minimum-height-trees': {
    cpp: `class Solution {
public:
    vector<int> findMinHeightTrees(int n, vector<vector<int>>& edges) { @@1
        if (n <= 2) { @@2
            vector<int> all(n); iota(all.begin(), all.end(), 0); @@3
            return all; @@3
        }
        vector<unordered_set<int>> adj(n); @@4
        for (auto& e : edges) { @@5
            adj[e[0]].insert(e[1]); @@6
            adj[e[1]].insert(e[0]); @@7
        }
        vector<int> leaves; @@8
        for (int i = 0; i < n; i++) if (adj[i].size() == 1) leaves.push_back(i); @@8
        int remaining = n; @@9
        while (remaining > 2) { @@10
            remaining -= leaves.size(); @@11
            vector<int> next; @@12
            for (int leaf : leaves) { @@13
                int nb = *adj[leaf].begin(); @@14
                adj[nb].erase(leaf); @@15
                if (adj[nb].size() == 1) @@16
                    next.push_back(nb); @@17
            }
            leaves = move(next); @@18
        }
        return leaves; @@19
    }
};`,
    java: `class Solution {
    public List<Integer> findMinHeightTrees(int n, int[][] edges) { @@1
        List<Integer> leaves = new ArrayList<>(); @@8
        if (n <= 2) { @@2
            for (int i = 0; i < n; i++) leaves.add(i); @@3
            return leaves; @@3
        }
        List<Set<Integer>> adj = new ArrayList<>(); @@4
        for (int i = 0; i < n; i++) adj.add(new HashSet<>()); @@4
        for (int[] e : edges) { @@5
            adj.get(e[0]).add(e[1]); @@6
            adj.get(e[1]).add(e[0]); @@7
        }
        for (int i = 0; i < n; i++) if (adj.get(i).size() == 1) leaves.add(i); @@8
        int remaining = n; @@9
        while (remaining > 2) { @@10
            remaining -= leaves.size(); @@11
            List<Integer> next = new ArrayList<>(); @@12
            for (int leaf : leaves) { @@13
                int nb = adj.get(leaf).iterator().next(); @@14
                adj.get(nb).remove(leaf);   // remove(Object), not remove(index) @@15
                if (adj.get(nb).size() == 1) @@16
                    next.add(nb); @@17
            }
            leaves = next; @@18
        }
        return leaves; @@19
    }
}`,
    js: `function findMinHeightTrees(n, edges) { @@1
    if (n <= 2) @@2
        return [...Array(n).keys()]; @@3
    const adj = Array.from({ length: n }, () => new Set()); @@4
    for (const [a, b] of edges) { @@5
        adj[a].add(b); @@6
        adj[b].add(a); @@7
    }
    let leaves = [...Array(n).keys()].filter((i) => adj[i].size === 1); @@8
    let remaining = n; @@9
    while (remaining > 2) { @@10
        remaining -= leaves.length; @@11
        const next = []; @@12
        for (const leaf of leaves) { @@13
            const nb = adj[leaf].values().next().value; @@14
            adj[nb].delete(leaf); @@15
            if (adj[nb].size === 1) @@16
                next.push(nb); @@17
        }
        leaves = next; @@18
    }
    return leaves; @@19
}`,
    rust: `use std::collections::HashSet;

impl Solution {
    pub fn find_min_height_trees(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> { @@1
        let n = n as usize;
        if n <= 2 { @@2
            return (0..n as i32).collect(); @@3
        }
        let mut adj = vec![HashSet::new(); n]; @@4
        for e in &edges { @@5
            adj[e[0] as usize].insert(e[1] as usize); @@6
            adj[e[1] as usize].insert(e[0] as usize); @@7
        }
        let mut leaves: Vec<usize> = (0..n).filter(|&i| adj[i].len() == 1).collect(); @@8
        let mut remaining = n; @@9
        while remaining > 2 { @@10
            remaining -= leaves.len(); @@11
            let mut next = vec![]; @@12
            for &leaf in &leaves { @@13
                let nb = *adj[leaf].iter().next().unwrap(); @@14
                adj[nb].remove(&leaf); @@15
                if adj[nb].len() == 1 { @@16
                    next.push(nb); @@17
                }
            }
            leaves = next; @@18
        }
        leaves.into_iter().map(|x| x as i32).collect() @@19
    }
}`,
    notes: {
      cpp: 'A leaf has exactly one neighbour, so `*adj[leaf].begin()` finds it. You don\'t need to erase it from the leaf\'s own set.',
      java: 'Watch out: `remove(leaf)` on a `Set<Integer>` removes by value, but on a `List<Integer>` an `int` argument would remove by index.',
      js: '`set.values().next().value` takes any element, like Python\'s `set.pop()`.',
      rust: 'Store neighbours as `usize` to index `adj` directly. Convert back to `i32` only for the answer.',
    },
  },
}
