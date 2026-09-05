import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST = "int|void|char|bool|string|vector|size_t|for|while|if|else|return|using|namespace|NULL|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl";
const KW = new RegExp(`^(?:${KW_LIST})$`);
const TOKEN_SPLIT = new RegExp(`(#include\\s*<[^>]+>|"[^"]*"|'[^']*'|\\b(?:${KW_LIST}|\\d+)\\b)`, "g");

function highlightTokens(text) {
  if (!text) return null;
  return text.split(TOKEN_SPLIT).map((p, i) => {
    if (!p) return null;
    const c = p[0];
    const cls =
      c === "#"
        ? "text-blue-700 font-semibold"
        : c === '"' || c === "'"
        ? "text-emerald-700 font-semibold"
        : /\d/.test(c)
        ? "text-amber-800 font-semibold"
        : KW.test(p)
        ? "text-blue-700 font-semibold"
        : "text-slate-900";
    return <span key={i} className={cls}>{p}</span>;
  });
}

function highlightLine(line) {
  if (!line) return "\u00A0";
  const c = line.indexOf("//");
  if (c !== -1) {
    return (
      <>
        {highlightTokens(line.slice(0, c))}
        <span className="text-slate-500 italic font-medium">{line.slice(c)}</span>
      </>
    );
  }
  return highlightTokens(line);
}

