import type { ImplTable } from '../lang'

const RC = 'LeetCode\'s Rust `TreeNode` is `Option<Rc<RefCell<TreeNode>>>`. Read a node with `.borrow()` and change it with `.borrow_mut()`. '
const RUST_TREE = `use std::cell::RefCell;
use std::rc::Rc;

type Node = Option<Rc<RefCell<TreeNode>>>;
`

/** LeetCode 75: Binary Tree DFS / BFS, Binary Search Tree. */
export const LC75_D: ImplTable = {
  'leaf-similar-trees': {
    cpp: `class Solution {
    void leaves(TreeNode* node, vector<int>& out) { @@2
        if (!node) @@3
            return; @@4
        if (!node->left && !node->right) @@5
            out.push_back(node->val); @@6
        leaves(node->left, out); @@7
        leaves(node->right, out); @@8
    }
public:
    bool leafSimilar(TreeNode* root1, TreeNode* root2) {
        vector<int> a, b;
        leaves(root1, a);
        leaves(root2, b);
        return a == b; @@10
    }
};`,
    java: `class Solution {
    public boolean leafSimilar(TreeNode root1, TreeNode root2) {
        return leaves(root1, new ArrayList<>()).equals(leaves(root2, new ArrayList<>())); @@10
    }

    private List<Integer> leaves(TreeNode node, List<Integer> out) { @@2
        if (node == null) @@3
            return out; @@4
        if (node.left == null && node.right == null) @@5
            out.add(node.val); @@6
        leaves(node.left, out); @@7
        leaves(node.right, out); @@8
        return out; @@9
    }
}`,
    js: `function leafSimilar(root1, root2) {
    const leaves = (node, out) => { @@2
        if (!node) @@3
            return out; @@4
        if (!node.left && !node.right) @@5
            out.push(node.val); @@6
        leaves(node.left, out); @@7
        leaves(node.right, out); @@8
        return out; @@9
    };
    return leaves(root1, []).join() === leaves(root2, []).join(); @@10
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn leaf_similar(root1: Node, root2: Node) -> bool {
        fn leaves(node: &Node, out: &mut Vec<i32>) { @@2
            let Some(n) = node else { return }; @@3,4
            let n = n.borrow();
            if n.left.is_none() && n.right.is_none() { @@5
                out.push(n.val); @@6
            }
            leaves(&n.left, out); @@7
            leaves(&n.right, out); @@8
        }
        let (mut a, mut b) = (vec![], vec![]);
        leaves(&root1, &mut a);
        leaves(&root2, &mut b);
        a == b @@10
    }
}`,
    notes: {
      cpp: '`vector` has `==` built in, comparing size and then elements.',
      java: '`List.equals` compares element by element. Integers are boxed, so never compare them with `==`.',
      js: 'Arrays compare by reference, so join them into strings first. That\'s safe here because the values are numbers.',
      rust: RC + 'Vectors compare by value with `==`.',
    },
  },
  'path-sum-iii': {
    cpp: `class Solution {
    unordered_map<long long, int> prefix; @@4
    int target;
    int dfs(TreeNode* node, long long total) { @@6
        if (!node) @@7
            return 0; @@8
        total += node->val; @@9
        auto it = prefix.find(total - target); @@10
        int count = it == prefix.end() ? 0 : it->second;   // paths ending here @@10
        prefix[total]++; @@11
        count += dfs(node->left, total) + dfs(node->right, total); @@12
        prefix[total]--;                        // leaving this path @@13
        return count; @@14
    }
public:
    int pathSum(TreeNode* root, int targetSum) {
        target = targetSum;
        prefix[0] = 1;                          // the empty prefix @@5
        return dfs(root, 0); @@15
    }
};`,
    java: `class Solution {
    private final Map<Long, Integer> prefix = new HashMap<>(); @@4
    private int target;

    public int pathSum(TreeNode root, int targetSum) {
        target = targetSum;
        prefix.put(0L, 1);                      // the empty prefix @@5
        return dfs(root, 0); @@15
    }

    private int dfs(TreeNode node, long total) { @@6
        if (node == null) @@7
            return 0; @@8
        total += node.val; @@9
        int count = prefix.getOrDefault(total - target, 0);   // paths ending here @@10
        prefix.merge(total, 1, Integer::sum); @@11
        count += dfs(node.left, total) + dfs(node.right, total); @@12
        prefix.merge(total, -1, Integer::sum);  // leaving this path @@13
        return count; @@14
    }
}`,
    js: `function pathSum(root, targetSum) {
    const prefix = new Map([[0, 1]]);       // the empty prefix @@4,5
    const dfs = (node, total) => { @@6
        if (!node) @@7
            return 0; @@8
        total += node.val; @@9
        let count = prefix.get(total - targetSum) ?? 0;   // paths ending here @@10
        prefix.set(total, (prefix.get(total) ?? 0) + 1); @@11
        count += dfs(node.left, total) + dfs(node.right, total); @@12
        prefix.set(total, prefix.get(total) - 1); // leaving this path @@13
        return count; @@14
    };
    return dfs(root, 0); @@15
}`,
    rust: RUST_TREE + `use std::collections::HashMap;

impl Solution {
    pub fn path_sum(root: Node, target_sum: i32) -> i32 {
        fn dfs(node: &Node, total: i64, target: i64, prefix: &mut HashMap<i64, i32>) -> i32 { @@6
            let Some(n) = node else { return 0 }; @@7,8
            let n = n.borrow();
            let total = total + n.val as i64; @@9
            let mut count = *prefix.get(&(total - target)).unwrap_or(&0); // paths ending here @@10
            *prefix.entry(total).or_insert(0) += 1; @@11
            count += dfs(&n.left, total, target, prefix) + dfs(&n.right, total, target, prefix); @@12
            *prefix.get_mut(&total).unwrap() -= 1;  // leaving this path @@13
            count @@14
        }
        let mut prefix = HashMap::from([(0i64, 1)]); // the empty prefix @@4,5
        dfs(&root, 0, target_sum as i64, &mut prefix) @@15
    }
}`,
    notes: {
      cpp: 'Node values go up to 10⁹, so running totals can overflow `int`. Keep them in `long long`.',
      java: 'Keep totals in `long`, since an `int` sum can overflow. Key the map with `Long` (`0L`), because an `Integer` key never equals a `Long` one.',
      js: 'Numbers are exact up to 2⁵³, so overflow isn\'t a concern at these sizes.',
      rust: RC + 'Totals use `i64` to avoid overflow. `get_mut(&total).unwrap()` can\'t fail, because this call inserted that key.',
    },
  },
  'longest-zigzag-path-in-a-binary-tree': {
    cpp: `class Solution {
    int best = 0; @@2
    void dfs(TreeNode* node, int left, int right) {   // zigzag lengths arriving by a left / right move @@3
        if (!node) @@5
            return; @@6
        best = max({best, left, right}); @@7
        dfs(node->left, right + 1, 0);          // going left extends a path that last went right @@8
        dfs(node->right, 0, left + 1); @@9
    }
public:
    int longestZigZag(TreeNode* root) {
        dfs(root, 0, 0); @@10
        return best; @@11
    }
};`,
    java: `class Solution {
    private int best = 0; @@2

    public int longestZigZag(TreeNode root) {
        dfs(root, 0, 0); @@10
        return best; @@11
    }

    private void dfs(TreeNode node, int left, int right) {   // lengths arriving by a left / right move @@3
        if (node == null) @@5
            return; @@6
        best = Math.max(best, Math.max(left, right)); @@7
        dfs(node.left, right + 1, 0);           // going left extends a path that last went right @@8
        dfs(node.right, 0, left + 1); @@9
    }
}`,
    js: `function longestZigZag(root) {
    let best = 0; @@2
    const dfs = (node, left, right) => {    // zigzag lengths arriving by a left / right move @@3,4
        if (!node) @@5
            return; @@6
        best = Math.max(best, left, right); @@7
        dfs(node.left, right + 1, 0);       // going left extends a path that last went right @@8
        dfs(node.right, 0, left + 1); @@9
    };
    dfs(root, 0, 0); @@10
    return best; @@11
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn longest_zig_zag(root: Node) -> i32 {
        fn dfs(node: &Node, left: i32, right: i32, best: &mut i32) { // lengths arriving by left / right @@3,4
            let Some(n) = node else { return }; @@5,6
            *best = (*best).max(left).max(right); @@7
            let n = n.borrow();
            dfs(&n.left, right + 1, 0, best);   // going left extends a path that last went right @@8
            dfs(&n.right, 0, left + 1, best); @@9
        }
        let mut best = 0; @@2
        dfs(&root, 0, 0, &mut best); @@10
        best @@11
    }
}`,
    notes: {
      js: 'The inner arrow function can reassign `best` directly, because closures capture variables, not values. That replaces Python\'s `nonlocal`.',
      rust: RC + 'There\'s no `nonlocal` in Rust, so `best` is passed down as `&mut i32`.',
    },
  },
  'lowest-common-ancestor-of-a-binary-tree': {
    cpp: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) @@2
            return root; @@3
        TreeNode* left = lowestCommonAncestor(root->left, p, q); @@4
        TreeNode* right = lowestCommonAncestor(root->right, p, q); @@5
        if (left && right)                      // p and q are on different sides @@6
            return root; @@7
        return left ? left : right; @@8
    }
};`,
    java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) @@2
            return root; @@3
        TreeNode left = lowestCommonAncestor(root.left, p, q); @@4
        TreeNode right = lowestCommonAncestor(root.right, p, q); @@5
        if (left != null && right != null)      // p and q are on different sides @@6
            return root; @@7
        return left != null ? left : right; @@8
    }
}`,
    js: `function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) @@2
        return root; @@3
    const left = lowestCommonAncestor(root.left, p, q); @@4
    const right = lowestCommonAncestor(root.right, p, q); @@5
    if (left && right)                      // p and q are on different sides @@6
        return root; @@7
    return left || right; @@8
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn lowest_common_ancestor(root: Node, p: Node, q: Node) -> Node {
        fn go(node: &Node, p: &Node, q: &Node) -> Node {
            let n = node.as_ref()?;             // None stays None @@2,3
            let is = |x: &Node| x.as_ref().map_or(false, |x| Rc::ptr_eq(x, n));
            if is(p) || is(q) { @@2
                return node.clone(); @@3
            }
            let (left, right) = { let b = n.borrow(); (go(&b.left, p, q), go(&b.right, p, q)) }; @@4,5
            if left.is_some() && right.is_some() { // p and q are on different sides @@6
                return node.clone(); @@7
            }
            left.or(right) @@8
        }
        go(&root, &p, &q)
    }
}`,
    notes: {
      cpp: 'Comparing pointers (`root == p`) checks node identity, which is what the problem asks for.',
      java: '`==` on objects compares references, so it checks node identity.',
      rust: RC + '`Rc::ptr_eq` compares node identity. `?` on an `Option` returns `None` early, which covers the empty-subtree case.',
    },
  },
  'maximum-level-sum-of-a-binary-tree': {
    cpp: `class Solution {
public:
    int maxLevelSum(TreeNode* root) {
        int bestSum = INT_MIN, bestLevel = 0, level = 0; @@4
        queue<TreeNode*> q; @@5
        q.push(root); @@5
        while (!q.empty()) { @@6
            level++; @@7
            int total = 0; @@8
            for (int k = q.size(); k > 0; k--) { @@9
                TreeNode* node = q.front(); q.pop(); @@10
                total += node->val; @@11
                if (node->left) q.push(node->left); @@12
                if (node->right) q.push(node->right); @@13
            }
            if (total > bestSum) {              // strict: ties keep the smaller level @@14
                bestSum = total; @@15
                bestLevel = level; @@15
            }
        }
        return bestLevel; @@16
    }
};`,
    java: `class Solution {
    public int maxLevelSum(TreeNode root) {
        int bestSum = Integer.MIN_VALUE, bestLevel = 0, level = 0; @@4
        Queue<TreeNode> q = new ArrayDeque<>(); @@5
        q.offer(root); @@5
        while (!q.isEmpty()) { @@6
            level++; @@7
            int total = 0; @@8
            for (int k = q.size(); k > 0; k--) { @@9
                TreeNode node = q.poll(); @@10
                total += node.val; @@11
                if (node.left != null) q.offer(node.left); @@12
                if (node.right != null) q.offer(node.right); @@13
            }
            if (total > bestSum) {              // strict: ties keep the smaller level @@14
                bestSum = total; @@15
                bestLevel = level; @@15
            }
        }
        return bestLevel; @@16
    }
}`,
    js: `function maxLevelSum(root) {
    let bestSum = -Infinity, bestLevel = 0, level = 0; @@4
    let q = [root]; @@5
    while (q.length) { @@6
        level++; @@7
        let total = 0; @@8
        const next = []; @@9
        for (const node of q) { @@9,10
            total += node.val; @@11
            if (node.left) next.push(node.left); @@12
            if (node.right) next.push(node.right); @@13
        }
        q = next;
        if (total > bestSum) {              // strict: ties keep the smaller level @@14
            bestSum = total; @@15
            bestLevel = level; @@15
        }
    }
    return bestLevel; @@16
}`,
    rust: RUST_TREE + `use std::collections::VecDeque;

impl Solution {
    pub fn max_level_sum(root: Node) -> i32 {
        let (mut best_sum, mut best_level, mut level) = (i32::MIN, 0, 0); @@4
        let mut q: VecDeque<Rc<RefCell<TreeNode>>> = root.into_iter().collect(); @@5
        while !q.is_empty() { @@6
            level += 1; @@7
            let mut total = 0; @@8
            for _ in 0..q.len() { @@9
                let node = q.pop_front().unwrap(); @@10
                let n = node.borrow();
                total += n.val; @@11
                if let Some(l) = n.left.clone() { q.push_back(l); } @@12
                if let Some(r) = n.right.clone() { q.push_back(r); } @@13
            }
            if total > best_sum {               // strict: ties keep the smaller level @@14
                best_sum = total; @@15
                best_level = level; @@15
            }
        }
        best_level @@16
    }
}`,
    notes: {
      cpp: 'Capture `q.size()` once at the start of the level (`for (int k = q.size(); ...)`). The queue grows while you loop.',
      js: 'Building a fresh `next` array for each level avoids `shift()`, which is O(n) on arrays.',
      rust: RC + '`root.into_iter().collect()` turns the `Option` into a queue of zero or one nodes. Cloning an `Rc` only bumps a reference count.',
    },
  },
  'search-in-a-binary-search-tree': {
    cpp: `class Solution {
public:
    TreeNode* searchBST(TreeNode* root, int val) {
        while (root && root->val != val) @@2
            root = val < root->val ? root->left : root->right; @@3
        return root; @@4
    }
};`,
    java: `class Solution {
    public TreeNode searchBST(TreeNode root, int val) {
        while (root != null && root.val != val) @@2
            root = val < root.val ? root.left : root.right; @@3
        return root; @@4
    }
}`,
    js: `function searchBST(root, val) {
    while (root && root.val !== val) @@2
        root = val < root.val ? root.left : root.right; @@3
    return root; @@4
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn search_bst(mut root: Node, val: i32) -> Node {
        while let Some(n) = root.clone() { @@2
            let v = n.borrow().val; @@2
            if v == val { @@2
                break; @@2
            }
            root = if val < v { n.borrow().left.clone() } else { n.borrow().right.clone() }; @@3
        }
        root @@4
    }
}`,
    notes: { rust: RC + 'Cloning the `Rc` at each step is cheap. It just moves the cursor without borrowing the old node.' },
  },
  'delete-node-in-a-bst': {
    cpp: `class Solution {
public:
    TreeNode* deleteNode(TreeNode* root, int key) {
        if (!root) @@2
            return nullptr; @@3
        if (key < root->val) @@4
            root->left = deleteNode(root->left, key); @@5
        else if (key > root->val) @@6
            root->right = deleteNode(root->right, key); @@7
        else { @@8
            if (!root->left) @@9
                return root->right; @@10
            if (!root->right) @@11
                return root->left; @@12
            TreeNode* succ = root->right;       // smallest value in the right subtree @@13
            while (succ->left) @@14
                succ = succ->left; @@15
            root->val = succ->val; @@16
            root->right = deleteNode(root->right, succ->val); @@17
        }
        return root; @@18
    }
};`,
    java: `class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) @@2
            return null; @@3
        if (key < root.val) @@4
            root.left = deleteNode(root.left, key); @@5
        else if (key > root.val) @@6
            root.right = deleteNode(root.right, key); @@7
        else { @@8
            if (root.left == null) @@9
                return root.right; @@10
            if (root.right == null) @@11
                return root.left; @@12
            TreeNode succ = root.right;         // smallest value in the right subtree @@13
            while (succ.left != null) @@14
                succ = succ.left; @@15
            root.val = succ.val; @@16
            root.right = deleteNode(root.right, succ.val); @@17
        }
        return root; @@18
    }
}`,
    js: `function deleteNode(root, key) {
    if (!root) @@2
        return null; @@3
    if (key < root.val) @@4
        root.left = deleteNode(root.left, key); @@5
    else if (key > root.val) @@6
        root.right = deleteNode(root.right, key); @@7
    else { @@8
        if (!root.left) @@9
            return root.right; @@10
        if (!root.right) @@11
            return root.left; @@12
        let succ = root.right;              // smallest value in the right subtree @@13
        while (succ.left) @@14
            succ = succ.left; @@15
        root.val = succ.val; @@16
        root.right = deleteNode(root.right, succ.val); @@17
    }
    return root; @@18
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn delete_node(root: Node, key: i32) -> Node {
        let node = root?;                       // empty subtree: nothing to delete @@2,3
        {
            let mut n = node.borrow_mut();
            if key < n.val { @@4
                let l = n.left.take(); @@5
                n.left = Self::delete_node(l, key); @@5
            } else if key > n.val { @@6
                let r = n.right.take(); @@7
                n.right = Self::delete_node(r, key); @@7
            } else { @@8
                if n.left.is_none() { @@9
                    return n.right.take(); @@10
                }
                if n.right.is_none() { @@11
                    return n.left.take(); @@12
                }
                let mut succ = n.right.clone().unwrap(); // smallest value in the right subtree @@13
                loop { @@14
                    let next = succ.borrow().left.clone(); @@14
                    match next { Some(l) => succ = l, None => break } @@15
                }
                let sv = succ.borrow().val; @@16
                n.val = sv; @@16
                let r = n.right.take(); @@17
                n.right = Self::delete_node(r, sv); @@17
            }
        }
        Some(node) @@18
    }
}`,
    notes: {
      rust: RC + 'Each child is detached with `take()`, cleaned up recursively, and reattached. That way you never hold a mutable borrow of a node while recursing into it. The inner block ends the `borrow_mut` before `Some(node)` moves the node out.',
    },
  },
}
