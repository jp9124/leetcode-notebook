import type { ImplTable } from '../lang'

const RUST_BOX = 'LeetCode\'s Rust `ListNode` is `Option<Box<ListNode>>`: each node has exactly one owner. '

export const LINKED_LIST: ImplTable = {
  'reverse-linked-list': {
    cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode *prev = nullptr, *curr = head; @@2
        while (curr) { @@3
            ListNode* nxt = curr->next; @@4
            curr->next = prev; @@5
            prev = curr; @@6
            curr = nxt; @@7
        }
        return prev; @@8
    }
};`,
    java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head; @@2
        while (curr != null) { @@3
            ListNode nxt = curr.next; @@4
            curr.next = prev; @@5
            prev = curr; @@6
            curr = nxt; @@7
        }
        return prev; @@8
    }
}`,
    js: `function reverseList(head) {
    let prev = null, curr = head; @@2
    while (curr) { @@3
        const nxt = curr.next; @@4
        curr.next = prev; @@5
        prev = curr; @@6
        curr = nxt; @@7
    }
    return prev; @@8
}`,
    rust: `impl Solution {
    pub fn reverse_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let (mut prev, mut curr) = (None, head); @@2
        while let Some(mut node) = curr { @@3
            curr = node.next.take();            // detach the rest @@4,7
            node.next = prev; @@5
            prev = Some(node); @@6
        }
        prev @@8
    }
}`,
    notes: { rust: RUST_BOX + '`node.next.take()` moves the rest of the list out and leaves `None` behind, so ownership is passed along and never duplicated.' },
  },
  'merge-two-sorted-lists': {
    cpp: `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
        ListNode dummy, *tail = &dummy; @@2
        while (l1 && l2) { @@3
            if (l1->val <= l2->val) { @@4
                tail->next = l1; l1 = l1->next; @@5
            } else {
                tail->next = l2; l2 = l2->next; @@7
            }
            tail = tail->next; @@8
        }
        tail->next = l1 ? l1 : l2; @@9
        return dummy.next; @@10
    }
};`,
    java: `class Solution {
    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(), tail = dummy; @@2
        while (l1 != null && l2 != null) { @@3
            if (l1.val <= l2.val) { @@4
                tail.next = l1; l1 = l1.next; @@5
            } else {
                tail.next = l2; l2 = l2.next; @@7
            }
            tail = tail.next; @@8
        }
        tail.next = l1 != null ? l1 : l2; @@9
        return dummy.next; @@10
    }
}`,
    js: `function mergeTwoLists(l1, l2) {
    const dummy = new ListNode(); let tail = dummy; @@2
    while (l1 && l2) { @@3
        if (l1.val <= l2.val) { @@4
            tail.next = l1; l1 = l1.next; @@5
        } else {
            tail.next = l2; l2 = l2.next; @@7
        }
        tail = tail.next; @@8
    }
    tail.next = l1 ?? l2; @@9
    return dummy.next; @@10
}`,
    rust: `impl Solution {
    pub fn merge_two_lists(mut l1: Option<Box<ListNode>>, mut l2: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut dummy = Box::new(ListNode::new(0)); @@2
        let mut tail = &mut dummy; @@2
        while let (Some(a), Some(b)) = (&l1, &l2) { @@3
            let src = if a.val <= b.val { &mut l1 } else { &mut l2 }; @@4,5,7
            let mut node = src.take().unwrap(); @@5,7
            *src = node.next.take(); @@5,7
            tail.next = Some(node); @@5,7
            tail = tail.next.as_mut().unwrap(); @@8
        }
        tail.next = l1.or(l2); @@9
        dummy.next @@10
    }
}`,
    notes: {
      cpp: 'The dummy node lives on the stack (`ListNode dummy`), so nothing leaks, and `&dummy` gives you a pointer to it.',
      js: '`l1 ?? l2` picks the leftover list. `??` only skips `null` and `undefined`, never a real node.',
      rust: RUST_BOX + '`tail` is a `&mut Box<ListNode>` that moves forward each step. `src.take()` unhooks the smaller head, and `Option::or` attaches whatever is left.',
    },
  },
  'linked-list-cycle': {
    cpp: `class Solution {
public:
    bool hasCycle(ListNode *head) {
        ListNode *slow = head, *fast = head; @@2
        while (fast && fast->next) { @@3
            slow = slow->next; @@4
            fast = fast->next->next; @@5
            if (slow == fast) @@6
                return true; @@7
        }
        return false; @@8
    }
};`,
    java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head; @@2
        while (fast != null && fast.next != null) { @@3
            slow = slow.next; @@4
            fast = fast.next.next; @@5
            if (slow == fast)                   // reference equality, like Python's "is" @@6
                return true; @@7
        }
        return false; @@8
    }
}`,
    js: `function hasCycle(head) {
    let slow = head, fast = head; @@2
    while (fast && fast.next) { @@3
        slow = slow.next; @@4
        fast = fast.next.next; @@5
        if (slow === fast) @@6
            return true; @@7
    }
    return false; @@8
}`,
    rust: `use std::cell::RefCell;
