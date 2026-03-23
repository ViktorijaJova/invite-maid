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
"[project]/components/ThankYou.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ThankYou
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FloatingFlowers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FloatingFlowers.tsx [app-client] (ecmascript)");
"use client";
;
;
;
function ThankYou({ response, onBack }) {
    const isYes = response === "yes";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        className: "thankyou-page",
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        transition: {
            duration: 0.8
        },
        children: [
            isYes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FloatingFlowers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FallingFlowers"], {}, void 0, false, {
                fileName: "[project]/components/ThankYou.tsx",
                lineNumber: 22,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                style: {
                    position: "relative",
                    zIndex: 10,
                    maxWidth: 480,
                    textAlign: "center"
                },
                initial: {
                    scale: 0.9,
                    opacity: 0
                },
                animate: {
                    scale: 1,
                    opacity: 1
                },
                transition: {
                    delay: 0.2,
                    duration: 0.6,
                    ease: "easeOut"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                        style: {
                            fontSize: "4rem",
                            marginBottom: "20px"
                        },
                        animate: {
                            scale: [
                                1,
                                1.12,
                                1
                            ]
                        },
                        transition: {
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        },
                        children: isYes ? "🌸" : "💕"
                    }, void 0, false, {
                        fileName: "[project]/components/ThankYou.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        style: {
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "clamp(2rem, 6vw, 3rem)",
                            fontWeight: 400,
                            color: "var(--plum)",
                            marginBottom: "16px",
                            lineHeight: 1.2
                        },
                        children: isYes ? "She said YES!" : "I love you no matter what"
                    }, void 0, false, {
                        fileName: "[project]/components/ThankYou.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontFamily: "'Jost', sans-serif",
                            fontWeight: 300,
                            fontSize: "1rem",
                            color: "#7A4E63",
                            lineHeight: 1.8,
                            marginBottom: "32px"
                        },
                        children: isYes ? "I am beyond excited and I already cannot stop smiling. You have just made me the happiest girl in the world. This is going to be so magical with you by my side. 💌" : "Whatever you decide, our friendship means absolutely everything to me. I will always be here for you, no matter what. Thank you for being honest and for being you. 🌷"
                    }, void 0, false, {
                        fileName: "[project]/components/ThankYou.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            justifyContent: "center",
                            gap: "8px",
                            marginBottom: "40px"
                        },
                        children: [
                            0,
                            0.15,
                            0.3
                        ].map((delay, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                style: {
                                    width: 6,
                                    height: 6,
                                    borderRadius: "50%",
                                    background: "var(--rose)"
                                },
                                animate: {
                                    scale: [
                                        1,
                                        1.4,
                                        1
                                    ],
                                    opacity: [
                                        0.5,
                                        1,
                                        0.5
                                    ]
                                },
                                transition: {
                                    delay,
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }
                            }, i, false, {
                                fileName: "[project]/components/ThankYou.tsx",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/ThankYou.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onBack,
                        style: {
                            background: "none",
                            border: "none",
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "0.95rem",
                            fontStyle: "italic",
                            color: "var(--mauve)",
                            cursor: "pointer",
                            opacity: 0.7,
                            letterSpacing: "0.05em",
                            padding: "4px 0",
                            borderBottom: "1px solid var(--rose)",
                            transition: "opacity 0.2s"
                        },
                        onMouseEnter: (e)=>e.currentTarget.style.opacity = "1",
                        onMouseLeave: (e)=>e.currentTarget.style.opacity = "0.7",
                        children: "← read it again"
                    }, void 0, false, {
                        fileName: "[project]/components/ThankYou.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ThankYou.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ThankYou.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = ThankYou;
var _c;
__turbopack_context__.k.register(_c, "ThankYou");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ThankYou.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/components/ThankYou.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=components_a4592612._.js.map