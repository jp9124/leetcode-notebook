import type { ImplTable } from '../lang'

/** Top Interview 150 / Grind 75: Linked List. */
export const TI150_D: ImplTable = {
  'reverse-linked-list-ii': {
    cpp: `class Solution {
public:
    ListNode* reverseBetween(ListNode* head, int left, int right) { @@1
        ListNode dummy(0, head); @@2
        ListNode* prev = &dummy; @@3
        for (int i = 0; i < left - 1; i++)     // walk to the node before the sublist @@4
            prev = prev->next; @@5
        ListNode* cur = prev->next; @@6
        for (int i = 0; i < right - left; i++) {   // move cur.next to the front, one at a time @@7
            ListNode* nxt = cur->next; @@8
            cur->next = nxt->next; @@9
            nxt->next = prev->next; @@10
            prev->next = nxt; @@11
        }
        return dummy.next; @@12
    }
};`,
    java: `class Solution {
    public ListNode reverseBetween(ListNode head, int left, int right) { @@1
        ListNode dummy = new ListNode(0, head); @@2
        ListNode prev = dummy; @@3
        for (int i = 0; i < left - 1; i++)     // walk to the node before the sublist @@4
            prev = prev.next; @@5
        ListNode cur = prev.next; @@6
        for (int i = 0; i < right - left; i++) {   // move cur.next to the front, one at a time @@7
            ListNode nxt = cur.next; @@8
            cur.next = nxt.next; @@9
            nxt.next = prev.next; @@10
            prev.next = nxt; @@11
        }
        return dummy.next; @@12
    }
}`,
    js: `function reverseBetween(head, left, right) { @@1
    const dummy = new ListNode(0, head); @@2
    let prev = dummy; @@3
    for (let i = 0; i < left - 1; i++)     // walk to the node before the sublist @@4
        prev = prev.next; @@5
    const cur = prev.next; @@6
    for (let i = 0; i < right - left; i++) {   // move cur.next to the front, one at a time @@7
        const nxt = cur.next; @@8
        cur.next = nxt.next; @@9
        nxt.next = prev.next; @@10
        prev.next = nxt; @@11
    }
    return dummy.next; @@12
}`,
    rust: `impl Solution {
    pub fn reverse_between(head: Option<Box<ListNode>>, left: i32, right: i32) -> Option<Box<ListNode>> { @@1
        let mut dummy = Box::new(ListNode { val: 0, next: head }); @@2
        let mut prev = &mut dummy; @@3
        for _ in 0..left - 1 {                 // walk to the node before the sublist @@4
            prev = prev.next.as_mut().unwrap(); @@5
        }
        // Detach the sublist, reverse it by popping nodes onto rev, then reattach.
        let mut cur = prev.next.take(); @@6
        let mut rev: Option<Box<ListNode>> = None;
        for _ in 0..=right - left { @@7
            let mut node = cur.unwrap(); @@8
            cur = node.next.take(); @@9
            node.next = rev; @@10
            rev = Some(node); @@11
        }
        prev.next = rev; @@11
        let mut tail = prev;
        for _ in 0..=right - left { tail = tail.next.as_mut().unwrap(); }
        tail.next = cur;
        dummy.next @@12
    }
}`,
    notes: {
      cpp: 'A stack-allocated `dummy` node (with `&dummy` as the start) avoids a `new` and a leak.',
      java: 'The dummy node makes left = 1 the same case as any other.',
      js: 'Pointer surgery reads exactly like the Python: four assignments per move.',
      rust: 'Head insertion needs two mutable references into the list at once, which the borrow checker rejects. Instead, detach the sublist, reverse it by moving owned nodes, and reattach it.',
    },
  },
  'remove-duplicates-from-sorted-list-ii': {
    cpp: `class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) { @@1
        ListNode dummy(0, head); @@2
        ListNode* prev = &dummy;               // last node known to be unique @@3
        while (head) { @@4
            if (head->next && head->val == head->next->val) { @@5
                while (head->next && head->val == head->next->val) @@6
                    head = head->next;         // skip the whole run @@7
                prev->next = head->next; @@8
            } else { @@9
                prev = prev->next; @@10
            }
            head = head->next; @@11
        }
        return dummy.next; @@12
    }
};`,
    java: `class Solution {
    public ListNode deleteDuplicates(ListNode head) { @@1
        ListNode dummy = new ListNode(0, head); @@2
        ListNode prev = dummy;                 // last node known to be unique @@3
        while (head != null) { @@4
            if (head.next != null && head.val == head.next.val) { @@5
                while (head.next != null && head.val == head.next.val) @@6
                    head = head.next;          // skip the whole run @@7
                prev.next = head.next; @@8
            } else { @@9
                prev = prev.next; @@10
            }
            head = head.next; @@11
        }
        return dummy.next; @@12
    }
}`,
    js: `function deleteDuplicates(head) { @@1
    const dummy = new ListNode(0, head); @@2
    let prev = dummy;                      // last node known to be unique @@3
    while (head) { @@4
        if (head.next && head.val === head.next.val) { @@5
            while (head.next && head.val === head.next.val) @@6
                head = head.next;          // skip the whole run @@7
            prev.next = head.next; @@8
        } else { @@9
            prev = prev.next; @@10
        }
        head = head.next; @@11
    }
    return dummy.next; @@12
}`,
    rust: `impl Solution {
    pub fn delete_duplicates(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> { @@1
        let mut dummy = Box::new(ListNode::new(0)); @@2
        let mut tail = &mut dummy;             // last node known to be unique @@3
        let mut cur = head; @@4
        while let Some(mut node) = cur { @@4
            cur = node.next.take(); @@11
            if cur.as_ref().map_or(false, |n| n.val == node.val) { @@5
                while cur.as_ref().map_or(false, |n| n.val == node.val) { @@6
                    cur = cur.unwrap().next;   // skip the whole run @@7,8
                }
            } else { @@9
                tail.next = Some(node); @@10
                tail = tail.next.as_mut().unwrap(); @@10
            }
        }
        dummy.next @@12
    }
}`,
    notes: {
      cpp: 'The skipped nodes are just unlinked here. In production code you would `delete` them.',
      java: 'The garbage collector reclaims the unlinked nodes.',
      js: 'Same as the Python. Unlinked nodes become garbage.',
      rust: 'Rebuild the list by moving owned nodes: unique ones are appended to the tail, and runs are dropped as `cur` moves past them.',
    },
  },
  'rotate-list': {
    cpp: `class Solution {
public:
    ListNode* rotateRight(ListNode* head, int k) { @@1
        if (!head) @@2
            return head; @@3
        int n = 1; ListNode* tail = head; @@4
        while (tail->next) {                   // find the length and the tail @@5
            tail = tail->next; @@6
            n++; @@7
        }
        k %= n; @@8
        if (k == 0) @@9
            return head; @@10
        ListNode* newTail = head; @@11
        for (int i = 0; i < n - k - 1; i++) @@12
            newTail = newTail->next; @@13
        ListNode* newHead = newTail->next; @@14
        newTail->next = nullptr;               // cut, then glue the old tail to the old head @@15
        tail->next = head; @@16
        return newHead; @@17
    }
};`,
    java: `class Solution {
    public ListNode rotateRight(ListNode head, int k) { @@1
        if (head == null) @@2
            return head; @@3
        int n = 1; ListNode tail = head; @@4
        while (tail.next != null) {            // find the length and the tail @@5
            tail = tail.next; @@6
            n++; @@7
        }
        k %= n; @@8
        if (k == 0) @@9
            return head; @@10
        ListNode newTail = head; @@11
        for (int i = 0; i < n - k - 1; i++) @@12
            newTail = newTail.next; @@13
        ListNode newHead = newTail.next; @@14
        newTail.next = null;                   // cut, then glue the old tail to the old head @@15
        tail.next = head; @@16
        return newHead; @@17
    }
}`,
    js: `function rotateRight(head, k) { @@1
    if (!head) @@2
        return head; @@3
    let n = 1, tail = head; @@4
    while (tail.next) {                    // find the length and the tail @@5
        tail = tail.next; @@6
        n++; @@7
    }
    k %= n; @@8
    if (k === 0) @@9
        return head; @@10
    let newTail = head; @@11
    for (let i = 0; i < n - k - 1; i++) @@12
        newTail = newTail.next; @@13
    const newHead = newTail.next; @@14
    newTail.next = null;                   // cut, then glue the old tail to the old head @@15
    tail.next = head; @@16
    return newHead; @@17
}`,
    rust: `impl Solution {
    pub fn rotate_right(mut head: Option<Box<ListNode>>, k: i32) -> Option<Box<ListNode>> { @@1
        if head.is_none() { @@2
            return head; @@3
        }
        let mut n = 0; @@4
        let mut p = head.as_ref(); @@4
        while let Some(node) = p {             // find the length @@5
            n += 1; @@7
            p = node.next.as_ref(); @@6
        }
        let k = k as usize % n; @@8
        if k == 0 { @@9
            return head; @@10
        }
        let mut new_tail = head.as_mut().unwrap(); @@11
        for _ in 0..n - k - 1 { @@12
            new_tail = new_tail.next.as_mut().unwrap(); @@13
        }
        let mut new_head = new_tail.next.take(); // cut @@14,15
        let mut t = new_head.as_mut().unwrap();
        while t.next.is_some() { t = t.next.as_mut().unwrap(); }
        t.next = head;                         // glue the old tail to the old head @@16
        new_head @@17
    }
}`,
    notes: {
      cpp: 'Only two pointers change: the new tail\'s `next` and the old tail\'s `next`.',
      java: 'The length walk also finds the tail, so the list is traversed at most twice.',
      js: 'Same pointer moves as the Python.',
      rust: 'The old tail can\'t be held as `&mut` while cutting earlier in the list, so walk the detached part to its end afterwards.',
    },
  },
  'partition-list': {
    cpp: `class Solution {
public:
    ListNode* partition(ListNode* head, int x) { @@1
        ListNode small, big; @@2,3
        ListNode *s = &small, *b = &big; @@2,3
        while (head) { @@4
            if (head->val < x) { @@5
                s->next = head; s = s->next; @@6
            } else { @@7
                b->next = head; b = b->next; @@8
            }
            head = head->next; @@9
        }
        b->next = nullptr;                     // the big list's tail may still point into small @@10
        s->next = big.next; @@11
        return small.next; @@12
    }
};`,
    java: `class Solution {
    public ListNode partition(ListNode head, int x) { @@1
        ListNode small = new ListNode(), s = small; @@2
        ListNode big = new ListNode(), b = big; @@3
        while (head != null) { @@4
            if (head.val < x) { @@5
                s.next = head; s = s.next; @@6
            } else { @@7
                b.next = head; b = b.next; @@8
            }
            head = head.next; @@9
        }
        b.next = null;                         // the big list's tail may still point into small @@10
        s.next = big.next; @@11
        return small.next; @@12
    }
}`,
    js: `function partition(head, x) { @@1
    const small = new ListNode(); let s = small; @@2
    const big = new ListNode(); let b = big; @@3
    while (head) { @@4
        if (head.val < x) { @@5
            s.next = head; s = s.next; @@6
        } else { @@7
            b.next = head; b = b.next; @@8
        }
        head = head.next; @@9
    }
    b.next = null;                         // the big list's tail may still point into small @@10
    s.next = big.next; @@11
    return small.next; @@12
}`,
    rust: `impl Solution {
    pub fn partition(mut head: Option<Box<ListNode>>, x: i32) -> Option<Box<ListNode>> { @@1
        let (mut small, mut big) = (Box::new(ListNode::new(0)), Box::new(ListNode::new(0))); @@2,3
        let (mut s, mut b) = (&mut small, &mut big); @@2,3
        while let Some(mut node) = head { @@4
            head = node.next.take();           // detaching each node also ends the big list cleanly @@9,10
            if node.val < x { @@5
                s.next = Some(node); s = s.next.as_mut().unwrap(); @@6
            } else { @@7
                b.next = Some(node); b = b.next.as_mut().unwrap(); @@8
            }
        }
        s.next = big.next; @@11
        small.next @@12
    }
}`,
    notes: {
      cpp: 'Two stack-allocated dummy nodes give the two lists fixed heads.',
      java: 'The no-argument `ListNode()` constructor makes a 0-valued dummy.',
      js: 'Same as the Python. `new ListNode()` defaults to val 0 and next null.',
      rust: 'Each node is detached with `take()` before being appended, so every appended node already ends in `None` and the cleanup step isn\'t needed.',
    },
  },
  'sort-list': {
    cpp: `class Solution {
public:
    ListNode* sortList(ListNode* head) { @@1
        if (!head || !head->next) @@2
            return head; @@3
        ListNode *slow = head, *fast = head->next; @@4
        while (fast && fast->next) {           // find the middle @@5
            slow = slow->next; fast = fast->next->next; @@6
        }
        ListNode* mid = slow->next; slow->next = nullptr;   // split into two halves @@7
        ListNode *left = sortList(head), *right = sortList(mid); @@8
        ListNode dummy; ListNode* tail = &dummy; @@9
        while (left && right) {                // merge the sorted halves @@10
            if (left->val <= right->val) { @@11
                tail->next = left; left = left->next; @@12
            } else { @@13
                tail->next = right; right = right->next; @@14
            }
            tail = tail->next; @@15
        }
        tail->next = left ? left : right; @@16
        return dummy.next; @@17
    }
};`,
    java: `class Solution {
    public ListNode sortList(ListNode head) { @@1
        if (head == null || head.next == null) @@2
            return head; @@3
        ListNode slow = head, fast = head.next; @@4
        while (fast != null && fast.next != null) {   // find the middle @@5
            slow = slow.next; fast = fast.next.next; @@6
        }
        ListNode mid = slow.next; slow.next = null;   // split into two halves @@7
        ListNode left = sortList(head), right = sortList(mid); @@8
        ListNode dummy = new ListNode(), tail = dummy; @@9
        while (left != null && right != null) {   // merge the sorted halves @@10
            if (left.val <= right.val) { @@11
                tail.next = left; left = left.next; @@12
            } else { @@13
                tail.next = right; right = right.next; @@14
            }
            tail = tail.next; @@15
        }
        tail.next = left != null ? left : right; @@16
        return dummy.next; @@17
    }
}`,
    js: `function sortList(head) { @@1
    if (!head || !head.next) @@2
        return head; @@3
    let slow = head, fast = head.next; @@4
    while (fast && fast.next) {            // find the middle @@5
        slow = slow.next; fast = fast.next.next; @@6
    }
    const mid = slow.next; slow.next = null;   // split into two halves @@7
    let left = sortList(head), right = sortList(mid); @@8
    const dummy = new ListNode(); let tail = dummy; @@9
    while (left && right) {                // merge the sorted halves @@10
        if (left.val <= right.val) { @@11
            tail.next = left; left = left.next; @@12
        } else { @@13
            tail.next = right; right = right.next; @@14
        }
        tail = tail.next; @@15
    }
    tail.next = left || right; @@16
    return dummy.next; @@17
}`,
    rust: `impl Solution {
    pub fn sort_list(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> { @@1
        let mut n = 0;
        let mut p = head.as_ref();
        while let Some(x) = p { n += 1; p = x.next.as_ref(); }
        if n < 2 { @@2
            return head; @@3
        }
        let mut cut = head.as_mut().unwrap();  // find the middle by counting @@4,5,6
        for _ in 0..(n - 1) / 2 { cut = cut.next.as_mut().unwrap(); }
        let mid = cut.next.take();             // split into two halves @@7
        let (mut left, mut right) = (Self::sort_list(head), Self::sort_list(mid)); @@8
        let mut dummy = Box::new(ListNode::new(0)); @@9
        let mut tail = &mut dummy; @@9
        while left.is_some() && right.is_some() {   // merge the sorted halves @@10
            let src = if left.as_ref().unwrap().val <= right.as_ref().unwrap().val { &mut left } else { &mut right }; @@11,13
            let mut node = src.take().unwrap(); @@12,14
            *src = node.next.take(); @@12,14
            tail.next = Some(node); @@12,14
            tail = tail.next.as_mut().unwrap(); @@15
        }
        tail.next = if left.is_some() { left } else { right }; @@16
        dummy.next @@17
    }
}`,
    notes: {
      cpp: '`std::list::sort` is a merge sort too. This is the hand-rolled version for singly linked lists.',
      java: 'Recursion depth is log₂ n, so even long lists won\'t overflow the stack.',
      js: '`left || right` attaches whichever half still has nodes.',
      rust: 'Owned `Box` nodes make fast/slow pointers awkward, so count the length and cut at (n − 1) / 2. Picking the source with `&mut left` or `&mut right` keeps the merge loop short.',
    },
  },
  'middle-of-the-linked-list': {
    cpp: `class Solution {
public:
    ListNode* middleNode(ListNode* head) { @@1
        ListNode *slow = head, *fast = head; @@2
        while (fast && fast->next) {           // fast moves twice as fast @@3
            slow = slow->next; @@4
            fast = fast->next->next; @@5
        }
        return slow; @@6
    }
};`,
    java: `class Solution {
    public ListNode middleNode(ListNode head) { @@1
        ListNode slow = head, fast = head; @@2
        while (fast != null && fast.next != null) {   // fast moves twice as fast @@3
            slow = slow.next; @@4
            fast = fast.next.next; @@5
        }
        return slow; @@6
    }
}`,
    js: `function middleNode(head) { @@1
    let slow = head, fast = head; @@2
    while (fast && fast.next) {            // fast moves twice as fast @@3
        slow = slow.next; @@4
        fast = fast.next.next; @@5
    }
    return slow; @@6
}`,
    rust: `impl Solution {
    pub fn middle_node(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> { @@1
        let (mut slow, mut fast) = (&head, &head); @@2
        while fast.is_some() && fast.as_ref().unwrap().next.is_some() {   // fast moves twice as fast @@3
            slow = &slow.as_ref().unwrap().next; @@4
            fast = &fast.as_ref().unwrap().next.as_ref().unwrap().next; @@5
        }
        slow.clone() @@6
    }
}`,
    notes: {
      cpp: 'The `fast && fast->next` check is what picks the second middle for even lengths.',
      java: 'Both pointers walk the same list. No node is modified.',
      js: 'The same two-pointer loop as the Python.',
      rust: 'Shared references (`&Option<Box<…>>`) can walk the list together. The answer clones the second half, since the input is owned.',
    },
  },
  'implement-queue-using-stacks': {
    cpp: `class MyQueue { @@1
    stack<int> inbox, outbox; @@3
public:
    MyQueue() {} @@2
    void push(int x) { @@4
        inbox.push(x); @@5
    }
    int pop() { @@6
        int x = peek(); @@7
        outbox.pop(); @@8
        return x; @@8
    }
    int peek() { @@9
        if (outbox.empty())                    // refill only when empty: amortised O(1) @@10
            while (!inbox.empty()) { @@11
                outbox.push(inbox.top()); inbox.pop(); @@12
            }
        return outbox.top(); @@13
    }
    bool empty() { @@14
        return inbox.empty() && outbox.empty(); @@15
    }
};`,
    java: `class MyQueue { @@1
    private final Deque<Integer> inbox = new ArrayDeque<>(), outbox = new ArrayDeque<>(); @@3

    public MyQueue() {} @@2

    public void push(int x) { @@4
        inbox.push(x); @@5
    }

    public int pop() { @@6
        peek(); @@7
        return outbox.pop(); @@8
    }

    public int peek() { @@9
        if (outbox.isEmpty())                  // refill only when empty: amortised O(1) @@10
            while (!inbox.isEmpty()) @@11
                outbox.push(inbox.pop()); @@12
        return outbox.peek(); @@13
    }

    public boolean empty() { @@14
        return inbox.isEmpty() && outbox.isEmpty(); @@15
    }
}`,
    js: `class MyQueue { @@1
    constructor() { @@2
        this.inbox = []; this.outbox = []; @@3
    }
    push(x) { @@4
        this.inbox.push(x); @@5
    }
    pop() { @@6
        this.peek(); @@7
        return this.outbox.pop(); @@8
    }
    peek() { @@9
        if (!this.outbox.length)           // refill only when empty: amortised O(1) @@10
            while (this.inbox.length) @@11
                this.outbox.push(this.inbox.pop()); @@12
        return this.outbox[this.outbox.length - 1]; @@13
    }
    empty() { @@14
        return !this.inbox.length && !this.outbox.length; @@15
    }
}`,
    rust: `struct MyQueue { @@1
    inbox: Vec<i32>, @@3
    outbox: Vec<i32>, @@3
}

impl MyQueue {
    fn new() -> Self { @@2
        MyQueue { inbox: vec![], outbox: vec![] } @@3
    }

    fn push(&mut self, x: i32) { @@4
        self.inbox.push(x); @@5
    }

    fn pop(&mut self) -> i32 { @@6
        self.peek(); @@7
        self.outbox.pop().unwrap() @@8
    }

    fn peek(&mut self) -> i32 { @@9
        if self.outbox.is_empty() {            // refill only when empty: amortised O(1) @@10
            while let Some(x) = self.inbox.pop() { @@11
                self.outbox.push(x); @@12
            }
        }
        *self.outbox.last().unwrap() @@13
    }

    fn empty(&self) -> bool { @@14
        self.inbox.is_empty() && self.outbox.is_empty() @@15
    }
}`,
    notes: {
      cpp: '`std::stack::pop` returns void, so read `top()` first. Calling `peek()` does that and also refills.',
      java: '`ArrayDeque` used through `push`/`pop`/`peek` acts as a LIFO stack.',
      js: 'Arrays used only through `push`/`pop` are stacks, as the problem requires.',
      rust: '`peek` takes `&mut self` because it may move items between the stacks. `while let Some(x) = pop()` drains inbox.',
    },
  },
}