use std::rc::Rc;

// LeetCode has no Rust version: a cycle needs shared ownership, so nodes are Rc<RefCell<..>>.
pub struct Node { pub val: i32, pub next: Option<Rc<RefCell<Node>>> }
type Link = Option<Rc<RefCell<Node>>>;

fn step(l: &Link) -> Link {
    l.as_ref().and_then(|n| n.borrow().next.clone())
}

pub fn has_cycle(head: Link) -> bool {
    let (mut slow, mut fast) = (head.clone(), head); @@2
    while fast.is_some() && step(&fast).is_some() { @@3
        slow = step(&slow); @@4
        fast = step(&step(&fast)); @@5
        if let (Some(a), Some(b)) = (&slow, &fast) { @@6
            if Rc::ptr_eq(a, b) { return true; } @@6,7
        }
    }
    false @@8
}`,
    notes: {
      java: '`==` on objects compares identity, which is what you want here. `.equals` would compare values.',
      rust: 'With `Box` a node has one owner, so a list that loops back on itself can\'t be built. That is why LeetCode doesn\'t offer this problem in Rust. `Rc<RefCell<Node>>` allows shared links, and `Rc::ptr_eq` is the identity test.',
    },
  },
  'remove-nth-node-from-end-of-list': {
    cpp: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head); @@2
        ListNode *fast = &dummy, *slow = &dummy; @@3
        for (int i = 0; i <= n; i++) @@4
            fast = fast->next; @@5
        while (fast) { @@6
            fast = fast->next; slow = slow->next; @@7
        }
        ListNode* gone = slow->next; @@8
        slow->next = gone->next; @@8
        delete gone;                            // C++: free what you unlink @@8
        return dummy.next; @@9
    }
};`,
    java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head); @@2
        ListNode fast = dummy, slow = dummy; @@3
        for (int i = 0; i <= n; i++) @@4
            fast = fast.next; @@5
        while (fast != null) { @@6
            fast = fast.next; slow = slow.next; @@7
        }
        slow.next = slow.next.next; @@8
        return dummy.next; @@9
    }
}`,
    js: `function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0, head); @@2
    let fast = dummy, slow = dummy; @@3
    for (let i = 0; i <= n; i++) @@4
        fast = fast.next; @@5
    while (fast) { @@6
        fast = fast.next; slow = slow.next; @@7
    }
    slow.next = slow.next.next; @@8
    return dummy.next; @@9
}`,
    rust: `impl Solution {
    pub fn remove_nth_from_end(head: Option<Box<ListNode>>, n: i32) -> Option<Box<ListNode>> {
        let mut dummy = Box::new(ListNode { val: 0, next: head }); @@2
        // Two cursors into one Box list would alias, so measure the length with a @@3
        // read-only pass, then walk a single &mut cursor len - n steps. @@3
        let (mut len, mut fast) = (0, dummy.next.as_ref()); @@3,4
        while let Some(node) = fast { @@5,6
            len += 1; @@7
            fast = node.next.as_ref(); @@7
        }
        let mut slow = &mut dummy;
        for _ in 0..len - n { @@7
            slow = slow.next.as_mut().unwrap(); @@7
        }
        let removed = slow.next.take(); @@8
        slow.next = removed.and_then(|node| node.next); @@8
        dummy.next @@9
    }
}`,
    notes: {
      cpp: '`ListNode dummy(0, head)` lives on the stack. LeetCode doesn\'t make you `delete` the removed node, but in real C++ code you would.',
      rust: RUST_BOX + 'A "fast" and a "slow" pointer into the same list can\'t coexist when one of them must be `&mut`, so the gap trick becomes "count, then walk len − n". It is still O(n).',
    },
  },
  'reorder-list': {
    cpp: `class Solution {
public:
    void reorderList(ListNode* head) {
        ListNode *slow = head, *fast = head->next; @@2
        while (fast && fast->next) { @@3
            slow = slow->next; fast = fast->next->next; @@4
        }
        ListNode* second = slow->next; @@5
        slow->next = nullptr; @@6
        ListNode* prev = nullptr; @@7
        while (second) { @@8
            ListNode* nxt = second->next; @@9
            second->next = prev; prev = second; second = nxt; @@9
        }
        ListNode* first = head; @@10
        second = prev; @@10
        while (second) { @@11
            ListNode *tmp1 = first->next, *tmp2 = second->next; @@12
            first->next = second; @@13
            second->next = tmp1; @@14
            first = tmp1; second = tmp2; @@15
        }
    }
};`,
    java: `class Solution {
    public void reorderList(ListNode head) {
        ListNode slow = head, fast = head.next; @@2
        while (fast != null && fast.next != null) { @@3
            slow = slow.next; fast = fast.next.next; @@4
        }
        ListNode second = slow.next; @@5
        slow.next = null; @@6
        ListNode prev = null; @@7
        while (second != null) { @@8
            ListNode nxt = second.next; @@9
            second.next = prev; prev = second; second = nxt; @@9
        }
        ListNode first = head; @@10
        second = prev; @@10
        while (second != null) { @@11
            ListNode tmp1 = first.next, tmp2 = second.next; @@12
            first.next = second; @@13
            second.next = tmp1; @@14
            first = tmp1; second = tmp2; @@15
        }
    }
}`,
    js: `function reorderList(head) {
    let slow = head, fast = head.next; @@2
    while (fast && fast.next) { @@3
        slow = slow.next; fast = fast.next.next; @@4
    }
    let second = slow.next; @@5
    slow.next = null; @@6
    let prev = null; @@7
    while (second) { @@8
        [second.next, prev, second] = [prev, second, second.next]; @@9
    }
    let first = head; @@10
    second = prev; @@10
    while (second) { @@11
        const tmp1 = first.next, tmp2 = second.next; @@12
        first.next = second; @@13
        second.next = tmp1; @@14
        first = tmp1; second = tmp2; @@15
    }
}`,
    rust: `impl Solution {
    pub fn reorder_list(head: &mut Option<Box<ListNode>>) {
        // Rust can't run slow/fast cursors over a Box list, so count the nodes instead. @@2,3,4
        let (mut n, mut p) = (0, head.as_ref()); @@2
        while let Some(node) = p { n += 1; p = node.next.as_ref(); } @@3,4
        if n < 3 { return; }
        let mut mid = head.as_mut().unwrap();       // same node slow stops at: index (n-1)/2 @@4
        for _ in 0..(n - 1) / 2 { mid = mid.next.as_mut().unwrap(); } @@4
        let mut second = mid.next.take();           // cut after the middle @@5,6
        let mut prev = None; @@7
        while let Some(mut node) = second { @@8
            second = node.next.take(); node.next = prev; prev = Some(node); @@9
        }
        let (mut first, mut second) = (head.as_mut().unwrap(), prev); @@10
        while let Some(mut s) = second { @@11
            second = s.next.take();                 // tmp2 @@12
            s.next = first.next.take();             // second.next = tmp1 @@12,14
            first.next = Some(s);                   // first.next = second @@13
            let cur = first; @@15
            match cur.next.as_mut().unwrap().next.as_mut() { @@15
                Some(next) => first = next,         // first = tmp1 @@15
                None => break, @@15
            }
        }
    }
}`,
    notes: {
      js: 'Destructuring assignment does the three-way swap in one line, just like Python\'s tuple assignment.',
      rust: RUST_BOX + 'The middle is found by counting instead of with slow/fast cursors. Every relink is a `take()` of one `Option` followed by putting it back somewhere else.',
    },
  },
  'merge-k-sorted-lists': {
    cpp: `class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };   // min-heap by val
        priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> heap(cmp); @@4,5
        for (ListNode* l : lists) if (l) heap.push(l); @@4,5
        ListNode dummy, *tail = &dummy; @@6
        while (!heap.empty()) { @@7
            ListNode* node = heap.top(); heap.pop(); @@8
            tail->next = node; @@9
            tail = node; @@10
            if (node->next) @@11
                heap.push(node->next); @@12
        }
        return dummy.next; @@13
    }
};`,
    java: `class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val)); @@4,5
        for (ListNode l : lists) if (l != null) heap.offer(l); @@4,5
        ListNode dummy = new ListNode(), tail = dummy; @@6
        while (!heap.isEmpty()) { @@7
            ListNode node = heap.poll(); @@8
            tail.next = node; @@9
            tail = node; @@10
            if (node.next != null) @@11
                heap.offer(node.next); @@12
        }
        return dummy.next; @@13
    }
}`,
    js: `// JS has no built-in heap; a small binary min-heap keyed by a compare function.
