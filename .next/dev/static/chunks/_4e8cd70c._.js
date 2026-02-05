(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GRID_RADIUS",
    ()=>GRID_RADIUS,
    "HEX_SIZE",
    ()=>HEX_SIZE
]);
const HEX_SIZE = 32; // Increased size for better visibility
const GRID_RADIUS = 3; // Reduced radius (37 cells) for faster matches
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/utils/gameLogic.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createBoard",
    ()=>createBoard,
    "getAllValidMoves",
    ()=>getAllValidMoves,
    "getBestMove",
    ()=>getBestMove,
    "getCell",
    ()=>getCell,
    "getFlippableDiscs",
    ()=>getFlippableDiscs,
    "getInitialBoard",
    ()=>getInitialBoard,
    "hexToPixel",
    ()=>hexToPixel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types.ts [app-client] (ecmascript)");
;
const hexToPixel = (q, r, size = __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEX_SIZE"])=>{
    const x = size * (3 / 2) * q;
    const y = size * (Math.sqrt(3) * r + Math.sqrt(3) / 2 * q);
    return {
        x,
        y
    };
};
// Directions in Axial Coordinates (6 neighbors)
const DIRECTIONS = [
    {
        q: 1,
        r: 0
    },
    {
        q: 1,
        r: -1
    },
    {
        q: 0,
        r: -1
    },
    {
        q: -1,
        r: 0
    },
    {
        q: -1,
        r: 1
    },
    {
        q: 0,
        r: 1
    }
];
const createBoard = ()=>{
    const cells = [];
    for(let q = -__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"]; q <= __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"]; q++){
        const r1 = Math.max(-__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"], -q - __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"]);
        const r2 = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"], -q + __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"]);
        for(let r = r1; r <= r2; r++){
            // Corners identification
            // In Flat-topped orientation (rotated board), corners are top/bottom and sides.
            const s = -q - r;
            // True corners: (N,0,-N), (0,N,-N), (-N,N,0), (-N,0,N), (0,-N,N), (N,-N,0)
            const isTrueCorner = q === __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] && r === 0 || q === 0 && r === __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] || q === -__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] && r === __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] || q === -__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] && r === 0 || q === 0 && r === -__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] || q === __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"] && r === -__TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID_RADIUS"];
            cells.push({
                id: `${q},${r}`,
                q,
                r,
                player: null,
                isCorner: isTrueCorner
            });
        }
    }
    return cells;
};
const getInitialBoard = ()=>{
    const board = createBoard();
    // Simple Diamond setup near center
    const moves = [
        {
            q: 0,
            r: -1,
            p: 'P2'
        },
        {
            q: 1,
            r: -1,
            p: 'P1'
        },
        {
            q: -1,
            r: 0,
            p: 'P1'
        },
        {
            q: 0,
            r: 0,
            p: 'P2'
        },
        {
            q: -1,
            r: 1,
            p: 'P2'
        },
        {
            q: 0,
            r: 1,
            p: 'P1'
        }
    ];
    // Apply initial pieces
    moves.forEach((m)=>{
        const cell = board.find((c)=>c.q === m.q && c.r === m.r);
        if (cell) cell.player = m.p;
    });
    return board;
};
const getCell = (board, q, r)=>{
    return board.find((c)=>c.q === q && c.r === r);
};
const getFlippableDiscs = (board, q, r, player)=>{
    const flippable = [];
    const opponent = player === 'P1' ? 'P2' : 'P1';
    DIRECTIONS.forEach((dir)=>{
        let currentQ = q + dir.q;
        let currentR = r + dir.r;
        let potentialFlips = [];
        let hitOpponent = false;
        while(true){
            const cell = getCell(board, currentQ, currentR);
            // Off board or empty -> invalid line
            if (!cell || cell.player === null) {
                potentialFlips = [];
                break;
            }
            // Hit opponent -> add to potential
            if (cell.player === opponent) {
                hitOpponent = true;
                potentialFlips.push(cell.id);
            }
            // Hit self -> Valid line! Stop.
            if (cell.player === player) {
                if (hitOpponent) {
                    flippable.push(...potentialFlips);
                }
                break;
            }
            // Move next
            currentQ += dir.q;
            currentR += dir.r;
        }
    });
    return flippable;
};
const getAllValidMoves = (board, player)=>{
    const validMoves = [];
    board.forEach((cell)=>{
        if (cell.player === null) {
            const flips = getFlippableDiscs(board, cell.q, cell.r, player);
            if (flips.length > 0) {
                validMoves.push({
                    q: cell.q,
                    r: cell.r,
                    flips
                });
            }
        }
    });
    return validMoves;
};
const getBestMove = (board, player)=>{
    const moves = getAllValidMoves(board, player);
    if (moves.length === 0) return null;
    // Simple AI: Prioritize Corners, then maximize flips
    // 1. Corners
    const cornerMove = moves.find((m)=>{
        const cell = getCell(board, m.q, m.r);
        return cell?.isCorner;
    });
    if (cornerMove) return cornerMove;
    // 2. Maximize Flips (Greedy)
    moves.sort((a, b)=>b.flips.length - a.flips.length);
    // Add a little randomness so it's not perfectly predictable
    const topMoves = moves.slice(0, 3); // Pick from top 3
    const randomIdx = Math.floor(Math.random() * topMoves.length);
    return topMoves[randomIdx];
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Bubble.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/gameLogic.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const HexBlock = ({ q, r, player, isLastMove, isCorner, isValidMove, isCpuTarget, onClick })=>{
    _s();
    const { x, y } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "HexBlock.useMemo": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hexToPixel"])(q, r, __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEX_SIZE"])
    }["HexBlock.useMemo"], [
        q,
        r
    ]);
    // Board Slot Style
    let boardClass = "wood-texture-board";
    if (isCorner) {
        boardClass = "bg-[#3E2723] shadow-[inset_0_0_10px_rgba(0,0,0,0.8)] border-2 border-[#D7CCC8]/20";
    } else {
        boardClass = "wood-texture-board";
    }
    if (isCpuTarget) {
        // Highlight target for CPU
        boardClass = "bg-[#D7CCC8] shadow-[0_0_15px_rgba(161,136,127,0.8)] border-2 border-[#A1887F] animate-pulse";
    }
    // Interaction
    const cursorClass = isValidMove ? "cursor-pointer" : "";
    // Player Piece Style
    let pieceClass = "scale-0 opacity-0";
    let innerPieceStyle = {};
    if (player === 'P1') {
        pieceClass = "scale-100 opacity-100";
        innerPieceStyle = {
            background: "radial-gradient(circle at 30% 30%, #FFF8E1, #FFE0B2, #FFB74D)",
            boxShadow: "2px 2px 4px rgba(0,0,0,0.3)"
        };
    } else if (player === 'P2') {
        pieceClass = "scale-100 opacity-100";
        innerPieceStyle = {
            background: "radial-gradient(circle at 30% 30%, #A1887F, #5D4037, #3E2723)",
            boxShadow: "2px 2px 4px rgba(0,0,0,0.4)"
        };
    } else if (isValidMove) {
        // Ghost piece for valid move
        pieceClass = "scale-75 opacity-40 animate-pulse";
        innerPieceStyle = {
            background: "rgba(255, 255, 255, 0.3)",
            border: "2px dashed rgba(255,255,255,0.6)"
        };
    }
    const size = __TURBOPACK__imported__module__$5b$project$5d2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEX_SIZE"] * 2;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `absolute flex items-center justify-center transition-transform duration-300 ${cursorClass}`,
        style: {
            width: `${size}px`,
            height: `${size}px`,
            marginLeft: `-${size / 2}px`,
            marginTop: `-${size / 2}px`,
            transform: `translate(${x}px, ${y}px)`,
            zIndex: isLastMove ? 10 : 1
        },
        onClick: onClick,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute w-[90%] h-[90%] rounded-full flex items-center justify-center ${boardClass} transition-colors duration-200`,
                children: isCorner && !player && !isCpuTarget && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[8px] text-[#D7CCC8]/30 font-bold",
                    children: "★"
                }, void 0, false, {
                    fileName: "[project]/components/Bubble.tsx",
                    lineNumber: 80,
                    columnNumber: 51
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/Bubble.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `relative w-[85%] h-[85%] rounded-full transition-all duration-500 ease-out transform ${pieceClass}`,
                style: innerPieceStyle,
                children: [
                    player && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] rounded-full bg-cover"
                    }, void 0, false, {
                        fileName: "[project]/components/Bubble.tsx",
                        lineNumber: 90,
                        columnNumber: 14
                    }, ("TURBOPACK compile-time value", void 0)),
                    isLastMove && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 rounded-full border-2 border-white opacity-80"
                            }, void 0, false, {
                                fileName: "[project]/components/Bubble.tsx",
                                lineNumber: 96,
                                columnNumber: 19
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-[-4px] rounded-full border-2 border-white animate-ripple"
                            }, void 0, false, {
                                fileName: "[project]/components/Bubble.tsx",
                                lineNumber: 97,
                                columnNumber: 19
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Bubble.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Bubble.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(HexBlock, "0DrBqxNByM/+1c1efTv0CE3tAns=");
_c = HexBlock;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(HexBlock);
var _c, _c1;
__turbopack_context__.k.register(_c, "HexBlock");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Game.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Game
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/gameLogic.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Bubble$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Bubble.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Game() {
    _s();
    const [board, setBoard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getInitialBoard"])());
    const [currentPlayer, setCurrentPlayer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('P1'); // P1 starts
    const [gameStatus, setGameStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('PLAYING');
    const [lastMoveId, setLastMoveId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cpuTarget, setCpuTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Calculate Valid Moves for current player
    const validMoves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Game.useMemo[validMoves]": ()=>{
            if (gameStatus === 'GAMEOVER') return [];
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllValidMoves"])(board, currentPlayer);
        }
    }["Game.useMemo[validMoves]"], [
        board,
        currentPlayer,
        gameStatus
    ]);
    // Scores
    const p1Score = board.filter((c)=>c.player === 'P1').length;
    const p2Score = board.filter((c)=>c.player === 'P2').length;
    const emptyCount = board.filter((c)=>c.player === null).length;
    // --- Game Loop ---
    // Check Game End / Pass
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Game.useEffect": ()=>{
            if (emptyCount === 0) {
                setGameStatus('GAMEOVER');
                return;
            }
            // If current player has no moves
            if (validMoves.length === 0) {
                // Check if OPPONENT also has no moves
                const opponent = currentPlayer === 'P1' ? 'P2' : 'P1';
                const opponentMoves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllValidMoves"])(board, opponent);
                if (opponentMoves.length === 0) {
                    setGameStatus('GAMEOVER');
                } else {
                    // Pass turn
                    setGameStatus('PASS');
                    setTimeout({
                        "Game.useEffect": ()=>{
                            setGameStatus('PLAYING');
                            setCurrentPlayer({
                                "Game.useEffect": (prev)=>prev === 'P1' ? 'P2' : 'P1'
                            }["Game.useEffect"]);
                        }
                    }["Game.useEffect"], 1500);
                }
            }
        }
    }["Game.useEffect"], [
        board,
        currentPlayer,
        validMoves.length,
        emptyCount
    ]);
    // CPU Turn
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Game.useEffect": ()=>{
            if (currentPlayer === 'P2' && gameStatus === 'PLAYING') {
                // 1. Thinking time
                const thinkTimer = setTimeout({
                    "Game.useEffect.thinkTimer": ()=>{
                        const bestMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBestMove"])(board, 'P2');
                        if (bestMove) {
                            // 2. Show target (visual feedback)
                            setCpuTarget({
                                q: bestMove.q,
                                r: bestMove.r
                            });
                            // 3. Execute move after showing target
                            const moveTimer = setTimeout({
                                "Game.useEffect.thinkTimer.moveTimer": ()=>{
                                    executeMove(bestMove.q, bestMove.r, 'P2');
                                    setCpuTarget(null);
                                }
                            }["Game.useEffect.thinkTimer.moveTimer"], 800); // Show target for 0.8s
                            return ({
                                "Game.useEffect.thinkTimer": ()=>clearTimeout(moveTimer)
                            })["Game.useEffect.thinkTimer"];
                        }
                    }
                }["Game.useEffect.thinkTimer"], 600); // Think for 0.6s
                return ({
                    "Game.useEffect": ()=>clearTimeout(thinkTimer)
                })["Game.useEffect"];
            }
        }
    }["Game.useEffect"], [
        currentPlayer,
        gameStatus,
        board
    ]);
    // --- Actions ---
    const executeMove = (q, r, player)=>{
        // Get flips
        const flips = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlippableDiscs"])(board, q, r, player);
        // Audio
        const audio = new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3');
        audio.volume = 0.4;
        audio.play().catch(()=>{});
        setBoard((prev)=>{
            return prev.map((cell)=>{
                // Place piece
                if (cell.q === q && cell.r === r) {
                    return {
                        ...cell,
                        player: player,
                        isLastMove: true
                    };
                }
                // Flip pieces
                if (flips.includes(cell.id)) {
                    return {
                        ...cell,
                        player: player,
                        isLastMove: false
                    }; // Clear last move status of others? or keep
                }
                // Clear previous last move indicator
                return {
                    ...cell,
                    isLastMove: false
                };
            });
        });
        setLastMoveId(`${q},${r}`);
        setCurrentPlayer((prev)=>prev === 'P1' ? 'P2' : 'P1');
    };
    const handleCellClick = (q, r)=>{
        if (currentPlayer !== 'P1' || gameStatus !== 'PLAYING') return;
        const move = validMoves.find((m)=>m.q === q && m.r === r);
        if (move) {
            executeMove(q, r, 'P1');
        }
    };
    const restartGame = ()=>{
        setBoard((0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$gameLogic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getInitialBoard"])());
        setCurrentPlayer('P1');
        setGameStatus('PLAYING');
        setLastMoveId(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 overflow-hidden flex flex-col bg-[#F8F5E6] select-none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"
            }, void 0, false, {
                fileName: "[project]/components/Game.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "relative z-10 w-full p-4 pt-8 bg-[#8D6E63] shadow-lg border-b-4 border-[#6D4C41] flex justify-between items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex flex-col items-center p-2 rounded-lg transition-all duration-300 ${currentPlayer === 'P1' ? 'bg-[#FFB74D] scale-110 shadow-md ring-2 ring-white' : 'opacity-70'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-bold text-[#3E2723] mb-1",
                                children: "YOU (Plain)"
                            }, void 0, false, {
                                fileName: "[project]/components/Game.tsx",
                                lineNumber: 133,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-6 h-6 rounded-full bg-[#FFE0B2] border-2 border-[#FFA726]"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Game.tsx",
                                        lineNumber: 135,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-black text-[#3E2723]",
                                        children: p1Score
                                    }, void 0, false, {
                                        fileName: "[project]/components/Game.tsx",
                                        lineNumber: 136,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Game.tsx",
                                lineNumber: 134,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Game.tsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-[#EFEBE9] font-black text-lg tracking-wider drop-shadow-md mb-1",
                                children: "WAFFLE REVERSI"
                            }, void 0, false, {
                                fileName: "[project]/components/Game.tsx",
                                lineNumber: 142,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#3E2723] px-3 py-1 rounded-full text-xs text-[#FFCC80] font-bold",
                                children: gameStatus === 'PASS' ? 'PASS!' : gameStatus === 'GAMEOVER' ? 'FINISH' : currentPlayer === 'P1' ? 'YOUR TURN' : 'CPU TURN'
                            }, void 0, false, {
                                fileName: "[project]/components/Game.tsx",
                                lineNumber: 143,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Game.tsx",
                        lineNumber: 141,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex flex-col items-center p-2 rounded-lg transition-all duration-300 ${currentPlayer === 'P2' ? 'bg-[#A1887F] scale-110 shadow-md ring-2 ring-white' : 'opacity-70'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-bold text-[#EFEBE9] mb-1",
                                children: "CPU (Choco)"
                            }, void 0, false, {
                                fileName: "[project]/components/Game.tsx",
                                lineNumber: 150,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-black text-[#EFEBE9]",
                                        children: p2Score
                                    }, void 0, false, {
                                        fileName: "[project]/components/Game.tsx",
                                        lineNumber: 152,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-6 h-6 rounded-full bg-[#5D4037] border-2 border-[#3E2723]"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Game.tsx",
                                        lineNumber: 153,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Game.tsx",
                                lineNumber: 151,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Game.tsx",
                        lineNumber: 149,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Game.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 relative flex flex-col items-center justify-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative transition-all duration-500",
                        style: {
                            width: '100%',
                            height: '100%',
                            maxHeight: '400px',
                            maxWidth: '400px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute top-1/2 left-1/2 w-0 h-0",
                            children: board.map((cell)=>{
                                const isMove = validMoves.some((m)=>m.q === cell.q && m.r === cell.r);
                                const isTarget = cpuTarget?.q === cell.q && cpuTarget?.r === cell.r;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Bubble$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    ...cell,
                                    isValidMove: currentPlayer === 'P1' && isMove,
                                    isLastMove: cell.id === lastMoveId,
                                    isCpuTarget: isTarget,
                                    onClick: ()=>handleCellClick(cell.q, cell.r)
                                }, cell.id, false, {
                                    fileName: "[project]/components/Game.tsx",
                                    lineNumber: 177,
                                    columnNumber: 26
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/Game.tsx",
                            lineNumber: 172,
                            columnNumber: 14
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Game.tsx",
                        lineNumber: 161,
                        columnNumber: 10
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-6 text-[#8D6E63] font-bold text-center opacity-80 bg-[#FFF3E0] px-4 py-2 rounded-full shadow-sm min-h-[40px] flex items-center justify-center",
                        children: [
                            gameStatus === 'PLAYING' && currentPlayer === 'P1' && "タップして挟む",
                            gameStatus === 'PLAYING' && currentPlayer === 'P2' && "相手が考え中...",
                            gameStatus === 'PASS' && "置ける場所がありません！",
                            gameStatus === 'GAMEOVER' && (p1Score > p2Score ? "あなたの勝ち！" : p1Score < p2Score ? "CPUの勝ち..." : "引き分け")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Game.tsx",
                        lineNumber: 191,
                        columnNumber: 10
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Game.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            gameStatus === 'GAMEOVER' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-appear",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#F8F5E6] border-4 border-[#8D6E63] p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-black text-[#5D4037] mb-2 drop-shadow-sm",
                            children: p1Score > p2Score ? 'VICTORY!' : 'DEFEAT...'
                        }, void 0, false, {
                            fileName: "[project]/components/Game.tsx",
                            lineNumber: 203,
                            columnNumber: 18
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[#8D6E63] font-bold mb-6",
                            children: p1Score > p2Score ? '美味しいワッフルが焼けました！' : '焦げちゃいました...'
                        }, void 0, false, {
                            fileName: "[project]/components/Game.tsx",
                            lineNumber: 206,
                            columnNumber: 18
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-center gap-8 mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl font-black text-[#FFA726]",
                                            children: p1Score
                                        }, void 0, false, {
                                            fileName: "[project]/components/Game.tsx",
                                            lineNumber: 212,
                                            columnNumber: 26
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-xs font-bold text-[#5D4037]",
                                            children: "PLAIN"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Game.tsx",
                                            lineNumber: 213,
                                            columnNumber: 26
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Game.tsx",
                                    lineNumber: 211,
                                    columnNumber: 22
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-2xl font-bold text-[#A1887F] pt-2",
                                    children: "-"
                                }, void 0, false, {
                                    fileName: "[project]/components/Game.tsx",
                                    lineNumber: 215,
                                    columnNumber: 22
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl font-black text-[#5D4037]",
                                            children: p2Score
                                        }, void 0, false, {
                                            fileName: "[project]/components/Game.tsx",
                                            lineNumber: 217,
                                            columnNumber: 26
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-xs font-bold text-[#5D4037]",
                                            children: "CHOCO"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Game.tsx",
                                            lineNumber: 218,
                                            columnNumber: 26
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Game.tsx",
                                    lineNumber: 216,
                                    columnNumber: 22
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Game.tsx",
                            lineNumber: 210,
                            columnNumber: 18
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: restartGame,
                            className: "w-full bg-[#FFB74D] hover:bg-[#FFA726] shadow-[0_4px_0_#F57C00] active:translate-y-1 active:shadow-none font-bold py-4 rounded-xl text-xl text-white transition-all",
                            children: "RETRY"
                        }, void 0, false, {
                            fileName: "[project]/components/Game.tsx",
                            lineNumber: 222,
                            columnNumber: 18
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Game.tsx",
                    lineNumber: 202,
                    columnNumber: 14
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Game.tsx",
                lineNumber: 201,
                columnNumber: 10
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Game.tsx",
        lineNumber: 126,
        columnNumber: 5
    }, this);
}
_s(Game, "5DPll5ZOxULGnHN9GmXun/gBvps=");
_c = Game;
var _c;
__turbopack_context__.k.register(_c, "Game");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=_4e8cd70c._.js.map