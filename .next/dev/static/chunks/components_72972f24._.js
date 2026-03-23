(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/FloatingFlowers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FallingFlowers",
    ()=>FallingFlowers,
    "default",
    ()=>FloatingFlowers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function FlowerSVG({ size = 24, color = "#F2C4CE", opacity = 0.7 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            transform: "translate(20,20)",
            children: [
                [
                    0,
                    72,
                    144,
                    216,
                    288
                ].map((angle)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                        cx: "0",
                        cy: "-9",
                        rx: "4.5",
                        ry: "8",
                        fill: color,
                        opacity: opacity,
                        transform: `rotate(${angle})`
                    }, angle, false, {
                        fileName: "[project]/components/FloatingFlowers.tsx",
                        lineNumber: 11,
                        columnNumber: 11
                    }, this)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "0",
                    cy: "0",
                    r: "4",
                    fill: "#FBDDE4",
                    opacity: opacity + 0.1
                }, void 0, false, {
                    fileName: "[project]/components/FloatingFlowers.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/FloatingFlowers.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/FloatingFlowers.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = FlowerSVG;
const FLOWER_CONFIGS = [
    {
        x: "8%",
        y: "12%",
        size: 22,
        delay: 0,
        duration: 5,
        color: "#F2C4CE"
    },
    {
        x: "85%",
        y: "8%",
        size: 18,
        delay: 0.8,
        duration: 6,
        color: "#EBB3BC"
    },
    {
        x: "92%",
        y: "70%",
        size: 26,
        delay: 0.3,
        duration: 4.5,
        color: "#F2C4CE"
    },
    {
        x: "5%",
        y: "75%",
        size: 20,
        delay: 1.2,
        duration: 5.5,
        color: "#EBB3BC"
    },
    {
        x: "50%",
        y: "5%",
        size: 16,
        delay: 0.5,
        duration: 7,
        color: "#FBDDE4"
    },
    {
        x: "20%",
        y: "88%",
        size: 24,
        delay: 1.5,
        duration: 5,
        color: "#F2C4CE"
    },
    {
        x: "75%",
        y: "85%",
        size: 18,
        delay: 0.2,
        duration: 6,
        color: "#EBB3BC"
    },
    {
        x: "38%",
        y: "94%",
        size: 14,
        delay: 0.9,
        duration: 4,
        color: "#FBDDE4"
    },
    {
        x: "65%",
        y: "20%",
        size: 20,
        delay: 0.6,
        duration: 5.5,
        color: "#F2C4CE"
    },
    {
        x: "15%",
        y: "45%",
        size: 16,
        delay: 1.8,
        duration: 6.5,
        color: "#EBB3BC"
    }
];
function FloatingFlowers() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: FLOWER_CONFIGS.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "floating-flower",
                style: {
                    left: f.x,
                    top: f.y
                },
                animate: {
                    y: [
                        0,
                        -12,
                        0
                    ],
                    rotate: [
                        0,
                        8,
                        -8,
                        0
                    ],
                    opacity: [
                        0.6,
                        0.9,
                        0.6
                    ]
                },
                transition: {
                    delay: f.delay,
                    duration: f.duration,
                    repeat: Infinity,
                    ease: "easeInOut"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FlowerSVG, {
                    size: f.size,
                    color: f.color
                }, void 0, false, {
                    fileName: "[project]/components/FloatingFlowers.tsx",
                    lineNumber: 61,
                    columnNumber: 11
                }, this)
            }, i, false, {
                fileName: "[project]/components/FloatingFlowers.tsx",
                lineNumber: 45,
                columnNumber: 9
            }, this))
    }, void 0, false);
}
_c1 = FloatingFlowers;
function FallingFlowers() {
    _s();
    const flowers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FallingFlowers.useMemo[flowers]": ()=>Array.from({
                length: 24
            }, {
                "FallingFlowers.useMemo[flowers]": (_, i)=>({
                        id: i,
                        x: Math.random() * 100,
                        delay: Math.random() * 3,
                        duration: 3 + Math.random() * 3,
                        size: 14 + Math.floor(Math.random() * 14),
                        color: [
                            "#F2C4CE",
                            "#EBB3BC",
                            "#FBDDE4",
                            "#E8A4B0"
                        ][Math.floor(Math.random() * 4)]
                    })
            }["FallingFlowers.useMemo[flowers]"])
    }["FallingFlowers.useMemo[flowers]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: flowers.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                style: {
                    position: "fixed",
                    left: `${f.x}vw`,
                    top: -40,
                    zIndex: 0,
                    pointerEvents: "none"
                },
                animate: {
                    y: "110vh",
                    rotate: [
                        0,
                        360
                    ],
                    opacity: [
                        1,
                        1,
                        0
                    ]
                },
                transition: {
                    delay: f.delay,
                    duration: f.duration,
                    repeat: Infinity,
                    ease: "linear"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FlowerSVG, {
                    size: f.size,
                    color: f.color
                }, void 0, false, {
                    fileName: "[project]/components/FloatingFlowers.tsx",
                    lineNumber: 105,
                    columnNumber: 11
                }, this)
            }, f.id, false, {
                fileName: "[project]/components/FloatingFlowers.tsx",
                lineNumber: 88,
                columnNumber: 9
            }, this))
    }, void 0, false);
}
_s(FallingFlowers, "eJFzh4lNqbA0bQCqiC4EBzelhBg=");
_c2 = FallingFlowers;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "FlowerSVG");
__turbopack_context__.k.register(_c1, "FloatingFlowers");
__turbopack_context__.k.register(_c2, "FallingFlowers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Envelope.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Envelope
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FloatingFlowers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FloatingFlowers.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function WaxSeal() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "44",
        height: "44",
        viewBox: "0 0 52 52",
        fill: "none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "26",
                cy: "26",
                r: "24",
                fill: "#C9879A",
                opacity: "0.9"
            }, void 0, false, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "26",
                cy: "26",
                r: "20",
                fill: "#B87490",
                opacity: "0.7"
            }, void 0, false, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M26 34 C26 34 16 28 16 22 C16 19 18.5 17 21.5 17 C23.5 17 25 18.2 26 19.5 C27 18.2 28.5 17 30.5 17 C33.5 17 36 19 36 22 C36 28 26 34 26 34Z",
                fill: "white",
                opacity: "0.9"
            }, void 0, false, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Envelope.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = WaxSeal;
