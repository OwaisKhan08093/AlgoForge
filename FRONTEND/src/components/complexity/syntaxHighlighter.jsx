/**
 * Multi-Language Syntax Highlighter for AlgoForge Complexity Analyzer
 * 
 * Supports: C++, C, Java, Python, JavaScript, C#, Go
 * Palette adheres to clean, professional editor aesthetics:
 * - Keywords: Distinct Blue
 * - Types / Built-ins: Distinct Cyan / Teal
 * - Comments: Muted Slate / Gray italic
 * - Functions / Methods: Subtle Amber / Gold
 * - Strings: Emerald / Green
 * - Numbers: Purple / Orange
 * - Operators & Punctuation: Subtle Slate
 * - Identifiers / Variables: Crisp Slate-100
 */

// Language Keyword Maps
const KEYWORDS_BY_LANG = {
  python: new Set([
    "def", "return", "if", "elif", "else", "for", "while", "in", "class",
    "import", "from", "as", "try", "except", "finally", "with", "yield",
    "lambda", "pass", "break", "continue", "raise", "is", "not", "and",
    "or", "global", "nonlocal", "async", "await", "None", "True", "False"
  ]),
  cpp: new Set([
    "int", "void", "char", "bool", "double", "float", "long", "short",
    "unsigned", "signed", "size_t", "auto", "struct", "class", "public",
    "private", "protected", "template", "typename", "using", "namespace",
    "typedef", "if", "else", "for", "while", "do", "switch", "case",
    "default", "break", "continue", "return", "goto", "const", "static",
    "constexpr", "inline", "virtual", "override", "explicit", "friend",
    "new", "delete", "nullptr", "NULL", "true", "false", "sizeof", "try",
    "catch", "throw"
  ]),
  c: new Set([
    "int", "void", "char", "double", "float", "long", "short", "unsigned",
    "signed", "size_t", "struct", "union", "enum", "typedef", "if", "else",
    "for", "while", "do", "switch", "case", "default", "break", "continue",
    "return", "goto", "const", "static", "inline", "sizeof", "NULL"
  ]),
  java: new Set([
    "public", "private", "protected", "class", "interface", "enum", "extends",
    "implements", "static", "final", "abstract", "native", "synchronized",
    "transient", "volatile", "void", "int", "byte", "short", "long", "float",
    "double", "boolean", "char", "if", "else", "for", "while", "do", "switch",
    "case", "default", "break", "continue", "return", "try", "catch",
    "finally", "throw", "throws", "new", "this", "super", "instanceof",
    "package", "import", "null", "true", "false"
  ]),
  javascript: new Set([
    "const", "let", "var", "function", "return", "if", "else", "for",
    "while", "do", "switch", "case", "default", "break", "continue",
    "class", "new", "this", "super", "extends", "import", "export",
    "from", "as", "default", "async", "await", "try", "catch", "finally",
    "throw", "typeof", "instanceof", "void", "delete", "in", "of",
    "yield", "null", "undefined", "true", "false", "NaN"
  ]),
  csharp: new Set([
    "public", "private", "protected", "internal", "class", "struct",
    "interface", "enum", "static", "readonly", "const", "void", "int",
    "string", "bool", "double", "float", "long", "char", "var", "new",
    "return", "if", "else", "for", "foreach", "while", "do", "switch",
    "case", "default", "break", "continue", "try", "catch", "finally",
    "throw", "using", "namespace", "null", "true", "false", "this",
    "base", "async", "await", "override", "virtual", "abstract", "is", "as"
  ]),
  go: new Set([
    "package", "import", "func", "return", "var", "const", "type",
    "struct", "interface", "map", "chan", "select", "go", "defer",
    "if", "else", "for", "range", "switch", "case", "default", "break",
    "continue", "fallthrough", "goto", "nil", "true", "false", "make",
    "len", "cap", "append", "copy", "delete", "panic", "recover", "new"
  ]),
};

// Types & Standard Library / Built-in Maps
const TYPES_BY_LANG = {
  python: new Set([
    "int", "float", "str", "bool", "list", "dict", "set", "tuple", "len",
    "range", "print", "enumerate", "zip", "min", "max", "sum", "sorted",
    "map", "filter", "heapq"
  ]),
  cpp: new Set([
    "vector", "string", "unordered_map", "map", "unordered_set", "set",
    "queue", "priority_queue", "stack", "deque", "list", "pair", "tuple",
    "bitset", "greater", "less", "std", "cout", "cin", "endl", "sort",
    "swap", "reverse", "lower_bound", "upper_bound", "min", "max"
  ]),
  c: new Set([
    "FILE", "size_t", "qsort", "malloc", "calloc", "realloc", "free",
    "printf", "scanf", "memcpy", "memset"
  ]),
  java: new Set([
    "String", "Integer", "Boolean", "Double", "List", "ArrayList", "Map",
    "HashMap", "Set", "HashSet", "TreeMap", "TreeSet", "Queue",
    "PriorityQueue", "Stack", "Arrays", "Collections", "Math", "System",
    "out", "println", "print", "Override"
  ]),
  javascript: new Set([
    "Array", "Object", "String", "Number", "Boolean", "Map", "Set",
    "Promise", "Math", "console", "log", "JSON", "Date"
  ]),
  csharp: new Set([
    "List", "Dictionary", "HashSet", "SortedDictionary", "SortedSet",
    "PriorityQueue", "Array", "Console", "Math", "Task"
  ]),
  go: new Set([
    "int", "int8", "int16", "int32", "int64", "uint", "float32", "float64",
    "string", "bool", "byte", "rune", "error", "fmt", "sort", "slices"
  ]),
};

