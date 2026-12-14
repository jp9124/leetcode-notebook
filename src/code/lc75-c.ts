import type { ImplTable } from '../lang'

const RUST_BOX = 'LeetCode\'s Rust lists are `Option<Box<ListNode>>`, so each node has exactly one owner and two cursors can\'t move through the list at once. Counting the length first replaces the fast pointer.'

/** LeetCode 75: Stack, Queue, Linked List. */
export const LC75_C: ImplTable = {
  'removing-stars-from-a-string': {
    cpp: `class Solution {
public:
    string removeStars(string s) {
        string st;                              // a string works as a stack of chars @@2
        for (char ch : s) { @@3
            if (ch == '*') @@4
                st.pop_back();                  // a star erases the closest letter to its left @@5
            else @@6
                st.push_back(ch); @@7
        }
        return st; @@8
    }
};`,
    java: `class Solution {
    public String removeStars(String s) {
        StringBuilder st = new StringBuilder(); @@2
        for (char ch : s.toCharArray()) { @@3
            if (ch == '*') @@4
                st.deleteCharAt(st.length() - 1); // erase the closest letter to the left @@5
            else @@6
                st.append(ch); @@7
        }
        return st.toString(); @@8
    }
}`,
    js: `function removeStars(s) {
    const stack = []; @@2
    for (const ch of s) { @@3
        if (ch === '*') @@4
            stack.pop();                    // a star erases the closest letter to its left @@5
        else @@6
            stack.push(ch); @@7
    }
    return stack.join(''); @@8
}`,
    rust: `impl Solution {
    pub fn remove_stars(s: String) -> String {
        let mut st = String::with_capacity(s.len()); @@2
        for ch in s.chars() { @@3
            if ch == '*' { @@4
                st.pop();                       // a star erases the closest letter to its left @@5
            } else { @@6
                st.push(ch); @@7
            }
        }
        st @@8
    }
}`,
    notes: {
      cpp: 'A `std::string` has `push_back`, `pop_back` and `back`, so it doubles as the stack and is already the answer at the end.',
      java: 'A `StringBuilder` works as a character stack: `append` pushes and `deleteCharAt(length - 1)` pops in O(1).',
      rust: '`String::push` and `String::pop` work on the end, so the string is the stack.',
    },
  },
  'asteroid-collision': {
    cpp: `class Solution {
public:
    vector<int> asteroidCollision(vector<int>& asteroids) {
        vector<int> st; @@2
        for (int a : asteroids) { @@3
            bool alive = true; @@4
            while (alive && a < 0 && !st.empty() && st.back() > 0) { @@5
                if (st.back() < -a)             // the left-mover wins and keeps going @@6
                    st.pop_back(); @@7
                else if (st.back() == -a) {     // both explode @@8
                    st.pop_back(); @@9
                    alive = false; @@10
                } else                          // the right-mover wins @@11
                    alive = false; @@12
            }
            if (alive) @@13
                st.push_back(a); @@14
        }
        return st; @@15
    }
};`,
    java: `class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        int[] st = new int[asteroids.length];   // array stack: st[0..top) @@2
        int top = 0; @@2
        for (int a : asteroids) { @@3
            boolean alive = true; @@4
            while (alive && a < 0 && top > 0 && st[top - 1] > 0) { @@5
                if (st[top - 1] < -a)           // the left-mover wins and keeps going @@6
                    top--; @@7
                else if (st[top - 1] == -a) {   // both explode @@8
                    top--; @@9
                    alive = false; @@10
                } else                          // the right-mover wins @@11
                    alive = false; @@12
            }
            if (alive) @@13
                st[top++] = a; @@14
        }
        return Arrays.copyOf(st, top); @@15
    }
}`,
    js: `function asteroidCollision(asteroids) {
    const stack = []; @@2
    for (const a of asteroids) { @@3
        let alive = true; @@4
        while (alive && a < 0 && stack.length && stack.at(-1) > 0) { @@5
            if (stack.at(-1) < -a)          // the left-mover wins and keeps going @@6
                stack.pop(); @@7
            else if (stack.at(-1) === -a) { // both explode @@8
                stack.pop(); @@9
                alive = false; @@10
            } else                          // the right-mover wins @@11
                alive = false; @@12
        }
        if (alive) @@13
            stack.push(a); @@14
    }
    return stack; @@15
}`,
    rust: `impl Solution {
    pub fn asteroid_collision(asteroids: Vec<i32>) -> Vec<i32> {
        let mut st: Vec<i32> = vec![]; @@2
        for a in asteroids { @@3
            let mut alive = true; @@4
            while alive && a < 0 && st.last().map_or(false, |&t| t > 0) { @@5
                let top = *st.last().unwrap();
                if top < -a {                   // the left-mover wins and keeps going @@6
                    st.pop(); @@7
                } else if top == -a {           // both explode @@8
                    st.pop(); @@9
                    alive = false; @@10
                } else {                        // the right-mover wins @@11
                    alive = false; @@12
                }
            }
            if alive { @@13
                st.push(a); @@14
            }
        }
        st @@15
    }
}`,
    notes: {
      java: 'An `int[]` plus a `top` index is a fast, allocation-free stack. `Arrays.copyOf(st, top)` trims it to the survivors.',
      rust: '`st.last().map_or(false, |&t| t > 0)` checks "non-empty and the top moves right" in one expression.',
    },
  },
  'decode-string': {
    cpp: `class Solution {
public:
    string decodeString(string s) {
        vector<pair<string, int>> st;           // (string so far, repeat count) per open [ @@2
        string cur; @@3
        int num = 0; @@3
        for (char ch : s) { @@4
            if (isdigit(ch)) @@5
                num = num * 10 + (ch - '0'); @@6
            else if (ch == '[') { @@7
                st.push_back({cur, num}); @@8
                cur.clear(); num = 0; @@9
            } else if (ch == ']') { @@10
                auto [prev, k] = st.back(); st.pop_back(); @@11
                string rep; @@12
                while (k--) rep += cur; @@12
                cur = prev + rep; @@12
            } else @@13
                cur += ch; @@14
        }
        return cur; @@15
    }
};`,
    java: `class Solution {
    public String decodeString(String s) {
        Deque<StringBuilder> strs = new ArrayDeque<>(); // string so far, per open [ @@2
        Deque<Integer> counts = new ArrayDeque<>();     // its repeat count @@2
        StringBuilder cur = new StringBuilder(); @@3
        int num = 0; @@3
        for (char ch : s.toCharArray()) { @@4
            if (Character.isDigit(ch)) @@5
                num = num * 10 + (ch - '0'); @@6
            else if (ch == '[') { @@7
                strs.push(cur); counts.push(num); @@8
                cur = new StringBuilder(); num = 0; @@9
            } else if (ch == ']') { @@10
                StringBuilder prev = strs.pop(); int k = counts.pop(); @@11
                prev.append(cur.toString().repeat(k)); @@12
                cur = prev; @@12
            } else @@13
                cur.append(ch); @@14
        }
        return cur.toString(); @@15
    }
}`,
    js: `function decodeString(s) {
    const stack = [];                       // [string so far, repeat count] per open [ @@2
    let cur = '', num = 0; @@3
    for (const ch of s) { @@4
        if (ch >= '0' && ch <= '9') @@5
            num = num * 10 + Number(ch); @@6
        else if (ch === '[') { @@7
            stack.push([cur, num]); @@8
            cur = ''; num = 0; @@9
        } else if (ch === ']') { @@10
            const [prev, k] = stack.pop(); @@11
            cur = prev + cur.repeat(k); @@12
        } else @@13
            cur += ch; @@14
    }
    return cur; @@15
}`,
    rust: `impl Solution {
    pub fn decode_string(s: String) -> String {
        let mut st: Vec<(String, usize)> = vec![]; // (string so far, repeat count) per open [ @@2
        let (mut cur, mut num) = (String::new(), 0usize); @@3
        for ch in s.chars() { @@4
            if let Some(d) = ch.to_digit(10) { @@5
                num = num * 10 + d as usize; @@6
            } else if ch == '[' { @@7
                st.push((std::mem::take(&mut cur), num)); // take leaves an empty String behind @@8,9
                num = 0; @@9
            } else if ch == ']' { @@10
                let (prev, k) = st.pop().unwrap(); @@11
                cur = prev + &cur.repeat(k); @@12
            } else { @@13
                cur.push(ch); @@14
            }
        }
        cur @@15
    }
}`,
    notes: {
      cpp: 'There\'s no string-times-int operator in C++, so build the repetition with a loop. Structured bindings unpack the popped pair.',
      java: '`String.repeat(k)` (Java 11+) is Python\'s `cur * k`. Two parallel stacks hold the saved string and its count.',
      js: '`String.prototype.repeat(k)` is Python\'s `cur * k`.',
      rust: '`std::mem::take(&mut cur)` moves the string onto the stack and leaves an empty one behind, with no clone.',
    },
  },
  'number-of-recent-calls': {
    cpp: `class RecentCounter {
    queue<int> q; @@5
public:
    RecentCounter() {}

    int ping(int t) { @@7
        q.push(t); @@8
        while (q.front() < t - 3000)            // drop calls older than 3000 ms @@9
            q.pop(); @@10
        return q.size(); @@11
    }
};`,
    java: `class RecentCounter {
    private final Deque<Integer> q = new ArrayDeque<>(); @@5

    public int ping(int t) { @@7
        q.offerLast(t); @@8
        while (q.peekFirst() < t - 3000)        // drop calls older than 3000 ms @@9
            q.pollFirst(); @@10
        return q.size(); @@11
    }
}`,
    js: `class RecentCounter {
    constructor() {
        this.q = []; @@5
        this.head = 0;                      // index of the oldest call still in the window @@5
    }

    ping(t) { @@7
        this.q.push(t); @@8
        while (this.q[this.head] < t - 3000) // drop calls older than 3000 ms @@9
            this.head++; @@10
        return this.q.length - this.head; @@11
    }
}`,
    rust: `use std::collections::VecDeque;

struct RecentCounter { q: VecDeque<i32> }

impl RecentCounter {
    fn new() -> Self { @@4
        RecentCounter { q: VecDeque::new() } @@5
    }

    fn ping(&mut self, t: i32) -> i32 { @@7
        self.q.push_back(t); @@8
        while *self.q.front().unwrap() < t - 3000 { // drop calls older than 3000 ms @@9
            self.q.pop_front(); @@10
        }
        self.q.len() as i32 @@11
    }
}`,
    notes: {
      cpp: '`std::queue` wraps a `deque`: `push` adds at the back, and `front`/`pop` work at the front.',
      js: 'JS has no deque, and `shift()` is O(n). Moving a `head` index forward "pops" the front in O(1), and the window size is `length - head`.',
      rust: '`VecDeque` is a ring buffer, so popping from the front is O(1). The queue always holds at least the new ping, so `front().unwrap()` can\'t fail.',
    },
  },
  'dota2-senate': {
    cpp: `class Solution {
public:
    string predictPartyVictory(string senate) {
        int n = senate.size(); @@4
        queue<int> radiant, dire; @@5,6
        for (int i = 0; i < n; i++) @@5,6
            (senate[i] == 'R' ? radiant : dire).push(i); @@5,6
        while (!radiant.empty() && !dire.empty()) { @@7
            int r = radiant.front(), d = dire.front(); @@8
            radiant.pop(); dire.pop(); @@8
            if (r < d)                          // the earlier senator bans the other @@9
                radiant.push(r + n);            // and votes again next round @@10
            else @@11
                dire.push(d + n); @@12
        }
        return radiant.empty() ? "Dire" : "Radiant"; @@13
    }
};`,
    java: `class Solution {
    public String predictPartyVictory(String senate) {
        int n = senate.length(); @@4
        Deque<Integer> radiant = new ArrayDeque<>(), dire = new ArrayDeque<>(); @@5,6
        for (int i = 0; i < n; i++) @@5,6
            (senate.charAt(i) == 'R' ? radiant : dire).offer(i); @@5,6
        while (!radiant.isEmpty() && !dire.isEmpty()) { @@7
            int r = radiant.poll(), d = dire.poll(); @@8
            if (r < d)                          // the earlier senator bans the other @@9
                radiant.offer(r + n);           // and votes again next round @@10
            else @@11
                dire.offer(d + n); @@12
        }
        return radiant.isEmpty() ? "Dire" : "Radiant"; @@13
    }
}`,
    js: `function predictPartyVictory(senate) {
    const n = senate.length; @@4
    const radiant = [], dire = []; @@5,6
    for (let i = 0; i < n; i++) (senate[i] === 'R' ? radiant : dire).push(i); @@5,6
    let ri = 0, di = 0;                     // queue fronts (avoids O(n) shift) @@5,6
    while (ri < radiant.length && di < dire.length) { @@7
        const r = radiant[ri++], d = dire[di++]; @@8
        if (r < d)                          // the earlier senator bans the other @@9
            radiant.push(r + n);            // and votes again next round @@10
        else @@11
            dire.push(d + n); @@12
    }
    return ri < radiant.length ? 'Radiant' : 'Dire'; @@13
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn predict_party_victory(senate: String) -> String {
        let n = senate.len(); @@4
        let (mut radiant, mut dire) = (VecDeque::new(), VecDeque::new()); @@5,6
        for (i, c) in senate.bytes().enumerate() { @@5,6
            if c == b'R' { radiant.push_back(i) } else { dire.push_back(i) } @@5,6
        }
        while let (Some(&r), Some(&d)) = (radiant.front(), dire.front()) { @@7
            radiant.pop_front(); @@8
            dire.pop_front(); @@8
            if r < d {                          // the earlier senator bans the other @@9
                radiant.push_back(r + n);       // and votes again next round @@10
            } else { @@11
                dire.push_back(d + n); @@12
            }
        }
        (if radiant.is_empty() { "Dire" } else { "Radiant" }).to_string() @@13
    }
}`,
    notes: {
      cpp: 'A conditional expression can choose which queue to push into: `(cond ? radiant : dire).push(i)`.',
      js: 'Each queue is an array plus a front index. `push` adds at the back and `arr[i++]` takes from the front, both O(1).',
      rust: '`while let (Some(&r), Some(&d)) = (...)` keeps looping only while both queues have a front, which matches Python\'s `while radiant and dire`.',
    },
  },
  'delete-the-middle-node-of-a-linked-list': {
    cpp: `class Solution {
public:
    ListNode* deleteMiddle(ListNode* head) {
        if (!head->next) @@2
            return nullptr; @@3
        ListNode *slow = head, *fast = head->next->next; @@4
        while (fast && fast->next) { @@5
            slow = slow->next; @@6
            fast = fast->next->next; @@7
        }
        slow->next = slow->next->next;          // slow sits just before the middle @@8
        return head; @@9
    }
};`,
    java: `class Solution {
    public ListNode deleteMiddle(ListNode head) {
        if (head.next == null) @@2
            return null; @@3
        ListNode slow = head, fast = head.next.next; @@4
        while (fast != null && fast.next != null) { @@5
            slow = slow.next; @@6
            fast = fast.next.next; @@7
        }
        slow.next = slow.next.next;             // slow sits just before the middle @@8
        return head; @@9
    }
}`,
    js: `function deleteMiddle(head) {
    if (!head.next) @@2
        return null; @@3
    let slow = head, fast = head.next.next; @@4
    while (fast && fast.next) { @@5
        slow = slow.next; @@6
        fast = fast.next.next; @@7
    }
    slow.next = slow.next.next;             // slow sits just before the middle @@8
    return head; @@9
}`,
    rust: `impl Solution {
    pub fn delete_middle(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut n = 0;
        let mut p = &head;
        while let Some(node) = p { n += 1; p = &node.next; } // length replaces the fast pointer @@4,5,7
        if n == 1 { @@2
            return None; @@3
        }
        let mut cur = head.as_mut().unwrap();
        for _ in 0..n / 2 - 1 {                 // walk to the node before the middle @@6
            cur = cur.next.as_mut().unwrap(); @@6
        }
        let mid = cur.next.take(); @@8
        cur.next = mid.and_then(|m| m.next);    // unlink the middle @@8
        head @@9
    }
}`,
    notes: {
      cpp: 'LeetCode doesn\'t require freeing the removed node. In production code you\'d `delete` it.',
      rust: RUST_BOX + ' `take()` detaches the middle node, and its `next` is spliced in.',
    },
  },
  'odd-even-linked-list': {
    cpp: `class Solution {
public:
    ListNode* oddEvenList(ListNode* head) {
        if (!head) @@2
            return nullptr; @@3
        ListNode *odd = head, *even = head->next; @@4
        ListNode* evenHead = even; @@5
        while (even && even->next) { @@6
            odd->next = even->next;             // link the next odd node @@7
            odd = odd->next; @@8
            even->next = odd->next;             // link the next even node @@9
            even = even->next; @@10
        }
        odd->next = evenHead;                   // odds first, then the evens @@11
        return head; @@12
    }
};`,
    java: `class Solution {
    public ListNode oddEvenList(ListNode head) {
        if (head == null) @@2
            return null; @@3
        ListNode odd = head, even = head.next; @@4
        ListNode evenHead = even; @@5
        while (even != null && even.next != null) { @@6
            odd.next = even.next;               // link the next odd node @@7
            odd = odd.next; @@8
            even.next = odd.next;               // link the next even node @@9
            even = even.next; @@10
        }
        odd.next = evenHead;                    // odds first, then the evens @@11
        return head; @@12
    }
}`,
    js: `function oddEvenList(head) {
    if (!head) @@2
        return null; @@3
    let odd = head, even = head.next; @@4
    const evenHead = even; @@5
    while (even && even.next) { @@6
        odd.next = even.next;               // link the next odd node @@7
        odd = odd.next; @@8
        even.next = odd.next;               // link the next even node @@9
        even = even.next; @@10
    }
    odd.next = evenHead;                    // odds first, then the evens @@11
    return head; @@12
}`,
    rust: `impl Solution {
    pub fn odd_even_list(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let (mut odd_dummy, mut even_dummy) = (ListNode::new(0), ListNode::new(0)); @@4,5
        let (mut odd_tail, mut even_tail) = (&mut odd_dummy, &mut even_dummy); @@4
        let mut is_odd = true;
        while let Some(mut node) = head {       // detach nodes one at a time @@6
            head = node.next.take();
            if is_odd { @@7
                odd_tail.next = Some(node); @@7
                odd_tail = odd_tail.next.as_mut().unwrap(); @@8
            } else { @@9
                even_tail.next = Some(node); @@9
                even_tail = even_tail.next.as_mut().unwrap(); @@10
            }
            is_odd = !is_odd;
        }
        odd_tail.next = even_dummy.next;        // odds first, then the evens @@11
        odd_dummy.next @@2,3,12
    }
}`,
    notes: {
      rust: 'With single ownership you can\'t keep `odd` and `even` cursors pointing into one list. Instead, detach each node with `take()` and append it to one of two dummy-headed lists. Same order, same O(1) extra space.',
    },
  },
  'maximum-twin-sum-of-a-linked-list': {
    cpp: `class Solution {
public:
    int pairSum(ListNode* head) {
        ListNode *slow = head, *fast = head, *prev = nullptr; @@2,3
        while (fast && fast->next) {            // reverse the first half while finding the middle @@4
            fast = fast->next->next; @@5
            ListNode* nxt = slow->next; @@6
            slow->next = prev; @@6
            prev = slow; @@6
            slow = nxt; @@6
        }
        int best = 0; @@7
        for (; slow; prev = prev->next, slow = slow->next)  // walk both halves inward @@8,10
            best = max(best, prev->val + slow->val); @@9
        return best; @@11
    }
};`,
    java: `class Solution {
    public int pairSum(ListNode head) {
        ListNode slow = head, fast = head, prev = null; @@2,3
        while (fast != null && fast.next != null) { // reverse the first half while finding the middle @@4
            fast = fast.next.next; @@5
            ListNode nxt = slow.next; @@6
            slow.next = prev; @@6
            prev = slow; @@6
            slow = nxt; @@6
        }
        int best = 0; @@7
        for (; slow != null; prev = prev.next, slow = slow.next) // walk both halves inward @@8,10
            best = Math.max(best, prev.val + slow.val); @@9
        return best; @@11
    }
}`,
    js: `function pairSum(head) {
    let slow = head, fast = head, prev = null; @@2,3
    while (fast && fast.next) {             // reverse the first half while finding the middle @@4
        fast = fast.next.next; @@5
        [slow.next, prev, slow] = [prev, slow, slow.next]; @@6
    }
    let best = 0; @@7
    while (slow) {                          // walk both halves inward @@8
        best = Math.max(best, prev.val + slow.val); @@9
        [prev, slow] = [prev.next, slow.next]; @@10
    }
    return best; @@11
}`,
    rust: `impl Solution {
    pub fn pair_sum(head: Option<Box<ListNode>>) -> i32 {
        let mut n = 0;
        let mut p = &head;
        while let Some(node) = p { n += 1; p = &node.next; } // length replaces the fast pointer @@4,5
        let (mut prev, mut slow) = (None, head); @@2,3
        for _ in 0..n / 2 {                     // reverse the first half @@6
            let mut node = slow.unwrap(); @@6
            slow = node.next.take(); @@6
            node.next = prev; @@6
            prev = Some(node); @@6
        }
        let mut best = 0; @@7
        let (mut a, mut b) = (&prev, &slow);
        while let (Some(x), Some(y)) = (a, b) { // walk both halves inward @@8
            best = best.max(x.val + y.val); @@9
            a = &x.next; @@10
            b = &y.next; @@10
        }
        best @@11
    }
}`,
    notes: {
      cpp: 'The Python one-line triple assignment becomes four statements with a temporary. Doing the assignments in the wrong order loses the rest of the list.',
      js: 'Array destructuring evaluates the whole right side first, so `[slow.next, prev, slow] = [prev, slow, slow.next]` behaves exactly like the Python. The targets are assigned left to right, so `slow.next` is set while `slow` is still the old node.',
      rust: RUST_BOX + ' The first half is reversed by moving nodes onto `prev`, then two shared borrows walk the halves together.',
    },
  },
}