class Heap {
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

function mergeKLists(lists) {
    const heap = new Heap((a, b) => a.val < b.val); @@4,5
    for (const l of lists) if (l) heap.push(l); @@4,5
    const dummy = new ListNode(); let tail = dummy; @@6
    while (heap.size) { @@7
        const node = heap.pop(); @@8
        tail.next = node; @@9
        tail = node; @@10
        if (node.next) @@11
            heap.push(node.next); @@12
    }
    return dummy.next; @@13
}`,
    rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn merge_k_lists(mut lists: Vec<Option<Box<ListNode>>>) -> Option<Box<ListNode>> {
        // the heap holds (value, list index); the nodes themselves stay owned by \`lists\` @@4,5
        let mut heap = BinaryHeap::new(); @@4,5
        for (i, l) in lists.iter().enumerate() { @@4,5
            if let Some(node) = l { heap.push(Reverse((node.val, i))); } @@4,5
        }
        let mut dummy = Box::new(ListNode::new(0)); @@6
        let mut tail = &mut dummy; @@6
        while let Some(Reverse((_, i))) = heap.pop() { @@7,8
            let mut node = lists[i].take().unwrap(); @@8
            lists[i] = node.next.take(); @@11
            if let Some(next) = &lists[i] { heap.push(Reverse((next.val, i))); } @@11,12
            tail.next = Some(node); @@9
            tail = tail.next.as_mut().unwrap(); @@10
        }
        dummy.next @@13
    }
}`,
    notes: {
      cpp: '`priority_queue` is a max-heap by default. A comparator that returns `a->val > b->val` turns it into a min-heap. Pointers can be compared through a lambda, so no tie-breaking index is needed, unlike Python\'s tuples.',
      java: '`PriorityQueue` is a min-heap. Give it a comparator for objects. `Integer.compare` avoids the overflow that `a.val - b.val` can hit.',
      js: 'JavaScript has no heap in its standard library. LeetCode\'s runtime ships `@datastructures-js/priority-queue`, but its API differs between versions, so this solution includes a 25-line binary heap you can reuse.',
      rust: '`BinaryHeap` is a max-heap, and wrapping entries in `std::cmp::Reverse` flips it. `Box<ListNode>` can\'t sit in the heap and also be linked, so the heap stores `(val, list index)`.',
    },
  },
  'add-two-numbers': {
    cpp: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode dummy, *tail = &dummy; @@2
        int carry = 0; @@3
        while (l1 || l2 || carry) { @@4
            int total = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0); @@5
            carry = total / 10; @@6
            tail->next = new ListNode(total % 10); @@7
            tail = tail->next; @@8
            l1 = l1 ? l1->next : nullptr; @@9
            l2 = l2 ? l2->next : nullptr; @@10
        }
        return dummy.next; @@11
    }
};`,
    java: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(), tail = dummy; @@2
        int carry = 0; @@3
        while (l1 != null || l2 != null || carry != 0) { @@4
            int total = carry + (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0); @@5
            carry = total / 10; @@6
            tail.next = new ListNode(total % 10); @@7
            tail = tail.next; @@8
            l1 = l1 != null ? l1.next : null; @@9
            l2 = l2 != null ? l2.next : null; @@10
        }
        return dummy.next; @@11
    }
}`,
    js: `function addTwoNumbers(l1, l2) {
    const dummy = new ListNode(); let tail = dummy; @@2
    let carry = 0; @@3
    while (l1 || l2 || carry) { @@4
        const total = carry + (l1?.val ?? 0) + (l2?.val ?? 0); @@5
        carry = Math.floor(total / 10); @@6
        tail.next = new ListNode(total % 10); @@7
        tail = tail.next; @@8
        l1 = l1?.next ?? null; @@9
        l2 = l2?.next ?? null; @@10
    }
    return dummy.next; @@11
}`,
    rust: `impl Solution {
    pub fn add_two_numbers(mut l1: Option<Box<ListNode>>, mut l2: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut dummy = Box::new(ListNode::new(0)); @@2
        let mut tail = &mut dummy; @@2
        let mut carry = 0; @@3
        while l1.is_some() || l2.is_some() || carry != 0 { @@4
            let mut total = carry; @@5
            if let Some(n) = l1 { total += n.val; l1 = n.next; } @@5,9
            if let Some(n) = l2 { total += n.val; l2 = n.next; } @@5,10
            carry = total / 10; @@6
            tail.next = Some(Box::new(ListNode::new(total % 10))); @@7
            tail = tail.next.as_mut().unwrap(); @@8
        }
        dummy.next @@11
    }
}`,
    notes: {
      js: 'Optional chaining `l1?.val ?? 0` reads "the value if the node exists, otherwise 0", which mirrors Python\'s conditional expression.',
      rust: RUST_BOX + '`if let Some(n) = l1` consumes the node and moves `n.next` back into `l1`, so the inputs are used up as you go.',
    },
  },
  'find-the-duplicate-number': {
    cpp: `class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = 0, fast = 0; @@2
        do {                                    // phase 1: meet inside the cycle @@3
            slow = nums[slow]; @@4
            fast = nums[nums[fast]]; @@5
        } while (slow != fast); @@6,7
        int slow2 = 0; @@8
        while (slow != slow2) {                 // phase 2: walk to the cycle entrance @@9
            slow = nums[slow]; @@10
            slow2 = nums[slow2]; @@11
        }
        return slow; @@12
    }
};`,
    java: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0, fast = 0; @@2
        do {                                    // phase 1: meet inside the cycle @@3
            slow = nums[slow]; @@4
            fast = nums[nums[fast]]; @@5
        } while (slow != fast); @@6,7
        int slow2 = 0; @@8
        while (slow != slow2) {                 // phase 2: walk to the cycle entrance @@9
            slow = nums[slow]; @@10
            slow2 = nums[slow2]; @@11
        }
        return slow; @@12
    }
}`,
    js: `function findDuplicate(nums) {
    let slow = 0, fast = 0; @@2
    do {                                    // phase 1: meet inside the cycle @@3
        slow = nums[slow]; @@4
        fast = nums[nums[fast]]; @@5
    } while (slow !== fast); @@6,7
    let slow2 = 0; @@8
    while (slow !== slow2) {                // phase 2: walk to the cycle entrance @@9
        slow = nums[slow]; @@10
        slow2 = nums[slow2]; @@11
    }
    return slow; @@12
}`,
    rust: `impl Solution {
    pub fn find_duplicate(nums: Vec<i32>) -> i32 {
        let next = |i: usize| nums[i] as usize;
        let (mut slow, mut fast) = (0, 0); @@2
        loop {                                  // phase 1: meet inside the cycle @@3
            slow = next(slow); @@4
            fast = next(next(fast)); @@5
            if slow == fast { break; } @@6,7
        }
        let mut slow2 = 0; @@8
        while slow != slow2 {                   // phase 2: walk to the cycle entrance @@9
            slow = next(slow); @@10
            slow2 = next(slow2); @@11
        }
        slow as i32 @@12
    }
}`,
    notes: { cpp: '`do { } while` runs the body before checking, which matches Python\'s `while True: ... break`.' },
  },
  'copy-list-with-random-pointer': {
    cpp: `class Solution {
public:
    Node* copyRandomList(Node* head) {
        unordered_map<Node*, Node*> copies = {{nullptr, nullptr}};   // original -> copy @@2
        for (Node* node = head; node; node = node->next)   // pass 1: create every copy @@3,4,6
            copies[node] = new Node(node->val); @@5
        for (Node* node = head; node; node = node->next) { // pass 2: wire next and random @@7,8,11
            copies[node]->next = copies[node->next]; @@9
            copies[node]->random = copies[node->random]; @@10
        }
        return copies[head]; @@12
    }
};`,
    java: `class Solution {
    public Node copyRandomList(Node head) {
        Map<Node, Node> copies = new HashMap<>();   // original -> copy (HashMap allows a null key) @@2
        copies.put(null, null); @@2
        for (Node node = head; node != null; node = node.next)   // pass 1: create every copy @@3,4,6
            copies.put(node, new Node(node.val)); @@5
        for (Node node = head; node != null; node = node.next) { // pass 2: wire next and random @@7,8,11
            copies.get(node).next = copies.get(node.next); @@9
            copies.get(node).random = copies.get(node.random); @@10
        }
        return copies.get(head); @@12
    }
}`,
    js: `function copyRandomList(head) {
    const copies = new Map([[null, null]]);   // original -> copy (object keys by identity) @@2
    for (let node = head; node; node = node.next)   // pass 1: create every copy @@3,4,6
        copies.set(node, new Node(node.val)); @@5
    for (let node = head; node; node = node.next) { // pass 2: wire next and random @@7,8,11
        copies.get(node).next = copies.get(node.next); @@9
        copies.get(node).random = copies.get(node.random); @@10
    }
    return copies.get(head); @@12
}`,
    rust: `use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

