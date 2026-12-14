import type { ImplTable } from '../lang'

/** Top Interview 150: Binary Tree General / BFS, BST, Divide & Conquer (trees). */
const RC = 'LeetCode\'s Rust `TreeNode` is `Option<Rc<RefCell<TreeNode>>>`. Read a node with `.borrow()` and change it with `.borrow_mut()`. '
const RUST_TREE = `use std::cell::RefCell;
use std::rc::Rc;

type Node = Option<Rc<RefCell<TreeNode>>>;

`

export const TI150_E: ImplTable = {
  'symmetric-tree': {
    cpp: `class Solution {
    bool mirror(TreeNode* a, TreeNode* b) { @@2
        if (!a || !b) @@3
            return a == b;                 // both empty, or a mismatch @@4
        return a->val == b->val && mirror(a->left, b->right) && mirror(a->right, b->left); @@5
    }
public:
    bool isSymmetric(TreeNode* root) { @@1
        return mirror(root->left, root->right); @@6
    }
};`,
    java: `class Solution {
    private boolean mirror(TreeNode a, TreeNode b) { @@2
        if (a == null || b == null) @@3
            return a == b;                 // both empty, or a mismatch @@4
        return a.val == b.val && mirror(a.left, b.right) && mirror(a.right, b.left); @@5
    }

    public boolean isSymmetric(TreeNode root) { @@1
        return mirror(root.left, root.right); @@6
    }
}`,
    js: `function isSymmetric(root) { @@1
    const mirror = (a, b) => { @@2
        if (!a || !b) @@3
            return a === b;            // both empty, or a mismatch @@4
        return a.val === b.val && mirror(a.left, b.right) && mirror(a.right, b.left); @@5
    };
    return mirror(root.left, root.right); @@6
}`,
    rust: RUST_TREE + `impl Solution {
    fn mirror(a: &Node, b: &Node) -> bool { @@2
        match (a, b) { @@3
            (Some(x), Some(y)) => { @@5
                let (x, y) = (x.borrow(), y.borrow());
                x.val == y.val && Self::mirror(&x.left, &y.right) && Self::mirror(&x.right, &y.left) @@5
            }
            (None, None) => true,          // both empty @@4
            _ => false,                    // a mismatch @@4
        }
    }

    pub fn is_symmetric(root: Node) -> bool { @@1
        let r = root.as_ref().unwrap().borrow(); @@6
        Self::mirror(&r.left, &r.right) @@6
    }
}`,
    notes: {
      cpp: '`a == b` on two pointers is true only when both are null here, since at least one already is.',
      java: 'The same pointer trick works with object references: `a == b` when both are null.',
      js: '`a === b` is true when both are null, because one is already known to be falsy.',
      rust: RC + 'Matching on the pair `(a, b)` handles the empty cases without extra `is_none` checks.',
    },
  },
  'construct-binary-tree-from-inorder-and-postorder-traversal': {
    cpp: `class Solution {
    unordered_map<int, int> pos; @@2
    TreeNode* build(int lo, int hi, vector<int>& post) { @@3
        if (lo > hi) @@4
            return nullptr; @@5
        int val = post.back(); post.pop_back();   // postorder's last value is this subtree's root @@6
        TreeNode* node = new TreeNode(val); @@7
        node->right = build(pos[val] + 1, hi, post);   // right first: we're popping from the end @@8
        node->left = build(lo, pos[val] - 1, post); @@9
        return node; @@10
    }
public:
    TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) { @@1
        for (int i = 0; i < (int)inorder.size(); i++) pos[inorder[i]] = i; @@2
        return build(0, inorder.size() - 1, postorder); @@11
    }
};`,
    java: `class Solution {
    private final Map<Integer, Integer> pos = new HashMap<>(); @@2
    private int[] post;
    private int next;

    private TreeNode build(int lo, int hi) { @@3
        if (lo > hi) @@4
            return null; @@5
        int val = post[next--];            // postorder's last value is this subtree's root @@6
        TreeNode node = new TreeNode(val); @@7
        node.right = build(pos.get(val) + 1, hi);   // right first: we're reading from the end @@8
        node.left = build(lo, pos.get(val) - 1); @@9
        return node; @@10
    }

    public TreeNode buildTree(int[] inorder, int[] postorder) { @@1
        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i); @@2
        post = postorder; next = postorder.length - 1;
        return build(0, inorder.length - 1); @@11
    }
}`,
    js: `function buildTree(inorder, postorder) { @@1
    const pos = new Map(inorder.map((v, i) => [v, i])); @@2
    const build = (lo, hi) => { @@3
        if (lo > hi) @@4
            return null; @@5
        const val = postorder.pop();   // postorder's last value is this subtree's root @@6
        const node = new TreeNode(val); @@7
        node.right = build(pos.get(val) + 1, hi);   // right first: we're popping from the end @@8
        node.left = build(lo, pos.get(val) - 1); @@9
        return node; @@10
    };
    return build(0, inorder.length - 1); @@11
}`,
    rust: RUST_TREE + `use std::collections::HashMap;

impl Solution {
    fn build(lo: i32, hi: i32, post: &mut Vec<i32>, pos: &HashMap<i32, i32>) -> Node { @@3
        if lo > hi { @@4
            return None; @@5
        }
        let val = post.pop().unwrap();     // postorder's last value is this subtree's root @@6
        let p = pos[&val];
        let right = Self::build(p + 1, hi, post, pos);   // right first: we're popping from the end @@8
        let left = Self::build(lo, p - 1, post, pos); @@9
        Some(Rc::new(RefCell::new(TreeNode { val, left, right }))) @@7,10
    }

    pub fn build_tree(inorder: Vec<i32>, mut postorder: Vec<i32>) -> Node { @@1
        let pos: HashMap<i32, i32> = inorder.iter().enumerate().map(|(i, &v)| (v, i as i32)).collect(); @@2
        Self::build(0, inorder.len() as i32 - 1, &mut postorder, &pos) @@11
    }
}`,
    notes: {
      cpp: 'Popping from the back of the vector is O(1) and matches the Python `postorder.pop()`.',
      java: 'An index `next` walking backwards through the array replaces popping, since Java arrays can\'t shrink.',
      js: '`Array.prototype.pop` removes from the end in O(1).',
      rust: RC + 'Build the children first and then construct the node with both, which avoids `borrow_mut` entirely.',
    },
  },
  'populating-next-right-pointers-in-each-node-ii': {
    cpp: `class Solution {
public:
    Node* connect(Node* root) { @@1
        Node* head = root;                 // leftmost node of the current level @@2
        while (head) { @@3
            Node dummy; Node* tail = &dummy;   // builds the next level's chain @@4
            for (Node* node = head; node; node = node->next) { @@5,6,11
                for (Node* child : {node->left, node->right}) { @@7
                    if (child) { @@8
                        tail->next = child; @@9
                        tail = child; @@10
                    }
                }
            }
            head = dummy.next; @@12
        }
        return root; @@13
    }
};`,
    java: `class Solution {
    public Node connect(Node root) { @@1
        Node head = root;                  // leftmost node of the current level @@2
        while (head != null) { @@3
            Node dummy = new Node(0), tail = dummy;   // builds the next level's chain @@4
            for (Node node = head; node != null; node = node.next) { @@5,6,11
                for (Node child : new Node[]{node.left, node.right}) { @@7
                    if (child != null) { @@8
                        tail.next = child; @@9
                        tail = child; @@10
                    }
                }
            }
            head = dummy.next; @@12
        }
        return root; @@13
    }
}`,
    js: `function connect(root) { @@1
    let head = root;                   // leftmost node of the current level @@2
    while (head) { @@3
        const dummy = { next: null };  // builds the next level's chain @@4
        let tail = dummy; @@4
        for (let node = head; node; node = node.next) { @@5,6,11
            for (const child of [node.left, node.right]) { @@7
                if (child) { @@8
                    tail.next = child; @@9
                    tail = child; @@10
                }
            }
        }
        head = dummy.next; @@12
    }
    return root; @@13
}`,
    rust: `// LeetCode has no Rust version of this problem. This uses a node type with a next link.
use std::cell::RefCell;
use std::rc::Rc;

type Link = Option<Rc<RefCell<Node>>>;
pub struct Node { pub val: i32, pub left: Link, pub right: Link, pub next: Link }

impl Solution {
    pub fn connect(root: Link) -> Link { @@1
        let mut head = root.clone();       // leftmost node of the current level @@2
        while let Some(h) = head { @@3
            let (mut first, mut tail): (Link, Link) = (None, None);   // the next level's chain @@4
            let mut node = Some(h); @@5
            while let Some(n) = node { @@6
                let kids = [n.borrow().left.clone(), n.borrow().right.clone()];
                for child in kids.into_iter().flatten() { @@7,8
                    match &tail {
                        Some(t) => t.borrow_mut().next = Some(child.clone()), @@9
                        None => first = Some(child.clone()),
                    }
                    tail = Some(child); @@10
                }
                node = n.borrow().next.clone(); @@11
            }
            head = first; @@12
        }
        root @@13
    }
}`,
    notes: {
      cpp: 'A stack-allocated dummy node collects the next level. Its `next` ends up as that level\'s head.',
      java: 'LeetCode\'s `Node` has a `next` field. `new Node[]{left, right}` iterates both children in one loop.',
      js: 'Any object with a `next` property works as the dummy. No special node class is needed.',
      rust: 'Without a dummy, `first` remembers the head of the next level. `Rc` clones are cheap reference-count bumps.',
    },
  },
  'flatten-binary-tree-to-linked-list': {
    cpp: `class Solution {
public:
    void flatten(TreeNode* root) { @@1
        TreeNode* node = root; @@2
        while (node) { @@3
            if (node->left) { @@4
                TreeNode* pre = node->left; @@5
                while (pre->right)         // rightmost node of the left subtree @@6
                    pre = pre->right; @@7
                pre->right = node->right;  // hang the right subtree after it @@8
                node->right = node->left;  // move the left subtree to the right @@9
                node->left = nullptr; @@10
            }
            node = node->right; @@11
        }
    }
};`,
    java: `class Solution {
    public void flatten(TreeNode root) { @@1
        TreeNode node = root; @@2
        while (node != null) { @@3
            if (node.left != null) { @@4
                TreeNode pre = node.left; @@5
                while (pre.right != null)  // rightmost node of the left subtree @@6
                    pre = pre.right; @@7
                pre.right = node.right;    // hang the right subtree after it @@8
                node.right = node.left;    // move the left subtree to the right @@9
                node.left = null; @@10
            }
            node = node.right; @@11
        }
    }
}`,
    js: `function flatten(root) { @@1
    let node = root; @@2
    while (node) { @@3
        if (node.left) { @@4
            let pre = node.left; @@5
            while (pre.right)          // rightmost node of the left subtree @@6
                pre = pre.right; @@7
            pre.right = node.right;    // hang the right subtree after it @@8
            node.right = node.left;    // move the left subtree to the right @@9
            node.left = null; @@10
        }
        node = node.right; @@11
    }
}`,
    rust: RUST_TREE + `impl Solution {
    pub fn flatten(root: &mut Node) { @@1
        let mut node = root.clone(); @@2
        while let Some(n) = node { @@3
            let left = n.borrow_mut().left.take();   // also clears node.left @@10
            if let Some(l) = left { @@4
                let mut pre = l.clone(); @@5
                loop {                     // rightmost node of the left subtree @@6
                    let r = pre.borrow().right.clone();
                    match r { Some(x) => pre = x, None => break } @@7
                }
                pre.borrow_mut().right = n.borrow_mut().right.take();   // hang the right subtree after it @@8
                n.borrow_mut().right = Some(l); // move the left subtree to the right @@9
            }
            node = n.borrow().right.clone(); @@11
        }
    }
}`,
    notes: {
      cpp: 'Only pointers are rewired. No nodes are allocated or freed.',
      java: 'The same O(1)-space splice. The recursive alternative uses O(h) stack.',
      js: 'Mutates the tree in place and returns nothing, like the Python.',
      rust: RC + '`take()` moves a child out and leaves `None` behind, which clears `left` in the same step.',
    },
  },
  'path-sum': {
    cpp: `class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) { @@1
        if (!root) @@2
            return false; @@3
        if (!root->left && !root->right)   // a leaf: does the path end on target? @@4
            return root->val == targetSum; @@5
        int rest = targetSum - root->val; @@6
        return hasPathSum(root->left, rest) || hasPathSum(root->right, rest); @@7
    }
};`,
    java: `class Solution {
    public boolean hasPathSum(TreeNode root, int targetSum) { @@1
        if (root == null) @@2
            return false; @@3
        if (root.left == null && root.right == null)   // a leaf: does the path end on target? @@4
            return root.val == targetSum; @@5
        int rest = targetSum - root.val; @@6
        return hasPathSum(root.left, rest) || hasPathSum(root.right, rest); @@7
    }
}`,
    js: `function hasPathSum(root, targetSum) { @@1
    if (!root) @@2
        return false; @@3
    if (!root.left && !root.right)     // a leaf: does the path end on target? @@4
        return root.val === targetSum; @@5
    const rest = targetSum - root.val; @@6
    return hasPathSum(root.left, rest) || hasPathSum(root.right, rest); @@7
}`,
    rust: RUST_TREE + `impl Solution {
    pub fn has_path_sum(root: Node, target_sum: i32) -> bool { @@1
        let Some(n) = root else { return false }; @@2,3
        let n = n.borrow();
        if n.left.is_none() && n.right.is_none() {   // a leaf: does the path end on target? @@4
            return n.val == target_sum; @@5
        }
        let rest = target_sum - n.val; @@6
        Self::has_path_sum(n.left.clone(), rest) || Self::has_path_sum(n.right.clone(), rest) @@7
    }
}`,
    notes: {
      cpp: '`||` short-circuits, so the right subtree is skipped once the left one finds a path.',
      java: 'The same short-circuit. Recursion depth is the tree\'s height.',
      js: 'The same as the Python, with `===` for the leaf check.',
      rust: RC + '`let Some(n) = root else { return false };` (let-else) handles the empty tree in one line.',
    },
  },
  'sum-root-to-leaf-numbers': {
    cpp: `class Solution {
    int dfs(TreeNode* node, int num) { @@2
        if (!node) @@3
            return 0; @@4
        num = num * 10 + node->val;        // append this digit @@5
        if (!node->left && !node->right) @@6
            return num; @@7
        return dfs(node->left, num) + dfs(node->right, num); @@8
    }
public:
    int sumNumbers(TreeNode* root) { @@1
        return dfs(root, 0); @@9
    }
};`,
    java: `class Solution {
    private int dfs(TreeNode node, int num) { @@2
        if (node == null) @@3
            return 0; @@4
        num = num * 10 + node.val;         // append this digit @@5
        if (node.left == null && node.right == null) @@6
            return num; @@7
        return dfs(node.left, num) + dfs(node.right, num); @@8
    }

    public int sumNumbers(TreeNode root) { @@1
        return dfs(root, 0); @@9
    }
}`,
    js: `function sumNumbers(root) { @@1
    const dfs = (node, num) => { @@2
        if (!node) @@3
            return 0; @@4
        num = num * 10 + node.val;     // append this digit @@5
        if (!node.left && !node.right) @@6
            return num; @@7
        return dfs(node.left, num) + dfs(node.right, num); @@8
    };
    return dfs(root, 0); @@9
}`,
    rust: RUST_TREE + `impl Solution {
    fn dfs(node: &Node, num: i32) -> i32 { @@2
        let Some(n) = node else { return 0 }; @@3,4
        let n = n.borrow();
        let num = num * 10 + n.val;        // append this digit @@5
        if n.left.is_none() && n.right.is_none() { @@6
            return num; @@7
        }
        Self::dfs(&n.left, num) + Self::dfs(&n.right, num) @@8
    }

    pub fn sum_numbers(root: Node) -> i32 { @@1
        Self::dfs(&root, 0) @@9
    }
}`,
    notes: {
      cpp: 'The problem guarantees the answer fits in 32 bits, since depth is at most 10.',
      java: '`num` is passed by value, so each recursive call extends its own copy.',
      js: 'A closure keeps the helper next to the function that uses it.',
      rust: RC + 'Passing `&Node` (a reference to the Option) avoids cloning the `Rc` on every call.',
    },
  },
  'binary-search-tree-iterator': {
    cpp: `class BSTIterator { @@1
    stack<TreeNode*> st; @@3
    void pushLeft(TreeNode* node) { @@5
        for (; node; node = node->left)    // the next smallest is at the bottom-left @@6,8
            st.push(node); @@7
    }
public:
    BSTIterator(TreeNode* root) { @@2
        pushLeft(root); @@4
    }
    int next() { @@9
        TreeNode* node = st.top(); st.pop(); @@10
        pushLeft(node->right);             // its successor lies in the right subtree @@11
        return node->val; @@12
    }
    bool hasNext() { @@13
        return !st.empty(); @@14
    }
};`,
    java: `class BSTIterator { @@1
    private final Deque<TreeNode> stack = new ArrayDeque<>(); @@3

    public BSTIterator(TreeNode root) { @@2
        pushLeft(root); @@4
    }

    private void pushLeft(TreeNode node) { @@5
        for (; node != null; node = node.left)   // the next smallest is at the bottom-left @@6,8
            stack.push(node); @@7
    }

    public int next() { @@9
        TreeNode node = stack.pop(); @@10
        pushLeft(node.right);              // its successor lies in the right subtree @@11
        return node.val; @@12
    }

    public boolean hasNext() { @@13
        return !stack.isEmpty(); @@14
    }
}`,
    js: `class BSTIterator { @@1
    constructor(root) { @@2
        this.stack = []; @@3
        this.pushLeft(root); @@4
    }
    pushLeft(node) { @@5
        for (; node; node = node.left)     // the next smallest is at the bottom-left @@6,8
            this.stack.push(node); @@7
    }
    next() { @@9
        const node = this.stack.pop(); @@10
        this.pushLeft(node.right);         // its successor lies in the right subtree @@11
        return node.val; @@12
    }
    hasNext() { @@13
        return this.stack.length > 0; @@14
    }
}`,
    rust: RUST_TREE + `struct BSTIterator { @@1
    stack: Vec<Rc<RefCell<TreeNode>>>, @@3
}

impl BSTIterator {
    fn new(root: Node) -> Self { @@2
        let mut it = BSTIterator { stack: vec![] }; @@3
        it.push_left(root); @@4
        it
    }

    fn push_left(&mut self, mut node: Node) { @@5
        while let Some(n) = node {         // the next smallest is at the bottom-left @@6
            node = n.borrow().left.clone(); @@8
            self.stack.push(n); @@7
        }
    }

    fn next(&mut self) -> i32 { @@9
        let n = self.stack.pop().unwrap(); @@10
        self.push_left(n.borrow().right.clone());   // its successor lies in the right subtree @@11
        let v = n.borrow().val; @@12
        v @@12
    }

    fn has_next(&self) -> bool { @@13
        !self.stack.is_empty() @@14
    }
}`,
    notes: {
      cpp: '`std::stack<TreeNode*>` stores only the left spine, which is O(h) memory.',
      java: '`ArrayDeque` with `push`/`pop` is the stack. Nodes are never copied.',
      js: 'An array used as a stack. `pushLeft` is a regular method, since JS has no private-by-convention underscore.',
      rust: RC + 'Read the child before pushing `n`, because pushing moves the `Rc` into the vector.',
    },
  },
  'count-complete-tree-nodes': {
    cpp: `class Solution {
public:
    int countNodes(TreeNode* root) { @@1
        if (!root) @@2
            return 0; @@3
        int lh = 0, rh = 0; @@4
        for (TreeNode* n = root; n; n = n->left) lh++;    // height along the left edge @@5,6,7
        for (TreeNode* n = root; n; n = n->right) rh++;   // height along the right edge @@8,9,10
        if (lh == rh)                      // perfect tree: 2^h - 1 nodes @@11
            return (1 << lh) - 1; @@12
        return 1 + countNodes(root->left) + countNodes(root->right); @@13
    }
};`,
    java: `class Solution {
    public int countNodes(TreeNode root) { @@1
        if (root == null) @@2
            return 0; @@3
        int lh = 0, rh = 0; @@4
        for (TreeNode n = root; n != null; n = n.left) lh++;    // height along the left edge @@5,6,7
        for (TreeNode n = root; n != null; n = n.right) rh++;   // height along the right edge @@8,9,10
        if (lh == rh)                      // perfect tree: 2^h - 1 nodes @@11
            return (1 << lh) - 1; @@12
        return 1 + countNodes(root.left) + countNodes(root.right); @@13
    }
}`,
    js: `function countNodes(root) { @@1
    if (!root) @@2
        return 0; @@3
    let lh = 0, rh = 0; @@4
    for (let n = root; n; n = n.left) lh++;    // height along the left edge @@5,6,7
    for (let n = root; n; n = n.right) rh++;   // height along the right edge @@8,9,10
    if (lh === rh)                     // perfect tree: 2^h - 1 nodes @@11
        return (1 << lh) - 1; @@12
    return 1 + countNodes(root.left) + countNodes(root.right); @@13
}`,
    rust: RUST_TREE + `impl Solution {
    pub fn count_nodes(root: Node) -> i32 { @@1
        let Some(r) = root.clone() else { return 0 }; @@2,3
        let (mut lh, mut rh) = (0, 0); @@4
        let mut n = Some(r.clone()); @@5
        while let Some(x) = n { lh += 1; n = x.borrow().left.clone(); }    // height along the left edge @@6,7
        let mut n = Some(r.clone()); @@8
        while let Some(x) = n { rh += 1; n = x.borrow().right.clone(); }   // height along the right edge @@9,10
        if lh == rh {                      // perfect tree: 2^h - 1 nodes @@11
            return (1 << lh) - 1; @@12
        }
        let r = r.borrow();
        1 + Self::count_nodes(r.left.clone()) + Self::count_nodes(r.right.clone()) @@13
    }
}`,
    notes: {
      cpp: '`1 << lh` is 2^lh. The tree has at most 5 × 10⁴ nodes, so lh ≤ 16 and nothing overflows.',
      java: 'The same bit-shift formula for a perfect tree\'s node count.',
      js: '`<<` works on 32-bit ints, which is plenty for heights of 16.',
      rust: RC + 'Each height walk clones `Rc`s, which costs O(1) each.',
    },
  },
  'average-of-levels-in-binary-tree': {
    cpp: `class Solution {
public:
    vector<double> averageOfLevels(TreeNode* root) { @@1
        vector<double> out; @@2
        vector<TreeNode*> level = {root}; @@2
        while (!level.empty()) { @@3
            double sum = 0; @@4
            vector<TreeNode*> next; @@5
            for (TreeNode* n : level) { @@4,5
                sum += n->val; @@4
                if (n->left) next.push_back(n->left); @@5
                if (n->right) next.push_back(n->right); @@5
            }
            out.push_back(sum / level.size()); @@4
            level = move(next); @@5
        }
        return out; @@6
    }
};`,
    java: `class Solution {
    public List<Double> averageOfLevels(TreeNode root) { @@1
        List<Double> out = new ArrayList<>(); @@2
        List<TreeNode> level = List.of(root); @@2
        while (!level.isEmpty()) { @@3
            double sum = 0; @@4
            List<TreeNode> next = new ArrayList<>(); @@5
            for (TreeNode n : level) { @@4,5
                sum += n.val; @@4
                if (n.left != null) next.add(n.left); @@5
                if (n.right != null) next.add(n.right); @@5
            }
            out.add(sum / level.size()); @@4
            level = next; @@5
        }
        return out; @@6
    }
}`,
    js: `function averageOfLevels(root) { @@1
    const out = []; @@2
    let level = [root]; @@2
    while (level.length) { @@3
        out.push(level.reduce((s, n) => s + n.val, 0) / level.length); @@4
        level = level.flatMap((n) => [n.left, n.right]).filter(Boolean); @@5
    }
    return out; @@6
}`,
    rust: RUST_TREE + `impl Solution {
    pub fn average_of_levels(root: Node) -> Vec<f64> { @@1
        let mut out = vec![]; @@2
        let mut level: Vec<Rc<RefCell<TreeNode>>> = root.into_iter().collect(); @@2
        while !level.is_empty() { @@3
            let sum: f64 = level.iter().map(|n| n.borrow().val as f64).sum(); @@4
            out.push(sum / level.len() as f64); @@4
            level = level.iter() @@5
                .flat_map(|n| { let n = n.borrow(); [n.left.clone(), n.right.clone()] }) @@5
                .flatten() @@5
                .collect(); @@5
        }
        out @@6
    }
}`,
    notes: {
      cpp: 'Summing into a `double` avoids `int` overflow when a level holds several large values.',
      java: 'Use a `double` sum for the same reason. `List.of(root)` makes the first level.',
      js: '`flatMap` plus `filter(Boolean)` builds the next level and drops the nulls.',
      rust: RC + '`Option::into_iter` turns the root into a zero- or one-element level. `flatten` drops the `None` children.',
    },
  },
  'binary-tree-zigzag-level-order-traversal': {
    cpp: `class Solution {
public:
    vector<vector<int>> zigzagLevelOrder(TreeNode* root) { @@1
        vector<vector<int>> out; @@2
        vector<TreeNode*> level; @@2
        if (root) level.push_back(root); @@2
        bool ltr = true; @@2
        while (!level.empty()) { @@3
            vector<int> vals; @@4
            vector<TreeNode*> next; @@7
            for (TreeNode* n : level) { @@4,7
                vals.push_back(n->val); @@4
                if (n->left) next.push_back(n->left); @@7
                if (n->right) next.push_back(n->right); @@7
            }
            if (!ltr) reverse(vals.begin(), vals.end());   // flip every other level @@5
            out.push_back(vals); @@5
            ltr = !ltr; @@6
            level = move(next); @@7
        }
        return out; @@8
    }
};`,
    java: `class Solution {
    public List<List<Integer>> zigzagLevelOrder(TreeNode root) { @@1
        List<List<Integer>> out = new ArrayList<>(); @@2
        List<TreeNode> level = new ArrayList<>(); @@2
        if (root != null) level.add(root); @@2
        boolean ltr = true; @@2
        while (!level.isEmpty()) { @@3
            List<Integer> vals = new ArrayList<>(); @@4
            List<TreeNode> next = new ArrayList<>(); @@7
            for (TreeNode n : level) { @@4,7
                vals.add(n.val); @@4
                if (n.left != null) next.add(n.left); @@7
                if (n.right != null) next.add(n.right); @@7
            }
            if (!ltr) Collections.reverse(vals);   // flip every other level @@5
            out.add(vals); @@5
            ltr = !ltr; @@6
            level = next; @@7
        }
        return out; @@8
    }
}`,
    js: `function zigzagLevelOrder(root) { @@1
    const out = []; @@2
    let level = root ? [root] : [], ltr = true; @@2
    while (level.length) { @@3
        const vals = level.map((n) => n.val); @@4
        out.push(ltr ? vals : vals.reverse());   // flip every other level @@5
        ltr = !ltr; @@6
        level = level.flatMap((n) => [n.left, n.right]).filter(Boolean); @@7
    }
    return out; @@8
}`,
    rust: RUST_TREE + `impl Solution {
    pub fn zigzag_level_order(root: Node) -> Vec<Vec<i32>> { @@1
        let (mut out, mut ltr) = (vec![], true); @@2
        let mut level: Vec<Rc<RefCell<TreeNode>>> = root.into_iter().collect(); @@2
        while !level.is_empty() { @@3
            let mut vals: Vec<i32> = level.iter().map(|n| n.borrow().val).collect(); @@4
            if !ltr { vals.reverse(); }    // flip every other level @@5
            out.push(vals); @@5
            ltr = !ltr; @@6
            level = level.iter() @@7
                .flat_map(|n| { let n = n.borrow(); [n.left.clone(), n.right.clone()] }) @@7
                .flatten() @@7
                .collect(); @@7
        }
        out @@8
    }
}`,
    notes: {
      cpp: '`std::reverse` flips the collected values in place. The traversal order never changes.',
      java: '`Collections.reverse` reverses a list in place.',
      js: '`vals.reverse()` mutates `vals`, which is a fresh array here, so that\'s safe.',
      rust: RC + 'The level-by-level iterator pattern is the same as in Average of Levels.',
    },
  },
  'minimum-absolute-difference-in-bst': {
    cpp: `class Solution {
    int best = INT_MAX; @@2
    TreeNode* prev = nullptr; @@2
    void inorder(TreeNode* node) { @@3
        if (!node) @@5
            return; @@6
        inorder(node->left); @@7
        if (prev)                          // in-order visits values in sorted order @@8
            best = min(best, node->val - prev->val); @@9
        prev = node; @@10
        inorder(node->right); @@11
    }
public:
    int getMinimumDifference(TreeNode* root) { @@1
        inorder(root); @@12
        return best; @@13
    }
};`,
    java: `class Solution {
    private int best = Integer.MAX_VALUE; @@2
    private Integer prev = null; @@2

    private void inorder(TreeNode node) { @@3
        if (node == null) @@5
            return; @@6
        inorder(node.left); @@7
        if (prev != null)                  // in-order visits values in sorted order @@8
            best = Math.min(best, node.val - prev); @@9
        prev = node.val; @@10
        inorder(node.right); @@11
    }

    public int getMinimumDifference(TreeNode root) { @@1
        inorder(root); @@12
        return best; @@13
    }
}`,
    js: `function getMinimumDifference(root) { @@1
    let best = Infinity, prev = null; @@2
    const inorder = (node) => { @@3,4
        if (!node) @@5
            return; @@6
        inorder(node.left); @@7
        if (prev !== null)             // in-order visits values in sorted order @@8
            best = Math.min(best, node.val - prev); @@9
        prev = node.val; @@10
        inorder(node.right); @@11
    };
    inorder(root); @@12
    return best; @@13
}`,
    rust: RUST_TREE + `impl Solution {
    fn inorder(node: &Node, prev: &mut Option<i32>, best: &mut i32) { @@3,4
        let Some(n) = node else { return }; @@5,6
        let n = n.borrow();
        Self::inorder(&n.left, prev, best); @@7
        if let Some(p) = *prev {           // in-order visits values in sorted order @@8
            *best = (*best).min(n.val - p); @@9
        }
        *prev = Some(n.val); @@10
        Self::inorder(&n.right, prev, best); @@11
    }

    pub fn get_minimum_difference(root: Node) -> i32 { @@1
        let (mut prev, mut best) = (None, i32::MAX); @@2
        Self::inorder(&root, &mut prev, &mut best); @@12
        best @@13
    }
}`,
    notes: {
      cpp: 'Storing the previous node pointer (null at first) mirrors Python\'s `None` check.',
      java: 'A boxed `Integer prev` can be null, so it plays the role of `None`.',
      js: 'Closure variables replace Python\'s `nonlocal`.',
      rust: RC + 'Pass the shared state as `&mut` parameters, since nested functions can\'t capture locals.',
    },
  },
  'convert-sorted-array-to-binary-search-tree': {
    cpp: `class Solution {
    TreeNode* build(vector<int>& nums, int lo, int hi) { @@2
        if (lo > hi) @@3
            return nullptr; @@4
        int mid = (lo + hi) / 2;           // middle element becomes the root @@5
        TreeNode* node = new TreeNode(nums[mid]); @@6
        node->left = build(nums, lo, mid - 1); @@7
        node->right = build(nums, mid + 1, hi); @@8
        return node; @@9
    }
public:
    TreeNode* sortedArrayToBST(vector<int>& nums) { @@1
        return build(nums, 0, nums.size() - 1); @@10
    }
};`,
    java: `class Solution {
    private TreeNode build(int[] nums, int lo, int hi) { @@2
        if (lo > hi) @@3
            return null; @@4
        int mid = (lo + hi) / 2;           // middle element becomes the root @@5
        TreeNode node = new TreeNode(nums[mid]); @@6
        node.left = build(nums, lo, mid - 1); @@7
        node.right = build(nums, mid + 1, hi); @@8
        return node; @@9
    }

    public TreeNode sortedArrayToBST(int[] nums) { @@1
        return build(nums, 0, nums.length - 1); @@10
    }
}`,
    js: `function sortedArrayToBST(nums) { @@1
    const build = (lo, hi) => { @@2
        if (lo > hi) @@3
            return null; @@4
        const mid = (lo + hi) >> 1;    // middle element becomes the root @@5
        const node = new TreeNode(nums[mid]); @@6
        node.left = build(lo, mid - 1); @@7
        node.right = build(mid + 1, hi); @@8
        return node; @@9
    };
    return build(0, nums.length - 1); @@10
}`,
    rust: RUST_TREE + `impl Solution {
    fn build(nums: &[i32]) -> Node { @@2
        if nums.is_empty() { @@3
            return None; @@4
        }
        let mid = (nums.len() - 1) / 2;    // middle element becomes the root @@5
        Some(Rc::new(RefCell::new(TreeNode { @@6,9
            val: nums[mid], @@6
            left: Self::build(&nums[..mid]), @@7
            right: Self::build(&nums[mid + 1..]), @@8
        })))
    }

    pub fn sorted_array_to_bst(nums: Vec<i32>) -> Node { @@1
        Self::build(&nums) @@10
    }
}`,
    notes: {
      cpp: 'Pass index bounds by value. The vector is shared by reference.',
      java: 'The same index-bounds recursion. No array copying.',
      js: '`>> 1` halves non-negative ints quickly.',
      rust: RC + 'Slices like `&nums[..mid]` are views, not copies, so slicing costs nothing here. (len − 1) / 2 picks the same middle as the Python.',
    },
  },
  'construct-quad-tree': {
    cpp: `class Solution {
    Node* build(vector<vector<int>>& grid, int r, int c, int size) { @@2
        int first = grid[r][c]; @@3
        bool uniform = true; @@4
        for (int i = r; i < r + size && uniform; i++) @@4
            for (int j = c; j < c + size; j++) @@4
                if (grid[i][j] != first) { uniform = false; break; } @@4
        if (uniform) @@4
            return new Node(first == 1, true);         // uniform square: a leaf @@5
        int h = size / 2; @@6
        return new Node(true, false, build(grid, r, c, h), build(grid, r, c + h, h), @@7
                        build(grid, r + h, c, h), build(grid, r + h, c + h, h)); @@8
    }
public:
    Node* construct(vector<vector<int>>& grid) { @@1
        return build(grid, 0, 0, grid.size()); @@9
    }
};`,
    java: `class Solution {
    private Node build(int[][] grid, int r, int c, int size) { @@2
        int first = grid[r][c]; @@3
        boolean uniform = true; @@4
        for (int i = r; i < r + size && uniform; i++) @@4
            for (int j = c; j < c + size; j++) @@4
                if (grid[i][j] != first) { uniform = false; break; } @@4
        if (uniform) @@4
            return new Node(first == 1, true);         // uniform square: a leaf @@5
        int h = size / 2; @@6
        return new Node(true, false, build(grid, r, c, h), build(grid, r, c + h, h), @@7
                        build(grid, r + h, c, h), build(grid, r + h, c + h, h)); @@8
    }

    public Node construct(int[][] grid) { @@1
        return build(grid, 0, 0, grid.length); @@9
    }
}`,
    js: `function construct(grid) { @@1
    const build = (r, c, size) => { @@2
        const first = grid[r][c]; @@3
        let uniform = true; @@4
        for (let i = r; i < r + size && uniform; i++) @@4
            for (let j = c; j < c + size; j++) @@4
                if (grid[i][j] !== first) { uniform = false; break; } @@4
        if (uniform) @@4
            return new Node(first === 1, true, null, null, null, null);   // uniform square: a leaf @@5
        const h = size / 2; @@6
        return new Node(true, false, build(r, c, h), build(r, c + h, h), @@7
                        build(r + h, c, h), build(r + h, c + h, h)); @@8
    };
    return build(0, 0, grid.length); @@9
}`,
    rust: `// LeetCode has no Rust version of this problem. This uses a quad-tree node type.
pub struct Node {
    pub val: bool,
    pub is_leaf: bool,
    pub kids: Option<[Box<Node>; 4]>,      // top-left, top-right, bottom-left, bottom-right
}

impl Solution {
    fn build(grid: &[Vec<i32>], r: usize, c: usize, size: usize) -> Box<Node> { @@2
        let first = grid[r][c]; @@3
        if (r..r + size).all(|i| grid[i][c..c + size].iter().all(|&x| x == first)) { @@4
            return Box::new(Node { val: first == 1, is_leaf: true, kids: None });   // uniform square: a leaf @@5
        }
        let h = size / 2; @@6
        let kids = [Self::build(grid, r, c, h), Self::build(grid, r, c + h, h), @@7
                    Self::build(grid, r + h, c, h), Self::build(grid, r + h, c + h, h)]; @@8
        Box::new(Node { val: true, is_leaf: false, kids: Some(kids) }) @@7
    }

    pub fn construct(grid: Vec<Vec<i32>>) -> Box<Node> { @@1
        Self::build(&grid, 0, 0, grid.len()) @@9
    }
}`,
    notes: {
      cpp: 'LeetCode\'s `Node` has two constructors: (val, isLeaf) for leaves and a six-argument one for internal nodes.',
      java: 'The `uniform` flag in the loop condition breaks out of both loops early.',
      js: 'LeetCode\'s JS node constructor takes all six fields, so pass nulls for a leaf\'s children.',
      rust: 'A quad tree owns its children outright, so `Box` is enough. No `Rc` is needed. `all` over row slices checks uniformity.',
    },
  },
}
