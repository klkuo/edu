import React from "react";
import type { DiagramSpec } from "./types";

export function renderDiagram(nodeId: string): DiagramSpec | null {
  switch (nodeId) {
    case "math-7b-1":
      return {
        title: "直角坐標四象限與二元一次聯立方程式交點",
        caption: "聯立方程式的解 (x, y) 就是兩條直線的交點坐標；平行無解、重合無限多組解；坐標軸上的點不屬於任何象限。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="直角坐標四象限與兩直線交點">
            <rect width="560" height="190" rx="12" fill="#f8fafc" />
            <line x1="60" y1="95" x2="340" y2="95" stroke="#334155" strokeWidth="2" />
            <line x1="200" y1="18" x2="200" y2="172" stroke="#334155" strokeWidth="2" />
            <text x="346" y="99" fontSize="12" fontWeight="700" fill="#0f172a">x</text>
            <text x="196" y="14" fontSize="12" fontWeight="700" fill="#0f172a">y</text>
            <text x="275" y="48" fontSize="11" fontWeight="700" fill="#2563eb">第一象限 (+, +)</text>
            <text x="72" y="48" fontSize="11" fontWeight="700" fill="#7c3aed">第二象限 (-, +)</text>
            <text x="72" y="152" fontSize="11" fontWeight="700" fill="#059669">第三象限 (-, -)</text>
            <text x="275" y="152" fontSize="11" fontWeight="700" fill="#d97706">第四象限 (+, -)</text>
            <line x1="120" y1="155" x2="305" y2="30" stroke="#2563eb" strokeWidth="2.5" />
            <line x1="125" y1="40" x2="305" y2="140" stroke="#dc2626" strokeWidth="2.5" />
            <circle cx="222" cy="86" r="5" fill="#dc2626" />
            <rect x="370" y="34" width="172" height="122" rx="10" fill="#fff" stroke="#cbd5e1" />
            <text x="456" y="58" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">聯立解的幾何意義</text>
            <text x="384" y="84" fontSize="10.5" fill="#1d4ed8">• 相交於一點 → 恰有一解</text>
            <text x="384" y="108" fontSize="10.5" fill="#dc2626">• 兩線平行 → 無解</text>
            <text x="384" y="132" fontSize="10.5" fill="#059669">• 兩線重合 → 無限多解</text>
          </svg>
        ),
      };

    // NEW: 一元一次不等式數線與變號圖
    case "math-7b-2":
      return {
        title: "一元一次不等式「數線空心／實心」與變號圖解",
        caption: "嚴格不等（＞、＜）畫空心圓；含等號（≥、≤）畫實心圓。兩邊同乘或同除「負數」時，不等號方向一定要翻轉！",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="一元一次不等式數線空心實心與變號法則">
            <rect width="560" height="190" rx="12" fill="#f5f3ff" />
            {/* Number line 1: x > 2 */}
            <text x="32" y="38" fontSize="12" fontWeight="800" fill="#1d4ed8">① x &gt; 2（不包含 2 → 空心圓，往右）</text>
            <line x1="36" y1="62" x2="340" y2="62" stroke="#64748b" strokeWidth="2" />
            <polygon points="344,62 334,57 334,67" fill="#64748b" />
            <line x1="186" y1="54" x2="186" y2="70" stroke="#334155" strokeWidth="1.5" />
            <text x="186" y="84" textAnchor="middle" fontSize="10.5" fill="#334155">2</text>
            <line x1="186" y1="62" x2="332" y2="62" stroke="#2563eb" strokeWidth="4" />
            <circle cx="186" cy="62" r="6" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />

            {/* Number line 2: x <= -1 */}
            <text x="32" y="118" fontSize="12" fontWeight="800" fill="#059669">② x ≤ −1（包含 −1 → 實心圓，往左）</text>
            <line x1="36" y1="142" x2="340" y2="142" stroke="#64748b" strokeWidth="2" />
            <polygon points="344,142 334,137 334,147" fill="#64748b" />
            <line x1="146" y1="134" x2="146" y2="150" stroke="#334155" strokeWidth="1.5" />
            <text x="146" y="164" textAnchor="middle" fontSize="10.5" fill="#334155">−1</text>
            <line x1="38" y1="142" x2="146" y2="142" stroke="#059669" strokeWidth="4" />
            <circle cx="146" cy="142" r="6" fill="#059669" stroke="#047857" strokeWidth="2" />

            {/* Right alert card */}
            <rect x="366" y="26" width="174" height="140" rx="10" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
            <text x="453" y="52" textAnchor="middle" fontSize="12" fontWeight="800" fill="#be123c">⚠ 負數變號鐵則</text>
            <text x="453" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">−2x &lt; 6</text>
            <text x="453" y="106" textAnchor="middle" fontSize="11" fill="#e11d48">同除 −2（方向翻轉！）</text>
            <text x="453" y="134" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">x &gt; −3</text>
          </svg>
        ),
      };

    case "math-8a-1":
      return {
        title: "畢氏定理 a² + b² = c² 幾何面積圖解",
        caption: "直角三角形兩股正方形面積之和，剛好等於斜邊正方形面積（3² + 4² = 5²）。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="畢氏定理幾何圖解">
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

    // NEW: 一次函數 y = ax + b 斜率與截距四象限圖
    case "math-8b-3":
      return {
        title: "一次函數 y = ax + b「斜率正負與 y 截距」圖解",
        caption: "看 a 判斜向（a＞0 右上遞增、a＜0 右下遞減、a＝0 水平常數函數）；看 b 判直線與 y 軸交點 (0, b) 在原點上方或下方。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="一次函數斜率與截距象限圖">
            <rect width="560" height="190" rx="12" fill="#f8fafc" />
            {/* Left mini plot: a > 0 */}
            <g transform="translate(22, 22)">
              <rect width="160" height="146" rx="10" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />
              <line x1="18" y1="84" x2="142" y2="84" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="80" y1="24" x2="80" y2="128" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="30" y1="114" x2="128" y2="38" stroke="#2563eb" strokeWidth="2.8" />
              <circle cx="80" cy="75" r="4" fill="#dc2626" />
              <text x="80" y="18" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">a &gt; 0, b &gt; 0</text>
              <text x="80" y="140" textAnchor="middle" fontSize="10" fill="#334155">右上斜・交 y 軸正半部</text>
            </g>
            {/* Middle mini plot: a < 0 */}
            <g transform="translate(200, 22)">
              <rect width="160" height="146" rx="10" fill="#ffffff" stroke="#dc2626" strokeWidth="1.6" />
              <line x1="18" y1="84" x2="142" y2="84" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="80" y1="24" x2="80" y2="128" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="30" y1="36" x2="128" y2="112" stroke="#dc2626" strokeWidth="2.8" />
              <circle cx="80" cy="75" r="4" fill="#2563eb" />
              <text x="80" y="18" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b91c1c">a &lt; 0, b &gt; 0</text>
              <text x="80" y="140" textAnchor="middle" fontSize="10" fill="#334155">右下斜・不通過第三象限</text>
            </g>
            {/* Right mini plot: a = 0 */}
            <g transform="translate(378, 22)">
              <rect width="160" height="146" rx="10" fill="#ffffff" stroke="#059669" strokeWidth="1.6" />
              <line x1="18" y1="84" x2="142" y2="84" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="80" y1="24" x2="80" y2="128" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="26" y1="60" x2="134" y2="60" stroke="#059669" strokeWidth="2.8" />
              <circle cx="80" cy="60" r="4" fill="#d97706" />
              <text x="80" y="18" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#047857">a = 0（常數函數）</text>
              <text x="80" y="140" textAnchor="middle" fontSize="10" fill="#334155">平行 x 軸・y 永遠 = b</text>
            </g>
          </svg>
        ),
      };

    case "math-9a-1":
      return {
        title: "相似三角形「邊長比 r ➔ 面積比 r²」圖解",
        caption: "邊長放大 2 倍時，底和高都變 2 倍，因此面積放大 2 × 2 = 4 倍！",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="相似三角形邊長比與面積比圖解">
            <rect width="560" height="185" rx="12" fill="#f5f3ff" />
            <polygon points="80,140 160,140 120,80" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" />
            <text x="120" y="158" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#4c1d95">邊長 = 1（面積 = 1）</text>
            <text x="225" y="112" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#7c3aed">邊長 × 2 ➔</text>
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

    case "math-9a-2":
      return {
        title: "圓心角、圓周角與切線垂直半徑核心圖",
        caption: "同弧所對「圓心角 = 2 × 圓周角」；直徑所對圓周角必為 90°；過切點的半徑永遠垂直切線（OT ⊥ L）。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="圓心角圓周角與切線幾何圖">
            <rect width="560" height="190" rx="12" fill="#eff6ff" />
            <circle cx="155" cy="95" r="68" fill="#fff" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="155" cy="95" r="3.5" fill="#0f172a" />
            <text x="162" y="92" fontSize="11" fontWeight="700" fill="#0f172a">O</text>
            <polygon points="155,27 104,139 206,139" fill="none" stroke="#7c3aed" strokeWidth="2" />
            <line x1="155" y1="95" x2="104" y2="139" stroke="#dc2626" strokeWidth="2" />
            <line x1="155" y1="95" x2="206" y2="139" stroke="#dc2626" strokeWidth="2" />
            <text x="155" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7c3aed">C (圓周角 θ)</text>
            <text x="155" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">2θ</text>
            <text x="94" y="150" fontSize="11" fontWeight="700" fill="#334155">A</text>
            <text x="210" y="150" fontSize="11" fontWeight="700" fill="#334155">B</text>
            <circle cx="405" cy="90" r="56" fill="#fff" stroke="#059669" strokeWidth="2.5" />
            <circle cx="405" cy="90" r="3.5" fill="#0f172a" />
            <line x1="405" y1="90" x2="405" y2="146" stroke="#059669" strokeWidth="2.2" />
            <line x1="330" y1="146" x2="485" y2="146" stroke="#dc2626" strokeWidth="2.5" />
            <rect x="405" y="136" width="10" height="10" fill="none" stroke="#dc2626" strokeWidth="1.5" />
            <text x="415" y="120" fontSize="11" fontWeight="700" fill="#059669">半徑 r</text>
            <text x="462" y="164" fontSize="11" fontWeight="700" fill="#dc2626">切線 ⊥ r (90°)</text>
          </svg>
        ),
      };

    case "math-9a-3":
      return {
        title: "三角形「外心・內心・重心」三大性質速記圖",
        caption: "外心（中垂線交點，到三頂點等距）、內心（角平分線交點，到三邊等距且面積比＝邊長比）、重心（中線交點，頂點到重心：重心到邊＝2：1）。",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="三角形三心對照圖">
            <rect width="560" height="175" rx="12" fill="#f8fafc" />
            {[
              { x: 16, t: "外心 O（外接圓）", l1: "三邊「中垂線」交點", l2: "OA = OB = OC = R", l3: "直角△外心在斜邊中點", c: "#2563eb" },
              { x: 196, t: "內心 I（內切圓）", l1: "三內角「角平分線」交點", l2: "到三邊距離 = r", l3: "面積 = ½ × 周長 × r", c: "#059669" },
              { x: 376, t: "重心 G（面積平分）", l1: "三邊「中線」交點", l2: "分中線為 2 : 1", l3: "切成 6 塊等面積小△", c: "#7c3aed" },
            ].map((card) => (
              <g key={card.t}>
                <rect x={card.x} y="18" width="168" height="138" rx="10" fill="#fff" stroke={card.c} strokeWidth="1.8" />
                <text x={card.x + 84} y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill={card.c}>{card.t}</text>
                <line x1={card.x + 14} y1="56" x2={card.x + 154} y2="56" stroke="#e2e8f0" />
                <text x={card.x + 84} y="82" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1e293b">{card.l1}</text>
                <text x={card.x + 84} y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={card.c}>{card.l2}</text>
                <text x={card.x + 84} y="134" textAnchor="middle" fontSize="10" fill="#475569">{card.l3}</text>
              </g>
            ))}
          </svg>
        ),
      };

    // UPGRADED: Authentic parabola vertex/shift diagram (no longer duplicates math-9b-3 box plot)
    case "math-9b-1":
      return {
        title: "二次函數拋物線 y = a(x − h)² + k 頂點與平移圖解",
        caption: "頂點坐標直接讀作 (h, k)，對稱軸為 x = h；a＞0 開口向上有最小值 k，a＜0 開口向下有最大值 k；|a| 越大開口越窄。",
        svg: (
          <svg viewBox="0 0 560 195" className="h-auto w-full" role="img" aria-label="二次函數拋物線頂點與對稱軸平移圖">
            <rect width="560" height="195" rx="12" fill="#f5f3ff" />
            {/* Axes */}
            <line x1="40" y1="145" x2="330" y2="145" stroke="#475569" strokeWidth="2" />
            <line x1="120" y1="20" x2="120" y2="175" stroke="#475569" strokeWidth="2" />
            <text x="336" y="149" fontSize="11.5" fontWeight="700" fill="#0f172a">x</text>
            <text x="116" y="15" fontSize="11.5" fontWeight="700" fill="#0f172a">y</text>
            {/* Base parabola y = a x^2 (dashed) */}
            <path d="M 55 35 Q 120 255 185 35" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
            <text x="72" y="48" fontSize="10" fontWeight="600" fill="#64748b">y = ax²</text>
            {/* Shifted parabola y = a(x - h)^2 + k */}
            <path d="M 145 12 Q 210 212 275 12" fill="none" stroke="#6d28d9" strokeWidth="3" />
            {/* Symmetry axis x = h */}
            <line x1="210" y1="20" x2="210" y2="165" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="210" y="179" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#dc2626">對稱軸 x = h</text>
            {/* Vertex point */}
            <circle cx="210" cy="112" r="5.5" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />
            <text x="220" y="109" fontSize="11" fontWeight="800" fill="#dc2626">頂點 (h, k)</text>
            {/* Shift arrow */}
            <path d="M 124 140 Q 166 135 204 116" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <text x="166" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">右移 h・上移 k</text>
            {/* Summary box */}
            <rect x="358" y="26" width="182" height="142" rx="10" fill="#ffffff" stroke="#c4b5fd" strokeWidth="1.8" />
            <text x="449" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5b21b6">拋物線速記口訣</text>
            <text x="372" y="76" fontSize="10.5" fontWeight="700" fill="#1e293b">• a &gt; 0：開口向上（有最小值）</text>
            <text x="372" y="98" fontSize="10.5" fontWeight="700" fill="#1e293b">• a &lt; 0：開口向下（有最大值）</text>
            <text x="372" y="120" fontSize="10.5" fontWeight="700" fill="#6d28d9">• |a| 越大：開口越「窄」</text>
            <text x="372" y="144" fontSize="10" fill="#dc2626">• 左右移動看括號內「左加右減」</text>
          </svg>
        ),
      };

    case "math-9b-3":
      return {
        title: "盒狀圖五數與四分位距（IQR）判讀圖",
        caption: "盒狀圖每一段（Min→Q1、Q1→Q2、Q2→Q3、Q3→Max）各佔總人數約 25%；箱子長度＝IQR＝Q3 − Q1，用來衡量中間 50% 資料的分散程度。",
        svg: (
          <svg viewBox="0 0 560 160" className="h-auto w-full" role="img" aria-label="盒狀圖五數結構">
            <rect width="560" height="160" rx="12" fill="#f8fafc" />
            <line x1="60" y1="80" x2="500" y2="80" stroke="#94a3b8" strokeWidth="2" />
            <line x1="60" y1="62" x2="60" y2="98" stroke="#334155" strokeWidth="3" />
            <line x1="500" y1="62" x2="500" y2="98" stroke="#334155" strokeWidth="3" />
            <rect x="175" y="50" width="215" height="60" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
            <line x1="275" y1="50" x2="275" y2="110" stroke="#dc2626" strokeWidth="3" />
            <text x="60" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">最小值</text>
            <text x="175" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">Q1 (25%)</text>
            <text x="275" y="128" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">Q2 中位數</text>
            <text x="390" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">Q3 (75%)</text>
            <text x="500" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">最大值</text>
            <text x="282" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e40af">← 四分位距 IQR = Q3 − Q1（中間 50% 資料）→</text>
          </svg>
        ),
      };

    default:
      return null;
  }
}
