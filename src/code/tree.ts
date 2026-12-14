import type { ImplTable } from '../lang'

const RC = 'LeetCode\'s Rust `TreeNode` is `Option<Rc<RefCell<TreeNode>>>`: `Rc` gives shared ownership, and `RefCell` checks borrows at runtime, so you `.borrow()` to read a node and `.borrow_mut()` to change it. '
const RUST_TREE = `use std::cell::RefCell;
use std::rc::Rc;

type Node = Option<Rc<RefCell<TreeNode>>>;
`

export const TREE: ImplTable = {
  'invert-binary-tree': {
    cpp: `class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) @@2
            return nullptr; @@3
        swap(root->left, root->right); @@4
        invertTree(root->left); @@5
        invertTree(root->right); @@6
        return root; @@7
    }
};`,
    java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) @@2
            return null; @@3
        TreeNode tmp = root.left; root.left = root.right; root.right = tmp; @@4
        invertTree(root.left); @@5
        invertTree(root.right); @@6
        return root; @@7
    }
}`,
    js: `function invertTree(root) {
    if (!root) @@2
        return null; @@3
    [root.left, root.right] = [root.right, root.left]; @@4
    invertTree(root.left); @@5
    invertTree(root.right); @@6
    return root; @@7
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn invert_tree(root: Node) -> Node {
        if let Some(node) = &root { @@2,3
            let mut n = node.borrow_mut();
            let (l, r) = (n.left.take(), n.right.take()); @@4
            n.left = Self::invert_tree(r); @@4,5
            n.right = Self::invert_tree(l); @@4,6
        }
        root @@7
    }
}`,
    notes: { cpp: '`std::swap` exchanges the two child pointers.', rust: RC + '`take()` moves each child out, and the two are put back swapped after being inverted.' },
  },
  'maximum-depth-of-binary-tree': {
    cpp: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) @@2
            return 0; @@3
        int left = maxDepth(root->left); @@4
        int right = maxDepth(root->right); @@5
        return 1 + max(left, right); @@6
    }
};`,
    java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) @@2
            return 0; @@3
        int left = maxDepth(root.left); @@4
        int right = maxDepth(root.right); @@5
        return 1 + Math.max(left, right); @@6
    }
}`,
    js: `function maxDepth(root) {
    if (!root) @@2
        return 0; @@3
    const left = maxDepth(root.left); @@4
    const right = maxDepth(root.right); @@5
    return 1 + Math.max(left, right); @@6
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn max_depth(root: Node) -> i32 {
        let Some(node) = root else { return 0 }; @@2,3
        let n = node.borrow();
        let left = Self::max_depth(n.left.clone()); @@4
        let right = Self::max_depth(n.right.clone()); @@5
        1 + left.max(right) @@6
    }
}`,
    notes: { rust: RC + '`n.left.clone()` copies the `Rc` pointer, not the subtree: it just bumps a reference count. `let ... else` returns early on `None`.' },
  },
  'same-tree': {
    cpp: `class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p && !q) @@2
            return true; @@3
        if (!p || !q || p->val != q->val) @@4
            return false; @@5
        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right); @@6
    }
};`,
    java: `class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) @@2
            return true; @@3
        if (p == null || q == null || p.val != q.val) @@4
            return false; @@5
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right); @@6
    }
}`,
    js: `function isSameTree(p, q) {
    if (!p && !q) @@2
        return true; @@3
    if (!p || !q || p.val !== q.val) @@4
        return false; @@5
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right); @@6
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn is_same_tree(p: Node, q: Node) -> bool {
        match (p, q) {
            (None, None) => true, @@2,3
            (Some(a), Some(b)) => { @@4
                let (a, b) = (a.borrow(), b.borrow());
                a.val == b.val @@4,5
                    && Self::is_same_tree(a.left.clone(), b.left.clone()) @@6
                    && Self::is_same_tree(a.right.clone(), b.right.clone()) @@6
            }
            _ => false, @@4,5
        }
    }
}`,
    notes: { rust: RC + 'Matching on the pair `(p, q)` covers all four None/Some combinations at once, and the compiler checks that every case is handled.' },
  },
  'subtree-of-another-tree': {
    cpp: `class Solution {
    bool same(TreeNode* a, TreeNode* b) {
        if (!a || !b) @@9
            return a == b; @@10
        return a->val == b->val && same(a->left, b->left) && same(a->right, b->right); @@11
    }
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!root) @@2
            return false; @@3
        if (same(root, subRoot)) @@4
            return true; @@5
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot); @@6
    }
};`,
    java: `class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (root == null) @@2
            return false; @@3
        if (same(root, subRoot)) @@4
            return true; @@5
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot); @@6
    }

    private boolean same(TreeNode a, TreeNode b) {
        if (a == null || b == null) @@9
            return a == b; @@10
        return a.val == b.val && same(a.left, b.left) && same(a.right, b.right); @@11
    }
}`,
    js: `function isSubtree(root, subRoot) {
    if (!root) @@2
        return false; @@3
    if (same(root, subRoot)) @@4
        return true; @@5
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot); @@6
}

function same(a, b) {
    if (!a || !b) @@9
        return a === b; @@10
    return a.val === b.val && same(a.left, b.left) && same(a.right, b.right); @@11
}`,
    rust: RUST_TREE + `
fn same(a: &Node, b: &Node) -> bool {
    match (a, b) {
        (Some(a), Some(b)) => { @@11
            let (a, b) = (a.borrow(), b.borrow());
            a.val == b.val && same(&a.left, &b.left) && same(&a.right, &b.right) @@11
        }
        _ => a.is_none() && b.is_none(), @@9,10
    }
}

