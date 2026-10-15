module.exports = [
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/lib/constants/regions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * 地方（リージョン）データ
 * PokeAPIの世代（generation）エンドポイントに対応
 *
 * 世代ID と 地方の対応:
 * - generation/1 = カントー (Pokemon #1-151)
 * - generation/2 = ジョウト (Pokemon #152-251)
 * - ...以下同様
 */ __turbopack_context__.s([
    "REGIONS",
    ()=>REGIONS
]);
const REGIONS = [
    {
        id: 1,
        name: 'Kanto',
        japaneseName: 'カントー',
        pokemonRange: {
            start: 1,
            end: 151
        }
    },
    {
        id: 2,
        name: 'Johto',
        japaneseName: 'ジョウト',
        pokemonRange: {
            start: 152,
            end: 251
        }
    },
    {
        id: 3,
        name: 'Hoenn',
        japaneseName: 'ホウエン',
        pokemonRange: {
            start: 252,
            end: 386
        }
    },
    {
        id: 4,
        name: 'Sinnoh',
        japaneseName: 'シンオウ',
        pokemonRange: {
            start: 387,
            end: 493
        }
    },
    {
        id: 5,
        name: 'Unova',
        japaneseName: 'イッシュ',
        pokemonRange: {
            start: 494,
            end: 649
        }
    },
    {
        id: 6,
        name: 'Kalos',
        japaneseName: 'カロス',
        pokemonRange: {
            start: 650,
            end: 721
        }
    },
    {
        id: 7,
        name: 'Alola',
        japaneseName: 'アローラ',
        pokemonRange: {
            start: 722,
            end: 809
        }
    },
    {
        id: 8,
        name: 'Galar',
        japaneseName: 'ガラル',
        pokemonRange: {
            start: 810,
            end: 905
        }
    },
    {
        id: 9,
        name: 'Paldea',
        japaneseName: 'パルデア',
        pokemonRange: {
            start: 906,
            end: 1025
        }
    }
];
}),
"[project]/src/lib/api/pokeapi.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * PokeAPI クライアント
 *
 * PokeAPI公式: https://pokeapi.co/
 * ドキュメント: https://pokeapi.co/docs/v2
 */ __turbopack_context__.s([
    "getJapaneseName",
    ()=>getJapaneseName,
    "getPokemon",
    ()=>getPokemon,
    "getPokemonByGeneration",
    ()=>getPokemonByGeneration,
    "getPokemonCardData",
    ()=>getPokemonCardData,
    "getPokemonCardDataBatch",
    ()=>getPokemonCardDataBatch,
    "getPokemonList",
    ()=>getPokemonList,
    "getPokemonSpecies",
    ()=>getPokemonSpecies,
    "searchPokemon",
    ()=>searchPokemon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2f$regions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants/regions.ts [app-rsc] (ecmascript)");
;
const BASE_URL = 'https://pokeapi.co/api/v2';
async function getPokemonList(limit = 50, offset = 0) {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`, {
        next: {
            revalidate: 3600
        }
    } // 1時間キャッシュ
    );
    if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon list: ${response.status}`);
    }
    return response.json();
}
async function getPokemon(idOrName) {
    const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`, {
        next: {
            revalidate: 86400
        }
    } // 24時間キャッシュ
    );
    if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon: ${idOrName}`);
    }
    return response.json();
}
async function getPokemonSpecies(idOrName) {
    const response = await fetch(`${BASE_URL}/pokemon-species/${idOrName}`, {
        next: {
            revalidate: 86400
        }
    } // 24時間キャッシュ
    );
    if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon species: ${idOrName}`);
    }
    return response.json();
}
function getJapaneseName(species) {
    const jaName = species.names.find((n)=>n.language.name === 'ja');
    return jaName?.name || species.name;
}
async function getPokemonCardData(id) {
    const [pokemon, species] = await Promise.all([
        getPokemon(id),
        getPokemonSpecies(id)
    ]);
    return {
        id: pokemon.id,
        name: pokemon.name,
        japaneseName: getJapaneseName(species),
        imageUrl: pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default || '',
        types: pokemon.types.map((t)=>t.type.name)
    };
}
async function getPokemonCardDataBatch(ids) {
    const results = await Promise.all(ids.map((id)=>getPokemonCardData(id)));
    return results;
}
async function getPokemonByGeneration(generationId) {
    // TODO: 実装してください
    const response = await fetch(`${BASE_URL}/region/${generationId}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon species: ${generationId}`);
    } else {
        return response.json();
    }
}
async function searchPokemon(query, regionId) {
    // TODO: 実装してください
    function idRange(regionId) {
        const region = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2f$regions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["REGIONS"].find((region)=>region.id === regionId);
        return region.pokemonRange;
    }
    ;
    if (!regionId) {
        const { start, end } = {
            start: 1,
            end: 50
        };
        const ids = Array.from({
            length: end - start + 1
        }, (_, start)=>start + 1);
        return getPokemonCardDataBatch(ids);
    } else {
        const { start, end } = idRange(regionId);
        const ids = Array.from({
            length: end - start + 1
        }, (_, start)=>start + 1);
        return getPokemonCardDataBatch(ids);
    }
    //TURBOPACK unreachable
    ;
}
}),
"[project]/src/components/PokemonCard/PokemonCard.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PokemonCard",
    ()=>PokemonCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
;
;
;
function PokemonCard({ pokemon }) {
    // 図鑑番号をフォーマット（例: 1 → No.0001）
    const formattedNumber = `No.${String(pokemon.id).padStart(4, '0')}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: `/pokemon/${pokemon.id}`,
        className: "block bg-white rounded-xl shadow-md overflow-hidden card-hover transition-all duration-200",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-square bg-gradient-to-b from-gray-50 to-gray-100 p-4",
                children: pokemon.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    src: pokemon.imageUrl,
                    alt: pokemon.japaneseName,
                    fill: true,
                    className: "object-contain p-2",
                    sizes: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                }, void 0, false, {
                    fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                    lineNumber: 21,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 flex items-center justify-center text-gray-400",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "w-16 h-16",
                        fill: "currentColor",
                        viewBox: "0 0 24 24",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                        }, void 0, false, {
                            fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                            lineNumber: 31,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                        lineNumber: 30,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                    lineNumber: 29,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-3 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-[var(--color-text-secondary)] mb-1",
                        children: formattedNumber
                    }, void 0, false, {
                        fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-bold text-[var(--color-text)]",
                        children: pokemon.japaneseName
                    }, void 0, false, {
                        fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/PokemonCard/PokemonCard.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/PokemonCard/index.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonCard$2f$PokemonCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PokemonCard/PokemonCard.tsx [app-rsc] (ecmascript)");
;
}),
"[project]/src/components/PokemonList/PokemonList.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PokemonList",
    ()=>PokemonList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonCard$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/PokemonCard/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonCard$2f$PokemonCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PokemonCard/PokemonCard.tsx [app-rsc] (ecmascript)");
