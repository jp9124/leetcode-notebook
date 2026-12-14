import type { ImplTable } from '../lang'

const DIRS_CPP = '`int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1}` is the usual four-direction table in C++.'
const RUST_GRID = 'Grid coordinates go to −1 at the edges, so the neighbour math is done in `i32` (or with `checked_sub`) before indexing with `usize`.'

export const GRAPHS: ImplTable = {
  'number-of-islands': {
    cpp: `class Solution {
    int R, C;
    void sink(vector<vector<char>>& grid, int r, int c) {
        if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] != '1') @@4
            return; @@5
        grid[r][c] = '0'; @@6
        sink(grid, r + 1, c); sink(grid, r - 1, c); @@7,8
        sink(grid, r, c + 1); sink(grid, r, c - 1); @@7,8
    }
public:
    int numIslands(vector<vector<char>>& grid) {
        R = grid.size(); C = grid[0].size(); @@2
        int count = 0; @@9
        for (int r = 0; r < R; r++) @@10
            for (int c = 0; c < C; c++) @@11
                if (grid[r][c] == '1') { @@12
                    count++; @@13
                    sink(grid, r, c); @@14
                }
        return count; @@15
    }
};`,
    java: `class Solution {
    public int numIslands(char[][] grid) {
        int count = 0; @@9
        for (int r = 0; r < grid.length; r++) @@10
            for (int c = 0; c < grid[0].length; c++) @@11
                if (grid[r][c] == '1') { @@12
                    count++; @@13
                    sink(grid, r, c); @@14
                }
        return count; @@15
    }

    private void sink(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') @@4
            return; @@5
        grid[r][c] = '0'; @@6
        sink(grid, r + 1, c); sink(grid, r - 1, c); @@7,8
        sink(grid, r, c + 1); sink(grid, r, c - 1); @@7,8
    }
}`,
    js: `function numIslands(grid) {
    const R = grid.length, C = grid[0].length; @@2
    const sink = (r, c) => { @@3
        if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] !== '1') @@4
            return; @@5
        grid[r][c] = '0'; @@6
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) @@7
            sink(r + dr, c + dc); @@8
    };
    let count = 0; @@9
    for (let r = 0; r < R; r++) @@10
        for (let c = 0; c < C; c++) @@11
            if (grid[r][c] === '1') { @@12
                count++; @@13
                sink(r, c); @@14
            }
    return count; @@15
}`,
    rust: `impl Solution {
    pub fn num_islands(mut grid: Vec<Vec<char>>) -> i32 {
        fn sink(grid: &mut Vec<Vec<char>>, r: i32, c: i32) { @@3
            if r < 0 || c < 0 || r as usize >= grid.len() || c as usize >= grid[0].len() @@4
                || grid[r as usize][c as usize] != '1' { @@4
                return; @@5
            }
            grid[r as usize][c as usize] = '0'; @@6
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@7
                sink(grid, r + dr, c + dc); @@8
            }
        }
        let mut count = 0; @@9
        for r in 0..grid.len() { @@10
            for c in 0..grid[0].len() { @@11
                if grid[r][c] == '1' { @@12
                    count += 1; @@13
                    sink(&mut grid, r as i32, c as i32); @@14
                }
            }
        }
        count @@15
    }
}`,
    notes: { cpp: 'The four recursive calls are written out directly. For loops, ' + DIRS_CPP, rust: RUST_GRID },
  },
  'max-area-of-island': {
    cpp: `class Solution {
    int area(vector<vector<int>>& grid, int r, int c) { @@3
        if (r < 0 || r >= (int)grid.size() || c < 0 || c >= (int)grid[0].size() || grid[r][c] != 1) @@4
            return 0; @@5
        grid[r][c] = 0;                         // mark visited @@6
        return 1 + area(grid, r + 1, c) + area(grid, r - 1, c) @@7,8
                 + area(grid, r, c + 1) + area(grid, r, c - 1); @@7,8
    }
public:
    int maxAreaOfIsland(vector<vector<int>>& grid) {
        int best = 0; @@9
        for (int r = 0; r < (int)grid.size(); r++) @@9
            for (int c = 0; c < (int)grid[0].size(); c++) @@9
                best = max(best, area(grid, r, c)); @@9
        return best; @@9
    }
};`,
    java: `class Solution {
    public int maxAreaOfIsland(int[][] grid) {
        int best = 0; @@9
        for (int r = 0; r < grid.length; r++) @@9
            for (int c = 0; c < grid[0].length; c++) @@9
                best = Math.max(best, area(grid, r, c)); @@9
        return best; @@9
    }

    private int area(int[][] grid, int r, int c) { @@3
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != 1) @@4
            return 0; @@5
        grid[r][c] = 0;                         // mark visited @@6
        return 1 + area(grid, r + 1, c) + area(grid, r - 1, c) @@7,8
                 + area(grid, r, c + 1) + area(grid, r, c - 1); @@7,8
    }
}`,
    js: `function maxAreaOfIsland(grid) {
    const R = grid.length, C = grid[0].length; @@2
    const area = (r, c) => { @@3
        if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] !== 1) @@4
            return 0; @@5
        grid[r][c] = 0;                     // mark visited @@6
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1); @@7,8
    };
    let best = 0; @@9
    for (let r = 0; r < R; r++) @@9
        for (let c = 0; c < C; c++) @@9
            best = Math.max(best, area(r, c)); @@9
    return best; @@9
}`,
    rust: `impl Solution {
    pub fn max_area_of_island(mut grid: Vec<Vec<i32>>) -> i32 {
        fn area(grid: &mut Vec<Vec<i32>>, r: i32, c: i32) -> i32 { @@3
            if r < 0 || c < 0 || r as usize >= grid.len() || c as usize >= grid[0].len() @@4
                || grid[r as usize][c as usize] != 1 { @@4
                return 0; @@5
            }
            grid[r as usize][c as usize] = 0;   // mark visited @@6
            1 + [(1, 0), (-1, 0), (0, 1), (0, -1)].iter() @@7,8
                .map(|&(dr, dc)| area(grid, r + dr, c + dc)).sum::<i32>() @@7,8
        }
        let mut best = 0; @@9
        for r in 0..grid.len() { @@9
            for c in 0..grid[0].len() { @@9
                best = best.max(area(&mut grid, r as i32, c as i32)); @@9
            }
        }
        best @@9
    }
}`,
    notes: { rust: RUST_GRID + ' `.map(...).sum::<i32>()` mirrors Python\'s `sum(... for ...)`.' },
  },
  'surrounded-regions': {
    cpp: `class Solution {
    int R, C;
    void mark(vector<vector<char>>& b, int r, int c) {   // O's connected to the border are safe @@3
        if (r < 0 || r >= R || c < 0 || c >= C || b[r][c] != 'O') @@4
            return; @@5
        b[r][c] = 'S'; @@6
        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1); @@7,8
    }
public:
    void solve(vector<vector<char>>& board) {
        R = board.size(); C = board[0].size(); @@2
        for (int r = 0; r < R; r++) @@9
            for (int c = 0; c < C; c++) @@10
                if (r == 0 || r == R - 1 || c == 0 || c == C - 1) @@11
                    mark(board, r, c); @@12
        for (int r = 0; r < R; r++) @@13
            for (int c = 0; c < C; c++) @@14
                board[r][c] = board[r][c] == 'S' ? 'O' : 'X'; @@15
    }
};`,
    java: `class Solution {
    public void solve(char[][] board) {
        int R = board.length, C = board[0].length; @@2
        for (int r = 0; r < R; r++) @@9
            for (int c = 0; c < C; c++) @@10
                if (r == 0 || r == R - 1 || c == 0 || c == C - 1) @@11
                    mark(board, r, c); @@12
        for (int r = 0; r < R; r++) @@13
            for (int c = 0; c < C; c++) @@14
                board[r][c] = board[r][c] == 'S' ? 'O' : 'X'; @@15
    }

    private void mark(char[][] b, int r, int c) {   // O's connected to the border are safe @@3
        if (r < 0 || r >= b.length || c < 0 || c >= b[0].length || b[r][c] != 'O') @@4
            return; @@5
        b[r][c] = 'S'; @@6
        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1); @@7,8
    }
}`,
    js: `function solve(board) {
    const R = board.length, C = board[0].length; @@2
    const mark = (r, c) => {                // O's connected to the border are safe @@3
        if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] !== 'O') @@4
            return; @@5
        board[r][c] = 'S'; @@6
        mark(r + 1, c); mark(r - 1, c); mark(r, c + 1); mark(r, c - 1); @@7,8
    };
    for (let r = 0; r < R; r++) @@9
        for (let c = 0; c < C; c++) @@10
            if (r === 0 || r === R - 1 || c === 0 || c === C - 1) @@11
                mark(r, c); @@12
    for (let r = 0; r < R; r++) @@13
        for (let c = 0; c < C; c++) @@14
            board[r][c] = board[r][c] === 'S' ? 'O' : 'X'; @@15
}`,
    rust: `impl Solution {
    pub fn solve(board: &mut Vec<Vec<char>>) {
        fn mark(b: &mut Vec<Vec<char>>, r: i32, c: i32) {   // O's connected to the border are safe @@3
            if r < 0 || c < 0 || r as usize >= b.len() || c as usize >= b[0].len() @@4
                || b[r as usize][c as usize] != 'O' { @@4
                return; @@5
            }
            b[r as usize][c as usize] = 'S'; @@6
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { mark(b, r + dr, c + dc); } @@7,8
        }
        let (rn, cn) = (board.len(), board[0].len()); @@2
        for r in 0..rn { @@9
            for c in 0..cn { @@10
                if r == 0 || r == rn - 1 || c == 0 || c == cn - 1 { @@11
                    mark(board, r as i32, c as i32); @@12
                }
            }
        }
        for row in board.iter_mut() { @@13
            for cell in row.iter_mut() { @@14
                *cell = if *cell == 'S' { 'O' } else { 'X' }; @@15
            }
        }
    }
}`,
    notes: { rust: RUST_GRID + ' The final sweep uses `iter_mut()` to rewrite each cell in place.' },
  },
  'rotting-oranges': {
    cpp: `class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int R = grid.size(), C = grid[0].size(), fresh = 0; @@4,6
        queue<pair<int, int>> q; @@5
        for (int r = 0; r < R; r++) @@5
            for (int c = 0; c < C; c++) { @@5
                if (grid[r][c] == 2) q.push({r, c}); @@5
                if (grid[r][c] == 1) fresh++; @@6
            }
        int minutes = 0, dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1}; @@7
        while (!q.empty() && fresh) { @@8
            for (int k = q.size(); k > 0; k--) {   // one minute = one BFS level @@9
                auto [r, c] = q.front(); q.pop(); @@10
                for (int d = 0; d < 4; d++) { @@11
                    int nr = r + dr[d], nc = c + dc[d]; @@12
                    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) { @@13
                        grid[nr][nc] = 2; @@14
                        fresh--; @@15
                        q.push({nr, nc}); @@16
                    }
                }
            }
            minutes++; @@17
        }
        return fresh == 0 ? minutes : -1; @@18
    }
};`,
    java: `class Solution {
    public int orangesRotting(int[][] grid) {
        int R = grid.length, C = grid[0].length, fresh = 0; @@4,6
        Deque<int[]> q = new ArrayDeque<>(); @@5
        for (int r = 0; r < R; r++) @@5
            for (int c = 0; c < C; c++) { @@5
                if (grid[r][c] == 2) q.offer(new int[] {r, c}); @@5
                if (grid[r][c] == 1) fresh++; @@6
            }
        int minutes = 0; @@7
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}}; @@7
        while (!q.isEmpty() && fresh > 0) { @@8
            for (int k = q.size(); k > 0; k--) {   // one minute = one BFS level @@9
                int[] cell = q.poll(); @@10
                for (int[] d : dirs) { @@11
                    int nr = cell[0] + d[0], nc = cell[1] + d[1]; @@12
                    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) { @@13
                        grid[nr][nc] = 2; @@14
                        fresh--; @@15
                        q.offer(new int[] {nr, nc}); @@16
                    }
                }
            }
            minutes++; @@17
        }
        return fresh == 0 ? minutes : -1; @@18
    }
}`,
    js: `function orangesRotting(grid) {
    const R = grid.length, C = grid[0].length; @@4
    let q = [], fresh = 0; @@5,6
    grid.forEach((row, r) => row.forEach((v, c) => { @@5,6
        if (v === 2) q.push([r, c]); @@5
        if (v === 1) fresh++; @@6
    }));
    let minutes = 0; @@7
    while (q.length && fresh) { @@8
        const next = [];                    // one minute = one BFS level @@9
        for (const [r, c] of q) { @@10
            for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { @@11
                const nr = r + dr, nc = c + dc; @@12
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) { @@13
                    grid[nr][nc] = 2; @@14
                    fresh--; @@15
                    next.push([nr, nc]); @@16
                }
            }
        }
        q = next;
        minutes++; @@17
    }
    return fresh === 0 ? minutes : -1; @@18
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn oranges_rotting(mut grid: Vec<Vec<i32>>) -> i32 {
        let (rn, cn) = (grid.len() as i32, grid[0].len() as i32); @@4
        let mut q = VecDeque::new(); @@5
        let mut fresh = 0; @@6
        for (r, row) in grid.iter().enumerate() { @@5,6
            for (c, &v) in row.iter().enumerate() { @@5,6
                if v == 2 { q.push_back((r as i32, c as i32)); } @@5
                if v == 1 { fresh += 1; } @@6
            }
        }
        let mut minutes = 0; @@7
        while !q.is_empty() && fresh > 0 { @@8
            for _ in 0..q.len() {               // one minute = one BFS level @@9
                let (r, c) = q.pop_front().unwrap(); @@10
                for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@11
                    let (nr, nc) = (r + dr, c + dc); @@12
                    if nr >= 0 && nr < rn && nc >= 0 && nc < cn && grid[nr as usize][nc as usize] == 1 { @@13
                        grid[nr as usize][nc as usize] = 2; @@14
                        fresh -= 1; @@15
                        q.push_back((nr, nc)); @@16
                    }
                }
            }
            minutes += 1; @@17
        }
        if fresh == 0 { minutes } else { -1 } @@18
    }
}`,
    notes: {
      cpp: 'Structured bindings `auto [r, c] = q.front()` unpack the pair. ' + DIRS_CPP,
      js: 'Each BFS level is its own array (`next`), so the minute count is simply the number of levels processed.',
      rust: RUST_GRID,
    },
  },
  'walls-and-gates': {
    cpp: `class Solution {
public:
    void wallsAndGates(vector<vector<int>>& rooms) {
        const int INF = INT_MAX; @@4
        int R = rooms.size(), C = rooms[0].size(); @@5
        queue<pair<int, int>> q; @@6
        for (int r = 0; r < R; r++) @@6
            for (int c = 0; c < C; c++) @@6
                if (rooms[r][c] == 0) q.push({r, c}); @@6
        int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        while (!q.empty()) { @@7
            auto [r, c] = q.front(); q.pop(); @@8
            for (int d = 0; d < 4; d++) { @@9
                int nr = r + dr[d], nc = c + dc[d]; @@10
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && rooms[nr][nc] == INF) { @@11
                    rooms[nr][nc] = rooms[r][c] + 1; @@12
                    q.push({nr, nc}); @@13
                }
            }
        }
    }
};`,
    java: `class Solution {
    public void wallsAndGates(int[][] rooms) {
        final int INF = Integer.MAX_VALUE; @@4
        int R = rooms.length, C = rooms[0].length; @@5
        Deque<int[]> q = new ArrayDeque<>(); @@6
        for (int r = 0; r < R; r++) @@6
            for (int c = 0; c < C; c++) @@6
                if (rooms[r][c] == 0) q.offer(new int[] {r, c}); @@6
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) { @@7
            int[] cell = q.poll(); @@8
            for (int[] d : dirs) { @@9
                int nr = cell[0] + d[0], nc = cell[1] + d[1]; @@10
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && rooms[nr][nc] == INF) { @@11
                    rooms[nr][nc] = rooms[cell[0]][cell[1]] + 1; @@12
                    q.offer(new int[] {nr, nc}); @@13
                }
            }
        }
    }
}`,
    js: `function wallsAndGates(rooms) {
    const INF = 2 ** 31 - 1; @@4
    const R = rooms.length, C = rooms[0].length; @@5
    const q = []; let head = 0; @@6
    for (let r = 0; r < R; r++) @@6
        for (let c = 0; c < C; c++) @@6
            if (rooms[r][c] === 0) q.push([r, c]); @@6
    while (head < q.length) { @@7
        const [r, c] = q[head++]; @@8
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { @@9
            const nr = r + dr, nc = c + dc; @@10
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && rooms[nr][nc] === INF) { @@11
                rooms[nr][nc] = rooms[r][c] + 1; @@12
                q.push([nr, nc]); @@13
            }
        }
    }
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn walls_and_gates(rooms: &mut Vec<Vec<i32>>) {
        const INF: i32 = i32::MAX; @@4
        let (rn, cn) = (rooms.len() as i32, rooms[0].len() as i32); @@5
        let mut q: VecDeque<(i32, i32)> = VecDeque::new(); @@6
        for r in 0..rn { @@6
            for c in 0..cn { @@6
                if rooms[r as usize][c as usize] == 0 { q.push_back((r, c)); } @@6
            }
        }
        while let Some((r, c)) = q.pop_front() { @@7,8
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { @@9
                let (nr, nc) = (r + dr, c + dc); @@10
                if nr >= 0 && nr < rn && nc >= 0 && nc < cn && rooms[nr as usize][nc as usize] == INF { @@11
                    rooms[nr as usize][nc as usize] = rooms[r as usize][c as usize] + 1; @@12
                    q.push_back((nr, nc)); @@13
                }
            }
        }
    }
}`,
    notes: {
      cpp: 'The problem\'s INF is exactly `INT_MAX` (2³¹ − 1).',
      js: 'An array with a moving `head` index is the queue. Nothing is ever shifted.',
      rust: '`while let Some(..) = q.pop_front()` combines the emptiness check and the pop.',
    },
  },
  'pacific-atlantic-water-flow': {
    cpp: `class Solution {
    int R, C;
    void dfs(vector<vector<int>>& h, int r, int c, vector<vector<bool>>& seen, int prev) {
        if (r < 0 || r >= R || c < 0 || c >= C || seen[r][c]) return;
        if (h[r][c] < prev) return;
        seen[r][c] = true; @@9
        dfs(h, r + 1, c, seen, h[r][c]); dfs(h, r - 1, c, seen, h[r][c]);
        dfs(h, r, c + 1, seen, h[r][c]); dfs(h, r, c - 1, seen, h[r][c]);
    }
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        R = heights.size(); C = heights[0].size();
        vector<vector<bool>> pac(R, vector<bool>(C)), atl(R, vector<bool>(C)); @@3
        for (int r = 0; r < R; r++) { dfs(heights, r, 0, pac, 0); dfs(heights, r, C - 1, atl, 0); }
        for (int c = 0; c < C; c++) { dfs(heights, 0, c, pac, 0); dfs(heights, R - 1, c, atl, 0); }
        vector<vector<int>> res; @@18
        for (int r = 0; r < R; r++) @@18
            for (int c = 0; c < C; c++) @@18
                if (pac[r][c] && atl[r][c]) res.push_back({r, c}); @@18
        return res; @@18
    }
};`,
    java: `class Solution {
    private int[][] h;

    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        h = heights;
        int R = h.length, C = h[0].length;
        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C]; @@3
        for (int r = 0; r < R; r++) { dfs(r, 0, pac, 0); dfs(r, C - 1, atl, 0); }
        for (int c = 0; c < C; c++) { dfs(0, c, pac, 0); dfs(R - 1, c, atl, 0); }
        List<List<Integer>> res = new ArrayList<>(); @@18
        for (int r = 0; r < R; r++) @@18
            for (int c = 0; c < C; c++) @@18
                if (pac[r][c] && atl[r][c]) res.add(List.of(r, c)); @@18
        return res; @@18
    }

    private void dfs(int r, int c, boolean[][] seen, int prev) {
        if (r < 0 || r >= h.length || c < 0 || c >= h[0].length || seen[r][c]) return;
        if (h[r][c] < prev) return;
        seen[r][c] = true; @@9
        dfs(r + 1, c, seen, h[r][c]); dfs(r - 1, c, seen, h[r][c]);
        dfs(r, c + 1, seen, h[r][c]); dfs(r, c - 1, seen, h[r][c]);
    }
}`,
    js: `function pacificAtlantic(heights) {
    const R = heights.length, C = heights[0].length;
    const pac = new Set(), atl = new Set();     // keys "r,c" @@3
    const dfs = (r, c, seen, prev) => {
        const k = r + ',' + c;
        if (seen.has(k) || r < 0 || r >= R || c < 0 || c >= C) return;
        if (heights[r][c] < prev) return;
        seen.add(k); @@9
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
            dfs(r + dr, c + dc, seen, heights[r][c]);
    };
    for (let r = 0; r < R; r++) { dfs(r, 0, pac, 0); dfs(r, C - 1, atl, 0); }
    for (let c = 0; c < C; c++) { dfs(0, c, pac, 0); dfs(R - 1, c, atl, 0); }
    const res = []; @@18
    for (let r = 0; r < R; r++) @@18
        for (let c = 0; c < C; c++) @@18
            if (pac.has(r + ',' + c) && atl.has(r + ',' + c)) res.push([r, c]); @@18
    return res; @@18
}`,
    rust: `impl Solution {
    pub fn pacific_atlantic(heights: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        fn dfs(h: &Vec<Vec<i32>>, r: i32, c: i32, seen: &mut Vec<Vec<bool>>, prev: i32) {
            if r < 0 || c < 0 || r as usize >= h.len() || c as usize >= h[0].len() { return; }
            let (ru, cu) = (r as usize, c as usize);
            if seen[ru][cu] || h[ru][cu] < prev { return; }
            seen[ru][cu] = true; @@9
            for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] { dfs(h, r + dr, c + dc, seen, h[ru][cu]); }
        }
        let (rn, cn) = (heights.len(), heights[0].len());
        let (mut pac, mut atl) = (vec![vec![false; cn]; rn], vec![vec![false; cn]; rn]); @@3
        for r in 0..rn as i32 { dfs(&heights, r, 0, &mut pac, 0); dfs(&heights, r, cn as i32 - 1, &mut atl, 0); }
        for c in 0..cn as i32 { dfs(&heights, 0, c, &mut pac, 0); dfs(&heights, rn as i32 - 1, c, &mut atl, 0); }
        let mut res = vec![]; @@18
        for r in 0..rn { @@18
            for c in 0..cn { @@18
                if pac[r][c] && atl[r][c] { res.push(vec![r as i32, c as i32]); } @@18
            }
        }
        res @@18
    }
}`,
    notes: {
      cpp: 'Grid-shaped `vector<vector<bool>>` arrays replace the coordinate sets. That\'s faster, and no pair hashing is needed.',
      js: 'Coordinates become string keys like "2,3", because a `Set` would compare `[2, 3]` arrays by identity.',
      rust: RUST_GRID,
    },
  },
  'course-schedule': {
    cpp: `class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses); @@4
        vector<int> indeg(numCourses, 0); @@5
        for (auto& p : prerequisites) { @@6
            adj[p[1]].push_back(p[0]); @@7
            indeg[p[0]]++; @@8
        }
        queue<int> q; @@9
        for (int c = 0; c < numCourses; c++) if (indeg[c] == 0) q.push(c); @@9
        int taken = 0; @@10
        while (!q.empty()) { @@11
            int c = q.front(); q.pop(); @@12
            taken++; @@13
            for (int nxt : adj[c]) @@14
                if (--indeg[nxt] == 0) @@15,16
                    q.push(nxt); @@17
        }
        return taken == numCourses; @@18
    }
};`,
    java: `class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>(); @@4
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>()); @@4
        int[] indeg = new int[numCourses]; @@5
        for (int[] p : prerequisites) { @@6
            adj.get(p[1]).add(p[0]); @@7
            indeg[p[0]]++; @@8
        }
        Deque<Integer> q = new ArrayDeque<>(); @@9
        for (int c = 0; c < numCourses; c++) if (indeg[c] == 0) q.offer(c); @@9
        int taken = 0; @@10
        while (!q.isEmpty()) { @@11
            int c = q.poll(); @@12
            taken++; @@13
            for (int nxt : adj.get(c)) @@14
                if (--indeg[nxt] == 0) @@15,16
                    q.offer(nxt); @@17
        }
        return taken == numCourses; @@18
    }
}`,
    js: `function canFinish(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []); @@4
    const indeg = new Array(numCourses).fill(0); @@5
    for (const [course, pre] of prerequisites) { @@6
        adj[pre].push(course); @@7
        indeg[course]++; @@8
    }
    const q = []; @@9
    for (let c = 0; c < numCourses; c++) if (indeg[c] === 0) q.push(c); @@9
    let taken = 0; @@10
    for (let head = 0; head < q.length; head++) { @@11
        const c = q[head]; @@12
        taken++; @@13
        for (const nxt of adj[c]) @@14
            if (--indeg[nxt] === 0) @@15,16
                q.push(nxt); @@17
    }
    return taken === numCourses; @@18
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn can_finish(num_courses: i32, prerequisites: Vec<Vec<i32>>) -> bool {
        let n = num_courses as usize;
        let mut adj = vec![vec![]; n]; @@4
        let mut indeg = vec![0; n]; @@5
        for p in &prerequisites { @@6
            adj[p[1] as usize].push(p[0] as usize); @@7
            indeg[p[0] as usize] += 1; @@8
        }
        let mut q: VecDeque<usize> = (0..n).filter(|&c| indeg[c] == 0).collect(); @@9
        let mut taken = 0; @@10
        while let Some(c) = q.pop_front() { @@11,12
            taken += 1; @@13
            for &nxt in &adj[c] { @@14
                indeg[nxt] -= 1; @@15
                if indeg[nxt] == 0 { @@16
                    q.push_back(nxt); @@17
                }
            }
        }
        taken == n @@18
    }
}`,
    notes: {
      cpp: '`--indeg[nxt] == 0` decrements and tests in one expression.',
      js: 'A `for` loop with a moving `head` reads the array as a queue. Items pushed during the loop are still visited.',
      rust: 'A filtered range can `collect()` straight into a `VecDeque`.',
    },
  },
  'course-schedule-ii': {
    cpp: `class Solution {
public:
    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses); @@4
        vector<int> indeg(numCourses, 0); @@5
        for (auto& p : prerequisites) { @@6
            adj[p[1]].push_back(p[0]); @@7
            indeg[p[0]]++; @@8
        }
        queue<int> q; @@9
        for (int c = 0; c < numCourses; c++) if (indeg[c] == 0) q.push(c); @@9
        vector<int> order; @@10
        while (!q.empty()) { @@11
            int c = q.front(); q.pop(); @@12
            order.push_back(c); @@13
            for (int nxt : adj[c]) @@14
                if (--indeg[nxt] == 0) @@15,16
                    q.push(nxt); @@17
        }
        return (int)order.size() == numCourses ? order : vector<int>{}; @@18
    }
};`,
    java: `class Solution {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>(); @@4
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>()); @@4
        int[] indeg = new int[numCourses]; @@5
        for (int[] p : prerequisites) { @@6
            adj.get(p[1]).add(p[0]); @@7
            indeg[p[0]]++; @@8
        }
        Deque<Integer> q = new ArrayDeque<>(); @@9
        for (int c = 0; c < numCourses; c++) if (indeg[c] == 0) q.offer(c); @@9
        int[] order = new int[numCourses]; @@10
        int taken = 0; @@10
        while (!q.isEmpty()) { @@11
            int c = q.poll(); @@12
            order[taken++] = c; @@13
            for (int nxt : adj.get(c)) @@14
                if (--indeg[nxt] == 0) @@15,16
                    q.offer(nxt); @@17
        }
        return taken == numCourses ? order : new int[0]; @@18
    }
}`,
    js: `function findOrder(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []); @@4
    const indeg = new Array(numCourses).fill(0); @@5
    for (const [course, pre] of prerequisites) { @@6
        adj[pre].push(course); @@7
        indeg[course]++; @@8
    }
    const order = [];                       // doubles as the queue: read it with a head index @@9,10
    for (let c = 0; c < numCourses; c++) if (indeg[c] === 0) order.push(c); @@9
    for (let head = 0; head < order.length; head++) { @@11,12,13
        for (const nxt of adj[order[head]]) @@14
            if (--indeg[nxt] === 0) @@15,16
                order.push(nxt); @@17
    }
    return order.length === numCourses ? order : []; @@18
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn find_order(num_courses: i32, prerequisites: Vec<Vec<i32>>) -> Vec<i32> {
        let n = num_courses as usize;
        let mut adj = vec![vec![]; n]; @@4
        let mut indeg = vec![0; n]; @@5
        for p in &prerequisites { @@6
            adj[p[1] as usize].push(p[0] as usize); @@7
            indeg[p[0] as usize] += 1; @@8
        }
        let mut q: VecDeque<usize> = (0..n).filter(|&c| indeg[c] == 0).collect(); @@9
        let mut order = vec![]; @@10
        while let Some(c) = q.pop_front() { @@11,12
            order.push(c as i32); @@13
            for &nxt in &adj[c] { @@14
                indeg[nxt] -= 1; @@15
                if indeg[nxt] == 0 { @@16
                    q.push_back(nxt); @@17
                }
            }
        }
        if order.len() == n { order } else { vec![] } @@18
    }
}`,
    notes: { js: 'The output array doubles as the BFS queue: everything that gets queued ends up in the order, in queue order, so one array is enough.' },
  },
  'redundant-connection': {
    cpp: `class Solution {
public:
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        vector<int> parent(edges.size() + 1); @@2
        iota(parent.begin(), parent.end(), 0); @@2
        auto find = [&](int x) { @@3
            while (parent[x] != x) { @@4
                parent[x] = parent[parent[x]]; @@5
                x = parent[x]; @@6
            }
            return x; @@7
        };
        for (auto& e : edges) { @@8
            int ra = find(e[0]), rb = find(e[1]); @@9
            if (ra == rb) @@10
                return e;                       // a and b were already connected @@11
            parent[ra] = rb; @@12
        }
        return {};
    }
};`,
    java: `class Solution {
    private int[] parent;

    public int[] findRedundantConnection(int[][] edges) {
        parent = new int[edges.length + 1]; @@2
        for (int i = 0; i < parent.length; i++) parent[i] = i; @@2
        for (int[] e : edges) { @@8
            int ra = find(e[0]), rb = find(e[1]); @@9
            if (ra == rb) @@10
                return e;                       // a and b were already connected @@11
            parent[ra] = rb; @@12
        }
        return new int[0];
    }

    private int find(int x) { @@3
        while (parent[x] != x) { @@4
            parent[x] = parent[parent[x]]; @@5
            x = parent[x]; @@6
        }
        return x; @@7
    }
}`,
    js: `function findRedundantConnection(edges) {
    const parent = Array.from({ length: edges.length + 1 }, (_, i) => i); @@2
    const find = (x) => { @@3
        while (parent[x] !== x) { @@4
            parent[x] = parent[parent[x]]; @@5
            x = parent[x]; @@6
        }
        return x; @@7
    };
    for (const [a, b] of edges) { @@8
        const ra = find(a), rb = find(b); @@9
        if (ra === rb) @@10
            return [a, b];                  // a and b were already connected @@11
        parent[ra] = rb; @@12
    }
}`,
    rust: `impl Solution {
    pub fn find_redundant_connection(edges: Vec<Vec<i32>>) -> Vec<i32> {
        let mut parent: Vec<usize> = (0..=edges.len()).collect(); @@2
        fn find(parent: &mut Vec<usize>, mut x: usize) -> usize { @@3
            while parent[x] != x { @@4
                parent[x] = parent[parent[x]]; @@5
                x = parent[x]; @@6
            }
            x @@7
        }
        for e in &edges { @@8
            let (ra, rb) = (find(&mut parent, e[0] as usize), find(&mut parent, e[1] as usize)); @@9
            if ra == rb { @@10
                return e.clone();               // a and b were already connected @@11
            }
            parent[ra] = rb; @@12
        }
        vec![]
    }
}`,
    notes: {
      cpp: '`std::iota` fills `parent` with 0, 1, 2, …, the same as Python\'s `list(range(n))`.',
      rust: '`(0..=n).collect()` builds the identity parent array. `find` takes `&mut parent` explicitly because it compresses paths as it goes.',
    },
  },
  'word-ladder': {
    cpp: `class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> words(wordList.begin(), wordList.end()); @@4
        if (!words.count(endWord)) @@5
            return 0; @@6
        queue<pair<string, int>> q; @@7
        q.push({beginWord, 1}); @@7
        unordered_set<string> seen{beginWord}; @@7
        while (!q.empty()) { @@8
            auto [w, steps] = q.front(); q.pop(); @@9
            if (w == endWord) @@10
                return steps; @@11
            for (size_t i = 0; i < w.size(); i++) { @@12
                string nxt = w; @@14
                for (char ch = 'a'; ch <= 'z'; ch++) { @@13
                    nxt[i] = ch; @@14
                    if (words.count(nxt) && !seen.count(nxt)) { @@15
                        seen.insert(nxt); @@16
                        q.push({nxt, steps + 1}); @@17
                    }
                }
            }
        }
        return 0; @@18
    }
};`,
    java: `class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> words = new HashSet<>(wordList); @@4
        if (!words.contains(endWord)) @@5
            return 0; @@6
        Deque<String> q = new ArrayDeque<>(List.of(beginWord)); @@7
        Set<String> seen = new HashSet<>(List.of(beginWord)); @@7
        for (int steps = 1; !q.isEmpty(); steps++) {   // one BFS level per step @@8
            for (int k = q.size(); k > 0; k--) {
                String w = q.poll(); @@9
                if (w.equals(endWord)) @@10
                    return steps; @@11
                char[] cs = w.toCharArray(); @@12
                for (int i = 0; i < cs.length; i++) { @@12
                    char orig = cs[i];
                    for (char ch = 'a'; ch <= 'z'; ch++) { @@13
                        cs[i] = ch; @@14
                        String nxt = new String(cs); @@14
                        if (words.contains(nxt) && seen.add(nxt))   // add() is false if already seen @@15,16
                            q.offer(nxt); @@17
                    }
                    cs[i] = orig;
                }
            }
        }
        return 0; @@18
    }
}`,
    js: `function ladderLength(beginWord, endWord, wordList) {
    const words = new Set(wordList); @@4
    if (!words.has(endWord)) @@5
        return 0; @@6
    const q = [[beginWord, 1]], seen = new Set([beginWord]); @@7
    for (let head = 0; head < q.length; head++) { @@8
        const [w, steps] = q[head]; @@9
        if (w === endWord) @@10
            return steps; @@11
        for (let i = 0; i < w.length; i++) { @@12
            for (let code = 97; code <= 122; code++) { @@13
                const nxt = w.slice(0, i) + String.fromCharCode(code) + w.slice(i + 1); @@14
                if (words.has(nxt) && !seen.has(nxt)) { @@15
                    seen.add(nxt); @@16
                    q.push([nxt, steps + 1]); @@17
                }
            }
        }
    }
    return 0; @@18
}`,
    rust: `use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn ladder_length(begin_word: String, end_word: String, word_list: Vec<String>) -> i32 {
        let words: HashSet<Vec<u8>> = word_list.into_iter().map(String::into_bytes).collect(); @@4
        let end = end_word.into_bytes();
        if !words.contains(&end) { @@5
            return 0; @@6
        }
        let begin = begin_word.into_bytes(); @@7
        let mut seen = HashSet::from([begin.clone()]); @@7
        let mut q = VecDeque::from([(begin, 1)]); @@7
        while let Some((w, steps)) = q.pop_front() { @@8,9
            if w == end { @@10
                return steps; @@11
            }
            for i in 0..w.len() { @@12
                let mut nxt = w.clone(); @@14
                for ch in b'a'..=b'z' { @@13
                    nxt[i] = ch; @@14
                    if words.contains(&nxt) && seen.insert(nxt.clone()) { @@15,16
                        q.push_back((nxt.clone(), steps + 1)); @@17
                    }
                }
            }
        }
        0 @@18
    }
}`,
    notes: {
      cpp: 'C++ strings are mutable, so `nxt[i] = ch` edits one character in place instead of slicing and concatenating.',
      java: 'Changing a `char[]` and wrapping it with `new String(cs)` avoids building substrings. `seen.add(..)` tests and inserts at once.',
      rust: 'Words are stored as `Vec<u8>`, which makes them mutable and hashable for ASCII. `HashSet::insert` returns false for duplicates, which merges the "seen" check and the insert.',
    },
  },
  'longest-consecutive-sequence': {
    cpp: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> s(nums.begin(), nums.end()); @@2
        int best = 0; @@3
        for (int n : s) { @@4
            if (!s.count(n - 1)) {              // n starts a run @@5
                int length = 1; @@6
                while (s.count(n + length)) @@7
                    length++; @@8
                best = max(best, length); @@9
            }
        }
        return best; @@10
    }
};`,
    java: `class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> s = new HashSet<>(); @@2
        for (int n : nums) s.add(n); @@2
        int best = 0; @@3
        for (int n : s) { @@4
            if (!s.contains(n - 1)) {           // n starts a run @@5
                int length = 1; @@6
                while (s.contains(n + length)) @@7
                    length++; @@8
                best = Math.max(best, length); @@9
            }
        }
        return best; @@10
    }
}`,
    js: `function longestConsecutive(nums) {
    const s = new Set(nums); @@2
    let best = 0; @@3
    for (const n of s) { @@4
        if (!s.has(n - 1)) {                // n starts a run @@5
            let length = 1; @@6
            while (s.has(n + length)) @@7
                length++; @@8
            best = Math.max(best, length); @@9
        }
    }
    return best; @@10
}`,
    rust: `use std::collections::HashSet;