// LeetCode has no Rust version (random pointers need shared ownership); this mirrors its Node.
pub struct Node { pub val: i32, pub next: Link, pub random: Link }
type Link = Option<Rc<RefCell<Node>>>;

pub fn copy_random_list(head: Link) -> Link {
    // key by pointer address: Rc::as_ptr gives each node a stable identity @@2
    let mut copies: HashMap<*const RefCell<Node>, Rc<RefCell<Node>>> = HashMap::new(); @@2
    let mut node = head.clone(); @@3
    while let Some(n) = node {                  // pass 1: create every copy @@4
        let copy = Node { val: n.borrow().val, next: None, random: None };
        copies.insert(Rc::as_ptr(&n), Rc::new(RefCell::new(copy))); @@5
        node = n.borrow().next.clone(); @@6
    }
    let copy_of = |l: &Link| l.as_ref().map(|n| copies[&Rc::as_ptr(n)].clone());
    let mut node = head.clone(); @@7
    while let Some(n) = node {                  // pass 2: wire next and random @@8
        let c = copy_of(&Some(n.clone())).unwrap();
        c.borrow_mut().next = copy_of(&n.borrow().next); @@9
        c.borrow_mut().random = copy_of(&n.borrow().random); @@10
        node = n.borrow().next.clone(); @@11
    }
    copy_of(&head) @@12
}`,
    notes: {
      cpp: 'Pointers make perfect hash keys, and seeding the map with `{nullptr, nullptr}` means a null `next` or `random` needs no special case.',
      java: '`HashMap` permits one `null` key, so the same `{null: null}` trick works. `Node` doesn\'t override `hashCode`, so lookups go by identity.',
      js: 'A `Map` can use objects, and even `null`, as keys, compared by identity. Plain objects would turn keys into strings.',
      rust: 'Shared random links need `Rc<RefCell<Node>>`. `Rc::as_ptr` turns a node into a raw address, which works as a hashable identity key without any `unsafe`.',
    },
  },
  'lru-cache': {
    cpp: `class LRUCache {
    int cap;
    list<pair<int, int>> order;                 // (key, value), least recent first
    unordered_map<int, list<pair<int, int>>::iterator> pos;
public:
    LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end())
            return -1; @@10
        order.splice(order.end(), order, it->second);   // O(1) move to the back @@11
        return it->second->second;
    }
    void put(int key, int value) {
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value; @@17
            order.splice(order.end(), order, it->second);
            return;
        }
        order.push_back({key, value}); @@17
        pos[key] = prev(order.end()); @@17
        if ((int)order.size() > cap) {
            pos.erase(order.front().first);       // evict least recent @@19
            order.pop_front(); @@19
        }
    }
};`,
    java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;

    public LRUCache(int capacity) {
        super(capacity, 0.75f, true);           // accessOrder = true: get() moves to the end
        this.cap = capacity;
    }

    public int get(int key) {
        return super.getOrDefault(key, -1);     // a hit counts as "recently used" @@10,11
    }

    public void put(int key, int value) {
        super.put(key, value); @@17
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
        return size() > cap;                    // evict least recent automatically @@19
    }
}`,
    js: `class LRUCache {
    constructor(capacity) {
        this.cap = capacity;
        this.d = new Map();                 // insertion order = least recent first
    }
    get(key) {
        if (!this.d.has(key))
            return -1; @@10
        const v = this.d.get(key);
        this.d.delete(key);                 // re-insert to move it to the end @@11
        this.d.set(key, v); @@11
        return v;
    }
    put(key, value) {
        this.d.delete(key);
        this.d.set(key, value); @@17
        if (this.d.size > this.cap)
            this.d.delete(this.d.keys().next().value);   // evict least recent @@19
    }
}`,
    rust: `use std::collections::{BTreeMap, HashMap};

// std has no linked hash map, so a BTreeMap ordered by "last used" tick stands in: O(log n).
struct LRUCache {
    cap: usize,
    tick: u64,
    vals: HashMap<i32, (i32, u64)>,             // key -> (value, last-used tick)
    order: BTreeMap<u64, i32>,                  // tick -> key, least recent first
}

impl LRUCache {
    fn new(capacity: i32) -> Self {
        LRUCache { cap: capacity as usize, tick: 0, vals: HashMap::new(), order: BTreeMap::new() }
    }

    fn touch(&mut self, key: i32, value: i32) {
        if let Some(&(_, t)) = self.vals.get(&key) { self.order.remove(&t); }
        self.tick += 1;
        self.vals.insert(key, (value, self.tick));
        self.order.insert(self.tick, key);
    }

    fn get(&mut self, key: i32) -> i32 {
        match self.vals.get(&key) {
            None => -1, @@10
            Some(&(v, _)) => { self.touch(key, v); v } @@11
        }
    }

    fn put(&mut self, key: i32, value: i32) {
        self.touch(key, value); @@17
        if self.vals.len() > self.cap {
            if let Some((_, old)) = self.order.pop_first() {   // evict least recent @@19
                self.vals.remove(&old); @@19
            }
        }
    }
}`,
    notes: {
      cpp: 'The classic pairing is a `std::list` (a doubly linked list) plus a hash map from key to list iterator. `list::splice` moves a node to the back in O(1) without invalidating iterators.',
      java: '`LinkedHashMap` is an LRU cache once you pass `accessOrder = true` and override `removeEldestEntry`. It\'s the standard Java answer, and interviewers may then ask you to build it by hand.',
      js: 'A `Map` remembers insertion order. Deleting and re-setting a key moves it to the end, and `keys().next().value` is the oldest key. That is enough for an O(1) LRU.',
      rust: 'The standard library has no ordered hash map. A `BTreeMap` from tick to key keeps keys in recency order, at O(log n). For true O(1), build an index-based doubly linked list, or use the `lru` crate outside LeetCode.',
    },
  },
  'reverse-nodes-in-k-group': {
    cpp: `class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        ListNode dummy(0, head); @@2
        ListNode* group_prev = &dummy; @@3
        while (true) { @@4
            ListNode* kth = group_prev; @@5
            for (int i = 0; i < k; i++) {       // find the k-th node of this group @@6
                kth = kth->next; @@7
                if (!kth) @@8
                    return dummy.next;          // fewer than k left: done @@9
            }
            ListNode* group_next = kth->next; @@10
            ListNode *prev = group_next, *curr = group_prev->next; @@11
            while (curr != group_next) {        // reverse the group in place @@12
                ListNode* nxt = curr->next; @@13
                curr->next = prev; prev = curr; curr = nxt; @@13
            }
            ListNode* first = group_prev->next; // old first is now the group's last @@14
            group_prev->next = kth; @@15
            group_prev = first; @@16
        }
    }
};`,
    java: `class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0, head); @@2
        ListNode groupPrev = dummy; @@3
        while (true) { @@4
            ListNode kth = groupPrev; @@5
            for (int i = 0; i < k; i++) {       // find the k-th node of this group @@6
                kth = kth.next; @@7
                if (kth == null) @@8
                    return dummy.next;          // fewer than k left: done @@9
            }
            ListNode groupNext = kth.next; @@10
            ListNode prev = groupNext, curr = groupPrev.next; @@11
            while (curr != groupNext) {         // reverse the group in place @@12
                ListNode nxt = curr.next; @@13
                curr.next = prev; prev = curr; curr = nxt; @@13
            }
            ListNode first = groupPrev.next;    // old first is now the group's last @@14
            groupPrev.next = kth; @@15
            groupPrev = first; @@16
        }
    }
}`,
    js: `function reverseKGroup(head, k) {
    const dummy = new ListNode(0, head); @@2
    let groupPrev = dummy; @@3
    while (true) { @@4
        let kth = groupPrev; @@5
        for (let i = 0; i < k; i++) {       // find the k-th node of this group @@6
            kth = kth.next; @@7
            if (!kth) @@8
                return dummy.next;          // fewer than k left: done @@9
        }
        const groupNext = kth.next; @@10
        let prev = groupNext, curr = groupPrev.next; @@11
        while (curr !== groupNext) {        // reverse the group in place @@12
            [curr.next, prev, curr] = [prev, curr, curr.next]; @@13
        }
        const first = groupPrev.next;       // old first is now the group's last @@14
        groupPrev.next = kth; @@15
        groupPrev = first; @@16
    }
}`,
    rust: `impl Solution {
    // Recursive in Rust: the Box list can't keep a "group_prev" pointer while editing ahead of it. @@3
    pub fn reverse_k_group(head: Option<Box<ListNode>>, k: i32) -> Option<Box<ListNode>> {
        let mut probe = head.as_ref(); @@5
        for _ in 0..k {                          // are there k nodes left? @@6
            match probe { @@7,8
                None => return head,             // fewer than k left: done @@9
                Some(node) => probe = node.next.as_ref(), @@7
            }
        }
        let (mut prev, mut curr) = (None, head); @@11
        for _ in 0..k {                          // reverse this group @@12
            let mut node = curr.unwrap(); @@13
            curr = node.next.take(); @@13
            node.next = prev; @@13
            prev = Some(node); @@13
        }
        // prev is the reversed group; its last node (the old first) links to the rest @@14
        let mut tail = prev.as_mut().unwrap(); @@14
        while tail.next.is_some() { tail = tail.next.as_mut().unwrap(); } @@14
        tail.next = Self::reverse_k_group(curr, k); @@15,16
        prev @@15,16
    }
}`,
    notes: {
      js: 'The three-way destructuring swap reverses one link per step, as in the Python.',
      rust: RUST_BOX + 'The iterative version needs a pointer behind the group while the code edits ahead of it, which the borrow checker rejects. So this reverses k nodes and then recursively attaches the reversed remainder. It is O(n) time with O(n/k) stack.',
    },
  },
}
