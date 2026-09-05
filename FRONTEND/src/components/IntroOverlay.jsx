import { useState, useEffect } from "react";

const DISPLAY = "'Outfit', sans-serif";
const EDITORIAL_FONT = "'Inter', sans-serif";
const LETTERS = ["A", "L", "G", "O", "F", "O", "R", "G", "E"];

function IntroOverlay({ onComplete }) {
    const [isDone, setIsDone] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const [isStarted, setIsStarted] = useState(false);
    const [isSweepActive, setIsSweepActive] = useState(false);
    const [isTaglineVisible, setIsTaglineVisible] = useState(false);

    useEffect(() => {
        // Lock background scroll during the intro sequence
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // Phase 1 (180ms): Settle on clean white, then initiate geometric fade & writing reveal
        const startTimer = setTimeout(() => {
            setIsStarted(true);
            setIsSweepActive(true);
        }, 180);

        // Tagline gently materializes around midway through the reveal
        const taglineTimer = setTimeout(() => {
            setIsTaglineVisible(true);
        }, 1020);

        // Light sweep dissolves smoothly as the reveal completes (~1930ms)
        const sweepEndTimer = setTimeout(() => {
            setIsSweepActive(false);
        }, 1930);

        // Phase 2 (2400ms): Exit transition initiates
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
        }, 2400);

        // Phase 3 (2920ms): Exit transition completes, unmount overlay completely
        const doneTimer = setTimeout(() => {
            setIsDone(true);
            document.body.style.overflow = originalOverflow;
            if (typeof window !== "undefined") {
                window.__ALGOFORGE_INTRO_COMPLETE__ = true;
                window.dispatchEvent(new CustomEvent("algoforge:intro-complete"));
            }
            if (typeof onComplete === "function") {
                onComplete();
            }
        }, 2920);

        return () => {
            clearTimeout(startTimer);
            clearTimeout(taglineTimer);
            clearTimeout(sweepEndTimer);
            clearTimeout(exitTimer);
            clearTimeout(doneTimer);
            document.body.style.overflow = originalOverflow;
        };
    }, []);

    if (isDone) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999999] flex items-center justify-center overflow-hidden select-none ${
                isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            style={{
                backgroundColor: "#FAFBFD",
                transition: "opacity 500ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            aria-hidden="true"
        >
            {/* ── 1. GEOMETRIC SVG BACKGROUND (Concentric Arcs & Vertical Line) ── */}
            <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                style={{
                    opacity: isStarted ? 1 : 0,
                    transition: "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                {/* Thin Center Vertical Axis Line */}
                <line
                    x1="50%"
                    y1="0"
                    x2="50%"
                    y2="100%"
                    stroke="#E4E7EC"
                    strokeWidth="1"
                />

                {/* Inner Concentric Circle Arc */}
                <circle
                    cx="50%"
                    cy="50%"
                    r="clamp(160px, 25vw, 300px)"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                />

                {/* Outer Dashed Concentric Arc */}
                <circle
                    cx="50%"
                    cy="50%"
                    r="clamp(220px, 36vw, 420px)"
                    fill="none"
                    stroke="#ECEFF2"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                />
            </svg>

            {/* ── 2. VERTICAL AXIS GEOMETRIC MARKERS ── */}
            <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                style={{
                    opacity: isStarted ? 1 : 0,
                    transition: "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                {/* Upper vertical marker - Square */}
                <div
                    style={{
                        position: "absolute",
                        top: "calc(50% - clamp(95px, 14vw, 155px))",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "6px",
                        height: "6px",
                        backgroundColor: "#0A0A09",
                    }}
                />
                {/* Upper vertical marker - Circular Dot */}
                <div
                    style={{
                        position: "absolute",
                        top: "calc(50% - clamp(65px, 10vw, 115px))",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        backgroundColor: "#0A0A09",
                    }}
                />
                {/* Lower vertical marker - Circular Dot */}
                <div
                    style={{
                        position: "absolute",
                        top: "calc(50% + clamp(65px, 10vw, 115px))",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        backgroundColor: "#0A0A09",
                    }}
                />
                {/* Lower vertical marker - Square */}
                <div
                    style={{
                        position: "absolute",
                        top: "calc(50% + clamp(95px, 14vw, 155px))",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "6px",
                        height: "6px",
                        backgroundColor: "#0A0A09",
                    }}
                />
            </div>

            {/* ── 3. HORIZONTAL DOTTED AXIS WITH SQUARE MARKERS ── */}
            <div
                className="pointer-events-none absolute inset-x-0 flex items-center justify-between"
                style={{
                    top: "50%",
                    transform: "translateY(-50%)",
                    paddingLeft: "clamp(20px, 4vw, 64px)",
                    paddingRight: "clamp(20px, 4vw, 64px)",
                    opacity: isStarted ? 1 : 0,
                    transition: "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                {/* Left square marker and dotted line */}
                <div className="flex flex-1 items-center">
                    <div
                        style={{
                            width: "6px",
                            height: "6px",
                            backgroundColor: "#0A0A09",
                            flexShrink: 0,
                        }}
                    />
                    <div
                        className="flex-1"
                        style={{
                            height: "1px",
                            marginLeft: "12px",
                            marginRight: "clamp(12px, 3vw, 36px)",
                            backgroundImage:
                                "radial-gradient(circle, #94A3B8 1px, transparent 1px)",
                            backgroundSize: "6px 1px",
                            backgroundRepeat: "repeat-x",
                        }}
                    />
                </div>

                {/* Central spacer matching ALGOFORGE clearance */}
                <div
                    style={{
                        width: "clamp(280px, 56vw, 680px)",
                        flexShrink: 0,
                        visibility: "hidden",
                    }}
                />

                {/* Right dotted line and square marker */}
                <div className="flex flex-1 items-center">
                    <div
                        className="flex-1"
                        style={{
                            height: "1px",
                            marginLeft: "clamp(12px, 3vw, 36px)",
                            marginRight: "12px",
                            backgroundImage:
                                "radial-gradient(circle, #94A3B8 1px, transparent 1px)",
                            backgroundSize: "6px 1px",
                            backgroundRepeat: "repeat-x",
                        }}
                    />
                    <div
                        style={{
                            width: "6px",
                            height: "6px",
                            backgroundColor: "#0A0A09",
                            flexShrink: 0,
                        }}
                    />
                </div>
            </div>

            {/* ── 4. SMALL EDITORIAL LABELS ── */}
            {/* Top-Left Editorial Label */}
            <div
                className="pointer-events-none absolute hidden sm:flex items-start"
                style={{
                    top: "clamp(24px, 5vh, 52px)",
                    left: "clamp(24px, 5vw, 64px)",
                    opacity: isStarted ? 1 : 0,
                    transition:
                        "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
                }}
            >
                <div
                    style={{
                        width: "1px",
                        height: "56px",
                        backgroundColor: "#D1D5DB",
                        marginRight: "12px",
                        flexShrink: 0,
                    }}
                />
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "2px",
                        fontFamily: EDITORIAL_FONT,
                        fontSize: "clamp(9px, 0.75vw, 10.5px)",
                        fontWeight: 500,
                        letterSpacing: "0.24em",
                        lineHeight: 1.4,
                        color: "#71717A",
                        textTransform: "uppercase",
                    }}
                >
                    <span>DATA</span>
                    <span>STRUCTURES</span>
                    <span>ALGORITHMS</span>
                    <span>PROGRESS</span>
                </div>
            </div>

            {/* Bottom-Right Editorial Label */}
            <div
                className="pointer-events-none absolute hidden sm:flex items-start"
                style={{
                    bottom: "clamp(28px, 6vh, 64px)",
                    right: "clamp(24px, 5vw, 64px)",
                    opacity: isStarted ? 1 : 0,
                    transition:
                        "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
                }}
            >
                <div
                    style={{
                        width: "1px",
                        height: "56px",
                        backgroundColor: "#D1D5DB",
                        marginRight: "12px",
                        flexShrink: 0,
                    }}
                />
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "2px",
                        fontFamily: EDITORIAL_FONT,
                        fontSize: "clamp(9px, 0.75vw, 10.5px)",
                        fontWeight: 500,
                        letterSpacing: "0.24em",
                        lineHeight: 1.4,
                        color: "#71717A",
                        textTransform: "uppercase",
                    }}
                >
                    <span>LEARN</span>
                    <span>PRACTICE</span>
                    <span>SOLVE</span>
                    <span>GROW</span>
                </div>
            </div>

            {/* Bottom-Center Label: — MORE THAN DSA — */}
            <div
                className="pointer-events-none absolute"
                style={{
                    bottom: "clamp(18px, 3vh, 32px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontFamily: DISPLAY,
                    fontSize: "clamp(9px, 0.75vw, 10.5px)",
                    fontWeight: 500,
                    letterSpacing: "0.28em",
                    color: "#A1A1AA",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    opacity: isStarted ? 1 : 0,
                    transition:
                        "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1) 300ms",
                }}
            >
                — MORE THAN DSA —
            </div>

            {/* ── 5. CENTRAL ALGOFORGE WORDMARK & TAGLINE ── */}
            <div className="relative z-10 flex flex-col items-center justify-center">
                {/* ALGOFORGE Wordmark with LOCKED Reveal Animation & Light Sweep */}
                <div className="relative inline-flex items-center justify-center">
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: DISPLAY,
                            fontSize: "clamp(34px, 6.8vw, 82px)",
                            fontWeight: 850,
                            letterSpacing: "-0.045em",
                            lineHeight: 1,
                            color: "#0A0A09",
                            textTransform: "uppercase",
                            userSelect: "none",
                            whiteSpace: "nowrap",
                            filter: "drop-shadow(0 14px 24px rgba(0, 0, 0, 0.12)) drop-shadow(0 4px 8px rgba(0, 0, 0, 0.06))",
                            transform: isStarted ? "scale(1)" : "scale(0.975)",
                            clipPath: isStarted
                                ? "inset(0 0% 0 0)"
                                : "inset(0 100% 0 0)",
                            transition:
                                "clip-path 1750ms cubic-bezier(0.22, 1, 0.36, 1), transform 1750ms cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                    >
                        {LETTERS.map((char, index) => (
                            <span
                                key={index}
                                style={{
                                    display: "inline-block",
                                    opacity: isStarted ? 1 : 0,
                                    transform: isStarted
                                        ? "translateY(0)"
                                        : "translateY(6px)",
                                    transitionProperty: "opacity, transform",
                                    transitionDuration: "520ms",
                                    transitionTimingFunction:
                                        "cubic-bezier(0.16, 1, 0.3, 1)",
                                    transitionDelay: `${120 + index * 125}ms`,
                                }}
                            >
                                {char}
                            </span>
                        ))}
                    </span>

                    {/* ── 6. SUBTLE HORIZONTAL LIGHT SWEEP ── */}
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            pointerEvents: "none",
                            overflow: "visible",
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                top: "50%",
                                left: isStarted ? "100%" : "0%",
                                transform: "translate(-100%, -50%)",
                                opacity: isSweepActive ? 1 : 0,
                                transition: isStarted
                                    ? "left 1750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease-out"
                                    : "opacity 150ms ease-in",
                                display: "flex",
                                alignItems: "center",
                                pointerEvents: "none",
                                zIndex: 20,
                            }}
                        >
                            {/* Thin horizontal light beam */}
                            <div
                                style={{
                                    width: "clamp(90px, 18vw, 180px)",
                                    height: "1.5px",
                                    background:
                                        "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.15) 25%, rgba(56, 189, 248, 0.75) 75%, rgba(255, 255, 255, 0.95) 98%, transparent 100%)",
                                }}
                            />
                            {/* Soft diffuse cyan glow aura */}
                            <div
                                style={{
                                    position: "absolute",
                                    right: "-6px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    width: "clamp(60px, 12vw, 120px)",
                                    height: "22px",
                                    background:
                                        "radial-gradient(ellipse at right center, rgba(255, 255, 255, 0.95) 0%, rgba(56, 189, 248, 0.7) 35%, rgba(14, 165, 233, 0.25) 65%, transparent 80%)",
                                    filter: "blur(4px)",
                                    pointerEvents: "none",
                                }}
                            />
                            {/* Leading pinpoint white core glint */}
                            <div
                                style={{
                                    position: "absolute",
                                    right: "-2px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "50%",
                                    backgroundColor: "#FFFFFF",
                                    boxShadow:
                                        "0 0 8px 2px rgba(56, 189, 248, 0.9), 0 0 16px 4px rgba(14, 165, 233, 0.4)",
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* ── 7. TAGLINE: — BUILD YOUR LOGIC — ── */}
                <div
                    style={{
                        marginTop: "clamp(14px, 2.2vw, 24px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "clamp(8px, 1.2vw, 14px)",
                        fontFamily: DISPLAY,
                        fontSize: "clamp(10.5px, 1.15vw, 13px)",
                        fontWeight: 600,
                        letterSpacing: "0.34em",
                        color: "#3F3F46",
                        textTransform: "uppercase",
                        userSelect: "none",
                        whiteSpace: "nowrap",
                        opacity: isTaglineVisible ? 1 : 0,
                        transform: isTaglineVisible
                            ? "translateY(0)"
                            : "translateY(6px)",
                        transition:
                            "opacity 700ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                >
                    <span
                        style={{
                            width: "clamp(16px, 2vw, 26px)",
                            height: "1px",
                            backgroundColor: "#71717A",
                            display: "inline-block",
                        }}
                    />
                    <span>BUILD YOUR LOGIC</span>
                    <span
                        style={{
                            width: "clamp(16px, 2vw, 26px)",
                            height: "1px",
                            backgroundColor: "#71717A",
                            display: "inline-block",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

export default IntroOverlay;
