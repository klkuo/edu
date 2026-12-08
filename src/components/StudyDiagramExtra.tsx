import React from "react";

interface DiagramSpec {
  title: string;
  caption: string;
  svg: React.ReactNode;
}

/**
 * 擴充版專屬視覺學習圖解（涵蓋歷史細分時間軸、地理氣候、數學幾何／統計、自然細胞／光學／酸鹼／電路／氣象）
 */
export function renderExtraDiagram(nodeId: string): DiagramSpec | null {
  switch (nodeId) {
    case "soc-7a-3":
      return {
        title: "史前台灣 → 大航海時代 → 清領前期 時間軸",
        caption: "考題最常考：荷蘭在南部（熱蘭遮城、糖鹿皮）、西班牙在北部（聖薩爾瓦多城）、清領前期「渡臺禁令」與「一府二鹿三艋舺」。",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="台灣早期歷史時間軸">
            <rect width="560" height="175" rx="12" fill="#fffbeb" />
            <line x1="36" y1="88" x2="524" y2="88" stroke="#d97706" strokeWidth="3" />
            {[
              { x: 70, yr: "史前時期", title: "十三行／卑南", sub: "鐵器與玉器貿易", col: "#b45309" },
              { x: 195, yr: "1624–1662", title: "荷西大航海", sub: "南荷北西・轉口貿易", col: "#dc2626" },
              { x: 330, yr: "1662–1683", title: "鄭氏時期", sub: "軍屯開墾・孔廟首建", col: "#0284c7" },
              { x: 465, yr: "1683–1858", title: "清領前期", sub: "渡臺禁令・水圳郊商", col: "#059669" },
            ].map((item) => (
              <g key={item.yr}>
                <circle cx={item.x} cy="88" r="8" fill={item.col} stroke="#fff" strokeWidth="2.5" />
                <rect x={item.x - 56} y="18" width="112" height="52" rx="8" fill="#fff" stroke={item.col} strokeWidth="1.5" />
                <text x={item.x} y="37" textAnchor="middle" fontSize="10" fontWeight="700" fill={item.col}>{item.yr}</text>
                <text x={item.x} y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">{item.title}</text>
                <text x={item.x} y="118" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">{item.sub}</text>
              </g>
            ))}
          </svg>
        ),
      };

    case "soc-8b-2":
      return {
        title: "南亞季風切換與東南亞／西亞地理特徵對照",
        caption: "印度夏季吹西南季風（濕熱多雨，喜馬拉雅山迎風坡乞拉朋吉降雨量極高）、冬季吹東北季風（乾燥涼爽）；西亞北非則為副熱帶高壓乾燥氣候與石油核心區。",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="南亞季風與西亞東南亞對照圖">
            <rect width="560" height="185" rx="12" fill="#f0fdf4" />
            <rect x="16" y="18" width="170" height="148" rx="10" fill="#fff" stroke="#059669" strokeWidth="1.5" />
            <text x="101" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">南亞（印度）季風</text>
            <path d="M40 120 L135 65" stroke="#2563eb" strokeWidth="3" markerEnd="url(#arrBlue)" />
            <text x="101" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">夏：西南季風（濕雨）</text>
            <path d="M135 125 L40 150" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="4 3" />
            <text x="101" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#c2410c">冬：東北季風（乾燥）</text>

            <rect x="198" y="18" width="166" height="148" rx="10" fill="#fff" stroke="#0891b2" strokeWidth="1.5" />
            <text x="281" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#155e75">東南亞（東協）</text>
            <text x="281" y="70" textAnchor="middle" fontSize="11" fill="#334155">• 熱帶雨林＆熱帶季風</text>
            <text x="281" y="94" textAnchor="middle" fontSize="11" fill="#334155">• 橡膠／油棕熱帶栽培業</text>
            <text x="281" y="118" textAnchor="middle" fontSize="11" fill="#334155">• 麻六甲海峽航運樞紐</text>
            <text x="281" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0e7490">• 勞力密集製造業轉移</text>

            <rect x="376" y="18" width="168" height="148" rx="10" fill="#fff" stroke="#d97706" strokeWidth="1.5" />
            <text x="460" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">西亞與北非</text>
            <text x="460" y="70" textAnchor="middle" fontSize="11" fill="#334155">• 副熱帶高壓→乾燥少雨</text>
            <text x="460" y="94" textAnchor="middle" fontSize="11" fill="#334155">• 坎兒井／綠洲灌溉農業</text>
            <text x="460" y="118" textAnchor="middle" fontSize="11" fill="#334155">• 波斯灣石油＆OPEC</text>
            <text x="460" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">• 伊斯蘭教文化核心</text>
          </svg>
        ),
      };

    case "soc-8b-3":
      return {
        title: "近代中國、二戰東亞與當代兩岸關鍵年表",
        caption: "掌握 1912 民國建立 → 1937 八年抗戰 → 1949 政府遷臺 → 1971 退出聯合國 → 1987 開放探親 的前後因果，歷史排序題穩拿分。",
        svg: (
          <svg viewBox="0 0 560 165" className="h-auto w-full" role="img" aria-label="近代東亞與兩岸年表">
            <rect width="560" height="165" rx="12" fill="#eff6ff" />
            <line x1="30" y1="86" x2="530" y2="86" stroke="#2563eb" strokeWidth="3" />
            {[
              { x: 64, y: "1912", t: "民國建立", s: "結束帝制" },
              { x: 170, y: "1937–45", t: "對日抗戰", s: "台灣光復" },
              { x: 280, y: "1949", t: "國共分治", s: "遷臺與戒嚴" },
              { x: 390, y: "1971–79", t: "外交轉折", s: "退聯與中美斷交" },
              { x: 496, y: "1987", t: "解嚴探親", s: "兩岸交流起步" },
            ].map((it) => (
              <g key={it.y}>
                <circle cx={it.x} cy="86" r="7" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
                <text x={it.x} y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e40af">{it.y}</text>
                <text x={it.x} y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{it.t}</text>
                <text x={it.x} y="116" textAnchor="middle" fontSize="10" fill="#475569">{it.s}</text>
              </g>
            ))}
          </svg>
        ),
      };

    case "soc-9a-2":
      return {
        title: "歐洲近代化四部曲（思想 → 航海 → 制度 → 生產）",
        caption: "文藝復興解放思想 → 地理大發現開啟全球貿易 → 啟蒙運動催生民主憲政（美獨／法革） → 工業革命改變生產力與帝國主義擴張。",
        svg: (
          <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="歐洲近代化四階段">
            <rect width="560" height="155" rx="12" fill="#faf5ff" />
            {[
              { x: 16, t: "1. 文藝復興", s: "14–16世紀 義大利", d: "人文主義・科學萌芽", c: "#7c3aed" },
              { x: 152, t: "2. 地理大發現", s: "15–16世紀 葡西", d: "哥倫布・大西洋貿易", c: "#2563eb" },
              { x: 288, t: "3. 啟蒙與革命", s: "18世紀 歐美", d: "三權分立・主權在民", c: "#059669" },
              { x: 424, t: "4. 工業革命", s: "18世紀末 英國", d: "蒸汽機・工廠都市化", c: "#d97706" },
            ].map((b, i) => (
              <g key={b.t}>
                <rect x={b.x} y="26" width="120" height="104" rx="10" fill="#fff" stroke={b.c} strokeWidth="1.8" />
                <text x={b.x + 60} y="50" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
                <text x={b.x + 60} y="74" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">{b.s}</text>
                <text x={b.x + 60} y="102" textAnchor="middle" fontSize="10" fill="#1e293b">{b.d}</text>
                {i < 3 && <text x={b.x + 128} y="82" fontSize="16" fontWeight="800" fill="#94a3b8">→</text>}
              </g>
            ))}
          </svg>
        ),
      };

    case "soc-9b-3":
      return {
        title: "二戰後「美蘇冷戰」兩大陣營對峙圖",
        caption: "冷戰（1947–1991）美蘇未直接全面開戰，但透過區域熱戰（韓戰、越戰）、軍備與太空競賽角力；1950 韓戰爆發促使美國派第七艦隊協防台灣海峽。",
        svg: (
          <svg viewBox="0 0 560 170" className="h-auto w-full" role="img" aria-label="冷戰兩大陣營對照圖">
            <rect width="560" height="170" rx="12" fill="#f8fafc" />
            <rect x="20" y="20" width="225" height="130" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
            <text x="132" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">🇺🇸 美國陣營（民主資本）</text>
            <text x="132" y="72" textAnchor="middle" fontSize="11" fill="#1e3a8a">• 馬歇爾計畫（經濟援助西歐）</text>
            <text x="132" y="96" textAnchor="middle" fontSize="11" fill="#1e3a8a">• 北大西洋公約組織（NATO）</text>
            <text x="132" y="120" textAnchor="middle" fontSize="11" fill="#1e3a8a">• 圍堵政策・中美共同防禦條約</text>

            <text x="280" y="88" textAnchor="middle" fontSize="15" fontWeight="900" fill="#dc2626">VS</text>
            <text x="280" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">1947–1991</text>

            <rect x="315" y="20" width="225" height="130" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" />
            <text x="427" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b91c1c">🚩 蘇聯陣營（共產計畫）</text>
            <text x="427" y="72" textAnchor="middle" fontSize="11" fill="#7f1d1d">• 經濟互助委員會（東歐集團）</text>
            <text x="427" y="96" textAnchor="middle" fontSize="11" fill="#7f1d1d">• 華沙公約組織（軍事同盟）</text>
            <text x="427" y="120" textAnchor="middle" fontSize="11" fill="#7f1d1d">• 1989 柏林圍牆倒塌 → 1991 解體</text>
          </svg>
        ),
      };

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
            {/* Inscribed & central angles */}
            <polygon points="155,27 104,139 206,139" fill="none" stroke="#7c3aed" strokeWidth="2" />
            <line x1="155" y1="95" x2="104" y2="139" stroke="#dc2626" strokeWidth="2" />
            <line x1="155" y1="95" x2="206" y2="139" stroke="#dc2626" strokeWidth="2" />
            <text x="155" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7c3aed">C (圓周角 θ)</text>
            <text x="155" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">2θ</text>
            <text x="94" y="150" fontSize="11" fontWeight="700" fill="#334155">A</text>
            <text x="210" y="150" fontSize="11" fontWeight="700" fill="#334155">B</text>

            {/* Tangent right side */}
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

    case "sci-7a-1":
      return {
        title: "植物細胞 vs. 動物細胞 構造差異速記圖",
        caption: "植物細胞特有「細胞壁、葉綠體（綠色細胞）、大型液胞」；注意「粒線體」是呼吸作用場所，動物與植物活細胞通通都有！",
        svg: (
          <svg viewBox="0 0 560 180" className="h-auto w-full" role="img" aria-label="動植物細胞構造比較圖">
            <rect width="560" height="180" rx="12" fill="#f0fdf4" />
            {/* Plant cell */}
            <rect x="30" y="24" width="230" height="132" rx="14" fill="#dcfce7" stroke="#15803d" strokeWidth="4" />
            <rect x="40" y="34" width="210" height="112" rx="8" fill="#fff" stroke="#22c55e" strokeWidth="1.5" />
            <ellipse cx="95" cy="90" rx="28" ry="22" fill="#bbf7d0" stroke="#16a34a" />
            <text x="95" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#14532d">大液胞</text>
            <circle cx="175" cy="70" r="18" fill="#fef08a" stroke="#ca8a04" />
            <text x="175" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#713f12">細胞核</text>
            <ellipse cx="185" cy="116" rx="20" ry="10" fill="#4ade80" stroke="#15803d" />
            <text x="185" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#052e16">葉綠體</text>
            <text x="145" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#166534">植物細胞（有細胞壁・葉綠體）</text>

            {/* Animal cell */}
            <ellipse cx="425" cy="90" rx="100" ry="62" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="415" cy="82" r="20" fill="#fef08a" stroke="#ca8a04" />
            <text x="415" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#713f12">細胞核</text>
            <ellipse cx="470" cy="108" rx="22" ry="10" fill="#fca5a5" stroke="#dc2626" />
            <text x="470" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7f1d1d">粒線體</text>
            <text x="425" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e40af">動物細胞（無細胞壁・動植物皆有粒線體）</text>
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
            {/* Object & ray */}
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

    case "sci-8b-2":
      return {
        title: "pH 值酸鹼尺度與 [H⁺] 10 倍變化圖",
        caption: "25°C 純水中 pH = 7 為中性；pH 每減少 1，[H⁺] 濃度變為 10 倍；酸鹼中和必產生「鹽＋水」且為放熱反應（溫度上升）。",
        svg: (
          <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="pH酸鹼尺度圖">
            <rect width="560" height="155" rx="12" fill="#fff" />
            <defs>
              <linearGradient id="phGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="35%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="75%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <rect x="36" y="48" width="488" height="28" rx="8" fill="url(#phGrad)" />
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