impl Solution {
    pub fn longest_consecutive(nums: Vec<i32>) -> i32 {
        let s: HashSet<i32> = nums.into_iter().collect(); @@2
        let mut best = 0; @@3
        for &n in &s { @@4
            if !s.contains(&(n - 1)) {          // n starts a run @@5
                let mut length = 1; @@6
                while s.contains(&(n + length)) { @@7
                    length += 1; @@8
                }
                best = best.max(length); @@9
            }
        }
        best @@10
    }
}`,
    notes: { cpp: 'Iterate over the set, not over `nums`. With many duplicates, looping over `nums` repeats the work for each copy.' },
  },
  'alien-dictionary': {
    cpp: `class Solution {
public:
    string alienOrder(vector<string>& words) {
        map<char, set<char>> adj;               // ordered containers give a deterministic answer @@4
        map<char, int> indeg; @@5
        for (auto& w : words) for (char c : w) { adj[c]; indeg[c]; } @@4,5
        for (size_t k = 0; k + 1 < words.size(); k++) { @@6
            const string &a = words[k], &b = words[k + 1]; @@6
            size_t i = 0; @@7
            while (i < a.size() && i < b.size() && a[i] == b[i]) i++; @@7,8
            if (i < a.size() && i < b.size()) { @@8
                if (adj[a[i]].insert(b[i]).second) @@9,10
                    indeg[b[i]]++; @@11
            } else if (a.size() > b.size()) { @@14
                return ""; @@15
            }
        }
        queue<char> q; @@16
        for (auto& [c, d] : indeg) if (d == 0) q.push(c); @@16
        string order; @@17
        while (!q.empty()) { @@18
            char c = q.front(); q.pop(); @@19
            order += c; @@20
            for (char d : adj[c]) @@21
                if (--indeg[d] == 0) @@22,23
                    q.push(d); @@24
        }
        return order.size() == indeg.size() ? order : ""; @@25
    }
};`,
    java: `class Solution {
    public String alienOrder(String[] words) {
        Map<Character, Set<Character>> adj = new LinkedHashMap<>(); @@4
        Map<Character, Integer> indeg = new LinkedHashMap<>(); @@5
        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new LinkedHashSet<>()); indeg.putIfAbsent(c, 0); } @@4,5
        for (int k = 0; k + 1 < words.length; k++) { @@6
            String a = words[k], b = words[k + 1]; @@6
            int i = 0; @@7
            while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) i++; @@7,8
            if (i < a.length() && i < b.length()) { @@8
                if (adj.get(a.charAt(i)).add(b.charAt(i))) @@9,10
                    indeg.merge(b.charAt(i), 1, Integer::sum); @@11
            } else if (a.length() > b.length()) { @@14
                return ""; @@15
            }
        }
        Deque<Character> q = new ArrayDeque<>(); @@16
        indeg.forEach((c, d) -> { if (d == 0) q.offer(c); }); @@16
        StringBuilder order = new StringBuilder(); @@17
        while (!q.isEmpty()) { @@18
            char c = q.poll(); @@19
            order.append(c); @@20
            for (char d : adj.get(c)) @@21
                if (indeg.merge(d, -1, Integer::sum) == 0) @@22,23
                    q.offer(d); @@24
        }
        return order.length() == indeg.size() ? order.toString() : ""; @@25
    }
}`,
    js: `function alienOrder(words) {
    const adj = new Map(), indeg = new Map(); @@4,5
    for (const w of words) for (const c of w) { if (!adj.has(c)) { adj.set(c, new Set()); indeg.set(c, 0); } } @@4,5
    for (let k = 0; k + 1 < words.length; k++) { @@6
        const a = words[k], b = words[k + 1]; @@6
        let i = 0; @@7
        while (i < a.length && i < b.length && a[i] === b[i]) i++; @@7,8
        if (i < a.length && i < b.length) { @@8
            if (!adj.get(a[i]).has(b[i])) { @@9
                adj.get(a[i]).add(b[i]); @@10
                indeg.set(b[i], indeg.get(b[i]) + 1); @@11
            }
        } else if (a.length > b.length) { @@14
            return ''; @@15
        }
    }
    const q = [...indeg.keys()].filter((c) => indeg.get(c) === 0); @@16
    const order = []; @@17
    for (let head = 0; head < q.length; head++) { @@18
        const c = q[head]; @@19
        order.push(c); @@20
        for (const d of adj.get(c)) { @@21
            indeg.set(d, indeg.get(d) - 1); @@22
            if (indeg.get(d) === 0) @@23
                q.push(d); @@24
        }
    }
    return order.length === indeg.size ? order.join('') : ''; @@25
}`,
    rust: `use std::collections::{BTreeMap, BTreeSet, VecDeque};

