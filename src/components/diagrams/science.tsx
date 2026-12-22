import React from "react";
import type { DiagramSpec } from "./types";

export function renderDiagram(nodeId: string): DiagramSpec | null {
  switch (nodeId) {
    case "sci-7a-1":
      return {
        title: "植物細胞 vs. 動物細胞 構造差異速記圖",
        caption: "植物細胞特有「細胞壁、葉綠體（綠色細胞）、大型液胞」；注意「粒線體」是呼吸作用場所，動物與植物活細胞通通都有！",
        svg: (
          <svg viewBox="0 0 560 180" className="h-auto w-full" role="img" aria-label="動植物細胞構造比較圖">
            <rect width="560" height="180" rx="12" fill="#f0fdf4" />
            <rect x="30" y="24" width="230" height="132" rx="14" fill="#dcfce7" stroke="#15803d" strokeWidth="4" />
            <rect x="40" y="34" width="210" height="112" rx="8" fill="#fff" stroke="#22c55e" strokeWidth="1.5" />
            <ellipse cx="95" cy="90" rx="28" ry="22" fill="#bbf7d0" stroke="#16a34a" />
            <text x="95" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#14532d">大液胞</text>
            <circle cx="175" cy="70" r="18" fill="#fef08a" stroke="#ca8a04" />
            <text x="175" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#713f12">細胞核</text>
            <ellipse cx="185" cy="116" rx="20" ry="10" fill="#4ade80" stroke="#15803d" />
            <text x="185" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#052e16">葉綠體</text>
            <text x="145" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#166534">植物細胞（有細胞壁・葉綠體）</text>

            <ellipse cx="425" cy="90" rx="100" ry="62" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="415" cy="82" r="20" fill="#fef08a" stroke="#ca8a04" />
            <text x="415" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#713f12">細胞核</text>
            <ellipse cx="470" cy="108" rx="22" ry="10" fill="#fca5a5" stroke="#dc2626" />
            <text x="470" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7f1d1d">粒線體</text>
            <text x="425" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e40af">動物細胞（無細胞壁・動植物皆有粒線體）</text>
          </svg>
        ),
      };

    // NEW: 酵素活性對溫度／pH 曲線圖
    case "sci-7a-3":
      return {
        title: "酵素活性「溫度與 pH 值」影響曲線圖",
        caption: "低溫只會讓酵素「休眠（降溫回復後可恢復活性）」；但高溫會破壞酵素蛋白質結構造成「永久失活」，不可逆！",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="酵素活性受溫度與pH影響曲線圖">
            <rect width="560" height="190" rx="12" fill="#ecfdf5" />
            {/* Left: Temperature */}
            <rect x="20" y="18" width="250" height="154" rx="10" fill="#ffffff" stroke="#10b981" strokeWidth="1.6" />
            <text x="145" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">溫度對人體酵素活性影響</text>
            <line x1="48" y1="140" x2="246" y2="140" stroke="#475569" strokeWidth="1.8" />
            <line x1="48" y1="54" x2="48" y2="140" stroke="#475569" strokeWidth="1.8" />
            <path d="M 56 132 Q 120 120 154 62 Q 178 62 192 138 L 236 138" fill="none" stroke="#dc2626" strokeWidth="2.8" />
            <line x1="158" y1="62" x2="158" y2="140" stroke="#059669" strokeDasharray="3 3" />
            <text x="158" y="155" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">37°C 最適</text>
            <text x="90" y="114" textAnchor="middle" fontSize="9.5" fill="#0284c7">低溫抑制（可逆）</text>
            <text x="216" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#dc2626">高溫變性</text>
            <text x="216" y="115" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#dc2626">（不可逆）</text>

            {/* Right: pH */}
            <rect x="290" y="18" width="250" height="154" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="1.6" />
            <text x="415" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369a1">不同消化酵素的最適 pH</text>
            <line x1="318" y1="140" x2="516" y2="140" stroke="#475569" strokeWidth="1.8" />
            <line x1="318" y1="54" x2="318" y2="140" stroke="#475569" strokeWidth="1.8" />
            {/* Pepsin pH 2 */}
            <path d="M 326 138 Q 354 58 384 138" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <text x="354" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#dc2626">胃蛋白酶</text>
            <text x="354" y="155" textAnchor="middle" fontSize="9.5" fill="#334155">pH 2</text>
            {/* Amylase pH 7 */}
            <path d="M 380 138 Q 416 58 452 138" fill="none" stroke="#059669" strokeWidth="2.5" />
            <text x="416" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">唾液澱粉酶</text>
            <text x="416" y="155" textAnchor="middle" fontSize="9.5" fill="#334155">pH 7</text>
            {/* Trypsin pH 8-9 */}
            <path d="M 438 138 Q 476 58 510 138" fill="none" stroke="#7c3aed" strokeWidth="2.5" />
            <text x="478" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7c3aed">小腸酵素</text>
            <text x="476" y="155" textAnchor="middle" fontSize="9.5" fill="#334155">pH 8~9</text>
          </svg>
        ),
      };

    case "sci-7b-2":
      return {
        title: "生態系「10% 能量金字塔」圖解",
        caption: "能量單向流動且每上升一階層約散失 90%（僅保留 10%），因此高階消費者數量最少！",
        svg: (
          <svg viewBox="0 0 560 195" className="h-auto w-full" role="img" aria-label="生態系10%能量金字塔圖解">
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

    case "sci-8a-3":
      return {
        title: "凸透鏡成像五區口訣圖（物近像遠像變大）",
        caption: "物距 > 2f：倒立縮小實像（相機）；物距 = 2f：倒立等大實像；f < 物距 < 2f：倒立放大實像（投影機）；物距 < f：正立放大虛像（放大鏡）。",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="凸透鏡成像光路圖">
            <rect width="560" height="175" rx="12" fill="#f8fafc" />
            <line x1="25" y1="95" x2="535" y2="95" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
            <ellipse cx="280" cy="95" rx="14" ry="62" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" />
            {[
              { x: 100, lbl: "2F" },
              { x: 190, lbl: "F" },
              { x: 370, lbl: "F'" },
              { x: 460, lbl: "2F'" },
            ].map((p) => (
              <g key={p.lbl}>
                <circle cx={p.x} cy="95" r="3.5" fill="#dc2626" />
                <text x={p.x} y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">{p.lbl}</text>
              </g>
            ))}
            <line x1="65" y1="95" x2="65" y2="52" stroke="#0f172a" strokeWidth="3" />
            <path d="M65 52 L280 52 L420 120" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <path d="M65 52 L420 120" fill="none" stroke="#059669" strokeWidth="1.8" />
            <line x1="420" y1="95" x2="420" y2="120" stroke="#7c3aed" strokeWidth="3" />
            <text x="65" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">物體 (&gt;2F)</text>
            <text x="420" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7c3aed">倒立縮小實像</text>
            <text x="235" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0284c7">物距 &lt; F → 正立放大虛像（放大鏡）</text>
          </svg>
        ),
      };

    case "sci-8b-1":
      return {
        title: "阿基米德浮力「浮體 vs 沉體」受力圖解",
        caption: "浮體停在水面合力為 0，故浮力永遠等於物重（B = W）；沉體沉到底部故浮力小於物重（B < W）。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="浮體與沉體受力比較圖">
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

    case "sci-8b-2":
      return {
        title: "pH 值酸鹼尺度與 [H⁺] 10 倍變化圖",
        caption: "25°C 純水中 pH = 7 為中性；pH 每減少 1，[H⁺] 濃度變為 10 倍；酸鹼中和必產生「鹽＋水」且為放熱反應（溫度上升）。",
        svg: (
          <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="pH酸鹼尺度圖">
            <rect width="560" height="155" rx="12" fill="#fff" />
            <defs>
              <linearGradient id="phGradSci8b2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="35%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="75%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <rect x="36" y="48" width="488" height="28" rx="8" fill="url(#phGradSci8b2)" />
            {[0, 2, 4, 7, 10, 12, 14].map((v) => {
              const x = 36 + (v / 14) * 488;
              return (
                <g key={v}>
                  <line x1={x} y1="76" x2={x} y2="86" stroke="#334155" strokeWidth="1.5" />
                  <text x={x} y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">pH {v}</text>
                </g>
              );
            })}
            <text x="90" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#dc2626">← 酸性越強（[H⁺]↑）</text>
            <text x="280" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#15803d">中性 (pH=7)</text>
            <text x="470" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6d28d9">鹼性越強（[OH⁻]↑）→</text>
            <text x="280" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">例：pH=2 的 [H⁺] 濃度是 pH=4 的 10² = 100 倍！</text>
          </svg>
        ),
      };

    case "sci-9a-1":
      return {
        title: "直線運動「v-t 圖斜率與面積」秒懂圖解",
        caption: "v-t 圖中，直線斜率＝加速度 a；線段與時間軸圍成的面積＝位移 Δx！",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="v-t圖斜率與位移面積圖解">
            <rect width="560" height="190" rx="12" fill="#ecfdf5" />
            <line x1="70" y1="25" x2="70" y2="155" stroke="#334155" strokeWidth="2.5" />
            <line x1="70" y1="155" x2="310" y2="155" stroke="#334155" strokeWidth="2.5" />
            <text x="52" y="34" fontSize="12" fontWeight="bold" fill="#0f172a">v (m/s)</text>
            <text x="295" y="174" fontSize="12" fontWeight="bold" fill="#0f172a">t (秒)</text>
            <polygon points="70,155 250,155 250,48" fill="#a7f3d0" opacity="0.8" />
            <line x1="70" y1="155" x2="250" y2="48" stroke="#059669" strokeWidth="3.5" />
            <text x="195" y="128" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#065f46">三角形面積 = 位移 Δx</text>
            <text x="148" y="88" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">斜率 = 加速度 a</text>
            <rect x="345" y="36" width="195" height="118" rx="10" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
            <text x="442" y="62" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#065f46">例：t=4s 時 v=12 m/s</text>
            <text x="442" y="90" textAnchor="middle" fontSize="11.5" fill="#334155">加速度 a = 12 ÷ 4 = 3 m/s²</text>
            <text x="442" y="116" textAnchor="middle" fontSize="11.5" fill="#334155">位移 = ½ × 4 × 12 = 24 m</text>
            <text x="442" y="140" textAnchor="middle" fontSize="10.5" fill="#059669">水平線代表等速度（a = 0）</text>
          </svg>
        ),
      };

    // NEW: 三大岩類循環與板塊邊界圖
    case "sci-9a-3":
      return {
        title: "三大岩類循環與三大板塊邊界對照圖",
        caption: "火成岩（冷卻結晶）、沉積岩（風化侵蝕搬運沉積，常含化石）、變質岩（高溫高壓變質）；台灣位於歐亞與菲律賓海板塊聚合邊界。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="三大岩類循環與板塊邊界圖">
            <rect width="560" height="190" rx="12" fill="#f8fafc" />
            {/* Left: Rock Cycle Triangle */}
            <rect x="18" y="16" width="256" height="158" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
            <text x="146" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">三大岩類循環</text>
            <rect x="96" y="48" width="100" height="32" rx="8" fill="#fecaca" stroke="#dc2626" strokeWidth="1.6" />
            <text x="146" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7f1d1d">火成岩（岩漿冷卻）</text>
            <rect x="30" y="122" width="104" height="32" rx="8" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="82" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">沉積岩（層理化石）</text>
            <rect x="158" y="122" width="104" height="32" rx="8" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="1.6" />
            <text x="210" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4c1d95">變質岩（高溫高壓）</text>
            <line x1="112" y1="82" x2="82" y2="120" stroke="#64748b" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="136" y1="138" x2="156" y2="138" stroke="#64748b" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="196" y1="120" x2="176" y2="82" stroke="#64748b" strokeWidth="1.8" strokeDasharray="3 2" />

            {/* Right: Plate Boundaries */}
            <rect x="288" y="16" width="254" height="158" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
            <text x="415" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">三大板塊邊界</text>
            <g transform="translate(302, 48)">
              <rect width="226" height="34" rx="7" fill="#fff" stroke="#059669" strokeWidth="1.4" />
              <text x="12" y="21" fontSize="10.5" fontWeight="800" fill="#047857">← 張裂 →</text>
              <text x="86" y="21" fontSize="10.5" fill="#334155">中洋脊・玄武岩・裂谷</text>
            </g>
            <g transform="translate(302, 90)">
              <rect width="226" height="34" rx="7" fill="#fff" stroke="#dc2626" strokeWidth="1.4" />
              <text x="12" y="21" fontSize="10.5" fontWeight="800" fill="#b91c1c">→ 聚合 ←</text>
              <text x="86" y="21" fontSize="10.5" fill="#334155">海溝・造山（台灣、喜馬拉雅）</text>
            </g>
            <g transform="translate(302, 132)">
              <rect width="226" height="34" rx="7" fill="#fff" stroke="#d97706" strokeWidth="1.4" />
              <text x="12" y="21" fontSize="10.5" fontWeight="800" fill="#b45309">⇅ 錯動</text>
              <text x="86" y="21" fontSize="10.5" fill="#334155">轉形斷層（聖安地列斯）</text>
            </g>
          </svg>
        ),
      };

    case "sci-9b-1":
      return {
        title: "串聯 vs. 並聯電路與歐姆定律 V = I × R",
        caption: "串聯「電流相同、電壓相加」、並聯「電壓相同、總電流＝各支路相加」；家用插座採並聯，插越多電器總電阻越小、總電流越大易過載。",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="串聯並聯電路與歐姆定律">
            <rect width="560" height="175" rx="12" fill="#f8fafc" />
            <rect x="18" y="20" width="175" height="135" rx="10" fill="#fff" stroke="#2563eb" strokeWidth="1.6" />
            <text x="105" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">串聯電路（單一路徑）</text>
            <text x="105" y="72" textAnchor="middle" fontSize="11" fill="#1e293b">I總 = I₁ = I₂</text>
            <text x="105" y="96" textAnchor="middle" fontSize="11" fill="#1e293b">V總 = V₁ + V₂</text>
            <text x="105" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">R總 = R₁ + R₂（變大）</text>

            <rect x="206" y="20" width="175" height="135" rx="10" fill="#fff" stroke="#059669" strokeWidth="1.6" />
            <text x="293" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">並聯電路（家用插座）</text>
            <text x="293" y="72" textAnchor="middle" fontSize="11" fill="#1e293b">V總 = V₁ = V₂</text>
            <text x="293" y="96" textAnchor="middle" fontSize="11" fill="#1e293b">I總 = I₁ + I₂</text>
            <text x="293" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">1/R總 = 1/R₁ + 1/R₂（變小）</text>

            <polygon points="472,28 408,144 536,144" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <line x1="440" y1="92" x2="504" y2="92" stroke="#d97706" strokeWidth="1.8" />
            <line x1="472" y1="92" x2="472" y2="144" stroke="#d97706" strokeWidth="1.8" />
            <text x="472" y="78" textAnchor="middle" fontSize="16" fontWeight="900" fill="#b45309">V</text>
            <text x="448" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309">I</text>
            <text x="496" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309">R</text>
          </svg>
        ),
      };

    case "sci-9b-3":
      return {
        title: "北半球「高氣壓 vs. 低氣壓」氣流與天氣對照圖",
        caption: "口訣「北半球高順外、低逆內」：高氣壓中心空氣下沉→晴朗乾燥；低氣壓中心空氣輻合上升→水氣凝結成雲致雨（颱風即強烈熱帶低壓）。",
        svg: (
          <svg viewBox="0 0 560 170" className="h-auto w-full" role="img" aria-label="北半球高低氣壓氣流圖">
            <rect width="560" height="170" rx="12" fill="#eff6ff" />
            <rect x="24" y="18" width="244" height="134" rx="10" fill="#fff" stroke="#ea580c" strokeWidth="1.8" />
            <circle cx="95" cy="85" r="32" fill="#ffedd5" stroke="#ea580c" strokeWidth="2" />
            <text x="95" y="92" textAnchor="middle" fontSize="22" fontWeight="900" fill="#c2410c">H</text>
            <text x="195" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#c2410c">高氣壓（反氣旋）</text>
            <text x="195" y="78" textAnchor="middle" fontSize="11" fill="#334155">• 順時針向外流出</text>
            <text x="195" y="100" textAnchor="middle" fontSize="11" fill="#334155">• 中心氣流下沉</text>
            <text x="195" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">☀️ 天氣晴朗穩定</text>

            <rect x="292" y="18" width="244" height="134" rx="10" fill="#fff" stroke="#2563eb" strokeWidth="1.8" />
            <circle cx="363" cy="85" r="32" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <text x="363" y="92" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1d4ed8">L</text>
            <text x="463" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">低氣壓（氣旋）</text>
            <text x="463" y="78" textAnchor="middle" fontSize="11" fill="#334155">• 逆時針向內流入</text>
            <text x="463" y="100" textAnchor="middle" fontSize="11" fill="#334155">• 中心氣流上升</text>
            <text x="463" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">🌧️ 容易成雲致雨</text>
          </svg>
        ),
      };

    default:
      return null;
  }
}
