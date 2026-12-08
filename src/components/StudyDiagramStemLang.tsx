"use client";

import React from "react";
import type { SubjectId } from "@/types/edu";

export function renderStemOrLangDiagram(
  nodeId: string,
  subjectId: SubjectId
): { title: string; caption: string; svg: React.ReactNode } {
  // 數學幾何／函數／統計圖解
  if (nodeId === "math-8a-1" || nodeId === "math-8a-2") {
    return {
      title: "畢氏定理 a² + b² = c² 幾何面積圖解",
      caption: "直角三角形兩股正方形面積之和，剛好等於斜邊正方形面積（3² + 4² = 5²）。",
      svg: (
        <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="畢氏定理幾何圖解">
          <rect width="560" height="190" rx="12" fill="#f5f3ff" />
          <polygon points="150,145 270,145 150,55" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2.5" />
          <rect x="150" y="130" width="15" height="15" fill="none" stroke="#6d28d9" strokeWidth="2" />
          <text x="134" y="105" fontSize="13" fontWeight="bold" fill="#5b21b6">a = 3</text>
          <text x="210" y="164" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#5b21b6">b = 4</text>
          <text x="225" y="92" fontSize="13" fontWeight="bold" fill="#dc2626">c = 5（斜邊）</text>
          <rect x="330" y="34" width="205" height="122" rx="10" fill="#ffffff" stroke="#c4b5fd" strokeWidth="1.5" />
          <text x="432" y="60" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#4c1d95">會考必背畢氏數</text>
          <text x="432" y="84" textAnchor="middle" fontSize="12" fill="#334155">(3, 4, 5) ・ (6, 8, 10)</text>
          <text x="432" y="106" textAnchor="middle" fontSize="12" fill="#334155">(5, 12, 13) ・ (7, 24, 25)</text>
          <text x="432" y="128" textAnchor="middle" fontSize="12" fill="#334155">(8, 15, 17)</text>
        </svg>
      ),
    };
  }

  if (nodeId === "math-9a-1" || nodeId === "math-8b-1") {
    return {
      title: "相似三角形「邊長比 r ➔ 面積比 r²」圖解",
      caption: "邊長放大 2 倍時，底和高都變 2 倍，因此面積放大 2 × 2 = 4 倍！",
      svg: (
        <svg viewBox="0 0 560 185" className="w-full h-auto" role="img" aria-label="相似三角形邊長比與面積比圖解">
          <rect width="560" height="185" rx="12" fill="#f5f3ff" />
          {/* Small triangle */}
          <polygon points="80,140 160,140 120,80" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" />
          <text x="120" y="158" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#4c1d95">邊長 = 1（面積 = 1）</text>
          <text x="225" y="112" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#7c3aed">邊長 × 2 ➔</text>
          {/* Large triangle split into 4 small congruent triangles */}
          <polygon points="290,145 450,145 370,25" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
          <line x1="330" y1="85" x2="410" y2="85" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="4 2" />
          <line x1="330" y1="85" x2="370" y2="145" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="4 2" />
          <line x1="410" y1="85" x2="370" y2="145" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="370" y="72" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">1</text>
          <text x="330" y="128" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">2</text>
          <text x="370" y="118" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">3</text>
          <text x="410" y="128" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">4</text>
          <text x="370" y="166" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">邊長 = 2（面積 = 2² = 4 塊！）</text>
        </svg>
      ),
    };
  }

  if (nodeId === "math-9b-1" || nodeId === "math-7b-2") {
    return {
      title: "盒狀圖「四分位數 25% 區塊」與拋物線頂點圖解",
      caption: "盒狀圖每一段的人數比例都是 25%，箱子越長代表分數越分散，不是人數越多！",
      svg: (
        <svg viewBox="0 0 560 185" className="w-full h-auto" role="img" aria-label="盒狀圖四分位數圖解">
          <rect width="560" height="185" rx="12" fill="#f5f3ff" />
          {/* Box plot */}
          <line x1="65" y1="90" x2="495" y2="90" stroke="#475569" strokeWidth="2.5" />
          <line x1="65" y1="70" x2="65" y2="110" stroke="#334155" strokeWidth="3" />
          <line x1="495" y1="70" x2="495" y2="110" stroke="#334155" strokeWidth="3" />
          <rect x="165" y="62" width="215" height="56" rx="6" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2.5" />
          <line x1="255" y1="62" x2="255" y2="118" stroke="#dc2626" strokeWidth="3" />
          {/* Labels */}
          <text x="65" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">最小值</text>
          <text x="165" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">Q₁</text>
          <text x="255" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#dc2626">Q₂ 中位數</text>
          <text x="380" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">Q₃</text>
          <text x="495" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">最大值</text>
          <text x="115" y="50" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">25%</text>
          <text x="210" y="50" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">25%</text>
          <text x="318" y="50" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">25%</text>
          <text x="438" y="50" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">25%</text>
          <text x="272" y="164" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#4c1d95">四分位距 IQR = Q₃ − Q₁（涵蓋中間 50% 資料）</text>
        </svg>
      ),
    };
  }

  // 自然生物／理化／地科圖解
  if (nodeId === "sci-7b-2") {
    return {
      title: "生態系「10% 能量金字塔」圖解",
      caption: "能量單向流動且每上升一階層約散失 90%（僅保留 10%），因此高階消費者數量最少！",
      svg: (
        <svg viewBox="0 0 560 195" className="w-full h-auto" role="img" aria-label="生態系10%能量金字塔圖解">
          <rect width="560" height="195" rx="12" fill="#ecfdf5" />
          <polygon points="280,18 220,58 340,58" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.5" />
          <polygon points="220,62 165,102 395,102" fill="#fdba74" stroke="#ea580c" strokeWidth="1.5" />
          <polygon points="165,106 110,146 450,146" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
          <polygon points="110,150 55,184 505,184" fill="#86efac" stroke="#16a34a" strokeWidth="1.5" />
          <text x="280" y="45" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7f1d1d">三級消費者（1）</text>
          <text x="280" y="88" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7c2d12">次級消費者（10）</text>
          <text x="280" y="132" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#713f12">初級消費者（100）</text>
          <text x="280" y="172" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#14532d">生產者：綠色植物（1000 單位能量）</text>
          <text x="462" y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#dc2626">每階散失 90% 熱能</text>
          <text x="462" y="92" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#059669">僅 10% 往上層傳遞</text>
        </svg>
      ),
    };
  }

  if (nodeId === "sci-9a-1") {
    return {
      title: "直線運動「v-t 圖斜率與面積」秒懂圖解",
      caption: "v-t 圖中，直線斜率＝加速度 a；線段與時間軸圍成的面積＝位移 Δx！",
      svg: (
        <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="v-t圖斜率與位移面積圖解">
          <rect width="560" height="190" rx="12" fill="#ecfdf5" />
          <line x1="70" y1="25" x2="70" y2="155" stroke="#334155" strokeWidth="2.5" />
          <line x1="70" y1="155" x2="310" y2="155" stroke="#334155" strokeWidth="2.5" />
          <text x="52" y="34" fontSize="12" fontWeight="bold" fill="#0f172a">v (m/s)</text>
          <text x="295" y="174" fontSize="12" fontWeight="bold" fill="#0f172a">t (秒)</text>
          <polygon points="70,155 250,155 250,48" fill="#a7f3d0" opacity="0.8" />
          <line x1="70" y1="155" x2="250" y2="48" stroke="#059669" strokeWidth="3.5" />
          <text x="195" y="128" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#065f46">三角形面積 = 位移 Δx</text>
          <text x="148" y="88" fontSize="12" fontWeight="bold" fill="#dc2626">斜率 = 加速度 a</text>
          <rect x="345" y="36" width="195" height="118" rx="10" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
          <text x="442" y="62" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#065f46">例：t=4s 時 v=12 m/s</text>
          <text x="442" y="90" textAnchor="middle" fontSize="11.5" fill="#334155">加速度 a = 12 ÷ 4 = 3 m/s²</text>
          <text x="442" y="116" textAnchor="middle" fontSize="11.5" fill="#334155">位移 = ½ × 4 × 12 = 24 m</text>
          <text x="442" y="140" textAnchor="middle" fontSize="10.5" fill="#059669">水平線代表等速度（a = 0）</text>
        </svg>
      ),
    };
  }

  if (nodeId === "sci-8b-1") {
    return {
      title: "阿基米德浮力「浮體 vs 沉體」受力圖解",
      caption: "浮體停在水面合力為 0，故浮力永遠等於物重（B = W）；沉體沉到底部故浮力小於物重（B < W）。",
      svg: (
        <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="浮體與沉體受力比較圖">
          <rect width="560" height="190" rx="12" fill="#f0f9ff" />
          <rect x="30" y="75" width="230" height="95" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="115" y="55" width="60" height="45" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <line x1="145" y1="55" x2="145" y2="25" stroke="#059669" strokeWidth="3" />
          <text x="154" y="36" fontSize="11" fontWeight="bold" fill="#059669">浮力 B</text>
          <line x1="145" y1="100" x2="145" y2="132" stroke="#dc2626" strokeWidth="3" />
          <text x="154" y="128" fontSize="11" fontWeight="bold" fill="#dc2626">物重 W</text>
          <text x="145" y="160" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0369a1">浮體：B = W（看重量）</text>

          <rect x="300" y="75" width="230" height="95" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="385" y="122" width="60" height="45" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <line x1="415" y1="122" x2="415" y2="95" stroke="#059669" strokeWidth="3" />
          <text x="424" y="106" fontSize="11" fontWeight="bold" fill="#059669">浮力 B（較小）</text>
          <text x="415" y="60" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">沉體：B &lt; W（看排開體積 V排）</text>
        </svg>
      ),
    };
  }

  // 英語：時態時間軸圖解
  if (subjectId === "english") {
    return {
      title: "國中英語「核心時態時間軸」全景圖解",
      caption: "抓住時間副詞就能秒殺會考時態題：過去點用過去式、從過去持續至今（since/for）必用現在完成式！",
      svg: (
        <svg viewBox="0 0 560 175" className="w-full h-auto" role="img" aria-label="英語時態時間軸圖解">
          <rect width="560" height="175" rx="12" fill="#eff6ff" />
          <line x1="35" y1="92" x2="525" y2="92" stroke="#1d4ed8" strokeWidth="3.5" />
          <polygon points="530,92 518,86 518,98" fill="#1d4ed8" />
          {/* Past */}
          <circle cx="110" cy="92" r="7" fill="#dc2626" />
          <text x="110" y="65" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">過去簡單式</text>
          <text x="110" y="80" textAnchor="middle" fontSize="10" fill="#475569">yesterday / ago</text>
          {/* Present Perfect span */}
          <path d="M 118 110 Q 210 148 296 110" fill="none" stroke="#7c3aed" strokeWidth="3" />
          <text x="208" y="150" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#6d28d9">現在完成式 have + p.p.（since / for 持續至今）</text>
          {/* Now */}
          <circle cx="300" cy="92" r="8" fill="#059669" />
          <text x="300" y="50" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#059669">NOW 現在</text>
          <text x="300" y="66" textAnchor="middle" fontSize="10" fill="#475569">習慣 V(s) / 此刻 be+V-ing</text>
          {/* Future */}
          <circle cx="465" cy="92" r="7" fill="#d97706" />
          <text x="465" y="65" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#d97706">未來式</text>
          <text x="465" y="80" textAnchor="middle" fontSize="10" fill="#475569">will / be going to</text>
        </svg>
      ),
    };
  }

  // 寫作測驗：四段黃金結構圖
  if (subjectId === "writing") {
    return {
      title: "會考作文 5～6 級分「四段黃金結構」圖解",
      caption: "考場 50 分鐘配速：審題 7 分鐘 → 寫作 38 分鐘（約 550 字）→ 檢查錯別字標點 5 分鐘。",
      svg: (
        <svg viewBox="0 0 560 170" className="w-full h-auto" role="img" aria-label="會考作文四段黃金結構圖">
          <rect width="560" height="170" rx="12" fill="#fdf2f8" />
          {[
            { x: 18, n: "第一段（起）", t: "破題點題", d: "場景／設問切入\n約 80 字", c: "#db2777" },
            { x: 152, n: "第二段（承）", t: "具體事件", d: "聚焦單一故事\n約 180 字", c: "#9333ea" },
            { x: 286, n: "第三段（轉）", t: "五感放大", d: "衝突轉折＋細節\n約 180 字", c: "#2563eb" },
            { x: 420, n: "第四段（合）", t: "反思昇華", d: "首尾呼應＋體悟\n約 110 字", c: "#059669" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="30" width="120" height="108" rx="10" fill="#ffffff" stroke={b.c} strokeWidth="2" />
              <text x={b.x + 60} y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={b.c}>{b.n}</text>
              <text x={b.x + 60} y="76" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">{b.t}</text>
              {b.d.split("\n").map((line, li) => (
                <text key={li} x={b.x + 60} y={98 + li * 16} textAnchor="middle" fontSize="10.5" fill="#475569">{line}</text>
              ))}
            </g>
          ))}
        </svg>
      ),
    };
  }

  // 國文：素養閱讀三步驟與對聯口訣圖
  if (subjectId === "chinese") {
    return {
      title: "108 課綱國文「素養閱讀＋文言拆解」流程圖",
      caption: "不憑感覺猜答案！先鎖題幹關鍵詞 → 回文圈轉折詞與證據句 → 剔除「無中生有、以偏概全」陷阱。",
      svg: (
        <svg viewBox="0 0 560 165" className="w-full h-auto" role="img" aria-label="國文素養閱讀解題三步驟流程圖">
          <rect width="560" height="165" rx="12" fill="#fef2f2" />
          {[
            { x: 24, step: "STEP 1", t: "先讀題幹關鍵詞", d: "鎖定問的是主旨、原因\n還是推論比較", c: "#dc2626" },
            { x: 202, step: "STEP 2", t: "回文圈證據＆轉折", d: "找『然、但、遂、因此』\n定位核心立場句", c: "#d97706" },
            { x: 380, step: "STEP 3", t: "刪去四大誘答陷阱", d: "無中生有・以偏概全\n因果倒置・偷換概念", c: "#059669" },
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y="28" width="156" height="106" rx="10" fill="#ffffff" stroke={s.c} strokeWidth="2" />
              <text x={s.x + 78} y="52" textAnchor="middle" fontSize="11" fontWeight="bold" fill={s.c}>{s.step}</text>
              <text x={s.x + 78} y="74" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">{s.t}</text>
              {s.d.split("\n").map((line, li) => (
                <text key={li} x={s.x + 78} y={96 + li * 16} textAnchor="middle" fontSize="10.5" fill="#475569">{line}</text>
              ))}
              {i < 2 && <text x={s.x + 167} y="86" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#94a3b8">➔</text>}
            </g>
          ))}
        </svg>
      ),
    };
  }

  // 數學通用：數線／坐標建模解題圖
  if (subjectId === "math") {
    return {
      title: "數學解題「三步驟建模」思維圖解",
      caption: "遇到應用題或幾何題別急著硬算：先畫簡圖標已知 → 翻譯成等式／比例式 → 解完代回檢查合理性。",
      svg: (
        <svg viewBox="0 0 560 160" className="w-full h-auto" role="img" aria-label="數學解題三步驟思維圖">
          <rect width="560" height="160" rx="12" fill="#f5f3ff" />
          {[
            { x: 24, t: "1. 畫圖標已知", d: "數線、坐標、幾何圖\n標出角度與單位", c: "#7c3aed" },
            { x: 202, t: "2. 翻譯列關係式", d: "設未知數 x 或找相似比例\n套用核心公式", c: "#2563eb" },
            { x: 380, t: "3. 驗算檢查陷阱", d: "檢查負號、平方、單位\n與題目最後問的量", c: "#059669" },
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y="26" width="156" height="106" rx="10" fill="#ffffff" stroke={s.c} strokeWidth="2" />
              <text x={s.x + 78} y="58" textAnchor="middle" fontSize="13" fontWeight="bold" fill={s.c}>{s.t}</text>
              {s.d.split("\n").map((line, li) => (
                <text key={li} x={s.x + 78} y={84 + li * 16} textAnchor="middle" fontSize="10.5" fill="#475569">{line}</text>
              ))}
              {i < 2 && <text x={s.x + 167} y="84" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#94a3b8">➔</text>}
            </g>
          ))}
        </svg>
      ),
    };
  }

  // 自然通用：科學探究實驗變因圖解
  return {
    title: "自然科必考「實驗三大變因」判讀圖解",
    caption: "會考自然實驗題萬用口訣：只改變 1 個操縱變因，其餘全固定（控制變因），觀察結果就是應變變因！",
    svg: (
      <svg viewBox="0 0 560 160" className="w-full h-auto" role="img" aria-label="自然科實驗三大變因圖解">
        <rect width="560" height="160" rx="12" fill="#ecfdf5" />
        {[
          { x: 24, t: "操縱變因（因）", d: "實驗中刻意改變的\n「唯一」條件", c: "#2563eb" },
          { x: 202, t: "控制變因（固定）", d: "為了公平比較而\n保持完全相同的條件", c: "#d97706" },
          { x: 380, t: "應變變因（果）", d: "隨著操縱變因改變而\n測量到的實驗結果", c: "#059669" },
        ].map((s, i) => (
          <g key={i}>
            <rect x={s.x} y="26" width="156" height="106" rx="10" fill="#ffffff" stroke={s.c} strokeWidth="2" />
            <text x={s.x + 78} y="58" textAnchor="middle" fontSize="13" fontWeight="bold" fill={s.c}>{s.t}</text>
            {s.d.split("\n").map((line, li) => (
              <text key={li} x={s.x + 78} y={84 + li * 16} textAnchor="middle" fontSize="10.5" fill="#475569">{line}</text>
            ))}
            {i < 2 && <text x={s.x + 167} y="84" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#94a3b8">➔</text>}
          </g>
        ))}
      </svg>
    ),
  };
}
