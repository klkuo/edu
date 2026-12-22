import React from "react";
import type { DiagramSpec } from "./types";

export function renderDiagram(nodeId: string): DiagramSpec | null {
  switch (nodeId) {
    // NEW: 時間與地點介系詞金字塔 in / on / at
    case "eng-7a-2":
      return {
        title: "時間與地點介系詞金字塔（in → on → at）",
        caption: "由大到小記最穩：in（年／月／季／國家城市）→ on（星期／特定日期／街道表面）→ at（幾點幾分／門牌地址／精確地點）。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="英語介系詞 in on at 金字塔圖">
            <rect width="560" height="190" rx="12" fill="#eff6ff" />
            {/* Inverted pyramid */}
            <polygon points="40,24 310,24 268,74 82,74" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" />
            <text x="175" y="45" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e3a8a">IN（範圍最大）</text>
            <text x="175" y="64" textAnchor="middle" fontSize="10.5" fill="#1e40af">年 / 月 / 季節 / 國家城市</text>

            <polygon points="82,78 268,78 228,126 122,126" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" />
            <text x="175" y="99" textAnchor="middle" fontSize="14" fontWeight="900" fill="#14532d">ON（表面／特定日）</text>
            <text x="175" y="117" textAnchor="middle" fontSize="10.5" fill="#166534">星期 / 幾月幾日 / 街道路名</text>

            <polygon points="122,130 228,130 175,174" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
            <text x="175" y="152" textAnchor="middle" fontSize="13" fontWeight="900" fill="#92400e">AT（點）</text>

            {/* Examples box */}
            <rect x="330" y="24" width="210" height="148" rx="10" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.6" />
            <text x="435" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">會考高頻配對例句</text>
            <text x="346" y="76" fontSize="10.5" fontWeight="700" fill="#2563eb">• in 2026 / in May / in Taiwan</text>
            <text x="346" y="102" fontSize="10.5" fontWeight="700" fill="#16a34a">• on Monday / on May 1st</text>
            <text x="346" y="128" fontSize="10.5" fontWeight="700" fill="#b45309">• at 7:30 / at night / at noon</text>
            <text x="346" y="154" fontSize="10" fill="#dc2626">⚠ in the morning（固定片語）</text>
          </svg>
        ),
      };

    case "eng-7b-1":
      return {
        title: "國中英語「基礎時態時間軸」（過去／現在／未來）",
        caption: "抓住時間副詞就能秒殺時態題：yesterday / ago 用過去式、now 用進行式、tomorrow / next week 用 will 或 be going to。",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="英語基礎時態時間軸圖解">
            <rect width="560" height="175" rx="12" fill="#eff6ff" />
            <line x1="35" y1="95" x2="525" y2="95" stroke="#1d4ed8" strokeWidth="3.5" />
            <polygon points="530,95 518,89 518,101" fill="#1d4ed8" />
            <circle cx="115" cy="95" r="8" fill="#dc2626" />
            <text x="115" y="54" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill="#dc2626">過去簡單式 (V-ed)</text>
            <text x="115" y="74" textAnchor="middle" fontSize="10" fill="#475569">yesterday / last night / ago</text>
            <text x="115" y="125" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#7f1d1d">I watched TV yesterday.</text>

            <circle cx="285" cy="95" r="8" fill="#059669" />
            <text x="285" y="54" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill="#059669">NOW 現在式／進行式</text>
            <text x="285" y="74" textAnchor="middle" fontSize="10" fill="#475569">習慣 V(s) / 此刻 be + V-ing</text>
            <text x="285" y="125" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#065f46">She is reading now.</text>

            <circle cx="455" cy="95" r="8" fill="#d97706" />
            <text x="455" y="54" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill="#d97706">未來式 (will / be going to)</text>
            <text x="455" y="74" textAnchor="middle" fontSize="10" fill="#475569">tomorrow / next week / soon</text>
            <text x="455" y="125" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#92400e">We will win tomorrow.</text>
          </svg>
        ),
      };

    // NEW: 不定詞 to V vs 動名詞 V-ing 分類圖
    case "eng-8a-2":
      return {
        title: "不定詞（to V）vs. 動名詞（V-ing）高頻動詞分類圖",
        caption: "想「未來還沒做」的動詞多接 to V（want, plan, decide）；「享受／練習／停止／介意」等持續活動多接 V-ing（enjoy, practice, finish, mind）。",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="to V 與 V-ing 動詞分類對照圖">
            <rect width="560" height="185" rx="12" fill="#f8fafc" />
            <rect x="18" y="18" width="166" height="148" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
            <text x="101" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">必接 to V（未來意圖）</text>
            <text x="101" y="68" textAnchor="middle" fontSize="11" fill="#1e293b">want / need / plan</text>
            <text x="101" y="92" textAnchor="middle" fontSize="11" fill="#1e293b">hope / decide / agree</text>
            <text x="101" y="116" textAnchor="middle" fontSize="11" fill="#1e293b">learn / promise / choose</text>
            <text x="101" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2563eb">She decided to stay.</text>

            <rect x="197" y="18" width="166" height="148" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
            <text x="280" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">必接 V-ing（動作經驗）</text>
            <text x="280" y="68" textAnchor="middle" fontSize="11" fill="#1e293b">enjoy / finish / practice</text>
            <text x="280" y="92" textAnchor="middle" fontSize="11" fill="#1e293b">keep / mind / avoid</text>
            <text x="280" y="116" textAnchor="middle" fontSize="11" fill="#1e293b">give up / spend + V-ing</text>
            <text x="280" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">He enjoys swimming.</text>

            <rect x="376" y="18" width="166" height="148" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <text x="459" y="42" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#b45309">兩者皆可但語意不同</text>
            <text x="459" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">stop to V：停下來去做</text>
            <text x="459" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">stop V-ing：停止做某事</text>
            <text x="459" y="116" textAnchor="middle" fontSize="10.5" fill="#1e293b">remember/forget to V（未做）</text>
            <text x="459" y="138" textAnchor="middle" fontSize="10.5" fill="#1e293b">remember/forget V-ing（已做）</text>
          </svg>
        ),
      };

    // NEW: 條件句 if 主將從現 vs 是否
    case "eng-8b-3":
      return {
        title: "if 兩大考法：「條件句（主將從現）」vs. 名詞子句「是否」",
        caption: "if 當「如果」表未來條件時，從屬子句禁用 will（改用現在簡單式）；但當「是否（常接在 ask/know 後）」時，未來動作照常可用 will！",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="英語 if 條件句與是否名詞子句對照圖">
            <rect width="560" height="175" rx="12" fill="#f8fafc" />
            <rect x="20" y="20" width="248" height="135" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" />
            <text x="144" y="45" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#b91c1c">① 副詞子句：如果（主將從現）</text>
            <text x="144" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">If + 現在簡單式, 主句 + will V</text>
            <text x="144" y="100" textAnchor="middle" fontSize="10.5" fill="#334155">If it <tspan fontWeight="800" fill="#dc2626">rains</tspan> tomorrow,</text>
            <text x="144" y="118" textAnchor="middle" fontSize="10.5" fill="#334155">we <tspan fontWeight="800" fill="#2563eb">will stay</tspan> home.</text>
            <text x="144" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">✕ 不可寫 If it will rain</text>

            <rect x="292" y="20" width="248" height="135" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
            <text x="416" y="45" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1d4ed8">② 名詞子句：是否（= whether）</text>
            <text x="416" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">I don&apos;t know / ask + if + 正常時態</text>
            <text x="416" y="100" textAnchor="middle" fontSize="10.5" fill="#334155">I don&apos;t know if it <tspan fontWeight="800" fill="#059669">will rain</tspan></text>
            <text x="416" y="118" textAnchor="middle" fontSize="10.5" fill="#334155">tomorrow or not.</text>
            <text x="416" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">✓ 未來動作可用 will</text>
          </svg>
        ),
      };

    case "eng-9a-1":
      return {
        title: "國中英語「現在完成式 have + p.p.」全景時間軸圖解",
        caption: "從過去一路延續至今（since + 過去時間點／for + 一段時間），或表達經驗（ever/never）、已完成（already/yet）必用 have/has + p.p.！",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="現在完成式時間軸圖解">
            <rect width="560" height="175" rx="12" fill="#eff6ff" />
            <line x1="35" y1="92" x2="525" y2="92" stroke="#1d4ed8" strokeWidth="3.5" />
            <polygon points="530,92 518,86 518,98" fill="#1d4ed8" />
            <circle cx="110" cy="92" r="7" fill="#dc2626" />
            <text x="110" y="65" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">過去簡單式</text>
            <text x="110" y="80" textAnchor="middle" fontSize="10" fill="#475569">yesterday / ago</text>
            <path d="M 118 110 Q 210 148 296 110" fill="none" stroke="#7c3aed" strokeWidth="3" />
            <text x="208" y="150" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#6d28d9">現在完成式 have + p.p.（since / for 持續至今）</text>
            <circle cx="300" cy="92" r="8" fill="#059669" />
            <text x="300" y="50" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#059669">NOW 現在</text>
            <text x="300" y="66" textAnchor="middle" fontSize="10" fill="#475569">has been to（去過已回）</text>
            <circle cx="465" cy="92" r="7" fill="#d97706" />
            <text x="465" y="65" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#d97706">未來式</text>
            <text x="465" y="80" textAnchor="middle" fontSize="10" fill="#475569">will / be going to</text>
          </svg>
        ),
      };

    // NEW: 被動語態轉換與間接問句語序圖
    case "eng-9a-2":
      return {
        title: "被動語態（be + p.p.）轉換與間接問句「直述語序」圖",
        caption: "主動改被動：受詞變主詞、動詞變 be + p.p.、原主詞加 by 移到句尾；間接問句必為「疑問詞 + 主詞 + 動詞」，絕不可倒裝！",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="被動語態轉換與間接問句語序圖">
            <rect width="560" height="185" rx="12" fill="#f8fafc" />
            {/* Passive voice transformation */}
            <rect x="20" y="16" width="520" height="74" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
            <text x="40" y="38" fontSize="12" fontWeight="800" fill="#1d4ed8">① 被動語態轉換：Active → Passive</text>
            <text x="42" y="64" fontSize="11.5" fontWeight="700" fill="#1e293b">主動：<tspan fill="#059669">Tom</tspan>  <tspan fill="#7c3aed">washed</tspan>  <tspan fill="#dc2626">the car</tspan>.</text>
            <text x="242" y="64" fontSize="15" fontWeight="900" fill="#2563eb">➔</text>
            <text x="272" y="64" fontSize="11.5" fontWeight="700" fill="#1e293b">被動：<tspan fill="#dc2626">The car</tspan>  <tspan fill="#7c3aed">was washed</tspan>  by <tspan fill="#059669">Tom</tspan>.</text>

            {/* Indirect question */}
            <rect x="20" y="102" width="520" height="68" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.6" />
            <text x="40" y="124" fontSize="12" fontWeight="800" fill="#b91c1c">② 間接問句（名詞子句）直述語序鐵則：Wh- + S + V</text>
            <text x="42" y="150" fontSize="11" fill="#dc2626" fontWeight="700">✕ Tell me where <tspan textDecoration="line-through">does he live</tspan>.</text>
            <text x="285" y="150" fontSize="11" fill="#059669" fontWeight="800">✓ Tell me where he lives.</text>
          </svg>
        ),
      };

    // NEW: 關係代名詞決策樹
    case "eng-9a-3":
      return {
        title: "關係代名詞（who / which / that）先行詞決策樹",
        caption: "先看關代前面的「先行詞」是人還是事物！人＋物混合、最高級、the only/all/everything 出現時，只用 that；逗號後面不可用 that。",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="關係代名詞 who which that 決策樹">
            <rect width="560" height="185" rx="12" fill="#faf5ff" />
            {/* Root */}
            <rect x="195" y="14" width="170" height="36" rx="9" fill="#7c3aed" />
            <text x="280" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">看前面「先行詞」是什麼？</text>
            <line x1="230" y1="50" x2="96" y2="80" stroke="#7c3aed" strokeWidth="2" />
            <line x1="280" y1="50" x2="280" y2="80" stroke="#7c3aed" strokeWidth="2" />
            <line x1="330" y1="50" x2="464" y2="80" stroke="#7c3aed" strokeWidth="2" />

            {[
              { x: 18, t: "人（Person）", ans: "who / that", ex: "the girl who sings well", c: "#2563eb", bg: "#eff6ff" },
              { x: 198, t: "事物／動物（Thing）", ans: "which / that", ex: "the book which I bought", c: "#059669", bg: "#ecfdf5" },
              { x: 378, t: "必用 that 情況", ans: "只用 that", ex: "人＋物 / 最高級 / all / only", c: "#dc2626", bg: "#fef2f2" },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="80" width="164" height="86" rx="10" fill={b.bg} stroke={b.c} strokeWidth="1.8" />
                <text x={b.x + 82} y="104" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
                <text x={b.x + 82} y="128" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">{b.ans}</text>
                <text x={b.x + 82} y="150" textAnchor="middle" fontSize="9.8" fill="#475569">{b.ex}</text>
              </g>
            ))}
          </svg>
        ),
      };

    default:
      return null;
  }
}