function EditorialCode({ title, language = "C", code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const lines = code.trim().split("\n");

  return (
    <div className="w-full pt-3 pb-1 border-t border-slate-200 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-4 pb-2 mb-1.5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="text-[11px] sm:text-xs font-mono text-blue-700 uppercase tracking-wider font-bold">
            {language}
          </span>
          <span className="text-slate-400 text-xs">/</span>
          <h4 className="text-xs sm:text-sm lg:text-base font-bold text-slate-900 tracking-tight font-mono">
            {title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="group inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border-b border-slate-300 hover:border-slate-900 pb-0.5 font-medium"
        >
          <span>{copied ? "✓ Copied" : "Copy"}</span>
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">↗</span>
        </button>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-hidden">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className="flex items-start hover:bg-slate-100/70 py-[1px] -mx-2 px-2 rounded transition-colors"
          >
            <span className="text-slate-500 text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-3 sm:pr-4 pt-0.5 font-medium">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="text-slate-900 whitespace-pre-wrap break-words flex-1 font-mono">
              {highlightLine(line)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── LIGHT THEME PRIMITIVES & EDITORIAL HELPERS ── */

function SectionMarker({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-600 mb-2.5 font-mono font-bold">
      <span className="h-px w-8 bg-slate-400" />
      {children}
    </div>
  );
}

function Section({ children, id, className = "" }) {
  return (
    <section
      id={id}
      className={`w-full py-10 sm:py-14 border-t border-slate-200/90 first:border-t-0 first:pt-0 scroll-mt-20 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({ children, marker }) {
  return (
    <div className="mb-6 sm:mb-8">
      {marker && <SectionMarker>{marker}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
        {children}
      </h2>
    </div>
  );
}

function EditorialCard({ children, className = "" }) {
  return (
    <div
      style={{ alignSelf: "start", height: "fit-content" }}
      className={`w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs self-start h-fit ${className}`}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }) {
  return (
    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-3 flex items-center justify-between">
      {children}
    </h3>
  );
}

function NoteBox({ children, className = "" }) {
  return (
    <div
      style={{ alignSelf: "start", height: "fit-content" }}
      className={`rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs self-start h-fit ${className}`}
    >
      {children}
    </div>
  );
}

function TipBox({ children, className = "" }) {
  return (
    <div
      style={{ alignSelf: "start", height: "fit-content" }}
      className={`rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs self-start h-fit ${className}`}
    >
      {children}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
          <span className="text-blue-700 font-bold mt-1 shrink-0 text-xs">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <span className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${colors[color] || colors.cyan}`}>
      {children}
    </span>
  );
}

/* ── PRESERVED STRINGS CODE SNIPPETS ── */

const CODE_DECLARATION_C = `// Method 1 — char array with size
char str1[6] = "Hello";   // stores H,E,L,L,O,\\0

// Method 2 — char array without size (auto-sized)
char str2[] = "Hello";

// Method 3 — char pointer (string literal, read-only)
char* str3 = "Hello";

// Method 4 — character by character
char str4[6] = {'H','e','l','l','o','\\0'};`;

const CODE_DECLARATION_CPP = `#include <string>
using namespace std;

string s1 = "Hello";           // assignment
string s2("World");             // constructor
string s3(5, 'A');              // "AAAAA"
string s4 = s1 + " " + s2;     // "Hello World"`;

const CODE_TRAVERSAL = `#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "Hello";

    // Method 1 — using index
    for (int i = 0; i < strlen(str); i++) {
        printf("%c ", str[i]);
    }

    // Method 2 — using pointer until null terminator
    char* p = str;
    while (*p != '\\0') {
        printf("%c ", *p);
        p++;
    }

    return 0;
}`;

const CODE_STRLEN = `#include <stdio.h>

// Custom strlen — how it works internally
int myStrlen(char* s) {
    int count = 0;
    while (s[count] != '\\0') {
        count++;
    }
    return count;
}

int main() {
    char str[] = "Hello";
    printf("Length = %d\\n", myStrlen(str));  // 5
    return 0;
}`;

const CODE_REVERSE = `#include <stdio.h>
#include <string.h>

void reverseString(char* s) {
    int left = 0;
    int right = strlen(s) - 1;

    while (left < right) {
        // swap characters
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
}

int main() {
    char str[] = "Hello";
    reverseString(str);
    printf("%s\\n", str);  // olleH
    return 0;
}`;

const CODE_STRCAT = `#include <stdio.h>
#include <string.h>

// Custom strcat — how it works internally
void myStrcat(char* dest, char* src) {
    int i = strlen(dest);  // go to end of dest
    int j = 0;
    while (src[j] != '\\0') {
        dest[i] = src[j];
        i++;
        j++;
    }
    dest[i] = '\\0';  // null terminate
}

int main() {
    char s1[20] = "Hello ";
    char s2[] = "World";
    myStrcat(s1, s2);
    printf("%s\\n", s1);  // Hello World
    return 0;
}`;

const CODE_STRCMP = `#include <stdio.h>

// Custom strcmp — how it works internally
int myStrcmp(char* s1, char* s2) {
    while (*s1 != '\\0' && *s2 != '\\0') {
        if (*s1 != *s2)
            return *s1 - *s2;  // negative, 0, or positive
        s1++;
        s2++;
    }
    return *s1 - *s2;
}

int main() {
    char a[] = "apple";
    char b[] = "apple";
    char c[] = "mango";

    printf("%d\\n", myStrcmp(a, b));  // 0 — equal
    printf("%d\\n", myStrcmp(a, c));  // negative — apple < mango
    return 0;
}`;

const CODE_STRCPY = `#include <stdio.h>

// Custom strcpy — how it works internally
void myStrcpy(char* dest, char* src) {
    int i = 0;
    while (src[i] != '\\0') {
        dest[i] = src[i];
        i++;
    }
    dest[i] = '\\0';  // null terminate
}

int main() {
    char src[] = "Hello";
    char dest[10];
    myStrcpy(dest, src);
    printf("%s\\n", dest);  // Hello
    return 0;
}`;

const CODE_PALINDROME = `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

bool isPalindrome(char* s) {
    int left = 0;
    int right = strlen(s) - 1;

    while (left < right) {
        if (s[left] != s[right])
            return false;
        left++;
        right--;
    }
    return true;
}

int main() {
    printf("%s\\n", isPalindrome("racecar") ? "Yes" : "No");  // Yes
    printf("%s\\n", isPalindrome("hello")   ? "Yes" : "No");  // No
    return 0;
}`;

const CODE_ANAGRAM = `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

bool isAnagram(char* s1, char* s2) {
    if (strlen(s1) != strlen(s2)) return false;

    int freq[256] = {0};  // frequency array for all ASCII chars

    for (int i = 0; s1[i] != '\\0'; i++) freq[(int)s1[i]]++;
    for (int i = 0; s2[i] != '\\0'; i++) freq[(int)s2[i]]--;

    for (int i = 0; i < 256; i++)
        if (freq[i] != 0) return false;

    return true;
}

int main() {
    printf("%s\\n", isAnagram("listen", "silent") ? "Anagram" : "Not Anagram");  // Anagram
    printf("%s\\n", isAnagram("hello",  "world")  ? "Anagram" : "Not Anagram");  // Not Anagram
    return 0;
}`;

const CODE_NAIVE_SEARCH = `#include <stdio.h>
#include <string.h>

void naiveSearch(char* text, char* pattern) {
    int n = strlen(text);
    int m = strlen(pattern);

    for (int i = 0; i <= n - m; i++) {
        int j;
        for (j = 0; j < m; j++) {
            if (text[i + j] != pattern[j])
                break;
        }
        if (j == m)
            printf("Pattern found at index %d\\n", i);
    }
}

int main() {
    char text[]    = "AABAACAADAABAABA";
    char pattern[] = "AABA";
    naiveSearch(text, pattern);
    return 0;
}`;

const CODE_KMP_LPS = `void computeLPS(char* pattern, int m, int* lps) {
    int len = 0;   // length of previous longest prefix suffix
    lps[0] = 0;    // lps[0] is always 0
    int i = 1;

    while (i < m) {
        if (pattern[i] == pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0)
                len = lps[len - 1];  // don't increment i
            else {
                lps[i] = 0;
                i++;
            }
        }
    }
}`;

const CODE_KMP_SEARCH = `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

void KMPSearch(char* text, char* pattern) {
    int n = strlen(text);
    int m = strlen(pattern);

    int* lps = (int*)malloc(m * sizeof(int));
    computeLPS(pattern, m, lps);

    int i = 0;  // index for text
    int j = 0;  // index for pattern

    while (i < n) {
        if (pattern[j] == text[i]) {
            i++;
            j++;
        }
        if (j == m) {
            printf("Pattern found at index %d\\n", i - j);
            j = lps[j - 1];  // use LPS to skip
        } else if (i < n && pattern[j] != text[i]) {
            if (j != 0)
                j = lps[j - 1];
            else
                i++;
        }
    }
    free(lps);
}

int main() {
    char text[]    = "AABAACAADAABAABA";
    char pattern[] = "AABA";
    KMPSearch(text, pattern);
    return 0;
}`;

/* ── PRESERVED QUIZ QUESTIONS & COMPONENT ── */

const questions = [
  {
    question: "What is the time complexity of finding the length of a string in C using strlen()?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "strlen() traverses the string character by character until it finds the null terminator '\\0', so it takes O(n) time.",
  },
  {
    question: "Which character marks the end of a string in C?",
    options: ["'#'", "'$'", "'\\0'", "'\\n'"],
    answer: "'\\0'",
    explanation: "C strings are null-terminated. The '\\0' (null character) at the end tells functions where the string ends.",
  },
  {
    question: "What is the time complexity of naive pattern matching?",
    options: ["O(n)", "O(m)", "O(n×m)", "O(n log n)"],
    answer: "O(n×m)",
    explanation: "For each of the n positions in the text, we compare up to m characters of the pattern — giving O(n×m) worst case.",
  },
  {
    question: "What is the time complexity of the KMP algorithm?",
    options: ["O(n×m)", "O(n + m)", "O(n log m)", "O(m²)"],
    answer: "O(n + m)",
    explanation: "KMP preprocesses the pattern in O(m) to build the failure function, then searches in O(n) — total O(n + m).",
  },
  {
    question: "Which of the following is NOT a string operation?",
    options: ["Concatenation", "Traversal", "Heapify", "Comparison"],
    answer: "Heapify",
    explanation: "Heapify is a heap data structure operation. Concatenation, traversal, and comparison are all standard string operations.",
  },
  {
    question: "What does strcmp() return when two strings are equal?",
    options: ["1", "-1", "0", "true"],
    answer: "0",
    explanation: "strcmp() returns 0 when both strings are identical, a negative value if the first is lexicographically smaller, and positive if larger.",
  },
  {
    question: "What is the space complexity of reversing a string in-place?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: "O(1)",
    explanation: "In-place reversal uses two pointers swapping characters — no extra space needed beyond a single temp variable.",
  },
  {
    question: "In C++, which class is used to work with strings?",
    options: ["String", "std::string", "char[]", "StringBuffer"],
    answer: "std::string",
    explanation: "std::string is the standard C++ string class defined in <string>. It handles memory automatically unlike char arrays.",
  },
  {
    question: "What is an anagram?",
    options: [
      "A string that reads the same forward and backward",
      "Two strings with the same characters in any order",
      "A string with no repeated characters",
      "A string with all vowels",
    ],
    answer: "Two strings with the same characters in any order",
    explanation: "Anagrams are words/strings that contain exactly the same characters with the same frequencies, just rearranged.",
  },
  {
    question: "What is the best approach to check if a string is a palindrome?",
    options: [
      "Sort and compare",
      "Two pointer from both ends",
      "Reverse and compare",
      "Both B and C are correct",
    ],
    answer: "Both B and C are correct",
    explanation: "Both two-pointer (O(1) space) and reverse-and-compare (O(n) space) correctly detect palindromes. Two-pointer is more space-efficient.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = questions[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const color = pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-red-700";
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{emoji}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2">
          Quiz Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {questions.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections above and retake the quiz — aim for 80%+ to master Strings!
          </p>
        )}
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
        >
          <span>↻ RESTART QUIZ</span>
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
      <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {questions.length}
        </span>
      </div>

      <p className="text-xs text-blue-700 font-bold mb-2 tracking-wider uppercase font-mono">
        QUESTION {current + 1}
      </p>
      <h3 className="text-base sm:text-lg lg:text-xl text-slate-900 mb-5 leading-relaxed font-bold">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected) {
            if (opt === q.answer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold";
              badgeStyle = "border-emerald-400 bg-emerald-100 text-emerald-900";
            } else if (opt === selected) {
              style = "border-red-400 bg-red-50 text-red-950 ring-1 ring-red-300 font-semibold";
              badgeStyle = "border-red-300 bg-red-100 text-red-900";
            } else {
              style = "border-slate-200 bg-slate-50 text-slate-500 opacity-60";
              badgeStyle = "border-slate-200 bg-transparent text-slate-400";
            }
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(opt)}
              disabled={!!selected}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[50px] ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-5 font-mono text-xs leading-relaxed">
          <p className="text-slate-800">
            <span className={`font-bold mr-2 ${selected === q.answer ? "text-emerald-700" : "text-red-700"}`}>
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </p>
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
          >
            <span>{current + 1 < questions.length ? "Next Question →" : "See Results"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ── CONSTANTS FOR SECTIONS ── */

const JUMP_LINKS = [
  ["Definition", "#definition"],
  ["Characteristics", "#characteristics"],
  ["Pros & Cons", "#adv-disadv"],
  ["Types", "#types"],
  ["Declaration", "#declaration"],
  ["Operations", "#operations"],
  ["Built-in Functions", "#functions"],
  ["Palindrome", "#palindrome"],
  ["Anagram", "#anagram"],
  ["Pattern Matching", "#pattern"],
  ["Complexity", "#complexity"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
  ["Algorithms", "#algorithms"],
];

const TYPES_DATA = [
  {
    name: "Fixed-Length String",
    desc: "Stored in a char array of fixed size. Unused positions padded with '\\0'.",
    eg: 'char s[10] = "Hello";',
  },
  {
    name: "Variable-Length String",
    desc: "Length determined by position of null terminator, not array size.",
    eg: 'char s[] = "Hello";',
  },
  {
    name: "Dynamic String (C++)",
    desc: "std::string — grows and shrinks automatically, manages its own memory.",
    eg: 'string s = "Hello";',
  },
  {
    name: "Immutable String (Java/Python)",
    desc: "Once created, cannot be modified. Any change creates a new string object.",
    eg: 's = "Hello"  # Python',
  },
];

const BUILTIN_FUNCTIONS = [
  ["strlen(s)", "Returns length of string", "O(n)", 'strlen("Hello") → 5'],
  ["strcpy(d,s)", "Copies s into d", "O(n)", 'strcpy(dest, "Hi")'],
  ["strcat(d,s)", "Appends s to end of d", "O(n)", 'strcat(s1, s2)'],
  ["strcmp(s1,s2)", "Compares two strings", "O(n)", "strcmp(a,b) → 0"],
  ["strchr(s,c)", "Finds first occurrence of char c", "O(n)", "strchr(s, 'l')"],
  ["strstr(s,t)", "Finds substring t in s", "O(n×m)", 'strstr(s, "ell")'],
  ["strlwr(s)", "Converts to lowercase", "O(n)", 'strlwr("HELLO")'],
  ["strupr(s)", "Converts to uppercase", "O(n)", 'strupr("hello")'],
  ["strrev(s)", "Reverses the string", "O(n)", 'strrev("Hello")'],
];

const COMPLEXITY_DATA = [
  ["Access character by index", "O(1)", "O(1)"],
  ["Traversal", "O(n)", "O(1)"],
  ["Length (strlen)", "O(n)", "O(1)"],
  ["Copy (strcpy)", "O(n)", "O(n)"],
  ["Concatenation (strcat)", "O(n + m)", "O(1)"],
  ["Comparison (strcmp)", "O(n)", "O(1)"],
  ["Reversal (in-place)", "O(n)", "O(1)"],
  ["Palindrome Check", "O(n)", "O(1)"],
  ["Anagram Check", "O(n)", "O(1)"],
  ["Naive Pattern Matching", "O(n × m)", "O(1)"],
  ["KMP Pattern Matching", "O(n + m)", "O(m)"],
];

const INTERVIEW_DATA = [
  [1, "Reverse a String", "reverse-string"],
  [2, "Check if String is Palindrome", "valid-palindrome"],
  [3, "Check if Two Strings are Anagram", "valid-anagram"],
  [4, "Find First Non-Repeating Character", "first-unique-character-in-a-string"],
  [5, "Count Occurrences of a Character", null],
  [6, "Remove Duplicates from a String", null],
  [7, "Find Longest Common Prefix", "longest-common-prefix"],
  [8, "Implement strstr() / indexOf()", "find-the-index-of-the-first-occurrence-in-a-string"],
  [9, "Check if String is Rotation of Another", null],
  [10, "Longest Palindromic Substring", "longest-palindromic-substring"],
];

const LEETCODE_DATA = [
  { num: 344, title: "Reverse String", diff: "Easy", tag: "Two Pointer", slug: "reverse-string" },
  { num: 125, title: "Valid Palindrome", diff: "Easy", tag: "Two Pointer", slug: "valid-palindrome" },
  { num: 242, title: "Valid Anagram", diff: "Easy", tag: "Hashing", slug: "valid-anagram" },
  { num: 387, title: "First Unique Character", diff: "Easy", tag: "Hashing", slug: "first-unique-character-in-a-string" },
  { num: 3, title: "Longest Unique Substring", diff: "Medium", tag: "Sliding Window", slug: "longest-substring-without-repeating-characters" },
  { num: 5, title: "Longest Palindrome", diff: "Medium", tag: "DP / Expand", slug: "longest-palindromic-substring" },
  { num: 28, title: "Find First Occurrence", diff: "Easy", tag: "KMP", slug: "find-the-index-of-the-first-occurrence-in-a-string" },
  { num: 49, title: "Group Anagrams", diff: "Medium", tag: "Hashing", slug: "group-anagrams" },
  { num: 76, title: "Minimum Window", diff: "Hard", tag: "Sliding Window", slug: "minimum-window-substring" },
  { num: 10, title: "Regex Matching", diff: "Hard", tag: "DP", slug: "regular-expression-matching" },
  { num: 8, title: "String to Integer", diff: "Medium", tag: "Parsing", slug: "string-to-integer-atoi" },
  { num: 14, title: "Longest Common Prefix", diff: "Easy", tag: "String", slug: "longest-common-prefix" },
];

const ALGORITHMS_DATA = [
  { name: "KMP Algorithm", use: "Pattern matching in O(n + m)" },
  { name: "Rabin-Karp", use: "Pattern matching using hashing" },
  { name: "Z Algorithm", use: "Pattern matching in O(n + m)" },
  { name: "Boyer-Moore", use: "Fast practical pattern matching" },
  { name: "Sliding Window", use: "Substring problems with constraints" },
  { name: "Two Pointer", use: "Palindrome, reversal, anagram" },
  { name: "Hashing", use: "Anagram, frequency, duplicates" },
  { name: "Dynamic Programming", use: "LCS, Edit Distance, Palindrome DP" },
];

const REVISION_DATA = [
  "String = sequence of characters in contiguous memory",
  "C strings end with null terminator '\\0'",
  "char str[6] for 'Hello' — always +1 for '\\0'",
  "Access by index = O(1)",
  "strlen(), strcpy(), strcat(), strcmp() = O(n)",
  "Palindrome → two pointer → O(n) time O(1) space",
  "Anagram → frequency array → O(n) time O(1) space",
  "Naive pattern matching = O(n × m)",
  "KMP pattern matching = O(n + m) — GATE favourite",
  "LPS array is the key to understanding KMP",
  "std::string in C++ manages memory automatically",
  "Always check lengths before comparing/anagram checks",
];

/* ── INTERACTIVE ALGORITHM VISUALIZERS (NATURAL HEIGHT & CLEAR POINTERS) ── */

function ReverseVisualizer() {
  const steps = [
    {
      arr: ["H", "E", "L", "L", "O"],
      left: 0,
      right: 4,
      desc: "Initialize LEFT=0 ('H') and RIGHT=4 ('O') directly above string boundaries.",
      action: "Targeting indices 0 & 4 for swap.",
      stepLabel: "STEP 1: INITIALIZE POINTERS",
      status: "INIT",
      swapping: false,
    },
    {
      arr: ["H", "E", "L", "L", "O"],
      left: 0,
      right: 4,
      desc: "Swapping 'H' at index 0 with 'O' at index 4 in-place.",
      action: "SWAPPING: 'H' ↔ 'O'",
      stepLabel: "STEP 2: SWAP END ELEMENTS",
      status: "SWAPPING",
      swapping: true,
      swapPair: [0, 4],
    },
    {
      arr: ["O", "E", "L", "L", "H"],
      left: 1,
      right: 3,
      desc: "Swap complete! Pointers move: LEFT advances to 1 ('E'), RIGHT decrements to 3 ('L').",
      action: "Targeting indices 1 & 3 for next swap.",
      stepLabel: "STEP 3: ADVANCE POINTERS",
      status: "ADVANCE 1",
      swapped: [0, 4],
      swapping: false,
    },
    {
      arr: ["O", "E", "L", "L", "H"],
      left: 1,
      right: 3,
      desc: "Swapping 'E' at index 1 with 'L' at index 3 in-place.",
      action: "SWAPPING: 'E' ↔ 'L'",
      stepLabel: "STEP 4: SWAP INNER ELEMENTS",
      status: "SWAPPING",
      swapping: true,
      swapPair: [1, 3],
    },
    {
      arr: ["O", "L", "L", "E", "H"],
      left: 2,
      right: 2,
      desc: "Pointers met at middle index 2 (LEFT >= RIGHT). In-place reversal complete!",
      action: "REVERSAL COMPLETE: 'OLLEH' ✓",
      stepLabel: "STEP 5: TERMINATION",
      status: "DONE",
      swapped: [0, 1, 3, 4],
      swapping: false,
    },
  ];

  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1700);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[curr];

  return (
    <EditorialCard className="self-start h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>

      <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1 font-mono">
        Two-Pointer String Reversal
      </h4>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.desc}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3">
        {/* Pointers track directly above cells */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {s.arr.map((char, i) => {
            const isLeft = s.left === i;
            const isRight = s.right === i;
            const isSwapping = s.swapping && s.swapPair && s.swapPair.includes(i);
            const isSwapped = s.swapped && s.swapped.includes(i);

            let cellBg = "bg-white border-slate-300 text-slate-800";
            if (isSwapping) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 ring-2 ring-amber-400 scale-105";
            } else if (isSwapped) {
              cellBg = "bg-emerald-50 border-emerald-400 text-emerald-900 font-extrabold";
            } else if (isLeft && isRight) {
              cellBg = "bg-purple-50 border-purple-400 text-purple-900 ring-2 ring-purple-300";
            } else if (isLeft || isRight) {
              cellBg = "bg-blue-50 border-blue-400 text-blue-900 ring-2 ring-blue-300";
            }

            return (
              <div key={i} className="flex flex-col items-center">
                {/* Pointer Label & Arrow directly above element */}
                <div className="h-10 flex flex-col items-center justify-end pb-1 transition-all duration-200">
                  {isLeft && isRight ? (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-purple-700 bg-purple-100 px-1.5 py-0.2 rounded border border-purple-300 shadow-2xs">
                        L=R
                      </span>
                      <span className="text-purple-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  ) : isLeft ? (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded border border-blue-300 shadow-2xs">
                        LEFT
                      </span>
                      <span className="text-blue-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  ) : isRight ? (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded border border-amber-300 shadow-2xs">
                        RIGHT
                      </span>
                      <span className="text-amber-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  ) : (
                    <div className="h-4" />
                  )}
                </div>

                {/* Element Box */}
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl font-mono text-base sm:text-lg font-bold border transition-all duration-300 shadow-2xs ${cellBg}`}
                >
                  {char}
                </div>
                <span className="text-[11px] font-mono text-slate-500 mt-1">[{i}]</span>
              </div>
            );
          })}
        </div>

        {/* Action / Swap Indicator */}
        <div className="mt-2.5 text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border transition-all ${
              s.status === "DONE"
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : s.swapping
                ? "bg-amber-100 text-amber-900 border-amber-400 animate-pulse"
                : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            {s.action}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

function PalindromeVisualizer() {
  const [testMode, setTestMode] = useState("match"); // 'match' | 'mismatch'

  const matchSteps = [
    {
      arr: ["r", "a", "c", "e", "c", "a", "r"],
      left: 0,
      right: 6,
      stepLabel: "STEP 1: INITIALIZE POINTERS",
      desc: "LEFT at index 0 ('r'), RIGHT at index 6 ('r'). Compare s[0] == s[6].",
      comparing: "'r' === 'r'",
      result: "MATCH ✓",
      match: true,
      done: false,
    },
    {
      arr: ["r", "a", "c", "e", "c", "a", "r"],
      left: 1,
      right: 5,
      stepLabel: "STEP 2: ADVANCE TOWARD CENTER",
      desc: "LEFT advances to 1 ('a'), RIGHT moves to 5 ('a'). Compare s[1] == s[5].",
      comparing: "'a' === 'a'",
      result: "MATCH ✓",
      match: true,
      done: false,
    },
    {
      arr: ["r", "a", "c", "e", "c", "a", "r"],
      left: 2,
      right: 4,
      stepLabel: "STEP 3: COMPARE INNER CHARACTERS",
      desc: "LEFT advances to 2 ('c'), RIGHT moves to 4 ('c'). Compare s[2] == s[4].",
      comparing: "'c' === 'c'",
      result: "MATCH ✓",
      match: true,
      done: false,
    },
    {
      arr: ["r", "a", "c", "e", "c", "a", "r"],
      left: 3,
      right: 3,
      stepLabel: "STEP 4: POINTERS MEET",
      desc: "Pointers meet at index 3 ('e'). All pairs matched without violation!",
      comparing: "All characters verified",
      result: "PALINDROME ✓ (O(n) time, O(1) space)",
      match: true,
      done: true,
    },
  ];

  const mismatchSteps = [
    {
      arr: ["r", "a", "c", "e", "x", "a", "r"],
      left: 0,
      right: 6,
      stepLabel: "STEP 1: INITIALIZE POINTERS",
      desc: "LEFT at 0 ('r'), RIGHT at 6 ('r'). Compare s[0] == s[6].",
      comparing: "'r' === 'r'",
      result: "MATCH ✓",
      match: true,
      done: false,
    },
    {
      arr: ["r", "a", "c", "e", "x", "a", "r"],
      left: 1,
      right: 5,
      stepLabel: "STEP 2: ADVANCE POINTERS",
      desc: "LEFT at 1 ('a'), RIGHT at 5 ('a'). Compare s[1] == s[5].",
      comparing: "'a' === 'a'",
      result: "MATCH ✓",
      match: true,
      done: false,
    },
    {
      arr: ["r", "a", "c", "e", "x", "a", "r"],
      left: 2,
      right: 4,
      stepLabel: "STEP 3: MISMATCH DETECTED",
      desc: "LEFT at 2 ('c'), RIGHT at 4 ('x'). Characters do not match!",
      comparing: "'c' ≠ 'x'",
      result: "NOT A PALINDROME ✗",
      match: false,
      done: true,
    },
  ];

  const steps = testMode === "match" ? matchSteps : mismatchSteps;
  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  const handleToggleMode = (mode) => {
    setPlaying(false);
    setTestMode(mode);
    setCurr(0);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1700);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[curr];

  return (
    <EditorialCard className="self-start h-fit">
      {/* Header with Mode Toggle */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-2.5">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleToggleMode("match")}
            className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
              testMode === "match"
                ? "bg-blue-600 text-white border-blue-700"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
            }`}
          >
            "racecar" (Match)
          </button>
          <button
            type="button"
            onClick={() => handleToggleMode("mismatch")}
            className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
              testMode === "mismatch"
                ? "bg-red-600 text-white border-red-700"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
            }`}
          >
            "racexar" (Mismatch)
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-1">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
          Two-Pointer Palindrome Check
        </h4>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.desc}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3">
        {/* Pointers track directly above cells */}
        <div className="flex justify-center gap-1.5 sm:gap-2.5">
          {s.arr.map((char, i) => {
            const isLeft = s.left === i;
            const isRight = s.right === i;
            const isCompared = isLeft || isRight;

            let cellBg = "bg-white border-slate-300 text-slate-800";
            if (isCompared && !s.match) {
              cellBg = "bg-red-100 border-red-500 text-red-900 font-extrabold ring-2 ring-red-400 animate-pulse";
            } else if (s.done && (isLeft || isRight)) {
              cellBg = "bg-purple-50 border-purple-400 text-purple-900 ring-2 ring-purple-300 font-extrabold";
            } else if (isCompared) {
              cellBg = "bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-300 font-extrabold";
            }

            return (
              <div key={i} className="flex flex-col items-center">
                {/* Pointer Label & Arrow directly above element */}
                <div className="h-10 flex flex-col items-center justify-end pb-1 transition-all duration-200">
                  {isLeft && isRight ? (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-purple-700 bg-purple-100 px-1.5 py-0.2 rounded border border-purple-300 shadow-2xs">
                        L=R
                      </span>
                      <span className="text-purple-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  ) : isLeft ? (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded border border-blue-300 shadow-2xs">
                        LEFT
                      </span>
                      <span className="text-blue-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  ) : isRight ? (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded border border-blue-300 shadow-2xs">
                        RIGHT
                      </span>
                      <span className="text-blue-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  ) : (
                    <div className="h-4" />
                  )}
                </div>

                {/* Character Box */}
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl font-mono text-base sm:text-lg font-bold border transition-all duration-200 shadow-2xs ${cellBg}`}
                >
                  {char}
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1">[{i}]</span>
              </div>
            );
          })}
        </div>

        {/* Comparison & Result Indicator */}
        <div className="mt-3 text-center flex items-center justify-center gap-2 flex-wrap">
          <span className="inline-block text-xs font-mono font-semibold px-2.5 py-1 rounded border bg-white border-slate-200 text-slate-700">
            Comparing: <strong>{s.comparing}</strong>
          </span>
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border ${
              s.match
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : "bg-red-50 text-red-800 border-red-300"
            }`}
          >
            {s.result}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

function AnagramVisualizer() {
  const letters = ["e", "i", "l", "n", "s", "t"];
  const steps = [
    {
      action: "Initial State: All 256 ASCII frequency buckets = 0.",
      counts: { e: 0, i: 0, l: 0, n: 0, s: 0, t: 0 },
      highlight: null,
      str1Idx: null,
      str2Idx: null,
      stepLabel: "STEP 1: INITIALIZE BUCKETS",
      desc: "Checking if 'listen' and 'silent' are anagrams. Scanning String A first.",
    },
    {
      action: "String A: char 'l' at index 0 → freq['l'] increments to 1 (+1)",
      counts: { e: 0, i: 0, l: 1, n: 0, s: 0, t: 0 },
      highlight: "l",
      str1Idx: 0,
      str2Idx: null,
      stepLabel: "STEP 2: TALLY STRING A",
      desc: "Pass 1 (+1): Processing char 'l' from String A 'listen'.",
    },
    {
      action: "String A: char 'i' at index 1 → freq['i'] increments to 1 (+1)",
      counts: { e: 0, i: 1, l: 1, n: 0, s: 0, t: 0 },
      highlight: "i",
      str1Idx: 1,
      str2Idx: null,
      stepLabel: "STEP 3: TALLY STRING A",
      desc: "Pass 1 (+1): Processing char 'i' from String A 'listen'.",
    },
    {
      action: "String A: char 's' at index 2 → freq['s'] increments to 1 (+1)",
      counts: { e: 0, i: 1, l: 1, n: 0, s: 1, t: 0 },
      highlight: "s",
      str1Idx: 2,
      str2Idx: null,
      stepLabel: "STEP 4: TALLY STRING A",
      desc: "Pass 1 (+1): Processing char 's' from String A 'listen'.",
    },
    {
      action: "String A: chars 't','e','n' tallied → All letters count = 1 (+1)",
      counts: { e: 1, i: 1, l: 1, n: 1, s: 1, t: 1 },
      highlight: null,
      str1Idx: 5,
      str2Idx: null,
      stepLabel: "STEP 5: STRING A COMPLETE",
      desc: "Pass 1 complete. All characters from 'listen' have been counted (+1).",
    },
    {
      action: "String B: char 's' at index 0 → freq['s'] decrements to 0 (−1)",
      counts: { e: 1, i: 1, l: 1, n: 1, s: 0, t: 1 },
      highlight: "s",
      str1Idx: null,
      str2Idx: 0,
      stepLabel: "STEP 6: DECREMENT STRING B",
      desc: "Pass 2 (−1): Scanning String B 'silent'. Char 's' balances back to 0.",
    },
    {
      action: "String B: char 'i' at index 1 → freq['i'] decrements to 0 (−1)",
      counts: { e: 1, i: 0, l: 1, n: 1, s: 0, t: 1 },
      highlight: "i",
      str1Idx: null,
      str2Idx: 1,
      stepLabel: "STEP 7: DECREMENT STRING B",
      desc: "Pass 2 (−1): Char 'i' balances back to 0.",
    },
    {
      action: "String B: char 'l' at index 2 → freq['l'] decrements to 0 (−1)",
      counts: { e: 1, i: 0, l: 0, n: 1, s: 0, t: 1 },
      highlight: "l",
      str1Idx: null,
      str2Idx: 2,
      stepLabel: "STEP 8: DECREMENT STRING B",
      desc: "Pass 2 (−1): Char 'l' balances back to 0.",
    },
    {
      action: "String B: chars 'e','n','t' processed → All buckets return to 0 (−1)",
      counts: { e: 0, i: 0, l: 0, n: 0, s: 0, t: 0 },
      highlight: null,
      str1Idx: null,
      str2Idx: 5,
      stepLabel: "STEP 9: STRING B COMPLETE",
      desc: "Pass 2 complete. All characters from 'silent' decremented the buckets.",
    },
    {
      action: "Pass 3: All frequencies === 0 → VALID ANAGRAMS ✓",
      counts: { e: 0, i: 0, l: 0, n: 0, s: 0, t: 0 },
      highlight: null,
      str1Idx: null,
      str2Idx: null,
      stepLabel: "STEP 10: VERIFICATION",
      desc: "Every bucket equals exactly 0. Strings are VALID ANAGRAMS (O(n) time, O(1) space).",
      done: true,
    },
  ];

  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1700);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[curr];

  return (
    <EditorialCard className="self-start h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>

      <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1 font-mono">
        Frequency Array Character Processing
      </h4>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.desc}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3">
        {/* Strings with top-down arrows pointing directly at active char */}
        <div className="grid sm:grid-cols-2 gap-3 mb-3 text-xs font-mono">
          {/* String A */}
          <div className="bg-white p-2.5 rounded-lg border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-500 font-bold text-[10px]">STRING A (+1 TALLY)</span>
              {s.str1Idx !== null && (
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">
                  Processing A[{s.str1Idx}]
                </span>
              )}
            </div>
            <div className="flex gap-1 justify-center pt-1">
              {"listen".split("").map((c, i) => {
                const isActive = s.str1Idx === i;
                return (
                  <div key={i} className="flex flex-col items-center">
                    <div className="h-4 flex items-center justify-center">
                      {isActive && <span className="text-blue-700 font-extrabold text-xs leading-none">↓</span>}
                    </div>
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded font-bold transition-all ${
                        isActive
                          ? "bg-blue-600 text-white shadow-xs scale-105"
                          : "bg-slate-100 text-slate-800"
                      }`}
                    >
                      {c}
                    </div>
                    <span className="text-[9px] text-slate-400 mt-0.5">{i}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* String B */}
          <div className="bg-white p-2.5 rounded-lg border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-500 font-bold text-[10px]">STRING B (−1 DECREMENT)</span>
              {s.str2Idx !== null && (
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                  Processing B[{s.str2Idx}]
                </span>
              )}
            </div>
            <div className="flex gap-1 justify-center pt-1">
              {"silent".split("").map((c, i) => {
                const isActive = s.str2Idx === i;
                return (
                  <div key={i} className="flex flex-col items-center">
                    <div className="h-4 flex items-center justify-center">
                      {isActive && <span className="text-amber-700 font-extrabold text-xs leading-none">↓</span>}
                    </div>
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded font-bold transition-all ${
                        isActive
                          ? "bg-amber-600 text-white shadow-xs scale-105"
                          : "bg-slate-100 text-slate-800"
                      }`}
                    >
                      {c}
                    </div>
                    <span className="text-[9px] text-slate-400 mt-0.5">{i}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Frequency Buckets */}
        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
          Live ASCII Frequency Buckets:
        </span>
        <div className="flex justify-between gap-1.5 sm:gap-2">
          {letters.map((char) => {
            const count = s.counts[char];
            const isHighlight = s.highlight === char;
            return (
              <div key={char} className="flex-1 text-center">
                <div
                  className={`py-1.5 rounded-lg border font-mono text-xs sm:text-sm font-bold transition-all duration-200 ${
                    isHighlight
                      ? "bg-blue-100 border-blue-500 text-blue-900 ring-2 ring-blue-300 scale-105"
                      : count > 0
                      ? "bg-amber-50 border-amber-300 text-amber-900"
                      : count === 0
                      ? "bg-white border-slate-300 text-slate-700"
                      : "bg-red-50 border-red-300 text-red-900"
                  }`}
                >
                  {count}
                </div>
                <span className="text-xs font-mono font-bold text-slate-700 block mt-1">
                  '{char}'
                </span>
              </div>
            );
          })}
        </div>

        {/* Status indicator */}
        <div className="mt-3 text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border transition-all ${
              s.done
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            {s.action}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

function NaiveSearchVisualizer() {
  const text = ["A", "A", "B", "A", "A", "C", "A", "A", "D", "A", "A", "B", "A", "A", "B", "A"];
  const pattern = ["A", "A", "B", "A"];

  const steps = [
    {
      shift: 0,
      matched: [0, 1, 2, 3],
      mismatch: null,
      stepLabel: "ATTEMPT 1 (i = 0)",
      desc: "Pattern aligned at shift=0. All 4 characters match text[0..3] ('AABA')!",
      status: "MATCH AT INDEX 0 ✓",
      found: [0],
    },
    {
      shift: 1,
      matched: [0],
      mismatch: 1, // pattern[1] ('A') != text[2] ('B')
      stepLabel: "ATTEMPT 2 (i = 1)",
      desc: "Pattern shifted right by 1. text[1] ('A') matches pattern[0] ('A'), but text[2] ('B') ≠ pattern[1] ('A'). Mismatch!",
      status: "MISMATCH AT j=1 ✗ → SHIFT RIGHT",
      found: [0],
    },
    {
      shift: 2,
      matched: [],
      mismatch: 0, // pattern[0] ('A') != text[2] ('B')
      stepLabel: "ATTEMPT 3 (i = 2)",
      desc: "Pattern shifted to i=2. text[2] ('B') ≠ pattern[0] ('A'). Immediate mismatch!",
      status: "MISMATCH AT j=0 ✗ → SHIFT RIGHT",
      found: [0],
    },
    {
      shift: 9,
      matched: [0, 1, 2, 3],
      mismatch: null,
      stepLabel: "ATTEMPT 10 (i = 9)",
      desc: "Pattern shifted to i=9. All 4 characters match text[9..12] ('AABA')!",
      status: "MATCH AT INDEX 9 ✓",
      found: [0, 9],
    },
    {
      shift: 12,
      matched: [0, 1, 2, 3],
      mismatch: null,
      stepLabel: "ATTEMPT 13 (i = 12)",
      desc: "Pattern shifted to i=12. All 4 characters match text[12..15] ('AABA')!",
      status: "MATCH AT INDEX 12 ✓",
      found: [0, 9, 12],
    },
    {
      shift: 12,
      matched: [0, 1, 2, 3],
      mismatch: null,
      stepLabel: "COMPLETE (3 MATCHES)",
      desc: "Naive scan finished. Total matches found: 3 (at indices 0, 9, 12). Comparisons: O(n × m).",
      status: "SEARCH COMPLETE (INDICES 0, 9, 12) ✓",
      found: [0, 9, 12],
      done: true,
    },
  ];

  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1800);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[curr];

  return (
    <EditorialCard className="self-start h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>

      <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1 font-mono">
        Sliding Window Pattern Alignment
      </h4>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.desc}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3 overflow-x-auto">
        {/* Text strip */}
        <div className="mb-2">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Text String (Length 16):
          </span>
          <div className="flex gap-1 min-w-[340px]">
            {text.map((ch, idx) => {
              const inWindow = idx >= s.shift && idx < s.shift + pattern.length;
              const patternIdx = idx - s.shift;
              const isMatched = inWindow && s.matched.includes(patternIdx);
              const isMismatch = inWindow && s.mismatch === patternIdx;
              const isFound = s.found.includes(idx);

              let cls = "bg-white border-slate-300 text-slate-700";
              if (isMatched) {
                cls = "bg-emerald-100 border-emerald-500 text-emerald-900 font-extrabold";
              } else if (isMismatch) {
                cls = "bg-red-100 border-red-500 text-red-900 font-extrabold";
              } else if (isFound) {
                cls = "bg-blue-50 border-blue-400 text-blue-800 font-bold";
              }

              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className={`w-full aspect-square flex items-center justify-center rounded text-xs font-mono font-bold border transition-colors ${cls}`}
                  >
                    {ch}
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 mt-0.5">{idx}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sliding Pattern with pointers pointing directly up to text */}
        <div>
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Pattern (Sliding Position = {s.shift}):
          </span>
          <div className="flex gap-1 min-w-[340px]">
            {text.map((_, idx) => {
              const inWindow = idx >= s.shift && idx < s.shift + pattern.length;
              const patternIdx = idx - s.shift;
              const isMatched = inWindow && s.matched.includes(patternIdx);
              const isMismatch = inWindow && s.mismatch === patternIdx;

              if (!inWindow) {
                return <div key={idx} className="flex-1 aspect-square" />;
              }

              return (
                <div key={idx} className="flex-1 flex flex-col items-center transition-all duration-300">
                  <span
                    className={`text-[10px] font-extrabold leading-none mb-0.5 ${
                      isMatched ? "text-emerald-700" : isMismatch ? "text-red-700" : "text-blue-700"
                    }`}
                  >
                    ↑
                  </span>
                  <div
                    className={`w-full aspect-square flex items-center justify-center rounded text-xs font-mono font-bold border transition-all ${
                      isMatched
                        ? "bg-emerald-600 text-white border-emerald-700 shadow-xs"
                        : isMismatch
                        ? "bg-red-600 text-white border-red-700 shadow-xs"
                        : "bg-blue-600 text-white border-blue-700"
                    }`}
                  >
                    {pattern[patternIdx]}
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 mt-0.5">j={patternIdx}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status readout */}
        <div className="mt-3 text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border ${
              s.status.includes("MATCH AT") || s.done
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : "bg-amber-50 text-amber-800 border-amber-300"
            }`}
          >
            {s.status}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

function KmpVisualizer() {
  const pattern = ["A", "B", "A", "B", "C", "A", "B", "A", "B"];
  const lps = [0, 0, 1, 2, 0, 1, 2, 3, 4];
  const sampleText = ["A", "B", "A", "B", "D", "A", "B", "A", "C"];

  const steps = [
    {
      stepLabel: "STEP 1: LPS PRECOMPUTATION",
      desc: "Precomputed Longest Prefix which is also Suffix table for 'ABABCABAB'.",
      textI: null,
      patternJ: null,
      status: "LPS TABLE READY",
      detail: "Notice lps[3]=2: prefix 'AB' equals suffix 'AB'. This enables O(1) jump on mismatch!",
    },
    {
      stepLabel: "STEP 2: SCAN & MATCH (i=0..3)",
      desc: "Matching text with pattern. Characters 'A', 'B', 'A', 'B' match at indices 0..3.",
      textI: 3,
      patternJ: 3,
      matchedIndices: [0, 1, 2, 3],
      status: "MATCH: 'ABAB' (i=0..3, j=0..3) ✓",
      detail: "All 4 characters match. Next comparison is at index 4.",
    },
    {
      stepLabel: "STEP 3: MISMATCH AT INDEX 4",
      desc: "Comparing index 4: text[4] is 'D', but pattern[4] is 'C'. Mismatch!",
      textI: 4,
      patternJ: 4,
      mismatch: true,
      status: "MISMATCH: text[4] ('D') ≠ pattern[4] ('C') ✗",
      detail: "Naive algorithm would rewind text pointer i back to 1. KMP NEVER rewinds i!",
    },
    {
      stepLabel: "STEP 4: KMP LPS FALLBACK (THE JUMP)",
      desc: "KMP reads lps[j-1] = lps[3] = 2. It sets j = 2 and keeps i = 4 in place!",
      textI: 4,
      patternJ: 2,
      lpsJump: true,
      status: "LPS JUMP: j 4 → 2 (i remains at 4) ⚡",
      detail: "Because 'AB' was already known to match, KMP skips 2 redundant comparisons!",
    },
    {
      stepLabel: "STEP 5: ADVANCE & COMPLETE",
      desc: "Text pointer i moves strictly forward. Pattern reaches full match at text index 10!",
      textI: 8,
      patternJ: 8,
      status: "FULL MATCH AT INDEX 10 ✓",
      detail: "Total Time Complexity is strictly O(n + m). Zero back-tracking!",
      done: true,
    },
  ];

  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1800);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[curr];

  return (
    <EditorialCard className="self-start h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>

      <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1 font-mono">
        KMP LPS Fallback &amp; Jump Optimization
      </h4>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.desc}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3">
        {/* Sample Text with pointer i pointing down */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
              Text Segment:
            </span>
            {s.textI !== null && (
              <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">
                Text Pointer i = {s.textI}
              </span>
            )}
          </div>
          <div className="grid grid-cols-9 gap-1 text-center">
            {sampleText.map((char, i) => {
              const isPointerI = s.textI === i;
              return (
                <div key={i} className="flex flex-col items-center">
                  <div className="h-4 flex items-center justify-center">
                    {isPointerI && (
                      <span className="text-blue-700 font-extrabold text-xs leading-none">↓</span>
                    )}
                  </div>
                  <div
                    className={`w-full py-1 rounded text-xs font-mono font-bold border transition-colors ${
                      isPointerI && s.mismatch
                        ? "bg-red-100 border-red-500 text-red-900 ring-2 ring-red-400"
                        : isPointerI
                        ? "bg-blue-100 border-blue-500 text-blue-900 ring-2 ring-blue-300"
                        : "bg-white border-slate-300 text-slate-700"
                    }`}
                  >
                    {char}
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 mt-0.5">i={i}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pattern & LPS table with pointer j pointing down */}
        <div className="mb-2.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
              Pattern &amp; LPS Array:
            </span>
            {s.patternJ !== null && (
              <span
                className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded border ${
                  s.lpsJump
                    ? "bg-amber-100 text-amber-900 border-amber-300 animate-pulse"
                    : "bg-blue-50 text-blue-700 border-blue-200"
                }`}
              >
                Pattern Pointer j = {s.patternJ} {s.lpsJump && "(JUMPED!)"}
              </span>
            )}
          </div>
          <div className="grid grid-cols-9 gap-1 text-center">
            {pattern.map((char, j) => {
              const isPointerJ = s.patternJ === j;
              let bg = "bg-white border-slate-300 text-slate-800";
              if (s.mismatch && isPointerJ) {
                bg = "bg-red-600 text-white border-red-700 font-bold ring-2 ring-red-400";
              } else if (s.lpsJump && isPointerJ) {
                bg = "bg-amber-400 text-slate-950 border-amber-500 font-bold ring-2 ring-amber-400 scale-105";
              } else if (isPointerJ) {
                bg = "bg-blue-600 text-white border-blue-700 font-bold";
              }

              return (
                <div key={j} className="flex flex-col items-center">
                  <div className="h-4 flex items-center justify-center">
                    {isPointerJ && (
                      <span
                        className={`font-extrabold text-xs leading-none ${
                          s.lpsJump ? "text-amber-700" : s.mismatch ? "text-red-700" : "text-blue-700"
                        }`}
                      >
                        ↓
                      </span>
                    )}
                  </div>
                  <div className={`w-full py-1 rounded text-xs font-mono border transition-all ${bg}`}>
                    {char}
                  </div>
                  <div className="w-full py-0.5 mt-1 rounded bg-slate-200/80 text-[11px] font-mono font-bold text-slate-700">
                    {lps[j]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail Note */}
        <p className="text-xs font-mono text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200 leading-relaxed mb-2.5">
          💡 {s.detail}
        </p>

        {/* Status readout */}
        <div className="text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border transition-all ${
              s.done
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : s.mismatch
                ? "bg-red-50 text-red-800 border-red-300"
                : s.lpsJump
                ? "bg-amber-50 text-amber-900 border-amber-300"
                : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            {s.status}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

/* ── MAIN STRINGS PAGE COMPONENT (LIGHT / WHITE THEME) ── */

function Strings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · LINEAR</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 02
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Strings
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            A string is a sequence of characters stored in{" "}
            <span className="text-blue-700 font-bold">contiguous memory</span>
            , terminated by a null character{" "}
            <code className="text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded text-xs sm:text-sm font-mono font-bold">
              '\0'
            </code>{" "}
            in C. One of the most frequently tested topics in AKTU, GATE, and technical interviews.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Access", "O(1)", "cyan"],
              ["Traversal", "O(n)", "yellow"],
              ["strlen()", "O(n)", "yellow"],
              ["Concatenation", "O(n+m)", "yellow"],
              ["KMP", "O(n+m)", "green"],
            ].map(([op, tc, c]) => (
              <div
                key={op}
                className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs"
              >
                <span className="text-slate-800 text-xs font-semibold">{op}</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>

          {/* JUMP TO NAVIGATION (NATURALLY WRAPPING, NO HORIZONTAL SCROLLBAR) */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO:
            </div>
            <div className="flex flex-wrap items-center gap-2 max-w-full">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 hover:text-slate-950 transition-colors text-xs font-mono font-semibold shadow-2xs"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── DEFINITION ── */}
        <Section id="definition">
          <SectionTitle marker="FOUNDATION">Definition</SectionTitle>
          <div className="grid lg:grid-cols-2 gap-6 items-start" style={{ alignItems: "start" }}>
            <p style={{ alignSelf: "start", height: "fit-content" }} className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed self-start h-fit">
              A string is a linear sequence of characters. In C, strings are stored as character arrays terminated by{" "}
              <code className="text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                '\0'
              </code>
              . In C++, the{" "}
              <code className="text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                std::string
              </code>{" "}
              class manages memory automatically. Strings are used everywhere — file names, user input, URLs, DNA sequences, and more.
            </p>

            <EditorialCard>
              <CardTitle>String in Memory (C)</CardTitle>
              <div className="flex flex-wrap gap-2.5 my-3">
                {["H", "E", "L", "L", "O", "\\0"].map((ch, i) => (
                  <div key={i} className="text-center">
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl font-mono font-bold text-xs sm:text-sm border shadow-2xs ${
                        ch === "\\0"
                          ? "bg-red-50 border-red-300 text-red-700 font-extrabold"
                          : "bg-blue-50 border-blue-200 text-blue-700 font-extrabold"
                      }`}
                    >
                      {ch}
                    </div>
                    <p className="text-slate-600 text-xs font-mono font-semibold mt-1.5">
                      [{i}]
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-slate-700 text-xs sm:text-sm mt-3 font-medium">
                <span className="text-red-700 font-bold font-mono">'\0'</span> = null terminator — marks the end of the string
              </p>
            </EditorialCard>
          </div>
        </Section>

        {/* ── CHARACTERISTICS ── */}
        <Section id="characteristics">
          <SectionTitle marker="CORE PROPERTIES">Characteristics</SectionTitle>
          <div className="max-w-4xl">
            <BulletList
              items={[
                "Sequence of characters stored in contiguous memory",
                "Terminated by null character '\\0' in C",
                "Indexed from 0 — each character accessible by index in O(1)",
                "Immutable in Java and Python (mutable in C/C++)",
                "Can contain letters, digits, symbols, and whitespace",
              ]}
            />
          </div>
        </Section>

        {/* ── ADVANTAGES & DISADVANTAGES ── */}
        <Section id="adv-disadv">
          <SectionTitle marker="TRADE-OFF ANALYSIS">Advantages &amp; Disadvantages</SectionTitle>
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 items-start" style={{ alignItems: "start" }}>
            <div style={{ alignSelf: "start", height: "fit-content" }} className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-5 sm:p-6 shadow-2xs self-start h-fit">
              <h3 className="text-base sm:text-lg font-bold text-emerald-950 mb-4 flex items-center gap-2 font-mono">
                <span className="text-emerald-700">✓</span> Advantages
              </h3>
              <ul className="space-y-3">
                {[
                  "Easy to store and manipulate text",
                  "Rich built-in library support (<string.h>, std::string)",
                  "O(1) character access by index",
                  "Foundation for text processing, parsing, and search algorithms",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-slate-800 text-xs sm:text-sm font-medium">
                    <span className="text-emerald-700 font-bold mt-0.5 shrink-0">▸</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ alignSelf: "start", height: "fit-content" }} className="rounded-xl border border-red-300 bg-red-50/50 p-5 sm:p-6 shadow-2xs self-start h-fit">
              <h3 className="text-base sm:text-lg font-bold text-red-950 mb-4 flex items-center gap-2 font-mono">
                <span className="text-red-700">✗</span> Disadvantages
              </h3>
              <ul className="space-y-3">
                {[
                  "Fixed size in C (character array)",
                  "Concatenation is O(n + m) — requires creating/copying into new memory space",
                  "Immutable in Java/Python — modifications create new string objects",
                  "strlen() is O(n) linear scan — not O(1) like array.length",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-slate-800 text-xs sm:text-sm font-medium">
                    <span className="text-red-700 font-bold mt-0.5 shrink-0">▸</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* ── TYPES OF STRINGS ── */}
        <Section id="types">
          <SectionTitle marker="CLASSIFICATION">Types of Strings</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start" style={{ alignItems: "start" }}>
            {TYPES_DATA.map(({ name, desc, eg }) => (
              <EditorialCard key={name}>
                <p className="text-slate-900 font-bold text-sm sm:text-base mb-1">{name}</p>
                <p className="font-mono text-blue-700 font-bold text-xs mb-2.5">{eg}</p>
                <p className="text-slate-700 text-xs font-medium leading-relaxed">{desc}</p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── STRING DECLARATION & INITIALISATION ── */}
        <Section id="declaration">
          <SectionTitle marker="SYNTAX & SETUP">String Declaration &amp; Initialisation</SectionTitle>

          <div className="space-y-6 mb-6">
            <EditorialCard>
              <CardTitle>In C</CardTitle>
              <EditorialCode
                title="C — Array & Pointer Declarations"
                language="C"
                code={CODE_DECLARATION_C}
              />
            </EditorialCard>

            <EditorialCard>
              <CardTitle>In C++</CardTitle>
              <EditorialCode
                title="C++ — std::string Constructors"
                language="C++"
                code={CODE_DECLARATION_CPP}
              />
            </EditorialCard>
          </div>

          <NoteBox>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-1 font-mono">
              📝 Important Memory Allocation Note
            </h4>
            <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
              In C, always allocate{" "}
              <span className="text-blue-700 font-bold">length + 1</span>{" "}
              characters to account for the null terminator{" "}
              <code className="text-blue-700 font-bold font-mono">'\0'</code>. A string "Hello" (5 characters) requires{" "}
              <span className="text-blue-700 font-bold">6 bytes</span> of memory.
            </p>
          </NoteBox>
        </Section>

        {/* ── STRING OPERATIONS ── */}
        <Section id="operations">
          <SectionTitle marker="IMPLEMENTATIONS">String Operations</SectionTitle>

          <div className="space-y-6">
            <EditorialCard>
              <CardTitle>1. Traversal — O(n) Time, O(1) Space</CardTitle>
              <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                Visit each character sequentially until the null terminator is reached.
              </p>
              <EditorialCode
                title="C — Character Traversal"
                language="C"
                code={CODE_TRAVERSAL}
              />
            </EditorialCard>

            <EditorialCard>
              <CardTitle>2. String Length (strlen) — O(n) Time, O(1) Space</CardTitle>
              <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                Count characters sequentially until reaching the null character.
              </p>
              <EditorialCode
                title="C — Custom strlen Implementation"
                language="C"
                code={CODE_STRLEN}
              />
            </EditorialCard>

            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 items-start">
              <EditorialCard>
                <CardTitle>3. String Reversal — O(n) Time, O(1) Space</CardTitle>
                <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                  Two pointer in-place swapping from opposite ends until pointers meet.
                </p>
                <EditorialCode
                  title="C — In-place String Reversal"
                  language="C"
                  code={CODE_REVERSE}
                />
              </EditorialCard>

              <ReverseVisualizer />
            </div>

            <EditorialCard>
              <CardTitle>4. String Concatenation (strcat) — O(n + m) Time, O(1) Auxiliary</CardTitle>
              <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                Advance pointer to the null terminator of destination string, then append source characters.
              </p>
              <EditorialCode
                title="C — Custom strcat Implementation"
                language="C"
                code={CODE_STRCAT}
              />
            </EditorialCard>

            <EditorialCard>
              <CardTitle>5. String Comparison (strcmp) — O(n) Time, O(1) Space</CardTitle>
              <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                Lexicographical ASCII character comparison returning 0 (equal), negative, or positive.
              </p>
              <EditorialCode
                title="C — Custom strcmp Implementation"
                language="C"
                code={CODE_STRCMP}
              />
            </EditorialCard>

            <EditorialCard>
              <CardTitle>6. String Copy (strcpy) — O(n) Time, O(n) Space</CardTitle>
              <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                Copy source characters into pre-allocated destination buffer including null terminator.
              </p>
              <EditorialCode
                title="C — Custom strcpy Implementation"
                language="C"
                code={CODE_STRCPY}
              />
            </EditorialCard>
          </div>
        </Section>

        {/* ── BUILT-IN STRING FUNCTIONS IN C ── */}
        <Section id="functions">
          <SectionTitle marker="LIBRARY REFERENCE">Built-in String Functions in C</SectionTitle>
          <p className="text-slate-700 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Include header{" "}
            <code className="text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded font-mono font-bold">
              {"<string.h>"}
            </code>{" "}
            to access these standard library functions.
          </p>

          <EditorialCard>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[620px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="text-left p-3 text-slate-900 font-bold font-mono">Function</th>
                    <th className="text-left p-3 text-slate-900 font-bold font-mono">Description</th>
                    <th className="text-center p-3 text-blue-800 font-bold font-mono">Time</th>
                    <th className="text-left p-3 text-emerald-800 font-bold font-mono">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {BUILTIN_FUNCTIONS.map(([fn, desc, time, ex], i) => (
                    <tr
                      key={i}
                      className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="p-3 font-mono font-bold text-amber-800">{fn}</td>
                      <td className="p-3 text-slate-800 font-medium">{desc}</td>
                      <td className="p-3 text-center font-mono font-bold text-blue-700">{time}</td>
                      <td className="p-3 font-mono text-emerald-800 font-semibold">{ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>
        </Section>

        {/* ── PALINDROME CHECK ── */}
        <Section id="palindrome">
          <SectionTitle marker="ALGORITHMIC PATTERN">Palindrome Check</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            A string is a palindrome if it reads the same forward and backward. Example:{" "}
            <span className="text-blue-700 font-mono font-bold">"racecar"</span>,{" "}
            <span className="text-blue-700 font-mono font-bold">"madam"</span>,{" "}
            <span className="text-blue-700 font-mono font-bold">"level"</span>.
          </p>

          <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 mb-5 items-start">
            <EditorialCard>
              <CardTitle>Two Pointer Approach — O(n) Time, O(1) Space</CardTitle>
              <EditorialCode
                title="C — Two Pointer Palindrome"
                language="C"
                code={CODE_PALINDROME}
              />
            </EditorialCard>

            <PalindromeVisualizer />
          </div>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Exam Tip
            </h4>
            <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
              Always use the <strong>two pointer approach</strong> for palindrome checking in interviews — it operates in <strong>O(1) auxiliary space</strong>. Reverse-and-compare also works, but uses unnecessary O(n) extra space.
            </p>
          </TipBox>
        </Section>

        {/* ── ANAGRAM CHECK ── */}
        <Section id="anagram">
          <SectionTitle marker="ALGORITHMIC PATTERN">Anagram Check</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Two strings are anagrams if they contain exactly the same characters with the same frequencies. Example:{" "}
            <span className="text-blue-700 font-mono font-bold">"listen"</span> and{" "}
            <span className="text-blue-700 font-mono font-bold">"silent"</span>.
          </p>

          <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 mb-5 items-start">
            <EditorialCard>
              <CardTitle>Frequency Count Approach — O(n) Time, O(1) Space</CardTitle>
              <EditorialCode
                title="C — Frequency Array Anagram"
                language="C"
                code={CODE_ANAGRAM}
              />
            </EditorialCard>

            <AnagramVisualizer />
          </div>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Exam Tip
            </h4>
            <ul className="space-y-2 text-slate-800 text-xs sm:text-sm font-medium">
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>Sort both strings and compare: O(n log n) time.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>Frequency array (shown left): O(n) time and O(1) space (256 ASCII buckets) — preferred.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>Always check string lengths first: if lengths differ, they cannot be anagrams.</span>
              </li>
            </ul>
          </TipBox>
        </Section>

        {/* ── PATTERN MATCHING ── */}
        <Section id="pattern">
          <SectionTitle marker="SEARCH ALGORITHMS">Pattern Matching</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Find all occurrences of a <span className="text-blue-700 font-bold">pattern</span> (length m) inside a{" "}
            <span className="text-blue-700 font-bold">text</span> (length n). Two primary classic algorithms:
          </p>

          <div className="space-y-6 mb-8">
            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 items-start">
              <EditorialCard>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <CardTitle>1. Naive Pattern Matching</CardTitle>
                  <div className="flex gap-2">
                    <Badge color="red">Time: O(n × m)</Badge>
                    <Badge color="green">Space: O(1)</Badge>
                  </div>
                </div>
                <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                  Slide pattern over text one position at a time and compare character by character.
                </p>
                <EditorialCode
                  title="C — Naive Pattern Search"
                  language="C"
                  code={CODE_NAIVE_SEARCH}
                />
              </EditorialCard>

              <NaiveSearchVisualizer />
            </div>

            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 items-start">
              <EditorialCard>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <CardTitle>2. KMP (Knuth-Morris-Pratt)</CardTitle>
                  <div className="flex gap-2">
                    <Badge color="green">Time: O(n + m)</Badge>
                    <Badge color="green">Space: O(m)</Badge>
                  </div>
                </div>
                <p className="text-slate-700 text-xs sm:text-sm mb-4 font-medium">
                  Preprocesses pattern into an LPS (failure function) array to prevent redundant character comparisons.
                </p>
                <EditorialCode
                  title="C — Step 1: LPS Array Construction"
                  language="C"
                  code={CODE_KMP_LPS}
                />
                <div className="pt-3 border-t border-slate-100 mt-2">
                  <EditorialCode
                    title="C — Step 2: KMP Search Function"
                    language="C"
                    code={CODE_KMP_SEARCH}
                  />
                </div>
              </EditorialCard>

              <KmpVisualizer />
            </div>
          </div>

          <EditorialCard className="mb-6">
            <CardTitle>Naive vs KMP — Comparison</CardTitle>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="text-left p-3 text-slate-900 font-bold font-mono">Feature</th>
                    <th className="text-center p-3 text-amber-800 font-bold font-mono">Naive</th>
                    <th className="text-center p-3 text-emerald-800 font-bold font-mono">KMP</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Time Complexity", "O(n × m)", "O(n + m)"],
                    ["Space Complexity", "O(1)", "O(m) for LPS"],
                    ["Preprocessing", "None", "LPS array — O(m)"],
                    ["Best for", "Small text/pattern", "Large text/pattern"],
                    ["Backtracking", "Yes — restarts fully", "No — uses LPS to skip"],
                  ].map(([feat, naive, kmp], i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
                      <td className="p-3 text-slate-900 font-semibold">{feat}</td>
                      <td className="p-3 text-center text-amber-800 font-bold text-xs font-mono">{naive}</td>
                      <td className="p-3 text-center text-emerald-800 font-bold text-xs font-mono">{kmp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Tip — Pattern Matching
            </h4>
            <ul className="space-y-2 text-slate-800 text-xs sm:text-sm font-medium">
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>Naive is O(n×m) — worst case occurs when text is "AAAAAA" and pattern is "AAAA".</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>KMP never re-examines a matched character in the text — achieving strict O(n + m) runtime.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>LPS[i] = length of the longest proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                <span>KMP failure function calculation is one of the most frequently tested algorithm questions in GATE CS.</span>
              </li>
            </ul>
          </TipBox>
        </Section>

        {/* ── TIME COMPLEXITY SUMMARY ── */}
        <Section id="complexity">
          <SectionTitle marker="TIME & SPACE">Time Complexity Summary</SectionTitle>
          <EditorialCard>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left text-slate-900 font-bold font-mono">Operation</th>
                    <th className="p-3 text-center text-blue-800 font-bold font-mono">Time Complexity</th>
                    <th className="p-3 text-center text-emerald-800 font-bold font-mono">Space Complexity</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLEXITY_DATA.map(([op, time, space], i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
                      <td className="p-3 text-slate-900 font-semibold">{op}</td>
                      <td className="p-3 text-center font-mono font-bold text-blue-700">{time}</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-700">{space}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>
        </Section>

        {/* ── MCQ QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">String MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            Test your understanding — {questions.length} questions covering string representations, operations, complexity, and pattern matching.
          </p>
          <Quiz />
        </Section>

        {/* ── INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {INTERVIEW_DATA.map(([num, title, slug]) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                      {String(num).padStart(2, "0")}.
                    </span>
                    <span className="text-slate-900 text-xs sm:text-sm font-semibold group-hover:text-blue-700 transition-colors">
                      {title}
                    </span>
                  </div>
                  {slug && (
                    <span className="text-slate-500 text-xs font-mono group-hover:text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 font-bold">
                      ↗
                    </span>
                  )}
                </div>
              );

              return slug ? (
                <a
                  key={num}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={num}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {LEETCODE_DATA.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3 flex-wrap sm:flex-nowrap hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-slate-600 font-mono text-xs w-9 shrink-0 font-semibold">#{num}</span>
                  <span className="text-slate-900 text-xs sm:text-sm font-semibold truncate group-hover:text-blue-700 transition-colors">
                    {title}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
                  <span className="text-[11px] bg-slate-100 border border-slate-300 text-slate-700 px-2 py-0.5 rounded font-mono font-semibold">
                    {tag}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                      diff === "Easy"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                        : diff === "Medium"
                        ? "bg-amber-50 text-amber-800 border-amber-300"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {diff}
                  </span>
                  <span className="text-slate-500 text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 font-bold">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* ── IMPORTANT ALGORITHMS ── */}
        <Section id="algorithms">
          <SectionTitle marker="PATTERNS & PARADIGMS">Important String Algorithms</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALGORITHMS_DATA.map(({ name, use }) => (
              <EditorialCard key={name}>
                <p className="text-slate-900 font-bold text-sm mb-1.5">{name}</p>
                <p className="text-slate-700 text-xs font-medium leading-relaxed">{use}</p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── QUICK REVISION NOTES ── */}
        <section className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
          <SectionMarker>FINAL CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REVISION_DATA.map((note, i) => (
              <div key={i} className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium">
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/arrays"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: ARRAYS</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/searching"
              onClick={() => navigate("/searching")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: SEARCHING →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Strings;