impl Solution {
    pub fn is_subtree(root: Node, sub_root: Node) -> bool {
        let Some(node) = &root else { return false }; @@2,3
        if same(&root, &sub_root) { @@4
            return true; @@5
        }
        let n = node.borrow();
        Self::is_subtree(n.left.clone(), sub_root.clone()) || Self::is_subtree(n.right.clone(), sub_root) @@6
    }
}`,
    notes: { rust: RC + 'The helper takes `&Node`, so it can compare without cloning anything.' },
  },
  'lowest-common-ancestor-of-a-binary-search-tree': {
    cpp: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        TreeNode* node = root; @@2
        while (node) { @@3
            if (p->val < node->val && q->val < node->val) @@4
                node = node->left; @@5
            else if (p->val > node->val && q->val > node->val) @@6
                node = node->right; @@7
            else @@8
                return node; @@9
        }
        return nullptr;
    }
};`,
    java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode node = root; @@2
        while (node != null) { @@3
            if (p.val < node.val && q.val < node.val) @@4
                node = node.left; @@5
            else if (p.val > node.val && q.val > node.val) @@6
                node = node.right; @@7
            else @@8
                return node; @@9
        }
        return null;
    }
}`,
    js: `function lowestCommonAncestor(root, p, q) {
    let node = root; @@2
    while (node) { @@3
        if (p.val < node.val && q.val < node.val) @@4
            node = node.left; @@5
        else if (p.val > node.val && q.val > node.val) @@6
            node = node.right; @@7
        else @@8
            return node; @@9
    }
    return null;
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn lowest_common_ancestor(root: Node, p: Node, q: Node) -> Node {
        let (pv, qv) = (p?.borrow().val, q?.borrow().val);
        let mut node = root; @@2
        while let Some(n) = node { @@3
            let v = n.borrow().val;
            if pv < v && qv < v { @@4
                node = n.borrow().left.clone(); @@5
            } else if pv > v && qv > v { @@6
                node = n.borrow().right.clone(); @@7
            } else { @@8
                return Some(n); @@9
            }
        }
        None
    }
}`,
    notes: { rust: RC + 'The `?` on `p?` returns `None` early if `p` is missing. The loop walks with a cloned `Rc`, so no borrow is held from one step to the next.' },
  },
  'binary-tree-level-order-traversal': {
    cpp: `class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        if (!root) @@4
            return {}; @@5
        vector<vector<int>> res; @@6
        queue<TreeNode*> q; @@6
        q.push(root); @@6
        while (!q.empty()) { @@7
            vector<int> level; @@8
            for (int i = q.size(); i > 0; i--) { @@9
                TreeNode* node = q.front(); q.pop(); @@10
                level.push_back(node->val); @@11
                if (node->left) @@12
                    q.push(node->left); @@13
                if (node->right) @@14
                    q.push(node->right); @@15
            }
            res.push_back(level); @@16
        }
        return res; @@17
    }
};`,
    java: `class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        if (root == null) @@4
            return new ArrayList<>(); @@5
        List<List<Integer>> res = new ArrayList<>(); @@6
        Deque<TreeNode> q = new ArrayDeque<>(); @@6
        q.offer(root); @@6
        while (!q.isEmpty()) { @@7
            List<Integer> level = new ArrayList<>(); @@8
            for (int i = q.size(); i > 0; i--) { @@9
                TreeNode node = q.poll(); @@10
                level.add(node.val); @@11
                if (node.left != null) @@12
                    q.offer(node.left); @@13
                if (node.right != null) @@14
                    q.offer(node.right); @@15
            }
            res.add(level); @@16
        }
        return res; @@17
    }
}`,
    js: `function levelOrder(root) {
    if (!root) @@4
        return []; @@5
    const res = []; let q = [root]; @@6
    while (q.length) { @@7
        const level = [], next = []; @@8
        for (const node of q) { @@9,10
            level.push(node.val); @@11
            if (node.left) @@12
                next.push(node.left); @@13
            if (node.right) @@14
                next.push(node.right); @@15
        }
        res.push(level); @@16
        q = next;                           // swap in the next level: no deque needed
    }
    return res; @@17
}`,
    rust: RUST_TREE + `use std::collections::VecDeque;

impl Solution {
    pub fn level_order(root: Node) -> Vec<Vec<i32>> {
        let Some(root) = root else { return vec![] }; @@4,5
        let (mut res, mut q) = (vec![], VecDeque::from([root])); @@6
        while !q.is_empty() { @@7
            let mut level = vec![]; @@8
            for _ in 0..q.len() { @@9
                let node = q.pop_front().unwrap(); @@10
                let n = node.borrow();
                level.push(n.val); @@11
                if let Some(l) = n.left.clone() { @@12
                    q.push_back(l); @@13
                }
                if let Some(r) = n.right.clone() { @@14
                    q.push_back(r); @@15
                }
            }
            res.push(level); @@16
        }
        res @@17
    }
}`,
    notes: {
      cpp: 'Read `q.size()` once at the start of each level, since the loop pushes children while it runs.',
      js: 'Instead of a deque, build an array `next` for the following level and swap it in. Each level is a plain array.',
      rust: RC + '`VecDeque` is the queue. `for _ in 0..q.len()` evaluates the range once, so it is a level snapshot.',
    },
  },
  'binary-tree-right-side-view': {
    cpp: `class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> res; @@4
        queue<TreeNode*> q; @@4
        if (root) q.push(root); @@4
        while (!q.empty()) { @@5
            int n = q.size(); @@6
            for (int i = 0; i < n; i++) { @@7
                TreeNode* node = q.front(); q.pop(); @@8
                if (i == n - 1) @@9
                    res.push_back(node->val);   // last node of the level = rightmost @@10
                if (node->left) q.push(node->left); @@11
                if (node->right) q.push(node->right); @@12
            }
        }
        return res; @@13
    }
};`,
    java: `class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>(); @@4
        Deque<TreeNode> q = new ArrayDeque<>(); @@4
        if (root != null) q.offer(root); @@4
        while (!q.isEmpty()) { @@5
            int n = q.size(); @@6
            for (int i = 0; i < n; i++) { @@7
                TreeNode node = q.poll(); @@8
                if (i == n - 1) @@9
                    res.add(node.val);          // last node of the level = rightmost @@10
                if (node.left != null) q.offer(node.left); @@11
                if (node.right != null) q.offer(node.right); @@12
            }
        }
        return res; @@13
    }
}`,
    js: `function rightSideView(root) {
    const res = []; let q = root ? [root] : []; @@4
    while (q.length) { @@5
        const n = q.length, next = []; @@6
        for (let i = 0; i < n; i++) { @@7
            const node = q[i]; @@8
            if (i === n - 1) @@9
                res.push(node.val);         // last node of the level = rightmost @@10
            if (node.left) next.push(node.left); @@11
            if (node.right) next.push(node.right); @@12
        }
        q = next;
    }
    return res; @@13
}`,
    rust: RUST_TREE + `use std::collections::VecDeque;

