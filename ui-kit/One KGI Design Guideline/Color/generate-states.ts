/**
 * MDS_Foundation — 產生 color-states.css（Hover 色 token）
 * -----------------------------------------------------------------------
 * 讀取 colors.css 的 Light / Dark 語意色，依 color-state-utils.ts 的 Hover 規則
 * 算出 hover 色，輸出成 color-states.css。
 *
 * 執行方式（Node 22.6 以上）：
 *   node --experimental-strip-types generate-states.ts
 *
 * colors.css 或 Hover 規則有更新時，重新執行一次即可。
 * color-states.css 為自動產生的檔案，請勿手動修改。
 * -----------------------------------------------------------------------
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { getHoverColor, type ColorMode } from "./color-state-utils.ts";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(here, "colors.css");
const OUTPUT = join(here, "color-states.css");

/**
 * 需要 Hover 的語意色（可點擊元件使用的容器色 / 文字色）。
 * 新增可點擊元件用色時，把 token 名稱（不含 --color- 前綴與 -hover）加在這裡。
 */
const HOVER_TOKENS: { token: string; note: string }[] = [
  // Container / General — 按鈕
  { token: "container-general-active-primary", note: "主要按鈕" },
  { token: "container-general-active-secondary", note: "膠囊型按鈕、次級資訊元件" },
  { token: "container-general-active-corporate", note: "官網主要按鈕" },
  // Container / General — 篩選器、Tab
  { token: "container-general-filter-active-blue", note: "複合型篩選器、膠囊型 Tab（未選擇）" },
  { token: "container-general-filter-inactive-white", note: "條件展開篩選器（未選擇）" },
  { token: "container-general-filter-inactive-grey", note: "進階篩選條件（未選擇）" },
  { token: "container-general-light-active", note: "膠囊型 Tab（已選擇）" },
  { token: "container-general-light-active-blue", note: "卡片展開按鈕、篩選器（已選擇）" },
  // Container / Card — 可點擊卡片
  { token: "container-card-white", note: "卡片" },
  { token: "container-card-blue", note: "卡片" },
  { token: "container-card-yellow", note: "卡片" },
  { token: "container-card-grey", note: "卡片" },
  // Content / General — 文字按鈕（文字色只有 Text Button 需要 hover；
  // 膠囊按鈕、篩選器的文字不變色，hover 由容器色呈現）
  { token: "content-general-active", note: "Text Button、文字型 Tab" },
];

// ---------- 解析 colors.css ----------

const css = readFileSync(SOURCE, "utf8");

/** 取出某個選擇器區塊裡的 --color-* 宣告（同一選擇器可能出現多次，全部合併） */
function readBlocks(selector: string): Map<string, string> {
  const map = new Map<string, string>();
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const blockRe = new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`, "g");
  for (const block of css.matchAll(blockRe)) {
    for (const m of block[1].matchAll(/--(color-[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      map.set(m[1], m[2].trim());
    }
  }
  return map;
}

const rootVars = readBlocks(":root");
const darkVars = new Map([...rootVars, ...readBlocks('[data-theme="dark"]')]);

/** 把 var(--color-xxx) 一路解析到最終色值 */
function resolve(name: string, vars: Map<string, string>, depth = 0): string {
  const value = vars.get(name);
  if (value === undefined) throw new Error(`找不到 --${name}`);
  const ref = value.match(/^var\(--(color-[a-z0-9-]+)\)$/);
  if (!ref) return value;
  if (depth > 10) throw new Error(`--${name} 引用層數過多`);
  return resolve(ref[1], vars, depth + 1);
}

const isOpaqueHex = (v: string) => /^#[0-9a-fA-F]{6}$/.test(v);

/** 解析 rgba(r, g, b, a)；不是 rgba 格式時回傳 null */
function parseRgba(v: string): { hex: string; alpha: number } | null {
  const m = v.match(/^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)$/);
  if (!m) return null;
  const hex = "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("").toUpperCase();
  return { hex, alpha: Number(m[4]) };
}

function hexToRgbaString(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

// ---------- 產生 ----------

type Row = { line: string; translucent?: string };

function build(mode: ColorMode, vars: Map<string, string>): Row[] {
  return HOVER_TOKENS.map(({ token, note }) => {
    const name = `color-${token}`;
    const base = resolve(name, vars);
    if (!isOpaqueHex(base)) {
      // 半透明色：依同一規則調整 RGB 的 Brightness，透明度維持不變
      const rgba = parseRgba(base);
      if (!rgba) throw new Error(`--${name} 的色值格式無法解析：${base}`);
      const hoverRgba = hexToRgbaString(getHoverColor(rgba.hex, mode), rgba.alpha);
      return {
        line: `  --${name}-hover: ${hoverRgba};  /* ${note}｜原色 ${base}（半透明，透明度不變） */`,
        translucent: token,
      };
    }
    const hover = getHoverColor(base, mode);
    return { line: `  --${name}-hover: ${hover};  /* ${note}｜原色 ${base.toUpperCase()} */` };
  });
}

const light = build("light", rootVars);
const dark = build("dark", darkVars);

const today = new Date().toISOString().slice(0, 10);

const output = `/**
 * MDS_Foundation — Color State Tokens（Hover）
 * ⚠ 此檔案由 generate-states.ts 自動產生，請勿手動修改。
 *   colors.css 或 Hover 規則更新後，請執行：
 *   node --experimental-strip-types generate-states.ts
 * 產生日期：${today}
 *
 * 規則（依原色 HSB Brightness 調整，詳見 color-state-utils.ts）：
 *   Light Mode： ≤32% → +10%｜33~86% → −10%｜≥87% → −5%
 *   Dark  Mode： ≤32% → +15%｜33~86% → +10%｜≥87% → −15%
 *
 * 範圍：只提供可點擊元件使用的容器色 / 文字色。
 *       半透明色同樣依規則調整 RGB 的 Brightness，透明度維持不變；
 *       實際看到的顏色會受底下的背景影響，請在實際畫面上確認效果。
 *       手機觸控的按下狀態（press）不在此檔，依元件另行定義。
 *
 * 使用方式：
 *   需同時引入 colors.css 與 color-states.css。
 *   hover 樣式一律包在 @media (hover: hover) 裡，只在有滑鼠的裝置生效，
 *   避免手機點擊後 hover 色卡住。
 *
 *   .btn-primary {
 *     background: var(--color-container-general-active-primary);
 *   }
 *   @media (hover: hover) {
 *     .btn-primary:hover {
 *       background: var(--color-container-general-active-primary-hover);
 *     }
 *   }
 *
 *   Disabled 不使用 hover，直接改用：
 *     --color-container-general-disabled / --color-content-general-disabled
 */

/* ======================================================================
   Light Mode（預設）
   ====================================================================== */
:root {
${light.map((r) => r.line).join("\n")}
}

/* ======================================================================
   Dark Mode
   ====================================================================== */
[data-theme="dark"] {
${dark.map((r) => r.line).join("\n")}
}
`;

writeFileSync(OUTPUT, output);

const tl = (rows: Row[]) => rows.filter((r) => r.translucent).map((r) => r.translucent);
console.log(`已產生 ${OUTPUT}`);
console.log(`Light：${light.length} 個 hover（其中半透明 ${tl(light).length} 個 ${tl(light).join(", ")}）`);
console.log(`Dark ：${dark.length} 個 hover（其中半透明 ${tl(dark).length} 個 ${tl(dark).join(", ")}）`);
