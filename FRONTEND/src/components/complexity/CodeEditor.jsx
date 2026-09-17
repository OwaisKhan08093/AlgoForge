import { useRef, useEffect } from "react";
import { highlightSyntaxLine } from "./syntaxHighlighter";
import { SUPPORTED_LANGUAGES } from "./languages";

export default function CodeEditor({
  code,
  setCode,
  selectedLang,
  isAnalyzing,
  onAnalyze,
  onCopy,
  onClear,
  copied,
}) {
  const textareaRef = useRef(null);
  const preRef = useRef(null);
  const lineNumbersRef = useRef(null);

  // Synchronize scroll positions across layers
  const handleScroll = () => {
    if (textareaRef.current) {
      const { scrollTop, scrollLeft } = textareaRef.current;
      if (preRef.current) {
        preRef.current.scrollTop = scrollTop;
        preRef.current.scrollLeft = scrollLeft;
      }
      if (lineNumbersRef.current) {
        lineNumbersRef.current.scrollTop = scrollTop;
      }
    }
  };

  // Handle Tab key and Ctrl+Enter shortcut
  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = target.value;
      const tabSpaces = "    "; // 4 spaces
      const nextValue = value.substring(0, start) + tabSpaces + value.substring(end);
      setCode(nextValue);
      // Move cursor after inserted tab
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd =
            start + tabSpaces.length;
        }
      }, 0);
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      onAnalyze();
    }
  };

  const lines = (code || "").split("\n");
  const lineCount = lines.length;
  const currentLangMeta = SUPPORTED_LANGUAGES.find((l) => l.id === selectedLang);

  return (
    <div className="w-full rounded-xl border border-slate-300 bg-white overflow-hidden shadow-xs">
      {/* Editor Top Bar */}
      <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-2xs" />
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-2xs" />
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-2xs" />
          <span className="text-xs font-mono text-slate-300 font-bold ml-2">
            solution.{currentLangMeta?.extension || "cpp"}
          </span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
            {currentLangMeta?.name || "C++"}
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-400 hidden sm:block">
          Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200">Ctrl + Enter</kbd> to Analyze
        </div>
      </div>

      {/* Editor Body with Synchronized Highlight Layer */}
      <div className="flex items-stretch min-h-[280px] max-h-[480px] bg-slate-950 font-mono text-xs sm:text-[13px] relative overflow-hidden">
        {/* Line Numbers Column */}
        <div
          ref={lineNumbersRef}
          className="w-10 sm:w-12 bg-slate-900/90 text-slate-500 py-3 select-none text-right pr-2 sm:pr-3 border-r border-slate-800 shrink-0 font-medium overflow-hidden pointer-events-none"
          style={{ lineHeight: "24px" }}
        >
          {Array.from({ length: Math.max(lineCount, 12) }).map((_, i) => (
            <div key={i} className="leading-6">
              {String(i + 1).padStart(2, "0")}
            </div>
          ))}
        </div>

        {/* Code Viewport (Overlaid Highlight Pre + Transparent Textarea) */}
        <div className="relative flex-1 min-w-0 h-auto overflow-hidden">
          {/* Syntax Highlighted Layer (Beneath Textarea) */}
          <pre
            ref={preRef}
            aria-hidden="true"
            className="absolute inset-0 m-0 p-3 pointer-events-none font-mono text-xs sm:text-[13px] leading-6 whitespace-pre overflow-hidden z-0 select-none tab-4"
            style={{
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              lineHeight: "24px",
              tabSize: 4,
            }}
          >
            <code>
              {lines.map((line, idx) => (
                <div key={idx} className="leading-6">
                  {highlightSyntaxLine(line, selectedLang)}
                </div>
              ))}
              {/* Ensure trailing blank line matches textarea */}
              {code.endsWith("\n") && <div className="leading-6">&nbsp;</div>}
            </code>
          </pre>

          {/* Editable Textarea Layer (Transparent text with visible caret) */}
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            placeholder="// Enter your algorithm source code here..."
            spellCheck="false"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            className="relative z-10 w-full h-full bg-transparent text-transparent caret-cyan-400 p-3 leading-6 resize-none focus:outline-none focus:ring-0 font-mono text-xs sm:text-[13px] whitespace-pre selection:bg-blue-600/35 selection:text-transparent overflow-auto tab-4"
            style={{
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              lineHeight: "24px",
              tabSize: 4,
            }}
          />
        </div>
      </div>

      {/* Editor Bottom Action Bar */}
      <div className="p-3.5 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono text-slate-600">
          {lineCount} lines · {code.length} characters
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-mono font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {copied ? "✓ Copied" : "Copy Code"}
          </button>
          <button
            type="button"
            onClick={onClear}
            className="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-mono font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-5 sm:px-6 py-2 text-xs sm:text-sm font-semibold font-mono shadow-xs transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing AST...</span>
              </>
            ) : (
              <>
                <span>⚡ Analyze Complexity</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