impl Solution {
    pub fn right_side_view(root: Node) -> Vec<i32> {
        let (mut res, mut q): (Vec<i32>, VecDeque<_>) = (vec![], root.into_iter().collect()); @@4
        while !q.is_empty() { @@5
            let n = q.len(); @@6
            for i in 0..n { @@7
                let node = q.pop_front().unwrap(); @@8
                let nb = node.borrow();
                if i == n - 1 { @@9
                    res.push(nb.val);           // last node of the level = rightmost @@10
                }
                if let Some(l) = nb.left.clone() { q.push_back(l); } @@11
                if let Some(r) = nb.right.clone() { q.push_back(r); } @@12
            }
        }
        res @@13
    }
}`,
    notes: { rust: RC + '`root.into_iter().collect()` turns an `Option` into a queue with zero or one element, which mirrors `deque([root] if root else [])`.' },
  },
  'validate-binary-search-tree': {
    cpp: `class Solution {
    bool valid(TreeNode* node, long long lo, long long hi) { @@2
        if (!node) @@3
            return true; @@4
        if (!(lo < node->val && node->val < hi)) @@5
            return false; @@6
        return valid(node->left, lo, node->val) && @@7
               valid(node->right, node->val, hi); @@8
    }
public:
    bool isValidBST(TreeNode* root) {
        return valid(root, LLONG_MIN, LLONG_MAX); @@9
    }
};`,
    java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return valid(root, Long.MIN_VALUE, Long.MAX_VALUE); @@9
    }

    private boolean valid(TreeNode node, long lo, long hi) { @@2
        if (node == null) @@3
            return true; @@4
        if (!(lo < node.val && node.val < hi)) @@5
            return false; @@6
        return valid(node.left, lo, node.val) && @@7
               valid(node.right, node.val, hi); @@8
    }
}`,
    js: `function isValidBST(root) {
    const valid = (node, lo, hi) => { @@2
        if (!node) @@3
            return true; @@4
        if (!(lo < node.val && node.val < hi)) @@5
            return false; @@6
        return valid(node.left, lo, node.val) && @@7
               valid(node.right, node.val, hi); @@8
    };
    return valid(root, -Infinity, Infinity); @@9
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn is_valid_bst(root: Node) -> bool {
        fn valid(node: &Node, lo: i64, hi: i64) -> bool { @@2
            let Some(n) = node else { return true }; @@3,4
            let n = n.borrow();
            let v = n.val as i64;
            if !(lo < v && v < hi) { @@5
                return false; @@6
            }
            valid(&n.left, lo, v) && @@7
                valid(&n.right, v, hi) @@8
        }
        valid(&root, i64::MIN, i64::MAX) @@9
    }
}`,
    notes: {
      cpp: 'Node values can be `INT_MIN` or `INT_MAX`, so the bounds have to be wider than `int`. `long long` sentinels play the role of ±∞.',
      java: 'Same trap as C++: use `long` bounds so that a node equal to `Integer.MAX_VALUE` still passes.',
      rust: RC + 'The bounds are widened to `i64` so `i64::MIN` and `i64::MAX` can act as infinities.',
    },
  },
  'kth-smallest-element-in-a-bst': {
    cpp: `class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        vector<TreeNode*> stack; @@2
        TreeNode* node = root; @@2
        while (!stack.empty() || node) { @@3
            while (node) { @@4
                stack.push_back(node); @@5
                node = node->left; @@6
            }
            node = stack.back(); stack.pop_back(); @@7
            if (--k == 0) @@8,9
                return node->val; @@10
            node = node->right; @@11
        }
        return -1;
    }
};`,
    java: `class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>(); @@2
        TreeNode node = root; @@2
        while (!stack.isEmpty() || node != null) { @@3
            while (node != null) { @@4
                stack.push(node); @@5
                node = node.left; @@6
            }
            node = stack.pop(); @@7
            if (--k == 0) @@8,9
                return node.val; @@10
            node = node.right; @@11
        }
        return -1;
    }
}`,
    js: `function kthSmallest(root, k) {
    const stack = []; let node = root; @@2
    while (stack.length || node) { @@3
        while (node) { @@4
            stack.push(node); @@5
            node = node.left; @@6
        }
        node = stack.pop(); @@7
        if (--k === 0) @@8,9
            return node.val; @@10
        node = node.right; @@11
    }
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn kth_smallest(root: Node, mut k: i32) -> i32 {
        let (mut stack, mut node) = (vec![], root); @@2
        while !stack.is_empty() || node.is_some() { @@3
            while let Some(n) = node { @@4
                node = n.borrow().left.clone(); @@6
                stack.push(n); @@5
            }
            let n = stack.pop().unwrap(); @@7
            k -= 1; @@8
            if k == 0 { @@9
                return n.borrow().val; @@10
            }
            node = n.borrow().right.clone(); @@11
        }
        -1
    }
}`,
    notes: { rust: RC + 'The order inside the inner loop is swapped: read `left` before moving `n` into the stack, because once it\'s moved you can\'t borrow it.' },
  },
  'construct-binary-tree-from-preorder-and-inorder-traversal': {
    cpp: `class Solution {
    unordered_map<int, int> index;
    int pre = 0;                                // next unused position in preorder
    TreeNode* build(vector<int>& preorder, int lo, int hi) {
        if (lo > hi) @@5
            return nullptr; @@6
        int val = preorder[pre++]; @@7
        TreeNode* node = new TreeNode(val); @@8
        int mid = index[val]; @@9
        node->left = build(preorder, lo, mid - 1); @@10
        node->right = build(preorder, mid + 1, hi); @@11
        return node; @@12
    }
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        for (int i = 0; i < (int)inorder.size(); i++) index[inorder[i]] = i; @@2
        return build(preorder, 0, inorder.size() - 1); @@13
    }
};`,
    java: `class Solution {
    private final Map<Integer, Integer> index = new HashMap<>();
    private int pre = 0;                        // next unused position in preorder
    private int[] preorder;

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        this.preorder = preorder; @@3
        for (int i = 0; i < inorder.length; i++) index.put(inorder[i], i); @@2
        return build(0, inorder.length - 1); @@13
    }

    private TreeNode build(int lo, int hi) {
        if (lo > hi) @@5
            return null; @@6
        int val = preorder[pre++]; @@7
        TreeNode node = new TreeNode(val); @@8
        int mid = index.get(val); @@9
        node.left = build(lo, mid - 1); @@10
        node.right = build(mid + 1, hi); @@11
        return node; @@12
    }
}`,
    js: `function buildTree(preorder, inorder) {
    const index = new Map(inorder.map((v, i) => [v, i])); @@2
    let pre = 0;                            // next unused position in preorder @@3
    const build = (lo, hi) => { @@4
        if (lo > hi) @@5
            return null; @@6
        const val = preorder[pre++]; @@7
        const node = new TreeNode(val); @@8
        const mid = index.get(val); @@9
        node.left = build(lo, mid - 1); @@10
        node.right = build(mid + 1, hi); @@11
        return node; @@12
    };
    return build(0, inorder.length - 1); @@13
}`,
    rust: RUST_TREE + `use std::collections::HashMap;

impl Solution {
    pub fn build_tree(preorder: Vec<i32>, inorder: Vec<i32>) -> Node {
        fn build(pre: &[i32], next: &mut usize, index: &HashMap<i32, i32>, lo: i32, hi: i32) -> Node { @@4
            if lo > hi { @@5
                return None; @@6
            }
            let val = pre[*next]; @@7
            *next += 1; @@7
            let node = Rc::new(RefCell::new(TreeNode::new(val))); @@8
            let mid = index[&val]; @@9
            node.borrow_mut().left = build(pre, next, index, lo, mid - 1); @@10
            node.borrow_mut().right = build(pre, next, index, mid + 1, hi); @@11
            Some(node) @@12
        }
        let index: HashMap<i32, i32> = inorder.iter().enumerate().map(|(i, &v)| (v, i as i32)).collect(); @@2
        let mut next = 0; @@3
        build(&preorder, &mut next, &index, 0, inorder.len() as i32 - 1) @@13
    }
}`,
    notes: {
      cpp: 'Python\'s `iter`/`next` becomes a member counter `pre` that every call advances.',
      js: '`new Map(pairs)` builds the value → index lookup in one expression. A closure variable `pre` stands in for the iterator.',
      rust: RC + 'The shared "next preorder index" is a `&mut usize` passed down the recursion. Python hides that state inside an iterator.',
    },
  },
  'binary-tree-maximum-path-sum': {
    cpp: `class Solution {
    int best = INT_MIN; @@2
    int gain(TreeNode* node) { @@3
        if (!node) @@5
            return 0; @@6
        int left = max(gain(node->left), 0); @@7
        int right = max(gain(node->right), 0); @@8
        best = max(best, node->val + left + right); @@9
        return node->val + max(left, right); @@10
    }
public:
    int maxPathSum(TreeNode* root) {
        gain(root); @@11
        return best; @@12
    }
};`,
    java: `class Solution {
    private int best = Integer.MIN_VALUE; @@2

    public int maxPathSum(TreeNode root) {
        gain(root); @@11
        return best; @@12
    }

    private int gain(TreeNode node) { @@3
        if (node == null) @@5
            return 0; @@6
        int left = Math.max(gain(node.left), 0); @@7
        int right = Math.max(gain(node.right), 0); @@8
        best = Math.max(best, node.val + left + right); @@9
        return node.val + Math.max(left, right); @@10
    }
}`,
    js: `function maxPathSum(root) {
    let best = -Infinity; @@2
    const gain = (node) => { @@3
        if (!node) @@5
            return 0; @@6
        const left = Math.max(gain(node.left), 0); @@7
        const right = Math.max(gain(node.right), 0); @@8
        best = Math.max(best, node.val + left + right); @@9
        return node.val + Math.max(left, right); @@10
    };
    gain(root); @@11
    return best; @@12
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn max_path_sum(root: Node) -> i32 {
        fn gain(node: &Node, best: &mut i32) -> i32 { @@3,4
            let Some(n) = node else { return 0 }; @@5,6
            let n = n.borrow();
            let left = gain(&n.left, best).max(0); @@7
            let right = gain(&n.right, best).max(0); @@8
            *best = (*best).max(n.val + left + right); @@9
            n.val + left.max(right) @@10
        }
        let mut best = i32::MIN; @@2
        gain(&root, &mut best); @@11
        best @@12
    }
}`,
    notes: {
      cpp: 'A class member replaces Python\'s `nonlocal best`.',
      js: 'Arrow functions close over `best` directly, so nothing like `nonlocal` is needed.',
      rust: RC + 'In place of `nonlocal`, the running best is threaded through as `&mut i32`.',
    },
  },
  'serialize-and-deserialize-binary-tree': {
    cpp: `class Codec {
    void walk(TreeNode* node, string& out) {
        if (!node) {
            out += "#,"; @@6
            return;
        }
        out += to_string(node->val) + ","; @@8
        walk(node->left, out);
        walk(node->right, out);
    }
    TreeNode* build(istringstream& in) {
        string v;
        getline(in, v, ','); @@15
        if (v == "#") @@19
            return nullptr; @@19
        TreeNode* node = new TreeNode(stoi(v)); @@20
        node->left = build(in);
        node->right = build(in);
        return node; @@23
    }
public:
    string serialize(TreeNode* root) {
        string out; @@3
        walk(root, out);
        out.pop_back();                         // drop the trailing comma @@12
        return out; @@12
    }
    TreeNode* deserialize(string data) {
        istringstream in(data); @@15
        return build(in); @@24
    }
};`,
    java: `public class Codec {
    public String serialize(TreeNode root) {
        StringBuilder out = new StringBuilder(); @@3
        walk(root, out);
        return out.substring(0, out.length() - 1);   // drop the trailing comma @@12
    }

    private void walk(TreeNode node, StringBuilder out) {
        if (node == null) {
            out.append("#,"); @@6
            return;
        }
        out.append(node.val).append(','); @@8
        walk(node.left, out);
        walk(node.right, out);
    }

    public TreeNode deserialize(String data) {
        Iterator<String> vals = Arrays.asList(data.split(",")).iterator(); @@15
        return build(vals); @@24
    }

    private TreeNode build(Iterator<String> vals) {
        String v = vals.next();
        if (v.equals("#")) @@19
            return null; @@19
        TreeNode node = new TreeNode(Integer.parseInt(v)); @@20
        node.left = build(vals);
        node.right = build(vals);
        return node; @@23
    }
}`,
    js: `function serialize(root) {
    const out = []; @@3
    const walk = (node) => {
        if (!node) {
            out.push('#'); @@6
            return;
        }
        out.push(String(node.val)); @@8
        walk(node.left);
        walk(node.right);
    };
    walk(root);
    return out.join(','); @@12
}

function deserialize(data) {
    const vals = data.split(',')[Symbol.iterator](); @@15
    const build = () => {
        const v = vals.next().value;
        if (v === '#') @@19
            return null; @@19
        const node = new TreeNode(Number(v)); @@20
        node.left = build();
        node.right = build();
        return node; @@23
    };
    return build(); @@24
}`,
    rust: RUST_TREE + `
struct Codec;

impl Codec {
    fn new() -> Self { Codec }

    fn serialize(&self, root: Node) -> String {
        fn walk(node: &Node, out: &mut Vec<String>) {
            match node {
                None => out.push("#".into()), @@6
                Some(n) => {
                    let n = n.borrow();
                    out.push(n.val.to_string()); @@8
                    walk(&n.left, out);
                    walk(&n.right, out);
                }
            }
        }
        let mut out = vec![]; @@3
        walk(&root, &mut out);
        out.join(",") @@12
    }

    fn deserialize(&self, data: String) -> Node {
        fn build<'a>(vals: &mut impl Iterator<Item = &'a str>) -> Node {
            let v = vals.next()?;
            if v == "#" { @@19
                return None; @@19
            }
            let node = Rc::new(RefCell::new(TreeNode::new(v.parse().ok()?))); @@20
            node.borrow_mut().left = build(vals);
            node.borrow_mut().right = build(vals);
            Some(node) @@23
        }
        build(&mut data.split(',')) @@15,24
    }
}`,
    notes: {
      cpp: '`istringstream` with `getline(in, v, \',\')` reads one token per call, which works as a streaming iterator over the string.',
      java: '`Arrays.asList(data.split(",")).iterator()` gives the same "next token" behaviour as Python\'s `iter`.',
      js: 'Any array has `[Symbol.iterator]()`, and `.next().value` hands out the tokens one at a time.',
      rust: RC + '`data.split(\',\')` is already a lazy iterator. Pass it as `&mut impl Iterator` and every recursive call consumes from the same stream.',
    },
  },
  'implement-trie-prefix-tree': {
    cpp: `class Trie {
    struct TrieNode { @@1
        TrieNode* children[26] = {};            // one slot per letter
        bool end = false; @@4
    };
    TrieNode* root = new TrieNode(); @@8
    TrieNode* find(const string& s) { @@25
        TrieNode* node = root; @@26
        for (char ch : s) { @@27
            if (!node->children[ch - 'a']) @@28
                return nullptr; @@29
            node = node->children[ch - 'a']; @@30
        }
        return node; @@31
    }
public:
    void insert(string word) {
        TrieNode* node = root; @@11
        for (char ch : word) { @@12
            auto& slot = node->children[ch - 'a']; @@13
            if (!slot) slot = new TrieNode(); @@13,14
            node = slot; @@15
        }
        node->end = true; @@16
    }
    bool search(string word) {
        TrieNode* node = find(word); @@19
        return node && node->end; @@20
    }
    bool startsWith(string prefix) {
        return find(prefix) != nullptr; @@23
    }
};`,
    java: `class Trie {
    private static class TrieNode { @@1
        TrieNode[] children = new TrieNode[26];   // one slot per letter
        boolean end; @@4
    }
    private final TrieNode root = new TrieNode(); @@8

    public void insert(String word) {
        TrieNode node = root; @@11
        for (char ch : word.toCharArray()) { @@12
            if (node.children[ch - 'a'] == null) @@13
                node.children[ch - 'a'] = new TrieNode(); @@14
            node = node.children[ch - 'a']; @@15
        }
        node.end = true; @@16
    }

    public boolean search(String word) {
        TrieNode node = find(word); @@19
        return node != null && node.end; @@20
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null; @@23
    }

    private TrieNode find(String s) { @@25
        TrieNode node = root; @@26
        for (char ch : s.toCharArray()) { @@27
            if (node.children[ch - 'a'] == null) @@28
                return null; @@29
            node = node.children[ch - 'a']; @@30
        }
        return node; @@31
    }
}`,
    js: `class TrieNode { @@1
    constructor() {
        this.children = new Map(); @@3
        this.end = false; @@4
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode(); @@8
    }
    insert(word) {
        let node = this.root; @@11
        for (const ch of word) { @@12
            if (!node.children.has(ch)) @@13
                node.children.set(ch, new TrieNode()); @@14
            node = node.children.get(ch); @@15
        }
        node.end = true; @@16
    }
    search(word) {
        const node = this.#find(word); @@19
        return node !== null && node.end; @@20
    }
    startsWith(prefix) {
        return this.#find(prefix) !== null; @@23
    }
    #find(s) { @@25
        let node = this.root; @@26
        for (const ch of s) { @@27
            if (!node.children.has(ch)) @@28
                return null; @@29
            node = node.children.get(ch); @@30
        }
        return node; @@31
    }
}`,
    rust: `use std::collections::HashMap;

#[derive(Default)]
struct TrieNode { @@1
    children: HashMap<char, TrieNode>, @@3
    end: bool, @@4
}

#[derive(Default)]
struct Trie {
    root: TrieNode, @@8
}

impl Trie {
    fn new() -> Self {
        Self::default() @@8
    }

    fn insert(&mut self, word: String) {
        let mut node = &mut self.root; @@11
        for ch in word.chars() { @@12
            node = node.children.entry(ch).or_default(); @@13,14,15
        }
        node.end = true; @@16
    }

    fn search(&self, word: String) -> bool {
        self.find(&word).map_or(false, |n| n.end) @@19,20
    }

    fn starts_with(&self, prefix: String) -> bool {
        self.find(&prefix).is_some() @@23
    }

    fn find(&self, s: &str) -> Option<&TrieNode> { @@25
        let mut node = &self.root; @@26
        for ch in s.chars() { @@27
            node = node.children.get(&ch)?;    // ? returns None if the child is missing @@28,29,30
        }
        Some(node) @@31
    }
}`,
    notes: {
      cpp: 'With only `a`–`z`, a fixed `TrieNode* children[26]` is faster and smaller than a hash map. `= {}` null-initializes it. Nodes are never freed here, which is the usual LeetCode shortcut.',
      java: 'A `TrieNode[26]` array starts out all `null`. A `private static` nested class keeps it out of the way.',
      js: '`#find` is a true private method (ES2022). A `Map` holds the children.',
      rust: 'Owned children (`HashMap<char, TrieNode>`) mean no `Rc` is needed: a trie is a plain tree. `entry(ch).or_default()` creates and walks in one step, and `get(&ch)?` stops at a missing child.',
    },
  },
  'design-add-and-search-words-data-structure': {
    cpp: `class WordDictionary {
    struct TrieNode {
        TrieNode* children[26] = {};
        bool end = false;
    };
    TrieNode* root = new TrieNode();
    bool dfs(TrieNode* node, const string& word, int i) {
        if (i == (int)word.size()) @@13
            return node->end; @@14
        char ch = word[i]; @@15
        if (ch == '.') { @@16
            for (TrieNode* child : node->children) @@17
                if (child && dfs(child, word, i + 1)) return true; @@17
            return false; @@17
        }
        TrieNode* next = node->children[ch - 'a'];
        if (!next) @@18
            return false; @@19
        return dfs(next, word, i + 1); @@20
    }
public:
    void addWord(string word) {
        TrieNode* node = root; @@6
        for (char ch : word) { @@7
            auto& slot = node->children[ch - 'a']; @@8
            if (!slot) slot = new TrieNode(); @@8
            node = slot; @@8
        }
        node->end = true; @@9
    }
    bool search(string word) {
        return dfs(root, word, 0); @@21
    }
};`,
    java: `class WordDictionary {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean end;
    }
    private final TrieNode root = new TrieNode();

    public void addWord(String word) {
        TrieNode node = root; @@6
        for (char ch : word.toCharArray()) { @@7
            if (node.children[ch - 'a'] == null) node.children[ch - 'a'] = new TrieNode(); @@8
            node = node.children[ch - 'a']; @@8
        }
        node.end = true; @@9
    }

    public boolean search(String word) {
        return dfs(root, word, 0); @@21
    }

    private boolean dfs(TrieNode node, String word, int i) {
        if (i == word.length()) @@13
            return node.end; @@14
        char ch = word.charAt(i); @@15
        if (ch == '.') { @@16
            for (TrieNode child : node.children) @@17
                if (child != null && dfs(child, word, i + 1)) return true; @@17
            return false; @@17
        }
        TrieNode next = node.children[ch - 'a'];
        if (next == null) @@18
            return false; @@19
        return dfs(next, word, i + 1); @@20
    }
}`,
    js: `class WordDictionary {
    constructor() {
        this.root = { children: new Map(), end: false };   // plain objects work as trie nodes
    }
    addWord(word) {
        let node = this.root; @@6
        for (const ch of word) { @@7
            if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), end: false }); @@8
            node = node.children.get(ch); @@8
        }
        node.end = true; @@9
    }
    search(word) {
        const dfs = (node, i) => {
            if (i === word.length) @@13
                return node.end; @@14
            const ch = word[i]; @@15
            if (ch === '.') @@16
                return [...node.children.values()].some((child) => dfs(child, i + 1)); @@17
            if (!node.children.has(ch)) @@18
                return false; @@19
            return dfs(node.children.get(ch), i + 1); @@20
        };
        return dfs(this.root, 0); @@21
    }
}`,
    rust: `use std::collections::HashMap;

#[derive(Default)]
struct TrieNode {
    children: HashMap<char, TrieNode>,
    end: bool,
}

#[derive(Default)]
struct WordDictionary {
    root: TrieNode,
}

impl WordDictionary {
    fn new() -> Self {
        Self::default()
    }

    fn add_word(&mut self, word: String) {
        let mut node = &mut self.root; @@6
        for ch in word.chars() { @@7
            node = node.children.entry(ch).or_default(); @@8
        }
        node.end = true; @@9
    }

    fn search(&self, word: String) -> bool {
        fn dfs(node: &TrieNode, w: &[char]) -> bool {
            match w.first() { @@15
                None => node.end, @@13,14
                Some('.') => node.children.values().any(|child| dfs(child, &w[1..])), @@16,17
                Some(ch) => match node.children.get(ch) { @@18
                    None => false, @@19
                    Some(next) => dfs(next, &w[1..]), @@20
                },
            }
        }
        let w: Vec<char> = word.chars().collect();
        dfs(&self.root, &w) @@21
    }
}`,
    notes: {
      cpp: 'The wildcard case loops over all 26 slots and skips the null ones.',
      js: 'Trie nodes don\'t need a class: an object literal `{children, end}` is enough. `.some(...)` short-circuits like Python\'s `any`.',
      rust: 'Slice patterns do the parsing: `w.first()` is `None` at the end of the word, `Some(\'.\')` is the wildcard, and `&w[1..]` is the rest. `any` short-circuits.',
    },
  },
  'word-search-ii': {
    cpp: `class Solution {
    struct TrieNode {
        TrieNode* children[26] = {};
        string word;                            // set at the end of a word
    };
    vector<string> found;
    void dfs(vector<vector<char>>& board, int r, int c, TrieNode* node) {
        char ch = board[r][c];
        if (ch == '#' || !node->children[ch - 'a'])
            return;
        node = node->children[ch - 'a']; @@13
        if (!node->word.empty()) {
            found.push_back(node->word);
            node->word.clear();                 // report each word once @@16
        }
        board[r][c] = '#';
        int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < (int)board.size() && nc >= 0 && nc < (int)board[0].size())
                dfs(board, nr, nc, node);
        }
        board[r][c] = ch;
    }
public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        TrieNode* root = new TrieNode();
        for (auto& w : words) {                 // build a trie of all words
            TrieNode* node = root;
            for (char ch : w) {
                auto& slot = node->children[ch - 'a'];
                if (!slot) slot = new TrieNode();
                node = slot;
            }
            node->word = w;
        }
        for (int r = 0; r < (int)board.size(); r++) @@8
            for (int c = 0; c < (int)board[0].size(); c++)
                dfs(board, r, c, root);
        return found; @@26
    }
};`,
    java: `class Solution {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        String word;                            // set at the end of a word
    }
    private final List<String> found = new ArrayList<>();

    public List<String> findWords(char[][] board, String[] words) {
        TrieNode root = new TrieNode();
        for (String w : words) {                // build a trie of all words
            TrieNode node = root;
            for (char ch : w.toCharArray()) {
                if (node.children[ch - 'a'] == null) node.children[ch - 'a'] = new TrieNode();
                node = node.children[ch - 'a'];
            }
            node.word = w;
        }
        for (int r = 0; r < board.length; r++) @@8
            for (int c = 0; c < board[0].length; c++)
                dfs(board, r, c, root);
        return found; @@26
    }

    private void dfs(char[][] board, int r, int c, TrieNode node) {
        char ch = board[r][c];
        if (ch == '#' || node.children[ch - 'a'] == null)
            return;
        node = node.children[ch - 'a']; @@13
        if (node.word != null) {
            found.add(node.word);
            node.word = null;                   // report each word once @@16
        }
        board[r][c] = '#';
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length)
                dfs(board, nr, nc, node);
        }
        board[r][c] = ch;
    }
}`,
    js: `function findWords(board, words) {
    const root = { children: new Map(), word: null };
    for (const w of words) {                // build a trie of all words
        let node = root;
        for (const ch of w) {
            if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), word: null });
            node = node.children.get(ch);
        }
        node.word = w;
    }
    const R = board.length, C = board[0].length, found = []; @@8
    const dfs = (r, c, node) => {
        const ch = board[r][c];
        if (!node.children.has(ch))
            return;
        node = node.children.get(ch); @@13
        if (node.word) {
            found.push(node.word);
            node.word = null;               // report each word once @@16
        }
        board[r][c] = '#';
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && board[nr][nc] !== '#')
                dfs(nr, nc, node);
        }
        board[r][c] = ch;
    };
    for (let r = 0; r < R; r++)
        for (let c = 0; c < C; c++)
            dfs(r, c, root);
    return found; @@26
}`,
    rust: `use std::collections::HashMap;

#[derive(Default)]
struct TrieNode {
    children: HashMap<char, TrieNode>,
    word: Option<String>,                       // set at the end of a word
}

impl Solution {
    pub fn find_words(mut board: Vec<Vec<char>>, words: Vec<String>) -> Vec<String> {
        fn dfs(board: &mut Vec<Vec<char>>, r: usize, c: usize, node: &mut TrieNode, found: &mut Vec<String>) {
            let ch = board[r][c];
            let Some(node) = node.children.get_mut(&ch) else { return }; @@13
            if let Some(w) = node.word.take() {     // take(): report each word once @@16
                found.push(w); @@16
            }
            board[r][c] = '#';
            for (dr, dc) in [(1i32, 0i32), (-1, 0), (0, 1), (0, -1)] {
                let (nr, nc) = (r as i32 + dr, c as i32 + dc);
                if nr >= 0 && nc >= 0 && (nr as usize) < board.len() && (nc as usize) < board[0].len() {
                    dfs(board, nr as usize, nc as usize, node, found);
                }
            }
            board[r][c] = ch;
        }
        let mut root = TrieNode::default();
        for w in words {                            // build a trie of all words
            let mut node = &mut root;
            for ch in w.chars() {
                node = node.children.entry(ch).or_default();
            }
            node.word = Some(w);
        }
        let mut found = vec![]; @@8
        for r in 0..board.len() {
            for c in 0..board[0].len() {
                dfs(&mut board, r, c, &mut root, &mut found);
            }
        }
        found @@26
    }
}`,
    notes: {
      cpp: 'Storing the whole word at its end node means no path string has to be rebuilt during the DFS. Clearing it afterwards stops duplicates.',
      js: 'Marking cells `\'#\'` in place avoids keeping a separate visited set. It is undone on the way back.',
      rust: '`node.word.take()` reports the word and clears it in one step. Board and trie are both passed as `&mut`, and the borrow checker accepts this because they are separate values.',
    },
  },
  'balanced-binary-tree': {
    cpp: `class Solution {
    int height(TreeNode* node) {                // -1 means "unbalanced" @@2
        if (!node) @@3
            return 0; @@4
        int l = height(node->left); @@5
        int r = height(node->right); @@6
        if (l == -1 || r == -1 || abs(l - r) > 1) @@7
            return -1; @@8
        return 1 + max(l, r); @@9
    }
public:
    bool isBalanced(TreeNode* root) {
        return height(root) != -1; @@10
    }
};`,
    java: `class Solution {
    public boolean isBalanced(TreeNode root) {
        return height(root) != -1; @@10
    }

    private int height(TreeNode node) {         // -1 means "unbalanced" @@2
        if (node == null) @@3
            return 0; @@4
        int l = height(node.left); @@5
        int r = height(node.right); @@6
        if (l == -1 || r == -1 || Math.abs(l - r) > 1) @@7
            return -1; @@8
        return 1 + Math.max(l, r); @@9
    }
}`,
    js: `function isBalanced(root) {
    const height = (node) => {              // -1 means "unbalanced" @@2
        if (!node) @@3
            return 0; @@4
        const l = height(node.left); @@5
        const r = height(node.right); @@6
        if (l === -1 || r === -1 || Math.abs(l - r) > 1) @@7
            return -1; @@8
        return 1 + Math.max(l, r); @@9
    };
    return height(root) !== -1; @@10
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn is_balanced(root: Node) -> bool {
        // None means "unbalanced": Option makes the sentinel explicit @@2
        fn height(node: &Node) -> Option<i32> { @@2
            let Some(n) = node else { return Some(0) }; @@3,4
            let n = n.borrow();
            let l = height(&n.left)?;               // ? propagates "unbalanced" upward @@5,7,8
            let r = height(&n.right)?; @@6,7,8
            if (l - r).abs() > 1 { return None; } @@7,8
            Some(1 + l.max(r)) @@9
        }
        height(&root).is_some() @@10
    }
}`,
    notes: { rust: RC + 'Rust replaces the −1 sentinel with `Option<i32>`. The `?` operator then returns early as soon as a subtree is unbalanced.' },
  },
  'diameter-of-binary-tree': {
    cpp: `class Solution {
    int best = 0; @@2
    int height(TreeNode* node) { @@3
        if (!node) @@5
            return 0; @@6
        int l = height(node->left), r = height(node->right); @@7
        best = max(best, l + r);                // longest path bending here (in edges) @@8
        return 1 + max(l, r); @@9
    }
public:
    int diameterOfBinaryTree(TreeNode* root) {
        height(root); @@10
        return best; @@11
    }
};`,
    java: `class Solution {
    private int best = 0; @@2

    public int diameterOfBinaryTree(TreeNode root) {
        height(root); @@10
        return best; @@11
    }

    private int height(TreeNode node) { @@3
        if (node == null) @@5
            return 0; @@6
        int l = height(node.left), r = height(node.right); @@7
        best = Math.max(best, l + r);           // longest path bending here (in edges) @@8
        return 1 + Math.max(l, r); @@9
    }
}`,
    js: `function diameterOfBinaryTree(root) {
    let best = 0; @@2
    const height = (node) => { @@3
        if (!node) @@5
            return 0; @@6
        const l = height(node.left), r = height(node.right); @@7
        best = Math.max(best, l + r);       // longest path bending here (in edges) @@8
        return 1 + Math.max(l, r); @@9
    };
    height(root); @@10
    return best; @@11
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn diameter_of_binary_tree(root: Node) -> i32 {
        fn height(node: &Node, best: &mut i32) -> i32 { @@3,4
            let Some(n) = node else { return 0 }; @@5,6
            let n = n.borrow();
            let (l, r) = (height(&n.left, best), height(&n.right, best)); @@7
            *best = (*best).max(l + r);             // longest path bending here (in edges) @@8
            1 + l.max(r) @@9
        }
        let mut best = 0; @@2
        height(&root, &mut best); @@10
        best @@11
    }
}`,
    notes: { rust: RC + 'The running best is passed as `&mut i32`, Rust\'s version of `nonlocal`.' },
  },
  'count-good-nodes-in-binary-tree': {
    cpp: `class Solution {
    int dfs(TreeNode* node, int best) {         // best = max value on the path from root @@2
        if (!node) @@3
            return 0; @@4
        int good = node->val >= best ? 1 : 0; @@5
        best = max(best, node->val); @@6
        return good + dfs(node->left, best) + dfs(node->right, best); @@7
    }
public:
    int goodNodes(TreeNode* root) {
        return dfs(root, root->val); @@8
    }
};`,
    java: `class Solution {
    public int goodNodes(TreeNode root) {
        return dfs(root, root.val); @@8
    }

    private int dfs(TreeNode node, int best) {  // best = max value on the path from root @@2
        if (node == null) @@3
            return 0; @@4
        int good = node.val >= best ? 1 : 0; @@5
        best = Math.max(best, node.val); @@6
        return good + dfs(node.left, best) + dfs(node.right, best); @@7
    }
}`,
    js: `function goodNodes(root) {
    const dfs = (node, best) => {           // best = max value on the path from root @@2
        if (!node) @@3
            return 0; @@4
        const good = node.val >= best ? 1 : 0; @@5
        best = Math.max(best, node.val); @@6
        return good + dfs(node.left, best) + dfs(node.right, best); @@7
    };
    return dfs(root, root.val); @@8
}`,
    rust: RUST_TREE + `
impl Solution {
    pub fn good_nodes(root: Node) -> i32 {
        fn dfs(node: &Node, best: i32) -> i32 { // best = max value on the path from root @@2
            let Some(n) = node else { return 0 }; @@3,4
            let n = n.borrow();
            let good = (n.val >= best) as i32; @@5
            let best = best.max(n.val); @@6
            good + dfs(&n.left, best) + dfs(&n.right, best) @@7
        }
        let start = root.as_ref().map_or(i32::MIN, |n| n.borrow().val);
        dfs(&root, start) @@8
    }
}`,
    notes: { rust: RC + '`bool as i32` converts true and false to 1 and 0.' },
  },
}
