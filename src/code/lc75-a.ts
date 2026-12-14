import type { ImplTable } from '../lang'

/** LeetCode 75: Array / String and Two Pointers. */
export const LC75_A: ImplTable = {
  'merge-strings-alternately': {
    cpp: `class Solution {
public:
    string mergeAlternately(string word1, string word2) {
        string res; @@2
        res.reserve(word1.size() + word2.size());
        for (size_t i = 0; i < word1.size() || i < word2.size(); i++) { @@3,4,9
            if (i < word1.size()) @@5
                res += word1[i]; @@6
            if (i < word2.size()) @@7
                res += word2[i]; @@8
        }
        return res; @@10
    }
};`,
    java: `class Solution {
    public String mergeAlternately(String word1, String word2) {
        StringBuilder res = new StringBuilder(); @@2
        for (int i = 0; i < word1.length() || i < word2.length(); i++) { @@3,4,9
            if (i < word1.length()) @@5
                res.append(word1.charAt(i)); @@6
            if (i < word2.length()) @@7
                res.append(word2.charAt(i)); @@8
        }
        return res.toString(); @@10
    }
}`,
    js: `function mergeAlternately(word1, word2) {
    const res = []; @@2
    for (let i = 0; i < word1.length || i < word2.length; i++) { @@3,4,9
        if (i < word1.length) @@5
            res.push(word1[i]); @@6
        if (i < word2.length) @@7
            res.push(word2[i]); @@8
    }
    return res.join(''); @@10
}`,
    rust: `impl Solution {
    pub fn merge_alternately(word1: String, word2: String) -> String {
        let (a, b) = (word1.as_bytes(), word2.as_bytes());
        let mut res = String::with_capacity(a.len() + b.len()); @@2
        for i in 0..a.len().max(b.len()) { @@3,4,9
            if i < a.len() { @@5
                res.push(a[i] as char); @@6
            }
            if i < b.len() { @@7
                res.push(b[i] as char); @@8
            }
        }
        res @@10
    }
}`,
    notes: {
      cpp: '`std::string` is mutable, so `+=` appends in amortized O(1). `reserve` sets aside the final size up front.',
      java: 'Use a `StringBuilder`. A `String +=` inside a loop copies the whole string every time.',
      js: 'Collect the characters in an array and `join` once at the end, as in Python.',
      rust: 'Byte indexing is fine for ASCII input. `String::with_capacity` avoids reallocating as the string grows.',
    },
  },
  'greatest-common-divisor-of-strings': {
    cpp: `class Solution {
public:
    string gcdOfStrings(string str1, string str2) {
        if (str1 + str2 != str2 + str1) @@4
            return ""; @@5
        return str1.substr(0, gcd(str1.size(), str2.size())); @@6
    }
};`,
    java: `class Solution {
    public String gcdOfStrings(String str1, String str2) {
        if (!(str1 + str2).equals(str2 + str1)) @@4
            return ""; @@5
        return str1.substring(0, gcd(str1.length(), str2.length())); @@6
    }

    private int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}`,
    js: `function gcdOfStrings(str1, str2) {
    if (str1 + str2 !== str2 + str1) @@4
        return ''; @@5
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    return str1.slice(0, gcd(str1.length, str2.length)); @@6
}`,
    rust: `impl Solution {
    pub fn gcd_of_strings(str1: String, str2: String) -> String {
        if format!("{str1}{str2}") != format!("{str2}{str1}") { @@4
            return String::new(); @@5
        }
        fn gcd(a: usize, b: usize) -> usize { if b == 0 { a } else { gcd(b, a % b) } }
        str1[..gcd(str1.len(), str2.len())].to_string() @@6
    }
}`,
    notes: {
      cpp: '`std::gcd` (from <numeric>, C++17) is built in.',
      java: 'Java has no `gcd` for `int`s (only `BigInteger.gcd`), so write Euclid\'s two-line version. Compare strings with `equals`, not `==`.',
      js: 'There\'s no built-in gcd in JS. The recursive one-liner is the usual stand-in.',
      rust: 'The standard library has no gcd, so a small nested `fn` does the job. `format!` builds the two concatenations.',
    },
  },
  'kids-with-the-greatest-number-of-candies': {
    cpp: `class Solution {
public:
    vector<bool> kidsWithCandies(vector<int>& candies, int extraCandies) {
        int most = *max_element(candies.begin(), candies.end()); @@2
        vector<bool> res; @@3
        for (int c : candies) @@3
            res.push_back(c + extraCandies >= most); @@3
        return res; @@3
    }
};`,
    java: `class Solution {
    public List<Boolean> kidsWithCandies(int[] candies, int extraCandies) {
        int most = Arrays.stream(candies).max().getAsInt(); @@2
        List<Boolean> res = new ArrayList<>(); @@3
        for (int c : candies) @@3
            res.add(c + extraCandies >= most); @@3
        return res; @@3
    }
}`,
    js: `function kidsWithCandies(candies, extraCandies) {
    const most = Math.max(...candies); @@2
    return candies.map((c) => c + extraCandies >= most); @@3
}`,
    rust: `impl Solution {
    pub fn kids_with_candies(candies: Vec<i32>, extra_candies: i32) -> Vec<bool> {
        let most = *candies.iter().max().unwrap(); @@2
        candies.iter().map(|&c| c + extra_candies >= most).collect() @@3
    }
}`,
    notes: {
      js: '`Array.prototype.map` is the counterpart of a list comprehension.',
      rust: '`iter().map(...).collect()` plays the role of the comprehension. `collect` infers `Vec<bool>` from the return type.',
    },
  },
  'can-place-flowers': {
    cpp: `class Solution {
public:
    bool canPlaceFlowers(vector<int>& flowerbed, int n) {
        int m = flowerbed.size();
        for (int i = 0; i < m; i++) { @@2
            bool left = i == 0 || flowerbed[i - 1] == 0; @@3
            bool right = i == m - 1 || flowerbed[i + 1] == 0; @@4
            if (flowerbed[i] == 0 && left && right) { @@5
                flowerbed[i] = 1;               // plant greedily @@6
                if (--n <= 0) @@7,8
                    return true; @@9
            }
        }
        return n <= 0; @@10
    }
};`,
    java: `class Solution {
    public boolean canPlaceFlowers(int[] flowerbed, int n) {
        int m = flowerbed.length;
        for (int i = 0; i < m; i++) { @@2
            boolean left = i == 0 || flowerbed[i - 1] == 0; @@3
            boolean right = i == m - 1 || flowerbed[i + 1] == 0; @@4
            if (flowerbed[i] == 0 && left && right) { @@5
                flowerbed[i] = 1;               // plant greedily @@6
                if (--n <= 0) @@7,8
                    return true; @@9
            }
        }
        return n <= 0; @@10
    }
}`,
    js: `function canPlaceFlowers(flowerbed, n) {
    const m = flowerbed.length;
    for (let i = 0; i < m; i++) { @@2
        const left = i === 0 || flowerbed[i - 1] === 0; @@3
        const right = i === m - 1 || flowerbed[i + 1] === 0; @@4
        if (flowerbed[i] === 0 && left && right) { @@5
            flowerbed[i] = 1;               // plant greedily @@6
            if (--n <= 0) @@7,8
                return true; @@9
        }
    }
    return n <= 0; @@10
}`,
    rust: `impl Solution {
    pub fn can_place_flowers(mut flowerbed: Vec<i32>, mut n: i32) -> bool {
        let m = flowerbed.len();
        for i in 0..m { @@2
            let left = i == 0 || flowerbed[i - 1] == 0; @@3
            let right = i == m - 1 || flowerbed[i + 1] == 0; @@4
            if flowerbed[i] == 0 && left && right { @@5
                flowerbed[i] = 1;               // plant greedily @@6
                n -= 1; @@7
                if n <= 0 { @@8
                    return true; @@9
                }
            }
        }
        n <= 0 @@10
    }
}`,
    notes: {
      cpp: 'Short-circuit `||` makes `i == 0 || flowerbed[i - 1] == 0` safe: the index is only read when i > 0.',
      rust: 'Take `mut flowerbed` by value, so the function can plant in its own copy. Short-circuiting keeps `i - 1` from underflowing when i is 0.',
    },
  },
  'reverse-vowels-of-a-string': {
    cpp: `class Solution {
public:
    string reverseVowels(string s) {
        auto vowel = [](char c) { return string("aeiouAEIOU").find(c) != string::npos; }; @@2
        int l = 0, r = (int)s.size() - 1; @@4
        while (l < r) { @@5
            if (!vowel(s[l])) @@6
                l++; @@7
            else if (!vowel(s[r])) @@8
                r--; @@9
            else @@10
                swap(s[l++], s[r--]); @@11,12,13
        }
        return s; @@14
    }
};`,
    java: `class Solution {
    public String reverseVowels(String s) {
        String vowels = "aeiouAEIOU"; @@2
        char[] chars = s.toCharArray(); @@3
        int l = 0, r = chars.length - 1; @@4
        while (l < r) { @@5
            if (vowels.indexOf(chars[l]) < 0) @@6
                l++; @@7
            else if (vowels.indexOf(chars[r]) < 0) @@8
                r--; @@9
            else { @@10
                char t = chars[l]; chars[l] = chars[r]; chars[r] = t; @@11
                l++; @@12
                r--; @@13
            }
        }
        return new String(chars); @@14
    }
}`,
    js: `function reverseVowels(s) {
    const vowels = new Set('aeiouAEIOU'); @@2
    const chars = [...s]; @@3
    let l = 0, r = chars.length - 1; @@4
    while (l < r) { @@5
        if (!vowels.has(chars[l])) @@6
            l++; @@7
        else if (!vowels.has(chars[r])) @@8
            r--; @@9
        else { @@10
            [chars[l], chars[r]] = [chars[r], chars[l]]; @@11
            l++; @@12
            r--; @@13
        }
    }
    return chars.join(''); @@14
}`,
    rust: `impl Solution {
    pub fn reverse_vowels(s: String) -> String {
        let vowel = |c: u8| b"aeiouAEIOU".contains(&c); @@2
        let mut chars = s.into_bytes(); @@3
        let (mut l, mut r) = (0, chars.len().saturating_sub(1)); @@4
        while l < r { @@5
            if !vowel(chars[l]) { @@6
                l += 1; @@7
            } else if !vowel(chars[r]) { @@8
                r -= 1; @@9
            } else { @@10
                chars.swap(l, r); @@11
                l += 1; @@12
                r -= 1; @@13
            }
        }
        String::from_utf8(chars).unwrap() @@14
    }
}`,
    notes: {
      cpp: '`std::string` is mutable, so you can swap characters in place without a copy. `swap(s[l++], s[r--])` swaps first and then moves both pointers.',
      java: 'Strings are immutable, so work on `toCharArray()` and build a new `String` from it at the end.',
      js: 'Spreading a string, `[...s]`, splits it into characters. A `Set` built from a string holds its characters.',
      rust: '`into_bytes()` reuses the String\'s buffer without copying, and `slice::swap` swaps two positions. `saturating_sub` avoids underflow for an empty string.',
    },
  },
  'reverse-words-in-a-string': {
    cpp: `class Solution {
public:
    string reverseWords(string s) {
        istringstream in(s);
        vector<string> words; @@2
        for (string w; in >> w; )               // >> skips any run of spaces @@2
            words.push_back(w); @@2
        reverse(words.begin(), words.end()); @@3,4,5,6,7
        string res; @@8
        for (size_t i = 0; i < words.size(); i++) @@8
            res += (i ? " " : "") + words[i]; @@8
        return res; @@8
    }
};`,
    java: `class Solution {
    public String reverseWords(String s) {
        String[] words = s.trim().split("\\\\s+"); @@2
        int l = 0, r = words.length - 1; @@3
        while (l < r) { @@4
            String t = words[l]; words[l] = words[r]; words[r] = t; @@5
            l++; @@6
            r--; @@7
        }
        return String.join(" ", words); @@8
    }
}`,
    js: `function reverseWords(s) {
    const words = s.trim().split(/\\s+/);  // trim first, or a leading space gives an empty word @@2
    let l = 0, r = words.length - 1; @@3
    while (l < r) { @@4
        [words[l], words[r]] = [words[r], words[l]]; @@5
        l++; @@6
        r--; @@7
    }
    return words.join(' '); @@8
}`,
    rust: `impl Solution {
    pub fn reverse_words(s: String) -> String {
        let mut words: Vec<&str> = s.split_whitespace().collect(); @@2
        words.reverse(); @@3,4,5,6,7
        words.join(" ") @@8
    }
}`,
    notes: {
      cpp: 'Reading from an `istringstream` with `>>` skips whitespace runs, just like Python\'s `split()`. `std::reverse` does the two-pointer swap for you.',
      java: '`split("\\\\s+")` on a trimmed string acts like Python\'s `split()`. Without `trim()`, a leading space produces an empty first word.',
      js: 'Splitting on the regex `/\\s+/` handles repeated spaces, and `trim()` removes the empty strings that leading or trailing spaces would create.',
      rust: '`split_whitespace()` is exactly Python\'s `split()`. The words are `&str` slices that borrow `s`, so nothing is copied until the `join`.',
    },
  },
  'increasing-triplet-subsequence': {
    cpp: `class Solution {
public:
    bool increasingTriplet(vector<int>& nums) {
        int first = INT_MAX, second = INT_MAX; @@2
        for (int x : nums) { @@3
            if (x <= first) @@4
                first = x;                      // smallest so far @@5
            else if (x <= second) @@6
                second = x;                     // smallest with something smaller before it @@7
            else @@8
                return true;                    // x > second > first @@9
        }
        return false; @@10
    }
};`,
    java: `class Solution {
    public boolean increasingTriplet(int[] nums) {
        int first = Integer.MAX_VALUE, second = Integer.MAX_VALUE; @@2
        for (int x : nums) { @@3
            if (x <= first) @@4
                first = x;                      // smallest so far @@5
            else if (x <= second) @@6
                second = x;                     // smallest with something smaller before it @@7
            else @@8
                return true;                    // x > second > first @@9
        }
        return false; @@10
    }
}`,
    js: `function increasingTriplet(nums) {
    let first = Infinity, second = Infinity; @@2
    for (const x of nums) { @@3
        if (x <= first) @@4
            first = x;                      // smallest so far @@5
        else if (x <= second) @@6
            second = x;                     // smallest with something smaller before it @@7
        else @@8
            return true;                    // x > second > first @@9
    }
    return false; @@10
}`,
    rust: `impl Solution {
    pub fn increasing_triplet(nums: Vec<i32>) -> bool {
        let (mut first, mut second) = (i32::MAX, i32::MAX); @@2
        for x in nums { @@3
            if x <= first { @@4
                first = x;                      // smallest so far @@5
            } else if x <= second { @@6
                second = x;                     // smallest with something smaller before it @@7
            } else { @@8
                return true;                    // x > second > first @@9
            }
        }
        false @@10
    }
}`,
    notes: {
      cpp: '`INT_MAX` stands in for infinity. Using `<=` means a value equal to INT_MAX can never wrongly count as larger.',
    },
  },
  'string-compression': {
    cpp: `class Solution {
public:
    int compress(vector<char>& chars) {
        int write = 0, read = 0, n = chars.size(); @@2
        while (read < n) { @@3
            char ch = chars[read]; @@4
            int start = read; @@4
            while (read < n && chars[read] == ch) @@5
                read++; @@6
            chars[write++] = ch; @@7,8
            int count = read - start; @@9
            if (count > 1) @@10
                for (char d : to_string(count)) @@11
                    chars[write++] = d; @@12,13
        }
        return write; @@14
    }
};`,
    java: `class Solution {
    public int compress(char[] chars) {
        int write = 0, read = 0, n = chars.length; @@2
        while (read < n) { @@3
            char ch = chars[read]; @@4
            int start = read; @@4
            while (read < n && chars[read] == ch) @@5
                read++; @@6
            chars[write++] = ch; @@7,8
            int count = read - start; @@9
            if (count > 1) @@10
                for (char d : Integer.toString(count).toCharArray()) @@11
                    chars[write++] = d; @@12,13
        }
        return write; @@14
    }
}`,
    js: `function compress(chars) {
    let write = 0, read = 0; @@2
    while (read < chars.length) { @@3
        const ch = chars[read], start = read; @@4
        while (read < chars.length && chars[read] === ch) @@5
            read++; @@6
        chars[write++] = ch; @@7,8
        const count = read - start; @@9
        if (count > 1) @@10
            for (const d of String(count)) @@11
                chars[write++] = d; @@12,13
    }
    return write; @@14
}`,
    rust: `impl Solution {
    pub fn compress(chars: &mut Vec<char>) -> i32 {
        let (mut write, mut read, n) = (0, 0, chars.len()); @@2
        while read < n { @@3
            let (ch, start) = (chars[read], read); @@4
            while read < n && chars[read] == ch { @@5
                read += 1; @@6
            }
            chars[write] = ch; @@7
            write += 1; @@8
            let count = read - start; @@9
            if count > 1 { @@10
                for d in count.to_string().chars() { @@11
                    chars[write] = d; @@12
                    write += 1; @@13
                }
            }
        }
        write as i32 @@14
    }
}`,
    notes: {
      cpp: '`chars[write++] = ch` writes and then advances, which is two Python lines in one. `to_string(count)` gives the digits.',
      java: '`Integer.toString(count).toCharArray()` splits the count into its digit characters.',
      rust: 'LeetCode passes `&mut Vec<char>`, and each `char` is a full Unicode scalar, so writing digits back is a plain assignment.',
    },
  },
  'move-zeroes': {
    cpp: `class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int write = 0;                          // next slot for a non-zero @@2
        for (int read = 0; read < (int)nums.size(); read++) @@3
            if (nums[read] != 0) @@4
                swap(nums[write++], nums[read]); @@5,6
    }
};`,
    java: `class Solution {
    public void moveZeroes(int[] nums) {
        int write = 0;                          // next slot for a non-zero @@2
        for (int read = 0; read < nums.length; read++) @@3
            if (nums[read] != 0) { @@4
                int t = nums[write]; nums[write] = nums[read]; nums[read] = t; @@5
                write++; @@6
            }
    }
}`,
    js: `function moveZeroes(nums) {
    let write = 0;                          // next slot for a non-zero @@2
    for (let read = 0; read < nums.length; read++) @@3
        if (nums[read] !== 0) { @@4
            [nums[write], nums[read]] = [nums[read], nums[write]]; @@5
            write++; @@6
        }
}`,
    rust: `impl Solution {
    pub fn move_zeroes(nums: &mut Vec<i32>) {
        let mut write = 0;                      // next slot for a non-zero @@2
        for read in 0..nums.len() { @@3
            if nums[read] != 0 { @@4
                nums.swap(write, read); @@5
                write += 1; @@6
            }
        }
    }
}`,
    notes: {
      cpp: '`std::stable_partition(nums.begin(), nums.end(), [](int x) { return x != 0; })` does the same job in one line.',
      rust: '`slice::swap(i, j)` swaps two positions. Writing `nums[a], nums[b] = ...` would need two mutable borrows of the vector at once.',
    },
  },
  'is-subsequence': {
    cpp: `class Solution {
public:
    bool isSubsequence(string s, string t) {
        size_t i = 0;                           // next char of s to match @@2
        for (char ch : t) @@3
            if (i < s.size() && s[i] == ch) @@4
                i++; @@5
        return i == s.size(); @@6
    }
};`,
    java: `class Solution {
    public boolean isSubsequence(String s, String t) {
        int i = 0;                              // next char of s to match @@2
        for (char ch : t.toCharArray()) @@3
            if (i < s.length() && s.charAt(i) == ch) @@4
                i++; @@5
        return i == s.length(); @@6
    }
}`,
    js: `function isSubsequence(s, t) {
    let i = 0;                              // next char of s to match @@2
    for (const ch of t) @@3
        if (i < s.length && s[i] === ch) @@4
            i++; @@5
    return i === s.length; @@6
}`,
    rust: `impl Solution {
    pub fn is_subsequence(s: String, t: String) -> bool {
        let s = s.as_bytes();
        let mut i = 0;                          // next char of s to match @@2
        for &ch in t.as_bytes() { @@3
            if i < s.len() && s[i] == ch { @@4
                i += 1; @@5
            }
        }
        i == s.len() @@6
    }
}`,
    notes: { rust: 'A one-liner also works: `let mut it = t.chars(); s.chars().all(|c| it.any(|x| x == c))`. Each `any` call keeps consuming the same iterator, so later characters are searched only after earlier matches.' },
  },
  'max-number-of-k-sum-pairs': {
    cpp: `class Solution {
public:
    int maxOperations(vector<int>& nums, int k) {
        sort(nums.begin(), nums.end()); @@2
        int l = 0, r = (int)nums.size() - 1, ops = 0; @@3
        while (l < r) { @@4
            int s = nums[l] + nums[r]; @@5
            if (s == k) { @@6
                ops++; @@7
                l++; @@8
                r--; @@9
            } else if (s < k) @@10
                l++; @@11
            else @@12
                r--; @@13
        }
        return ops; @@14
    }
};`,
    java: `class Solution {
    public int maxOperations(int[] nums, int k) {
        Arrays.sort(nums); @@2
        int l = 0, r = nums.length - 1, ops = 0; @@3
        while (l < r) { @@4
            int s = nums[l] + nums[r]; @@5
            if (s == k) { @@6
                ops++; @@7
                l++; @@8
                r--; @@9
            } else if (s < k) @@10
                l++; @@11
            else @@12
                r--; @@13
        }
        return ops; @@14
    }
}`,
    js: `function maxOperations(nums, k) {
    nums.sort((a, b) => a - b); @@2
    let l = 0, r = nums.length - 1, ops = 0; @@3
    while (l < r) { @@4
        const s = nums[l] + nums[r]; @@5
        if (s === k) { @@6
            ops++; @@7
            l++; @@8
            r--; @@9
        } else if (s < k) @@10
            l++; @@11
        else @@12
            r--; @@13
    }
    return ops; @@14
}`,
    rust: `impl Solution {
    pub fn max_operations(mut nums: Vec<i32>, k: i32) -> i32 {
        nums.sort_unstable(); @@2
        let (mut l, mut r, mut ops) = (0, nums.len() - 1, 0); @@3
        while l < r { @@4
            let s = nums[l] + nums[r]; @@5
            if s == k { @@6
                ops += 1; @@7
                l += 1; @@8
                r -= 1; @@9
            } else if s < k { @@10
                l += 1; @@11
            } else { @@12
                r -= 1; @@13
            }
        }
        ops @@14
    }
}`,
    notes: {
      js: 'Numbers need the `(a, b) => a - b` comparator. The default sort compares them as strings.',
      rust: '`r -= 1` can\'t underflow here: when `r` reaches 0, `l < r` is already false.',
    },
  },
}
