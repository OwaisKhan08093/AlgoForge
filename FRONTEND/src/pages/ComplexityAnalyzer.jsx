import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  SUPPORTED_LANGUAGES,
  LANGUAGE_EXAMPLES,
} from "../components/complexity/languages";
import { analyzeComplexity } from "../components/complexity/analyzerEngine";
import Visualizer from "../components/complexity/Visualizer";
import LineAnalysis from "../components/complexity/LineAnalysis";
import ComplexityReference from "../components/complexity/ComplexityReference";
import CodeEditor from "../components/complexity/CodeEditor";

/* ─────────────────────────────────────────────────────────
   REUSABLE EDITORIAL PRIMITIVES (ALGOFORGE DESIGN SYSTEM)
───────────────────────────────────────────────────────── */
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
      className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-xs ${className}`}
    >
      {children}
    </div>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-red-50 text-red-700 border-red-200",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
    rose: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span
      className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${
        colors[color] || colors.cyan
      }`}
    >
      {children}
    </span>
  );
}

function NoteBox({ children }) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs leading-relaxed text-sm">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs leading-relaxed text-sm">
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN COMPLEXITY ANALYZER PAGE COMPONENT
───────────────────────────────────────────────────────── */
export default function ComplexityAnalyzer() {
  const [selectedLang, setSelectedLang] = useState("cpp");
  const [code, setCode] = useState(LANGUAGE_EXAMPLES.cpp[0].code);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = "Complexity Analyzer | AlgoForge";
    // Run initial analysis on default code
    const initial = analyzeComplexity(LANGUAGE_EXAMPLES.cpp[0].code, "cpp");
    setAnalysisResult(initial);
  }, []);

  // Handle language switch
  const handleLanguageChange = (langId) => {
    setSelectedLang(langId);
    const defaultExample = LANGUAGE_EXAMPLES[langId]?.[0];
    if (defaultExample) {
      setCode(defaultExample.code);
      const result = analyzeComplexity(defaultExample.code, langId);
      setAnalysisResult(result);
    }
  };

  // Handle example preset loading
  const handleLoadExample = (exampleCode) => {
    setCode(exampleCode);
    const result = analyzeComplexity(exampleCode, selectedLang);
    setAnalysisResult(result);
  };

  // Handle manual analyze
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeComplexity(code, selectedLang);
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 120);
  };

  const handleCopyCode = () => {
    try {
      navigator.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const JUMP_LINKS = [
    ["Code Input", "#editor"],
    ["Results", "#results"],
    ["Line Analysis", "#line-by-line"],
    ["Patterns", "#patterns"],
    ["Visualizer", "#visualizer"],
    ["Optimizations", "#optimizations"],
    ["Reference Guide", "#reference"],
  ];

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>ALGORITHM ANALYSIS · MULTI-LANGUAGE ENGINE</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOOL · STATIC ANALYZER
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Complexity Analyzer
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 font-mono mb-3">
            Analyze. Understand. Optimize.
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Analyze the <span className="font-bold text-slate-900">time and space complexity</span> of your source code across multiple programming languages. Inspect line-by-line cost attributions, pattern detection, asymptotic scale visualizations, and behavior-preserving optimization suggestions.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Supported Languages", "7 Languages", "cyan"],
              ["Time Classes", "O(1) to O(n!)", "purple"],
              ["Space Analysis", "Auxiliary vs Input", "green"],
              ["Engine", "Deterministic AST Layer", "yellow"],
              ["Shortcut", "Ctrl + Enter", "cyan"],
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

          {/* JUMP TO NAVIGATION */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO SECTION:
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

        {/* ── SECTION 1: LANGUAGE SELECTOR & CODE EDITOR ── */}
        <Section id="editor">
          <SectionTitle marker="CODE WORKSPACE">Source Code Input &amp; Language</SectionTitle>

          {/* Language selector pills */}
          <div className="mb-4">
            <div className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-2.5">
              Select Language:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const isActive = selectedLang === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => handleLanguageChange(lang.id)}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs scale-[1.02]"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:border-slate-400"
                    }`}
                  >
                    {lang.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Load Example Presets */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-slate-600">
                Load Algorithm Preset:
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {(LANGUAGE_EXAMPLES[selectedLang] || []).map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleLoadExample(ex.code)}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 border border-slate-200 text-slate-800 transition-colors cursor-pointer"
                  >
                    {ex.name} ({ex.complexity})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Syntax-Highlighted Code Editor */}
          <CodeEditor
            code={code}
            setCode={setCode}
            selectedLang={selectedLang}
            isAnalyzing={isAnalyzing}
            onAnalyze={handleAnalyze}
            onCopy={handleCopyCode}
            onClear={() => setCode("")}
            copied={copied}
          />
        </Section>

        {/* ── SECTION 2: RESULTS SUMMARY CARD ── */}
        <Section id="results">
          <SectionTitle marker="ESTIMATED COMPLEXITY">Analysis Results</SectionTitle>

          {analysisResult && !analysisResult.isEmpty ? (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Primary Complexity Metrics Card */}
              <div className="lg:col-span-1 space-y-4">
                <EditorialCard className="border-blue-200 bg-white">
                  <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                    TIME COMPLEXITY
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 mb-2">
                    {analysisResult.timeComplexity}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500">Confidence:</span>
                    <Badge
                      color={
                        analysisResult.confidence === "High"
                          ? "green"
                          : analysisResult.confidence === "Medium"
                          ? "yellow"
                          : "red"
                      }
                    >
                      {analysisResult.confidence}
                    </Badge>
                  </div>
                </EditorialCard>

                <EditorialCard className="border-purple-200 bg-white">
                  <span className="text-[10px] font-mono font-bold text-purple-700 uppercase tracking-wider block mb-1">
                    SPACE COMPLEXITY
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 mb-2">
                    {analysisResult.spaceComplexity}
                  </div>
                  <div className="text-xs font-mono text-slate-600 space-y-1">
                    <div>
                      <span className="text-slate-400">Auxiliary Space:</span>{" "}
                      <span className="font-bold text-purple-700">
                        {analysisResult.auxiliarySpace}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400">Input Space:</span>{" "}
                      <span className="font-bold text-slate-700">
                        {analysisResult.inputSpace}
                      </span>
                    </div>
                  </div>
                </EditorialCard>

                <EditorialCard className="border-slate-200 bg-slate-50/60">
                  <span className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    STATUS / METHOD
                  </span>
                  <div className="text-sm font-mono font-bold text-slate-800">
                    {analysisResult.status}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Evaluated using static loop bounds, recursive call tree, and language standard library operations.
                  </p>
                </EditorialCard>
              </div>

              {/* Detailed Explanation Breakdown */}
              <div className="lg:col-span-2">
                <EditorialCard className="h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 font-mono">
                      <span>🔍</span> Why is the complexity {analysisResult.timeComplexity}?
                    </h3>

                    <div className="space-y-3 mb-6">
                      {analysisResult.explanation.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-slate-800 text-xs sm:text-sm leading-relaxed"
                        >
                          <span className="text-blue-700 font-bold mt-0.5 shrink-0 text-xs">
                            ▸
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {analysisResult.dominantTerm && analysisResult.dominantTerm !== "O(1)" && (
                    <TipBox>
                      <strong className="font-bold font-mono">Dominant Factor:</strong> The highest-order term dominating overall execution is{" "}
                      <span className="font-mono font-bold text-blue-700">
                        {analysisResult.dominantTerm}
                      </span>
                      . As n grows large, lower order operations become negligible.
                    </TipBox>
                  )}
                </EditorialCard>
              </div>
            </div>
          ) : (
            <NoteBox>
              No active code to analyze. Please enter code above and click <strong>Analyze Complexity</strong>.
            </NoteBox>
          )}
        </Section>

        {/* ── SECTION 3: LINE-BY-LINE ANALYSIS ── */}
        <Section id="line-by-line">
          <SectionTitle marker="LINE-BY-LINE ATTRIBUTION">Contribution by Line</SectionTitle>
          <p className="text-slate-700 text-sm mb-5 leading-relaxed font-medium">
            Inspect which exact lines, nested loops, memory allocations, or standard library calls drive the overall time and space requirements.
          </p>
          <LineAnalysis lineAnalysis={analysisResult?.lineAnalysis || []} />
        </Section>

        {/* ── SECTION 4: DETECTED PATTERNS ── */}
        <Section id="patterns">
          <SectionTitle marker="STRUCTURAL CLASSIFICATION">Detected Algorithmic Patterns</SectionTitle>
          <EditorialCard>
            <div className="mb-4 text-xs font-mono font-bold text-slate-600 uppercase tracking-wider">
              Identified Language &amp; Algorithmic Constructs:
            </div>
            {analysisResult?.patterns && analysisResult.patterns.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {analysisResult.patterns.map((p, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-800 text-xs sm:text-sm font-mono font-bold shadow-2xs"
                  >
                    <span className="text-blue-600 font-bold">✓</span> {p}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-xs font-mono">
                No complex multi-branch patterns detected. Execution is flat sequential statements.
              </p>
            )}
          </EditorialCard>
        </Section>

        {/* ── SECTION 5: VISUAL COMPLEXITY EXPLANATION ── */}
        <Section id="visualizer">
          <SectionTitle marker="VISUAL EXPLANATION">Dynamic Asymptotic Scaling</SectionTitle>
          <Visualizer
            visualType={analysisResult?.visualType || "quadratic"}
            timeComplexity={analysisResult?.timeComplexity || "O(n²)"}
            spaceComplexity={analysisResult?.spaceComplexity || "O(1)"}
          />
        </Section>

        {/* ── SECTION 6: OPTIMIZATION SUGGESTIONS ── */}
        <Section id="optimizations">
          <SectionTitle marker="ALGORITHMIC REFINEMENTS">Potential Code Optimizations</SectionTitle>
          {analysisResult?.optimizations && analysisResult.optimizations.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {analysisResult.optimizations.map((opt, idx) => (
                <EditorialCard key={idx} className="border-amber-200/90 bg-amber-50/30">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-amber-800 uppercase">
                      {opt.type}
                    </span>
                    <Badge color="green">{opt.potentialComplexity}</Badge>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2 font-mono">
                    {opt.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {opt.description}
                  </p>
                  <div className="mt-3 text-[11px] font-mono text-slate-500 italic">
                    * Clearly labeled as a potential optimization preserving logic.
                  </div>
                </EditorialCard>
              ))}
            </div>
          ) : (
            <TipBox>
              💡 <strong>Optimal Complexity:</strong> The analyzed algorithm runs within efficient bounds for its problem pattern or does not have obvious quadratic nesting redundancies.
            </TipBox>
          )}
        </Section>

        {/* ── SECTION 7: COMPLEXITY REFERENCE CHEATSHEET ── */}
        <Section id="reference">
          <SectionTitle marker="EDUCATIONAL CHEATSHEET">Complexity Reference Guide</SectionTitle>
          <ComplexityReference />
        </Section>

        {/* ── BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <div className="text-xs font-mono text-slate-500">
            AlgoForge Multi-Language Complexity Analyzer Engine
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/cpp-stl"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>← C++ STL Reference</span>
            </Link>

            <Link
              to="/roadmap"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: ROADMAP →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
