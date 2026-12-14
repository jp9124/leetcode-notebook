import type { ImplTable } from '../lang'

export const STRING: ImplTable = {
  'valid-anagram': {
    cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) @@2
            return false; @@3
        int count[26] = {}; @@4
        for (size_t i = 0; i < s.size(); i++) { @@5
            count[s[i] - 'a']++; @@6
            count[t[i] - 'a']--; @@7
        }
        for (int v : count) @@8
            if (v != 0) return false; @@8
        return true; @@8
    }
};`,
    java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) @@2
            return false; @@3
        int[] count = new int[26]; @@4
        for (int i = 0; i < s.length(); i++) { @@5
            count[s.charAt(i) - 'a']++; @@6
            count[t.charAt(i) - 'a']--; @@7
        }
        for (int v : count) @@8
            if (v != 0) return false; @@8
        return true; @@8
    }
}`,
    js: `function isAnagram(s, t) {
    if (s.length !== t.length) @@2
        return false; @@3
    const count = new Map(); @@4
    for (let i = 0; i < s.length; i++) { @@5
        count.set(s[i], (count.get(s[i]) ?? 0) + 1); @@6
        count.set(t[i], (count.get(t[i]) ?? 0) - 1); @@7
    }
    return [...count.values()].every((v) => v === 0); @@8
}`,
    rust: `impl Solution {
    pub fn is_anagram(s: String, t: String) -> bool {
        if s.len() != t.len() { @@2
            return false; @@3
        }
        let mut count = [0i32; 26]; @@4
        for (a, b) in s.bytes().zip(t.bytes()) { @@5
            count[(a - b'a') as usize] += 1; @@6
            count[(b - b'a') as usize] -= 1; @@7
        }
        count.iter().all(|&v| v == 0) @@8
    }
}`,
    notes: {
      cpp: 'The input is only lowercase letters, so a fixed `int[26]` indexed by `c - \'a\'` replaces the hash map and is faster.',
      java: 'Same `int[26]` trick. `charAt(i) - \'a\'` is plain integer arithmetic on `char`.',
      rust: '`s.bytes()` iterates over raw `u8`s, which is perfect for ASCII. `zip` pairs them up the way Python\'s `zip` does.',
    },
  },
  'valid-palindrome': {
    cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        int l = 0, r = (int)s.size() - 1; @@2
        while (l < r) { @@3
            while (l < r && !isalnum((unsigned char)s[l])) @@4
                l++; @@5
            while (l < r && !isalnum((unsigned char)s[r])) @@6
                r--; @@7
            if (tolower(s[l]) != tolower(s[r])) @@8
                return false; @@9
            l++, r--; @@10
        }
        return true; @@11
    }
};`,
    java: `class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1; @@2
        while (l < r) { @@3
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) @@4
                l++; @@5
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) @@6
                r--; @@7
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) @@8
                return false; @@9
            l++; r--; @@10
        }
        return true; @@11
    }
}`,
    js: `function isPalindrome(s) {
    const ok = (c) => /[a-z0-9]/i.test(c);
    let l = 0, r = s.length - 1; @@2
    while (l < r) { @@3
        while (l < r && !ok(s[l])) @@4
            l++; @@5
        while (l < r && !ok(s[r])) @@6
            r--; @@7
        if (s[l].toLowerCase() !== s[r].toLowerCase()) @@8
            return false; @@9
        l++; r--; @@10
    }
    return true; @@11
}`,
    rust: `impl Solution {
    pub fn is_palindrome(s: String) -> bool {
        let b = s.as_bytes();
        if b.is_empty() { return true; }
        let (mut l, mut r) = (0, b.len() - 1); @@2
        while l < r { @@3
            while l < r && !b[l].is_ascii_alphanumeric() { @@4
                l += 1; @@5
            }
            while l < r && !b[r].is_ascii_alphanumeric() { @@6
                r -= 1; @@7
            }
            if b[l].to_ascii_lowercase() != b[r].to_ascii_lowercase() { @@8
                return false; @@9
            }
            l += 1; @@10
            r -= 1; @@10
        }
        true @@11
    }
}`,
    notes: {
      cpp: '`isalnum` and `tolower` come from `<cctype>`. Cast to `unsigned char` first, because passing a negative `char` is undefined behaviour.',
      js: 'JS has no `isalnum`, so a one-character regex test stands in for it.',
      rust: 'Working on `as_bytes()` gives O(1) indexing. The `is_ascii_*` and `to_ascii_lowercase` methods exist on `u8` as well as on `char`.',
    },
  },
  'valid-parentheses': {
    cpp: `class Solution {
public:
    bool isValid(string s) {
        unordered_map<char, char> pairs = {{')', '('}, {']', '['}, {'}', '{'}}; @@2
        vector<char> stack; @@3
        for (char ch : s) { @@4
            if (pairs.count(ch)) { @@5
                if (stack.empty() || stack.back() != pairs[ch]) @@6
                    return false; @@7
                stack.pop_back(); @@8
            } else {
                stack.push_back(ch); @@10
            }
        }
        return stack.empty(); @@11
    }
};`,
    java: `class Solution {
    public boolean isValid(String s) {
        Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{'); @@2
        Deque<Character> stack = new ArrayDeque<>(); @@3
        for (char ch : s.toCharArray()) { @@4
            if (pairs.containsKey(ch)) { @@5
                if (stack.isEmpty() || stack.peek() != pairs.get(ch)) @@6
                    return false; @@7
                stack.pop(); @@8
            } else {
                stack.push(ch); @@10
            }
        }
        return stack.isEmpty(); @@11
    }
}`,
    js: `function isValid(s) {
    const pairs = { ')': '(', ']': '[', '}': '{' }; @@2
    const stack = []; @@3
    for (const ch of s) { @@4
        if (ch in pairs) { @@5
            if (!stack.length || stack.at(-1) !== pairs[ch]) @@6
                return false; @@7
            stack.pop(); @@8
        } else {
            stack.push(ch); @@10
        }
    }
    return stack.length === 0; @@11
}`,
    rust: `impl Solution {
    pub fn is_valid(s: String) -> bool {
        let open_for = |c| match c { ')' => Some('('), ']' => Some('['), '}' => Some('{'), _ => None }; @@2
        let mut stack = Vec::new(); @@3
        for ch in s.chars() { @@4
            if let Some(open) = open_for(ch) { @@5
                if stack.pop() != Some(open) { @@6,8
                    return false; @@7
                }
            } else {
                stack.push(ch); @@10
            }
        }
        stack.is_empty() @@11
    }
}`,
    notes: {
      java: 'Use `ArrayDeque` as the stack. The old `Stack` class is synchronized and slower. Comparing `stack.peek() != pairs.get(ch)` is safe here because `Character` caches values below 128, but `.equals` is the careful choice.',
      js: 'A plain object works as the lookup because the keys are fixed strings. `stack.at(-1)` reads the top, like Python\'s `stack[-1]`.',
      rust: 'A `match` replaces the dict. `stack.pop()` returns an `Option`, so comparing it with `Some(open)` covers both "stack is empty" and "wrong bracket" at once.',
    },
  },
  'longest-substring-without-repeating-characters': {
    cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> last;          // char -> last index seen @@2
        int left = 0, best = 0; @@3
        for (int right = 0; right < (int)s.size(); right++) { @@4
            char ch = s[right]; @@4
            auto it = last.find(ch); @@5
            if (it != last.end() && it->second >= left) @@5
                left = it->second + 1; @@6
            last[ch] = right; @@7
            best = max(best, right - left + 1); @@8
        }
        return best; @@9
    }
};`,
    java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();   // char -> last index seen @@2
        int left = 0, best = 0; @@3
        for (int right = 0; right < s.length(); right++) { @@4
            char ch = s.charAt(right); @@4
            if (last.containsKey(ch) && last.get(ch) >= left) @@5
                left = last.get(ch) + 1; @@6
            last.put(ch, right); @@7
            best = Math.max(best, right - left + 1); @@8
        }
        return best; @@9
    }
}`,
    js: `function lengthOfLongestSubstring(s) {
    const last = new Map();                 // char -> last index seen @@2
    let left = 0, best = 0; @@3
    for (let right = 0; right < s.length; right++) { @@4
        const ch = s[right]; @@4
        if (last.has(ch) && last.get(ch) >= left) @@5
            left = last.get(ch) + 1; @@6
        last.set(ch, right); @@7
        best = Math.max(best, right - left + 1); @@8
    }
    return best; @@9
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn length_of_longest_substring(s: String) -> i32 {
        let mut last: HashMap<u8, usize> = HashMap::new();   // byte -> last index seen @@2
        let (mut left, mut best) = (0, 0); @@3
        for (right, ch) in s.bytes().enumerate() { @@4
            if let Some(&i) = last.get(&ch) { @@5
                if i >= left { @@5
                    left = i + 1; @@6
                }
            }
            last.insert(ch, right); @@7
            best = best.max(right - left + 1); @@8
        }
        best as i32 @@9
    }
}`,
    notes: {
      cpp: 'With ASCII input, `int last[128]` filled with −1 is a faster drop-in for the map.',
      rust: '`HashMap::insert` overwrites and returns the old value, if there was one.',
    },
  },
  'longest-repeating-character-replacement': {
    cpp: `class Solution {
public:
    int characterReplacement(string s, int k) {
        int count[26] = {}; @@2
        int left = 0, maxf = 0, best = 0; @@3
        for (int right = 0; right < (int)s.size(); right++) { @@4
            maxf = max(maxf, ++count[s[right] - 'A']); @@5,6
            while ((right - left + 1) - maxf > k) { @@7
                count[s[left] - 'A']--; @@8
                left++; @@9
            }
            best = max(best, right - left + 1); @@10
        }
        return best; @@11
    }
};`,
    java: `class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26]; @@2
        int left = 0, maxf = 0, best = 0; @@3
        for (int right = 0; right < s.length(); right++) { @@4
            maxf = Math.max(maxf, ++count[s.charAt(right) - 'A']); @@5,6
            while ((right - left + 1) - maxf > k) { @@7
                count[s.charAt(left) - 'A']--; @@8
                left++; @@9
            }
            best = Math.max(best, right - left + 1); @@10
        }
        return best; @@11
    }
}`,
    js: `function characterReplacement(s, k) {
    const count = new Map(); @@2
    let left = 0, maxf = 0, best = 0; @@3
    for (let right = 0; right < s.length; right++) { @@4
        const ch = s[right]; @@4
        count.set(ch, (count.get(ch) ?? 0) + 1); @@5
        maxf = Math.max(maxf, count.get(ch)); @@6
        while ((right - left + 1) - maxf > k) { @@7
            count.set(s[left], count.get(s[left]) - 1); @@8
            left++; @@9
        }
        best = Math.max(best, right - left + 1); @@10
    }
    return best; @@11
}`,
    rust: `impl Solution {
    pub fn character_replacement(s: String, k: i32) -> i32 {
        let b = s.as_bytes();
        let mut count = [0i32; 26]; @@2
        let (mut left, mut maxf, mut best) = (0usize, 0i32, 0usize); @@3
        for right in 0..b.len() { @@4
            count[(b[right] - b'A') as usize] += 1; @@5
            maxf = maxf.max(count[(b[right] - b'A') as usize]); @@6
            while (right - left + 1) as i32 - maxf > k { @@7
                count[(b[left] - b'A') as usize] -= 1; @@8
                left += 1; @@9
            }
            best = best.max(right - left + 1); @@10
        }
        best as i32 @@11
    }
}`,
  },
  'minimum-window-substring': {
    cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        int need[128] = {}; @@4
        for (char c : t) need[c]++; @@4
        int missing = t.size();                 // chars of t still uncovered @@5
        int left = 0, start = 0; @@6
        int best = INT_MAX; @@7
        for (int right = 0; right < (int)s.size(); right++) { @@8
            char ch = s[right]; @@8
            if (need[ch] > 0) @@9
                missing--; @@10
            need[ch]--; @@11
            while (missing == 0) {              // window covers t: shrink it @@12
                if (right - left + 1 < best) { @@13
                    best = right - left + 1; @@14
                    start = left; @@14
                }
                need[s[left]]++; @@15
                if (need[s[left]] > 0) @@16
                    missing++; @@17
                left++; @@18
            }
        }
        return best == INT_MAX ? "" : s.substr(start, best); @@19
    }
};`,
    java: `class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128]; @@4
        for (char c : t.toCharArray()) need[c]++; @@4
        int missing = t.length();               // chars of t still uncovered @@5
        int left = 0, start = 0; @@6
        int best = Integer.MAX_VALUE; @@7
        for (int right = 0; right < s.length(); right++) { @@8
            char ch = s.charAt(right); @@8
            if (need[ch] > 0) @@9
                missing--; @@10
            need[ch]--; @@11
            while (missing == 0) {              // window covers t: shrink it @@12
                if (right - left + 1 < best) { @@13
                    best = right - left + 1; @@14
                    start = left; @@14
                }
                need[s.charAt(left)]++; @@15
                if (need[s.charAt(left)] > 0) @@16
                    missing++; @@17
                left++; @@18
            }
        }
        return best == Integer.MAX_VALUE ? "" : s.substring(start, start + best); @@19
    }
}`,
    js: `function minWindow(s, t) {
    const need = new Map(); @@4
    for (const c of t) need.set(c, (need.get(c) ?? 0) + 1); @@4
    let missing = t.length;                 // chars of t still uncovered @@5
    let left = 0, start = 0; @@6
    let best = Infinity; @@7
    for (let right = 0; right < s.length; right++) { @@8
        const ch = s[right]; @@8
        if ((need.get(ch) ?? 0) > 0) @@9
            missing--; @@10
        need.set(ch, (need.get(ch) ?? 0) - 1); @@11
        while (missing === 0) {             // window covers t: shrink it @@12
            if (right - left + 1 < best) { @@13
                best = right - left + 1; @@14
                start = left; @@14
            }
            need.set(s[left], need.get(s[left]) + 1); @@15
            if (need.get(s[left]) > 0) @@16
                missing++; @@17
            left++; @@18
        }
    }
    return best === Infinity ? '' : s.slice(start, start + best); @@19
}`,
    rust: `impl Solution {
    pub fn min_window(s: String, t: String) -> String {
        let b = s.as_bytes();
        let mut need = [0i32; 128]; @@4
        for c in t.bytes() { need[c as usize] += 1; } @@4
        let mut missing = t.len();              // chars of t still uncovered @@5
        let (mut left, mut start) = (0, 0); @@6
        let mut best = usize::MAX; @@7
        for right in 0..b.len() { @@8
            let ch = b[right] as usize; @@8
            if need[ch] > 0 { @@9
                missing -= 1; @@10
            }
            need[ch] -= 1; @@11
            while missing == 0 {                // window covers t: shrink it @@12
                if right - left + 1 < best { @@13
                    best = right - left + 1; @@14
                    start = left; @@14
                }
                need[b[left] as usize] += 1; @@15
                if need[b[left] as usize] > 0 { @@16
                    missing += 1; @@17
                }
                left += 1; @@18
            }
        }
        if best == usize::MAX { String::new() } else { s[start..start + best].to_string() } @@19
    }
}`,
    notes: {
      cpp: 'An `int[128]` indexed by the character replaces `Counter`. Be careful: `substr(pos, len)` takes a length, not an end index.',
      java: 'An `int[128]` indexed by `char` works because `char` promotes to `int`. `substring(a, b)` is end-exclusive, like Python slicing.',
      rust: '`s[start..start + best]` slices by byte offset. That is safe here because the input is ASCII.',
    },
  },
  'group-anagrams': {
    cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups; @@4
        for (const string& w : strs) { @@5
            string key = w; @@6
            sort(key.begin(), key.end());      // anagrams share a sorted form @@6
            groups[key].push_back(w); @@7
        }
        vector<vector<string>> res; @@8
        for (auto& [k, g] : groups) res.push_back(move(g)); @@8
        return res; @@8
    }
};`,
    java: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>(); @@4
        for (String w : strs) { @@5
            char[] cs = w.toCharArray(); @@6
            Arrays.sort(cs);                   // anagrams share a sorted form @@6
            String key = new String(cs); @@6
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w); @@7
        }
        return new ArrayList<>(groups.values()); @@8
    }
}`,
    js: `function groupAnagrams(strs) {
    const groups = new Map(); @@4
    for (const w of strs) { @@5
        const key = [...w].sort().join('');   // anagrams share a sorted form @@6
        if (!groups.has(key)) groups.set(key, []); @@7
        groups.get(key).push(w); @@7
    }
    return [...groups.values()]; @@8
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn group_anagrams(strs: Vec<String>) -> Vec<Vec<String>> {
        let mut groups: HashMap<Vec<u8>, Vec<String>> = HashMap::new(); @@4
        for w in strs { @@5
            let mut key = w.as_bytes().to_vec(); @@6
            key.sort_unstable();               // anagrams share a sorted form @@6
            groups.entry(key).or_default().push(w); @@7
        }
        groups.into_values().collect() @@8
    }
}`,
    notes: {
      cpp: '`groups[key]` default-constructs an empty vector the first time a key appears, which makes it C++\'s `defaultdict(list)`.',
      java: '`computeIfAbsent(key, k -> new ArrayList<>())` is Java\'s `defaultdict`. It creates the list once and returns it every time after that.',
      js: 'A JS `Map` iterates in insertion order, as a Python dict does, so the groups come out in the order they were first seen.',
      rust: 'The `entry(key).or_default()` API is Rust\'s `defaultdict`. A `Vec<u8>` works directly as a hashable key.',
    },
  },
  'encode-and-decode-strings': {
    cpp: `class Codec {
public:
    string encode(vector<string>& strs) {
        string out;
        for (auto& s : strs) out += to_string(s.size()) + "#" + s; @@2
        return out; @@2
    }
    vector<string> decode(string data) {
        vector<string> res; @@5
        size_t i = 0; @@5
        while (i < data.size()) { @@6
            size_t j = data.find('#', i); @@7
            int length = stoi(data.substr(i, j - i)); @@8
            res.push_back(data.substr(j + 1, length)); @@9
            i = j + 1 + length; @@10
        }
        return res; @@11
    }
};`,
    java: `public class Codec {
    public String encode(List<String> strs) {
        StringBuilder sb = new StringBuilder(); @@2
        for (String s : strs) sb.append(s.length()).append('#').append(s); @@2
        return sb.toString(); @@2
    }
    public List<String> decode(String data) {
        List<String> res = new ArrayList<>(); @@5
        int i = 0; @@5
        while (i < data.length()) { @@6
            int j = data.indexOf('#', i); @@7
            int length = Integer.parseInt(data.substring(i, j)); @@8
            res.add(data.substring(j + 1, j + 1 + length)); @@9
            i = j + 1 + length; @@10
        }
        return res; @@11
    }
}`,
    js: `function encode(strs) {
    return strs.map((s) => s.length + '#' + s).join(''); @@2
}

function decode(data) {
    const res = []; let i = 0; @@5
    while (i < data.length) { @@6
        const j = data.indexOf('#', i); @@7
        const length = Number(data.slice(i, j)); @@8
        res.push(data.slice(j + 1, j + 1 + length)); @@9
        i = j + 1 + length; @@10
    }
    return res; @@11
}`,
    rust: `struct Codec;

impl Codec {
    fn new() -> Self { Codec }
    fn encode(&self, strs: Vec<String>) -> String {
        strs.iter().map(|s| format!("{}#{}", s.len(), s)).collect() @@2
    }
    fn decode(&self, data: String) -> Vec<String> {
        let (mut res, mut i) = (Vec::new(), 0); @@5
        while i < data.len() { @@6
            let j = i + data[i..].find('#').unwrap(); @@7
            let length: usize = data[i..j].parse().unwrap(); @@8
            res.push(data[j + 1..j + 1 + length].to_string()); @@9
            i = j + 1 + length; @@10
        }
        res @@11
    }
}`,
    notes: {
      cpp: '`find(\'#\', i)` searches from position i. `stoi` parses the length.',
      java: 'Build the encoded string with a `StringBuilder`. Repeated `+=` on a `String` copies it every time, which is O(n²).',
      rust: '`collect()` into a `String` concatenates an iterator of `String`s. `data[i..].find(\'#\')` gives an offset relative to i. Rust measures lengths in bytes, which matches how they were encoded.',
    },
  },
  'longest-palindromic-substring': {
    cpp: `class Solution {
public:
    string longestPalindrome(string s) {
        int bestL = 0, bestLen = 0, n = s.size(); @@2
        for (int i = 0; i < n; i++) { @@3
            for (auto [l, r] : {pair{i, i}, pair{i, i + 1}}) {   // odd and even centres @@4
                while (l >= 0 && r < n && s[l] == s[r]) { @@5
                    l--; r++; @@6
                }
                if (r - l - 1 > bestLen) { @@7
                    bestL = l + 1; @@8
                    bestLen = r - l - 1; @@8
                }
            }
        }
        return s.substr(bestL, bestLen); @@9
    }
};`,
    java: `class Solution {
    public String longestPalindrome(String s) {
        int bestL = 0, bestLen = 0, n = s.length(); @@2
        for (int i = 0; i < n; i++) { @@3
            for (int[] c : new int[][] {{i, i}, {i, i + 1}}) {   // odd and even centres @@4
                int l = c[0], r = c[1]; @@4
                while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) { @@5
                    l--; r++; @@6
                }
                if (r - l - 1 > bestLen) { @@7
                    bestL = l + 1; @@8
                    bestLen = r - l - 1; @@8
                }
            }
        }
        return s.substring(bestL, bestL + bestLen); @@9
    }
}`,
    js: `function longestPalindrome(s) {
    let best = ''; @@2
    for (let i = 0; i < s.length; i++) { @@3
        for (let [l, r] of [[i, i], [i, i + 1]]) {   // odd and even centres @@4
            while (l >= 0 && r < s.length && s[l] === s[r]) { @@5
                l--; r++; @@6
            }
            if (r - l - 1 > best.length) @@7
                best = s.slice(l + 1, r); @@8
        }
    }
    return best; @@9
}`,
    rust: `impl Solution {
    pub fn longest_palindrome(s: String) -> String {
        let b = s.as_bytes();
        let n = b.len() as i32;
        let (mut best_l, mut best_len) = (0usize, 0usize); @@2
        for i in 0..n { @@3
            for (mut l, mut r) in [(i, i), (i, i + 1)] {   // odd and even centres @@4
                while l >= 0 && r < n && b[l as usize] == b[r as usize] { @@5
                    l -= 1; r += 1; @@6
                }
                if (r - l - 1) as usize > best_len { @@7
                    best_l = (l + 1) as usize; @@8
                    best_len = (r - l - 1) as usize; @@8
                }
            }
        }
        s[best_l..best_l + best_len].to_string() @@9
    }
}`,
    notes: {
      cpp: 'Store the start and length instead of copying a substring each time. One `substr` at the end does the copy.',
      rust: '`l` can drop to −1, so the loop uses `i32` and converts to `usize` only when indexing.',
    },
  },
  'palindromic-substrings': {
    cpp: `class Solution {
public:
    int countSubstrings(string s) {
        int count = 0, n = s.size(); @@2
        for (int i = 0; i < n; i++) { @@3
            for (auto [l, r] : {pair{i, i}, pair{i, i + 1}}) { @@4
                while (l >= 0 && r < n && s[l] == s[r]) { @@5
                    count++; @@6
                    l--; r++; @@7
                }
            }
        }
        return count; @@8
    }
};`,
    java: `class Solution {
    public int countSubstrings(String s) {
        int count = 0, n = s.length(); @@2
        for (int i = 0; i < n; i++) { @@3
            for (int[] c : new int[][] {{i, i}, {i, i + 1}}) { @@4
                int l = c[0], r = c[1]; @@4
                while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) { @@5
                    count++; @@6
                    l--; r++; @@7
                }
            }
        }
        return count; @@8
    }
}`,
    js: `function countSubstrings(s) {
    let count = 0; @@2
    for (let i = 0; i < s.length; i++) { @@3
        for (let [l, r] of [[i, i], [i, i + 1]]) { @@4
            while (l >= 0 && r < s.length && s[l] === s[r]) { @@5
                count++; @@6
                l--; r++; @@7
            }
        }
    }
    return count; @@8
}`,
    rust: `impl Solution {
    pub fn count_substrings(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len() as i32;
        let mut count = 0; @@2
        for i in 0..n { @@3
            for (mut l, mut r) in [(i, i), (i, i + 1)] { @@4
                while l >= 0 && r < n && b[l as usize] == b[r as usize] { @@5
                    count += 1; @@6
                    l -= 1; r += 1; @@7
                }
            }
        }
        count @@8
    }
}`,
  },
  'trapping-rain-water': {
    cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        int l = 0, r = (int)height.size() - 1; @@2
        int left_max = 0, right_max = 0, water = 0; @@3
        while (l < r) { @@4
            if (height[l] < height[r]) { @@5
                left_max = max(left_max, height[l]); @@6
                water += left_max - height[l]; @@7
                l++; @@8
            } else {
                right_max = max(right_max, height[r]); @@10
                water += right_max - height[r]; @@11
                r--; @@12
            }
        }
        return water; @@13
    }
};`,
    java: `class Solution {
    public int trap(int[] height) {
        int l = 0, r = height.length - 1; @@2
        int leftMax = 0, rightMax = 0, water = 0; @@3
        while (l < r) { @@4
            if (height[l] < height[r]) { @@5
                leftMax = Math.max(leftMax, height[l]); @@6
                water += leftMax - height[l]; @@7
                l++; @@8
            } else {
                rightMax = Math.max(rightMax, height[r]); @@10
                water += rightMax - height[r]; @@11
                r--; @@12
            }
        }
        return water; @@13
    }
}`,
    js: `function trap(height) {
    let l = 0, r = height.length - 1; @@2
    let leftMax = 0, rightMax = 0, water = 0; @@3
    while (l < r) { @@4
        if (height[l] < height[r]) { @@5
            leftMax = Math.max(leftMax, height[l]); @@6
            water += leftMax - height[l]; @@7
            l++; @@8
        } else {
            rightMax = Math.max(rightMax, height[r]); @@10
            water += rightMax - height[r]; @@11
            r--; @@12
        }
    }
    return water; @@13
}`,
    rust: `impl Solution {
    pub fn trap(height: Vec<i32>) -> i32 {
        if height.is_empty() { return 0; }
        let (mut l, mut r) = (0, height.len() - 1); @@2
        let (mut left_max, mut right_max, mut water) = (0, 0, 0); @@3
        while l < r { @@4
            if height[l] < height[r] { @@5
                left_max = left_max.max(height[l]); @@6
                water += left_max - height[l]; @@7
                l += 1; @@8
            } else {
                right_max = right_max.max(height[r]); @@10
                water += right_max - height[r]; @@11
                r -= 1; @@12
            }
        }
        water @@13
    }
}`,
  },
  'two-sum-ii-input-array-is-sorted': {
    cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int l = 0, r = numbers.size() - 1; @@2
        while (l < r) { @@3
            int s = numbers[l] + numbers[r]; @@4
            if (s == target) @@5
                return {l + 1, r + 1};             // 1-indexed @@6
            if (s < target) @@7
                l++; @@8
            else
                r--; @@10
        }
        return {};
    }
};`,
    java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1; @@2
        while (l < r) { @@3
            int s = numbers[l] + numbers[r]; @@4
            if (s == target) @@5
                return new int[] {l + 1, r + 1};   // 1-indexed @@6
            if (s < target) @@7
                l++; @@8
            else
                r--; @@10
        }
        return new int[0];
    }
}`,
    js: `function twoSum(numbers, target) {
    let l = 0, r = numbers.length - 1; @@2
    while (l < r) { @@3
        const s = numbers[l] + numbers[r]; @@4
        if (s === target) @@5
            return [l + 1, r + 1];              // 1-indexed @@6
        if (s < target) @@7
            l++; @@8
        else
            r--; @@10
    }
    return [];
}`,
    rust: `use std::cmp::Ordering;

impl Solution {
    pub fn two_sum(numbers: Vec<i32>, target: i32) -> Vec<i32> {
        let (mut l, mut r) = (0, numbers.len() - 1); @@2
        while l < r { @@3
            match (numbers[l] + numbers[r]).cmp(&target) { @@4,5,7
                Ordering::Equal => return vec![l as i32 + 1, r as i32 + 1], @@6
                Ordering::Less => l += 1, @@8
                Ordering::Greater => r -= 1, @@10
            }
        }
        vec![]
    }
}`,
    notes: { rust: '`cmp` returns an `Ordering`, and a `match` on it covers all three cases with no if/else chain.' },
  },
}