/**
 * Tokenizes a single line of source code into syntax-colored spans
 */
export function highlightSyntaxLine(line, lang = "cpp") {
  if (!line) return "\u00A0";

  const keywords = KEYWORDS_BY_LANG[lang] || KEYWORDS_BY_LANG.cpp;
  const types = TYPES_BY_LANG[lang] || TYPES_BY_LANG.cpp;

  // 1. Comment handling
  let commentIndex = -1;
  if (lang === "python") {
    commentIndex = line.indexOf("#");
  } else {
    const slashIdx = line.indexOf("//");
    const blockIdx = line.indexOf("/*");
    if (slashIdx !== -1 && blockIdx !== -1) {
      commentIndex = Math.min(slashIdx, blockIdx);
    } else if (slashIdx !== -1) {
      commentIndex = slashIdx;
    } else if (blockIdx !== -1) {
      commentIndex = blockIdx;
    }
  }

  let codePart = line;
  let commentPart = "";
  if (commentIndex !== -1) {
    codePart = line.substring(0, commentIndex);
    commentPart = line.substring(commentIndex);
  }

  // 2. Tokenize executable code part
  // Regex to match strings, numbers, identifiers/functions, preprocessor, and operators
  const tokenRegex = /(#include\s*<[^>]+>|#include\s*"[^"]*"|@[a-zA-Z_]\w*|f?"""[\s\S]*?"""|f?'''[\s\S]*?'''|f?"[^"]*"|f?'[^']*'|`[^`]*`|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*\b|[{}()\[\];:,.]|==|!=|<=|>=|&&|\|\||->|::|[+\-*\/%=<>!&|^~?])/g;

  let lastIndex = 0;
  const elements = [];
  let match;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    const token = match[0];
    const matchIndex = match.index;

    // Any text between matches (whitespace)
    if (matchIndex > lastIndex) {
      elements.push(
        <span key={`ws-${lastIndex}`} className="text-slate-100">
          {codePart.substring(lastIndex, matchIndex)}
        </span>
      );
    }

    lastIndex = matchIndex + token.length;

    // Check token classification
    if (token.startsWith("#include") || token.startsWith("@")) {
      // Preprocessor directive or Decorator -> Indigo / Purple
      elements.push(
        <span key={`prep-${matchIndex}`} className="text-indigo-400 font-semibold">
          {token}
        </span>
      );
    } else if (
      (token.startsWith('"') || token.startsWith("'") || token.startsWith("`") || token.startsWith('f"') || token.startsWith("f'")) &&
      token.length >= 2
    ) {
      // String or Char literal -> Emerald / Green
      elements.push(
        <span key={`str-${matchIndex}`} className="text-emerald-400">
          {token}
        </span>
      );
    } else if (/^\d+(?:\.\d+)?$/.test(token)) {
      // Number literal -> Purple / Violet
      elements.push(
        <span key={`num-${matchIndex}`} className="text-purple-400 font-semibold">
          {token}
        </span>
      );
    } else if (keywords.has(token)) {
      // Keyword -> Blue
      elements.push(
        <span key={`kw-${matchIndex}`} className="text-blue-400 font-semibold">
          {token}
        </span>
      );
    } else if (types.has(token)) {
      // Data Type / Container / Standard Library Built-in -> Cyan / Teal
      elements.push(
        <span key={`type-${matchIndex}`} className="text-cyan-400 font-semibold">
          {token}
        </span>
      );
    } else if (/^[a-zA-Z_]\w*$/.test(token)) {
      // Check if followed by open parenthesis `(` (Function / Method call or declaration)
      const remainder = codePart.substring(lastIndex);
      const isFunction = /^\s*\(/.test(remainder);

      if (isFunction) {
        // Function Name -> Amber / Warm Gold
        elements.push(
          <span key={`fn-${matchIndex}`} className="text-amber-300 font-semibold">
            {token}
          </span>
        );
      } else {
        // Regular variable / identifier -> Crisp Slate-100
        elements.push(
          <span key={`id-${matchIndex}`} className="text-slate-100">
            {token}
          </span>
        );
      }
    } else if (/^[{}()\[\];:,.]/.test(token)) {
      // Punctuation -> Subtle Slate-400
      elements.push(
        <span key={`punc-${matchIndex}`} className="text-slate-400">
          {token}
        </span>
      );
    } else {
      // Operators -> Subtle Slate-300
      elements.push(
        <span key={`op-${matchIndex}`} className="text-slate-300">
          {token}
        </span>
      );
    }
  }

  // Trailing whitespace in code part
  if (lastIndex < codePart.length) {
    elements.push(
      <span key={`trail-${lastIndex}`} className="text-slate-100">
        {codePart.substring(lastIndex)}
      </span>
    );
  }

  // 3. Append comment part if present -> Muted Slate / Gray Italic
  if (commentPart) {
    elements.push(
      <span key={`comment-${commentIndex}`} className="text-slate-500 italic font-normal">
        {commentPart}
      </span>
    );
  }

  return elements;
}