;
;
function PokemonList({ pokemon }) {
    if (pokemon.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center py-12 text-[var(--color-text-secondary)]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Pokemonが見つかりませんでした"
            }, void 0, false, {
                fileName: "[project]/src/components/PokemonList/PokemonList.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/PokemonList/PokemonList.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4",
        children: pokemon.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonCard$2f$PokemonCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PokemonCard"], {
                pokemon: p
            }, p.id, false, {
                fileName: "[project]/src/components/PokemonList/PokemonList.tsx",
                lineNumber: 20,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/PokemonList/PokemonList.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/PokemonList/index.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonList$2f$PokemonList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PokemonList/PokemonList.tsx [app-rsc] (ecmascript)");
;
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$pokeapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/pokeapi.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonList$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/PokemonList/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonList$2f$PokemonList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PokemonList/PokemonList.tsx [app-rsc] (ecmascript)");
;
;
;
const revalidate = 3600;
async function HomePage() {
    // Pokemon #1-50 のIDリストを作成
    const pokemonIds = Array.from({
        length: 50
    }, (_, i)=>i + 1);
    // 全Pokemonのカードデータを取得
    const pokemonData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$pokeapi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPokemonCardDataBatch"])(pokemonIds);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "max-w-6xl mx-auto px-4 py-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PokemonList$2f$PokemonList$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PokemonList"], {
            pokemon: pokemonData
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e81846e9._.js.map