impl Solution {
    pub fn alien_order(words: Vec<String>) -> String {
        let mut adj: BTreeMap<u8, BTreeSet<u8>> = BTreeMap::new(); @@4
        let mut indeg: BTreeMap<u8, i32> = BTreeMap::new(); @@5
        for w in &words { for c in w.bytes() { adj.entry(c).or_default(); indeg.entry(c).or_insert(0); } } @@4,5
        for pair in words.windows(2) { @@6
            let (a, b) = (pair[0].as_bytes(), pair[1].as_bytes()); @@6
            match a.iter().zip(b).find(|(x, y)| x != y) { @@7,8
                Some((&x, &y)) => { @@8
                    if adj.get_mut(&x).unwrap().insert(y) { @@9,10
                        *indeg.get_mut(&y).unwrap() += 1; @@11
                    }
                }
                None if a.len() > b.len() => return String::new(), @@14,15
                None => {}
            }
        }
        let mut q: VecDeque<u8> = indeg.iter().filter(|(_, &d)| d == 0).map(|(&c, _)| c).collect(); @@16
        let mut order = String::new(); @@17
        while let Some(c) = q.pop_front() { @@18,19
            order.push(c as char); @@20
            for &d in &adj[&c] { @@21
                let e = indeg.get_mut(&d).unwrap(); @@22
                *e -= 1; @@22
                if *e == 0 { q.push_back(d); } @@23,24
            }
        }
        if order.len() == indeg.len() { order } else { String::new() } @@25
    }
}`,
    notes: {
      cpp: 'Python\'s `for … else` has no C++ equivalent. Instead, compare the stopping index with both lengths to tell "found a difference" apart from "one word is a prefix of the other". `set::insert(..).second` tells you whether the edge is new.',
      java: '`LinkedHashMap` and `LinkedHashSet` keep insertion order, so the output is deterministic. `merge(d, -1, Integer::sum)` decrements and returns the new count.',
      js: '`Map` and `Set` iterate in insertion order, which gives the same tie-breaking as Python\'s dict.',
      rust: '`words.windows(2)` yields each adjacent pair. `zip(..).find(..)` returns the first differing letters, and `None` means one word is a prefix of the other, which takes the place of `for … else`.',
    },
  },
}