function Envelope({ onOpen }) {
    _s();
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const handleClick = ()=>{
        if (phase !== "idle") return;
        setPhase("opening");
        // Flap finishes opening → letter starts rising
        setTimeout(()=>setPhase("risen"), 1100);
        // Let the letter sit for a moment → go to full letter
        setTimeout(()=>onOpen(), 2800);
    };
    const isOpening = phase !== "idle";
    const letterRisen = phase === "risen";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "envelope-scene",
        onClick: handleClick,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FloatingFlowers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                style: {
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "0.95rem",
                    fontStyle: "italic",
                    fontWeight: 300,
                    color: "var(--mauve)",
                    letterSpacing: "0.08em",
                    marginBottom: "32px",
                    position: "relative",
                    zIndex: 20
                },
                animate: {
                    opacity: isOpening ? 0 : 1
                },
                transition: {
                    duration: 0.4
                },
                children: "a note just for you"
            }, void 0, false, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "relative",
                    width: "min(380px, 88vw)",
                    aspectRatio: "3 / 2"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        style: {
                            position: "absolute",
                            top: "6%",
                            left: "10%",
                            right: "10%",
                            height: "86%",
                            background: "#FFFAF8",
                            borderRadius: "4px",
                            boxShadow: "0 8px 32px rgba(92,52,71,0.13)",
                            zIndex: letterRisen ? 15 : 5,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            paddingTop: "16px",
                            gap: "10px",
                            overflow: "hidden"
                        },
                        initial: {
                            y: 0
                        },
                        animate: letterRisen ? {
                            y: "-56%"
                        } : {
                            y: 0
                        },
                        transition: {
                            duration: 1.0,
                            ease: [
                                0.33,
                                1,
                                0.68,
                                1
                            ]
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: "0.9rem",
                                    fontStyle: "italic",
                                    color: "var(--mauve)",
                                    letterSpacing: "0.07em",
                                    textAlign: "center",
                                    padding: "0 16px",
                                    lineHeight: 1.6
                                },
                                children: [
                                    "I just want to ask you",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/components/Envelope.tsx",
                                        lineNumber: 109,
                                        columnNumber: 35
                                    }, this),
                                    "a quick question…"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Envelope.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WaxSeal, {}, void 0, false, {
                                fileName: "[project]/components/Envelope.tsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Envelope.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            inset: 0,
                            perspective: "1400px",
                            zIndex: 10
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            style: {
                                position: "absolute",
                                inset: 0,
                                filter: "drop-shadow(0 24px 48px rgba(92,52,71,0.18))"
                            },
                            animate: isOpening ? {
                                scale: [
                                    1,
                                    1.04,
                                    1
                                ]
                            } : {
                                y: [
                                    0,
                                    -8,
                                    0
                                ]
                            },
                            transition: isOpening ? {
                                duration: 0.4,
                                times: [
                                    0,
                                    0.5,
                                    1
                                ]
                            } : {
                                duration: 3.2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "envelope-body",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "env-fold-bottom"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Envelope.tsx",
                                        lineNumber: 141,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "env-fold-left"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Envelope.tsx",
                                        lineNumber: 144,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "env-fold-right"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Envelope.tsx",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        style: {
                                            position: "absolute",
                                            top: "40%",
                                            left: "44%",
                                            transform: "translate(-50%, -50%)",
                                            zIndex: 5
                                        },
                                        animate: {
                                            opacity: isOpening ? 0 : 1,
                                            scale: isOpening ? 0.6 : 1
                                        },
                                        transition: {
                                            duration: 0.3
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WaxSeal, {}, void 0, false, {
                                            fileName: "[project]/components/Envelope.tsx",
                                            lineNumber: 164,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/Envelope.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "env-flap-top",
                                        style: {
                                            transformOrigin: "50% 0%",
                                            backfaceVisibility: "hidden"
                                        },
                                        animate: {
                                            rotateX: isOpening ? -165 : 0
                                        },
                                        transition: {
                                            duration: 1.1,
                                            ease: [
                                                0.4,
                                                0,
                                                0.2,
                                                1
                                            ]
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/Envelope.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Envelope.tsx",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Envelope.tsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Envelope.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                className: "click-prompt",
                initial: {
                    opacity: 0.5
                },
                animate: isOpening ? {
                    opacity: 0
                } : {
                    opacity: [
                        0.5,
                        1,
                        0.5
                    ]
                },
                transition: isOpening ? {
                    duration: 0.3
                } : {
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                },
                children: "click to open"
            }, void 0, false, {
                fileName: "[project]/components/Envelope.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Envelope.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(Envelope, "rn4HKhWnnz+gh+OAVFwz9+1+xTo=");
_c1 = Envelope;
var _c, _c1;
__turbopack_context__.k.register(_c, "WaxSeal");
__turbopack_context__.k.register(_c1, "Envelope");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Envelope.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/components/Envelope.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=components_72972f24._.js.map