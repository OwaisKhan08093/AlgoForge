


import { useState } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives (same as Arrays.jsx)
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-5 leading-tight">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`w-full max-w-full min-w-0 bg-slate-800/60 border border-slate-700/50 p-3.5 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mb-3 sm:mb-5 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-base sm:text-lg lg:text-xl font-bold text-cyan-300 mb-2.5 sm:mb-4">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-5 rounded-2xl mb-6">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-6 rounded-2xl">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-5 sm:pl-7 text-slate-300 space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm lg:text-base leading-5 sm:leading-6 lg:leading-7">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="w-full max-w-full min-w-0 overflow-hidden bg-slate-900/70 border border-slate-800/60 p-4 sm:p-5 lg:p-7 rounded-2xl lg:rounded-3xl mb-4 sm:mb-6 lg:mb-8 scroll-mt-20">
            {children}
        </div>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What is the time complexity of finding the length of a string in C using strlen()?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)",
        explanation:
            "strlen() traverses the string character by character until it finds the null terminator '\\0', so it takes O(n) time.",
    },
    {
        question: "Which character marks the end of a string in C?",
        options: ["'#'", "'$'", "'\\0'", "'\\n'"],
        answer: "'\\0'",
        explanation:
            "C strings are null-terminated. The '\\0' (null character) at the end tells functions where the string ends.",
    },
    {
        question: "What is the time complexity of naive pattern matching?",
        options: ["O(n)", "O(m)", "O(n×m)", "O(n log n)"],
        answer: "O(n×m)",
        explanation:
            "For each of the n positions in the text, we compare up to m characters of the pattern — giving O(n×m) worst case.",
    },
    {
        question: "What is the time complexity of the KMP algorithm?",
        options: ["O(n×m)", "O(n + m)", "O(n log m)", "O(m²)"],
        answer: "O(n + m)",
        explanation:
            "KMP preprocesses the pattern in O(m) to build the failure function, then searches in O(n) — total O(n + m).",
    },
    {
        question: "Which of the following is NOT a string operation?",
        options: ["Concatenation", "Traversal", "Heapify", "Comparison"],
        answer: "Heapify",
        explanation:
            "Heapify is a heap data structure operation. Concatenation, traversal, and comparison are all standard string operations.",
    },
    {
        question: "What does strcmp() return when two strings are equal?",
        options: ["1", "-1", "0", "true"],
        answer: "0",
        explanation:
            "strcmp() returns 0 when both strings are identical, a negative value if the first is lexicographically smaller, and positive if larger.",
    },
    {
        question: "What is the space complexity of reversing a string in-place?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: "O(1)",
        explanation:
            "In-place reversal uses two pointers swapping characters — no extra space needed beyond a single temp variable.",
    },
    {
        question: "In C++, which class is used to work with strings?",
        options: ["String", "std::string", "char[]", "StringBuffer"],
        answer: "std::string",
        explanation:
            "std::string is the standard C++ string class defined in <string>. It handles memory automatically unlike char arrays.",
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
        explanation:
            "Anagrams are words/strings that contain exactly the same characters with the same frequencies, just rearranged.",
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
        explanation:
            "Both two-pointer (O(1) space) and reverse-and-compare (O(n) space) correctly detect palindromes. Two-pointer is more space-efficient.",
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
        const color =
            pct >= 80
                ? "text-green-400"
                : pct >= 50
                ? "text-yellow-400"
                : "text-red-400";
        return (
            <div className="text-center py-6">
                <div className="text-6xl mb-4">
                    {pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">
                    Quiz Complete!
                </h3>
                <p className={`text-5xl font-bold mb-2 ${color}`}>{pct}%</p>
                <p className="text-slate-400 mb-8 text-lg">
                    {score} / {questions.length} correct
                </p>
                {pct < 80 && (
                    <p className="text-slate-300 mb-6 text-sm max-w-md mx-auto">
                        Review the sections above and try again — aim for 80%+!
                    </p>
                )}
                <button
                    onClick={restart}
                    className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all"
                >
                    Restart Quiz
                </button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div
                        className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                        style={{
                            width: `${(current / questions.length) * 100}%`,
                        }}
                    />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">
                    {current + 1} / {questions.length}
                </span>
            </div>

            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">
                Question {current + 1}
            </p>
            <h3 className="text-sm sm:text-base lg:text-lg text-white mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-7">{q.question}</h3>

            <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
                {q.options.map((opt, i) => {
                    let style =
                        "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer)
                            style =
                                "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected)
                            style =
                                "bg-red-500/20 border border-red-500 text-red-300";
                        else
                            style =
                                "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button
                            key={i}
                            onClick={() => choose(opt)}
                            className={`p-2.5 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[10px] sm:text-xs lg:text-sm font-medium min-h-[52px] sm:min-h-[58px] ${style} ${
                                !selected ? "cursor-pointer" : "cursor-default"
                            }`}
                        >
                            <span className="text-slate-500 mr-3 font-mono break-words">
                                {String.fromCharCode(65 + i)}.
                            </span>
                            {opt}
                        </button>
                    );
                })}
            </div>

            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-3 sm:mb-5">
                    <p className="text-sm text-slate-400 leading-6">
                        <span
                            className={`font-bold mr-2 ${
                                selected === q.answer
                                    ? "text-green-400"
                                    : "text-red-400"
                            }`}
                        >
                            {selected === q.answer
                                ? "✓ Correct!"
                                : "✗ Incorrect."}
                        </span>
                        {q.explanation}
                    </p>
                </div>
            )}

            {selected && (
                <button
                    onClick={next}
                    className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-6 py-2.5 rounded-xl font-bold transition-all"
                >
                    {current + 1 < questions.length
                        ? "Next Question →"
                        : "See Results"}
                </button>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */

function Strings() {
    return (
    <div className="bg-slate-950 min-h-screen text-white [&_*]:scrollbar-none">
        <Navbar />

        <div className="w-full max-w-full min-w-0 overflow-x-hidden px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6 sm:py-8 lg:py-12 xl:py-14">
                {/* HERO */}
                <div className="mb-6 sm:mb-8 lg:mb-12">
                    <p className="text-cyan-500 text-[10px] sm:text-xs font-semibold tracking-widest uppercase mb-3">
                        Data Structures
                    </p>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-5 leading-tight">
                        Strings
                    </h1>
                    <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-6 sm:leading-7 lg:leading-8 max-w-3xl">
                        A string is a sequence of characters stored in{" "}
                        <span className="text-cyan-400 font-semibold">
                            contiguous memory
                        </span>
                        , terminated by a null character{" "}
                        <span className="text-cyan-400 font-semibold">
                            '\0'
                        </span>{" "}
                        in C. One of the most frequently tested topics in AKTU,
                        GATE, and interviews.
                    </p>

                    <div className="flex flex-wrap gap-2 mt-6">
                        {[
                            "Access O(1)",
                            "Traversal O(n)",
                            "strlen() O(n)",
                            "Concatenation O(n+m)",
                            "KMP O(n+m)",
                        ].map((chip) => (
                            <span
                                key={chip}
                                className="bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-semibold px-3 py-1.5 rounded-full"
                            >
                                {chip}
                            </span>
                        ))}
                    </div>
                </div>

                {/* DEFINITION */}
                <Section id="definition">
                    <SectionTitle>Definition</SectionTitle>
                    <div className="grid min-w-0 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 items-start min-w-0">
                        <p className="text-xs sm:text-sm lg:text-base text-slate-300 leading-5 sm:leading-6 lg:leading-8">
                            A string is a linear sequence of characters. In C, strings
                            are stored as character arrays terminated by{" "}
                            <code className="text-cyan-400 bg-slate-800 px-1.5 py-0.5 rounded">
                                '\0'
                            </code>
                            . In C++, the{" "}
                            <code className="text-cyan-400 bg-slate-800 px-1.5 py-0.5 rounded">
                                std::string
                            </code>{" "}
                            class manages memory automatically. Strings are used
                            everywhere — file names, user input, URLs, DNA sequences,
                            and more.
                        </p>

                        <div className="min-w-0 bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
                            <CardTitle>String in Memory (C)</CardTitle>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {["H", "E", "L", "L", "O", "\\0"].map((ch, i) => (
                                    <div key={i} className="text-center">
                                        <div
                                            className={`w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 flex items-center justify-center rounded-md sm:rounded-lg font-mono font-bold text-[10px] sm:text-xs lg:text-sm border
                                            ${
                                                ch === "\\0"
                                                    ? "bg-red-900/50 border-red-600 text-red-400"
                                                    : "bg-cyan-900/50 border-cyan-600 text-cyan-300"
                                            }`}
                                        >
                                            {ch}
                                        </div>
                                        <p className="text-slate-500 text-xs mt-1">
                                            [{i}]
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-slate-400 text-sm mt-4">
                                <span className="text-red-400 font-semibold">
                                    '\0'
                                </span>{" "}
                                = null terminator — marks the end of the string
                            </p>
                        </div>
                    </div>
                </Section>

                {/* CHARACTERISTICS */}
                <Section id="characteristics">
                    <SectionTitle>Characteristics</SectionTitle>
                    <BulletList
                        items={[
                            "Sequence of characters stored in contiguous memory",
                            "Terminated by null character '\\0' in C",
                            "Indexed from 0 — each character accessible by index",
                            "Immutable in Java and Python (mutable in C/C++)",
                            "Can contain letters, digits, symbols, and whitespace",
                        ]}
                    />
                </Section>

                {/* ADVANTAGES & DISADVANTAGES */}
                <Section id="adv-disadv">
                    <SectionTitle>Advantages & Disadvantages</SectionTitle>
                    <div className="grid min-w-0 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                        <div className="bg-green-500/10 border border-green-600 rounded-2xl p-6">
                            <h3 className="text-xl font-bold text-green-400 mb-4">
                                ✅ Advantages
                            </h3>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Easy to store and manipulate text</li>
                                <li>Rich built-in library support</li>
                                <li>O(1) character access by index</li>
                                <li>Foundation for text processing algorithms</li>
                            </ul>
                        </div>
                        <div className="bg-red-500/10 border border-red-600 rounded-2xl p-6">
                            <h3 className="text-xl font-bold text-red-400 mb-4">
                                ❌ Disadvantages
                            </h3>
                            <ul className="list-disc pl-5 text-slate-300 space-y-2">
                                <li>Fixed size in C (char array)</li>
                                <li>Concatenation is O(n) — creates new string</li>
                                <li>Immutable in Java/Python — costly modifications</li>
                                <li>strlen() is O(n) — not O(1) like array.length</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                {/* TYPES */}
                <Section id="types">
                    <SectionTitle>Types of Strings</SectionTitle>
                    <div className="grid min-w-0 grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                        {[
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
                        ].map(({ name, desc, eg }) => (
                            <div
                                key={name}
                                className="min-w-0 bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5"
                            >
                                <h4 className="text-cyan-300 font-bold mb-2">
                                    {name}
                                </h4>
                                <p className="text-slate-400 text-sm mb-3 leading-6">
                                    {desc}
                                </p>
                                <code className="text-green-400 text-xs bg-slate-950 px-3 py-1.5 rounded-lg block">
                                    {eg}
                                </code>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* STRING DECLARATION */}
                <Section id="declaration">
                    <SectionTitle>String Declaration & Initialisation</SectionTitle>

                    <div className="grid min-w-0 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        <Card className="mb-0">
                            <CardTitle>In C</CardTitle>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`// Method 1 — char array with size
char str1[6] = "Hello";   // stores H,E,L,L,O,\\0

// Method 2 — char array without size (auto-sized)
char str2[] = "Hello";

// Method 3 — char pointer (string literal, read-only)
char* str3 = "Hello";

// Method 4 — character by character
char str4[6] = {'H','e','l','l','o','\\0'};`}
                            </pre>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>In C++</CardTitle>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <string>
using namespace std;

string s1 = "Hello";           // assignment
string s2("World");             // constructor
string s3(5, 'A');              // "AAAAA"
string s4 = s1 + " " + s2;     // "Hello World"`}
                            </pre>
                        </Card>
                    </div>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">
                            Important Note
                        </h3>
                        <p className="text-slate-300">
                            In C, always allocate{" "}
                            <span className="text-cyan-400 font-semibold">
                                length + 1
                            </span>{" "}
                            characters to account for the null terminator{" "}
                            <code className="text-cyan-400">'\0'</code>. A string
                            "Hello" needs{" "}
                            <span className="text-cyan-400 font-semibold">
                                6 bytes
                            </span>
                            , not 5.
                        </p>
                    </NoteBox>
                </Section>

                {/* STRING OPERATIONS */}
                <Section id="operations">
                    <SectionTitle>String Operations</SectionTitle>

                    <div className="grid min-w-0 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0 max-md:[&_h2]:text-lg max-md:[&_h3]:text-sm max-md:[&_p]:text-[10px] max-md:[&_li]:text-[10px] max-md:[&_span]:text-[9px] max-md:[&_a]:text-[9px] max-md:[&_code]:text-[8px] max-md:[&_pre]:text-[7px] max-md:[&_th]:text-[7px] max-md:[&_td]:text-[7px] max-md:[&_button]:text-[9px] max-md:[&_p]:leading-4 max-md:[&_li]:leading-4">
                        {/* TRAVERSAL */}
                        <Card className="mb-0">
                            <CardTitle>1. Traversal</CardTitle>
                            <p className="text-slate-300 mb-4">
                                Visit each character one by one — Time: O(n)
                            </p>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
}`}
                            </pre>
                        </Card>

                        {/* LENGTH */}
                        <Card className="mb-0">
                            <CardTitle>2. String Length</CardTitle>
                            <p className="text-slate-300 mb-4">
                                Count characters until null terminator — Time: O(n)
                            </p>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>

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
}`}
                            </pre>
                        </Card>

                        {/* REVERSE */}
                        <Card className="mb-0">
                            <CardTitle>3. String Reversal</CardTitle>
                            <p className="text-slate-300 mb-4">
                                Two pointer approach — Time: O(n), Space: O(1)
                            </p>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
}`}
                            </pre>
                        </Card>

                        {/* CONCATENATION */}
                        <Card className="mb-0">
                            <CardTitle>4. String Concatenation</CardTitle>
                            <p className="text-slate-300 mb-4">
                                Append one string to another — Time: O(n + m)
                            </p>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
}`}
                            </pre>
                        </Card>

                        {/* COMPARISON */}
                        <Card className="mb-0">
                            <CardTitle>5. String Comparison</CardTitle>
                            <p className="text-slate-300 mb-4">
                                Compare lexicographically character by character — Time: O(n)
                            </p>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>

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
}`}
                            </pre>
                        </Card>

                        {/* COPY */}
                        <Card className="mb-0">
                            <CardTitle>6. String Copy</CardTitle>
                            <p className="text-slate-300 mb-4">
                                Copy one string into another — Time: O(n)
                            </p>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>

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
}`}
                            </pre>
                        </Card>
                    </div>
                </Section>

                {/* C STRING FUNCTIONS */}
                <Section id="functions">
                    <SectionTitle>Built-in String Functions in C</SectionTitle>
                    <p className="text-slate-300 text-[8px] sm:text-xs lg:text-base mb-3 sm:mb-6 leading-4 sm:leading-6">
                        Include{" "}
                        <code className="text-cyan-400 bg-slate-800 px-2 py-0.5 rounded">
                            {"<string.h>"}
                        </code>{" "}
                        to use these functions.
                    </p>

                    <div className="w-full max-w-full overflow-hidden">
                        <table className="w-full w-full table-fixed text-[5px] min-[380px]:text-[6px] sm:text-[9px] lg:text-xs border-collapse">
                            <thead>
                                <tr className="bg-slate-800">
                                    <th className="text-left px-0.5 py-1 sm:p-2 lg:p-3 text-cyan-400 border-b border-slate-700">
                                        Function
                                    </th>
                                    <th className="text-left px-0.5 py-1 sm:p-2 lg:p-3 text-cyan-400 border-b border-slate-700">
                                        Description
                                    </th>
                                    <th className="text-center px-0.5 py-1 sm:p-2 lg:p-3 text-cyan-400 border-b border-slate-700">
                                        Time
                                    </th>
                                    <th className="text-left px-0.5 py-1 sm:p-2 lg:p-3 text-cyan-400 border-b border-slate-700">
                                        Example
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["strlen(s)", "Returns length of string", "O(n)", 'strlen("Hello") → 5'],
                                    ["strcpy(d,s)", "Copies s into d", "O(n)", 'strcpy(dest, "Hi")'],
                                    ["strcat(d,s)", "Appends s to end of d", "O(n)", 'strcat(s1, s2)'],
                                    ["strcmp(s1,s2)", "Compares two strings", "O(n)", "strcmp(a,b) → 0"],
                                    ["strchr(s,c)", "Finds first occurrence of char c", "O(n)", 'strchr(s, \'l\')'],
                                    ["strstr(s,t)", "Finds substring t in s", "O(n×m)", 'strstr(s, "ell")'],
                                    ["strlwr(s)", "Converts to lowercase", "O(n)", 'strlwr("HELLO")'],
                                    ["strupr(s)", "Converts to uppercase", "O(n)", 'strupr("hello")'],
                                    ["strrev(s)", "Reverses the string", "O(n)", 'strrev("Hello")'],
                                ].map(([fn, desc, time, ex], i) => (
                                    <tr
                                        key={i}
                                        className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors"
                                    >
                                        <td className="p-3 font-mono break-all whitespace-normal break-words text-yellow-300">
                                            {fn}
                                        </td>
                                        <td className="px-0.5 py-1 sm:p-2 lg:p-3 text-slate-300">
                                            {desc}
                                        </td>
                                        <td className="p-3 text-center font-mono break-all whitespace-normal break-words text-cyan-400">
                                            {time}
                                        </td>
                                        <td className="p-3 font-mono break-all whitespace-normal break-words text-green-400 text-[4px] min-[380px]:text-[5px] sm:text-[8px] lg:text-[11px] leading-tight text-xs">
                                            {ex}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* PALINDROME */}
                <Section id="palindrome">
                    <SectionTitle>Palindrome Check</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        A string is a palindrome if it reads the same forwards and
                        backwards. Example:{" "}
                        <span className="text-cyan-400 font-mono break-words">"racecar"</span>,{" "}
                        <span className="text-cyan-400 font-mono break-words">"madam"</span>,{" "}
                        <span className="text-cyan-400 font-mono break-words">"level"</span>
                    </p>

                    <div className="grid min-w-0 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 items-start min-w-0">
                        <Card className="mb-0">
                            <CardTitle>Two Pointer Approach — O(n) Time, O(1) Space</CardTitle>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
}`}
                            </pre>
                        </Card>

                        <TipBox>
                            <h3 className="text-xl font-bold text-cyan-400 mb-2">
                                AKTU / GATE Tip
                            </h3>
                            <p className="text-slate-300">
                                Always use the{" "}
                                <strong>two pointer approach</strong> for palindrome
                                check — it is O(1) space. Reverse-and-compare also
                                works but uses O(n) extra space.
                            </p>
                        </TipBox>
                    </div>
                </Section>

                {/* ANAGRAM */}
                <Section id="anagram">
                    <SectionTitle>Anagram Check</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Two strings are anagrams if they contain the same characters
                        with the same frequencies. Example:{" "}
                        <span className="text-cyan-400 font-mono break-words">"listen"</span>{" "}
                        and{" "}
                        <span className="text-cyan-400 font-mono break-words">"silent"</span>
                    </p>

                    <div className="grid min-w-0 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 items-start min-w-0">
                        <Card className="mb-0">
                            <CardTitle>
                                Frequency Count Approach — O(n) Time, O(1) Space
                            </CardTitle>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
}`}
                            </pre>
                        </Card>

                        <TipBox>
                            <h3 className="text-xl font-bold text-cyan-400 mb-2">
                                AKTU / GATE Tip
                            </h3>
                            <ul className="list-disc pl-6 text-slate-300 space-y-1">
                                <li>Sort both strings and compare — O(n log n)</li>
                                <li>
                                    Frequency array (shown above) — O(n) and preferred
                                </li>
                                <li>
                                    Always check lengths first — if unequal, cannot be
                                    anagram
                                </li>
                            </ul>
                        </TipBox>
                    </div>
                </Section>

                {/* PATTERN MATCHING */}
                <Section id="pattern">
                    <SectionTitle>Pattern Matching</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Find all occurrences of a{" "}
                        <span className="text-cyan-400 font-semibold">
                            pattern
                        </span>{" "}
                        (length m) inside a{" "}
                        <span className="text-cyan-400 font-semibold">text</span>{" "}
                        (length n). Two major algorithms:
                    </p>

                    <div className="grid min-w-0 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        {/* NAIVE */}
                        <Card className="mb-0">
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4">
                                1. Naive Pattern Matching
                            </h3>
                            <p className="text-slate-300 mb-2">
                                Slide the pattern over the text one position at a time
                                and compare.
                            </p>
                            <div className="flex flex-wrap gap-2 sm:gap-4 mb-4 text-sm">
                                <span className="bg-red-500/20 text-red-400 border border-red-500 px-3 py-1 rounded-lg font-mono break-words">
                                    Time: O(n × m)
                                </span>
                                <span className="bg-green-500/20 text-green-400 border border-green-500 px-3 py-1 rounded-lg font-mono break-words">
                                    Space: O(1)
                                </span>
                            </div>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
    // Pattern found at index 0
    // Pattern found at index 9
    // Pattern found at index 12
    return 0;
}`}
                            </pre>
                        </Card>

                        {/* KMP */}
                        <Card className="mb-0">
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4">
                                2. KMP Algorithm (Knuth-Morris-Pratt)
                            </h3>
                            <p className="text-slate-300 mb-2 leading-7">
                                Preprocesses the pattern to build a{" "}
                                <span className="text-cyan-400 font-semibold">
                                    failure function (LPS array)
                                </span>{" "}
                                — avoids re-comparing characters already matched.
                            </p>
                            <div className="flex flex-wrap gap-2 sm:gap-4 mb-4 text-sm">
                                <span className="bg-green-500/20 text-green-400 border border-green-500 px-3 py-1 rounded-lg font-mono break-words">
                                    Time: O(n + m)
                                </span>
                                <span className="bg-green-500/20 text-green-400 border border-green-500 px-3 py-1 rounded-lg font-mono break-words">
                                    Space: O(m)
                                </span>
                            </div>

                            <h4 className="text-xl font-bold text-cyan-300 mb-3">
                                Step 1 — Build LPS (Longest Prefix Suffix) Array
                            </h4>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7 mb-4">
{`void computeLPS(char* pattern, int m, int* lps) {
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
}`}
                            </pre>

                            <h4 className="text-xl font-bold text-cyan-300 mb-3">
                                Step 2 — KMP Search
                            </h4>
                            <pre className="bg-slate-950 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs leading-5 sm:leading-6 lg:leading-7">
{`#include <stdio.h>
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
}`}
                            </pre>
                        </Card>
                    </div>

                    {/* COMPARISON */}
                    <Card>
                        <CardTitle>Naive vs KMP — Comparison</CardTitle>
                        <div className="w-full max-w-full overflow-hidden">
                            <table className="w-full w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs border-collapse">
                                <thead>
                                    <tr className="bg-slate-950">
                                        <th className="text-left p-3 text-cyan-400 border-b border-slate-700">
                                            Feature
                                        </th>
                                        <th className="text-center p-3 text-cyan-400 border-b border-slate-700">
                                            Naive
                                        </th>
                                        <th className="text-center p-3 text-cyan-400 border-b border-slate-700">
                                            KMP
                                        </th>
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
                                        <tr
                                            key={i}
                                            className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                                        >
                                            <td className="p-3 text-slate-300 font-semibold">
                                                {feat}
                                            </td>
                                            <td className="p-3 text-center text-yellow-300">
                                                {naive}
                                            </td>
                                            <td className="p-3 text-center text-green-400">
                                                {kmp}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">
                            AKTU / GATE Tip — Pattern Matching
                        </h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>
                                Naive is O(n×m) — always mention worst case is
                                when pattern is like "AAAA" and text is "AAAAAA"
                            </li>
                            <li>
                                KMP never re-examines a character — hence O(n+m)
                            </li>
                            <li>
                                LPS[i] = length of longest proper prefix of
                                pattern[0..i] that is also a suffix
                            </li>
                            <li>
                                KMP is the most commonly asked pattern matching
                                algorithm in GATE
                            </li>
                        </ul>
                    </TipBox>
                </Section>

                {/* TIME COMPLEXITY */}
                <Section id="complexity">
                    <SectionTitle>Time Complexity Summary</SectionTitle>
                    <div className="w-full max-w-full overflow-hidden max-md:[&_h2]:text-lg max-md:[&_h3]:text-sm max-md:[&_p]:text-[10px] max-md:[&_li]:text-[10px] max-md:[&_span]:text-[9px] max-md:[&_a]:text-[9px] max-md:[&_code]:text-[8px] max-md:[&_pre]:text-[7px] max-md:[&_th]:text-[7px] max-md:[&_td]:text-[7px] max-md:[&_button]:text-[9px] max-md:[&_p]:leading-4 max-md:[&_li]:leading-4">
                        <table className="w-full w-full table-fixed border border-slate-700 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs">
                            <thead>
                                <tr className="bg-slate-800">
                                    <th className="p-1.5 sm:p-2.5 lg:p-4 border border-slate-700 text-left text-cyan-400">
                                        Operation
                                    </th>
                                    <th className="p-1.5 sm:p-2.5 lg:p-4 border border-slate-700 text-center text-cyan-400">
                                        Time
                                    </th>
                                    <th className="p-1.5 sm:p-2.5 lg:p-4 border border-slate-700 text-center text-cyan-400">
                                        Space
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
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
                                ].map(([op, time, space], i) => (
                                    <tr
                                        key={i}
                                        className="border-b border-slate-700/50 hover:bg-slate-800/50"
                                    >
                                        <td className="p-1.5 sm:p-2.5 lg:p-4 border border-slate-700 text-slate-300">
                                            {op}
                                        </td>
                                        <td className="p-1.5 sm:p-2.5 lg:p-4 border border-slate-700 text-center font-mono break-words text-cyan-400">
                                            {time}
                                        </td>
                                        <td className="p-1.5 sm:p-2.5 lg:p-4 border border-slate-700 text-center font-mono break-words text-green-400">
                                            {space}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>String MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">
                        Test your understanding — {questions.length} questions
                        covering operations, complexity, and algorithms.
                    </p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList
                        items={[
                            "Reverse a String",
                            "Check if String is Palindrome",
                            "Check if Two Strings are Anagram",
                            "Find First Non-Repeating Character",
                            "Count Occurrences of a Character",
                            "Remove Duplicates from a String",
                            "Find Longest Common Prefix",
                            "Implement strstr() / indexOf()",
                            "Check if String is Rotation of Another",
                            "Longest Palindromic Substring",
                        ]}
                    />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid min-w-0 grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-2 lg:gap-3">
                        {[
                            { num: 344,  title: "Reverse String",                      diff: "Easy",   tag: "Two Pointer" },
                            { num: 125,  title: "Valid Palindrome",                     diff: "Easy",   tag: "Two Pointer" },
                            { num: 242,  title: "Valid Anagram",                        diff: "Easy",   tag: "Hashing" },
                            { num: 387,  title: "First Unique Character in a String",   diff: "Easy",   tag: "Hashing" },
                            { num: 3,    title: "Longest Substring Without Repeating",  diff: "Medium", tag: "Sliding Window" },
                            { num: 5,    title: "Longest Palindromic Substring",        diff: "Medium", tag: "DP / Expand" },
                            { num: 28,   title: "Find the Index of First Occurrence",   diff: "Easy",   tag: "KMP" },
                            { num: 49,   title: "Group Anagrams",                       diff: "Medium", tag: "Hashing" },
                            { num: 76,   title: "Minimum Window Substring",             diff: "Hard",   tag: "Sliding Window" },
                            { num: 10,   title: "Regular Expression Matching",          diff: "Hard",   tag: "DP" },
                            { num: 8,    title: "String to Integer (atoi)",             diff: "Medium", tag: "Parsing" },
                            { num: 14,   title: "Longest Common Prefix",                diff: "Easy",   tag: "String" },
                        ].map(({ num, title, diff, tag }) => (
                            <div
                                key={num}
                                className="
                                    min-w-0 h-[58px] sm:h-[68px] lg:h-[76px]
                                    bg-slate-800/60 border border-slate-700/50
                                    rounded-lg sm:rounded-xl
                                    px-2.5 sm:px-3 lg:px-4
                                    grid grid-cols-[30px_minmax(0,1fr)_auto]
                                    sm:grid-cols-[40px_minmax(0,1fr)_auto]
                                    items-center gap-2 sm:gap-3
                                "
                            >
                                <span className="inline-flex flex-none items-center whitespace-nowrap break-normal text-slate-500 font-mono text-[9px] sm:text-xs lg:text-sm leading-none">
                                    <span>#</span><span>{num}</span>
                                </span>

                                <span className="min-w-0 text-white text-[10px] sm:text-xs lg:text-sm font-medium leading-tight">
                                    {title}
                                </span>

                                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                                    <span className="whitespace-nowrap text-[7px] sm:text-[9px] lg:text-xs bg-slate-700 text-slate-300 px-1.5 sm:px-2 py-0.5 rounded">
                                        {tag}
                                    </span>

                                    <span
                                        className={`whitespace-nowrap text-[7px] sm:text-[9px] lg:text-xs font-bold px-1.5 sm:px-2 py-0.5 rounded ${
                                            diff === "Easy"
                                                ? "bg-green-500/20 text-green-400"
                                                : diff === "Medium"
                                                ? "bg-yellow-500/20 text-yellow-400"
                                                : "bg-red-500/20 text-red-400"
                                        }`}
                                    >
                                        {diff}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* IMPORTANT ALGORITHMS */}
                <Section id="algorithms">
                    <SectionTitle>Important String Algorithms</SectionTitle>
                    <div className="grid min-w-0 grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-3">
                        {[
                            { name: "KMP Algorithm",         use: "Pattern matching in O(n + m)" },
                            { name: "Rabin-Karp",            use: "Pattern matching using hashing" },
                            { name: "Z Algorithm",           use: "Pattern matching in O(n + m)" },
                            { name: "Boyer-Moore",           use: "Fast practical pattern matching" },
                            { name: "Sliding Window",        use: "Substring problems with constraints" },
                            { name: "Two Pointer",           use: "Palindrome, reversal, anagram" },
                            { name: "Hashing",               use: "Anagram, frequency, duplicates" },
                            { name: "Dynamic Programming",   use: "LCS, Edit Distance, Palindrome DP" },
                        ].map(({ name, use }) => (
                            <div
                                key={name}
                                className="min-w-0 bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 flex gap-3"
                            >
                                <div className="text-cyan-400 mt-0.5">▸</div>
                                <div>
                                    <p className="text-white text-[9px] sm:text-xs lg:text-sm font-semibold leading-3 sm:leading-5 text-sm">
                                        {name}
                                    </p>
                                    <p className="text-slate-400 text-xs mt-0.5">
                                        {use}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-4 sm:p-5 lg:p-7 rounded-2xl lg:rounded-3xl mb-4 sm:mb-6 lg:mb-8 max-md:[&_h2]:text-lg max-md:[&_h3]:text-sm max-md:[&_p]:text-[10px] max-md:[&_li]:text-[10px] max-md:[&_span]:text-[9px] max-md:[&_a]:text-[9px] max-md:[&_code]:text-[8px] max-md:[&_pre]:text-[7px] max-md:[&_th]:text-[7px] max-md:[&_td]:text-[7px] max-md:[&_button]:text-[9px] max-md:[&_p]:leading-4 max-md:[&_li]:leading-4">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-3 sm:mb-5">
                        ⚡ Quick Revision Notes
                    </h2>
                    <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-3">
                        {[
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
                        ].map((note, i) => (
                            <div
                                key={i}
                                className="flex items-start gap-1.5 sm:gap-2 text-slate-300 text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5"
                            >
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span>{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Strings;