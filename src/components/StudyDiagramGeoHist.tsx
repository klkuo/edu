"use client";

import React from "react";

export function renderSocialDiagram(nodeId: string): { title: string; caption: string; svg: React.ReactNode } | null {
  switch (nodeId) {
    // 台灣地理：冬季東北季風地形雨剖面圖
    case "soc-7a-1":
      return {
        title: "台灣冬季東北季風「地形雨」剖面圖解",
        caption: "水氣遇迎風坡（基隆、宜蘭）抬升凝結降雨；越過中央山脈下沉增溫，使西南部（高雄、屏東）冬季晴朗乾燥。",
        svg: (
          <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="台灣東北季風迎風面與背風面地形雨剖面圖">
            <rect width="560" height="220" rx="12" fill="#f0f9ff" />
            {/* Ocean */}
            <rect x="0" y="175" width="560" height="45" fill="#bae6fd" />
            {/* Mountain cross section */}
            <polygon points="150,175 280,55 410,175" fill="#86efac" stroke="#15803d" strokeWidth="2" />
            <text x="280" y="135" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#14532d">雪山／中央山脈</text>
            {/* Wind arrows */}
            <path d="M 30 130 Q 110 130 185 85" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="6 3" />
            <polygon points="188,83 176,84 182,94" fill="#0284c7" />
            <text x="80" y="112" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0369a1">東北季風（濕冷）</text>
            {/* Clouds & Rain */}
            <ellipse cx="195" cy="52" rx="36" ry="16" fill="#94a3b8" />
            <ellipse cx="225" cy="56" rx="28" ry="14" fill="#64748b" />
            <g stroke="#2563eb" strokeWidth="2">
              <line x1="175" y1="72" x2="170" y2="92" />
              <line x1="195" y1="72" x2="190" y2="92" />
              <line x1="215" y1="74" x2="210" y2="94" />
            </g>
            <text x="195" y="28" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1d4ed8">迎風面抬升降雨</text>
            {/* Leeward dry arrow */}
            <path d="M 305 70 Q 385 110 470 135" fill="none" stroke="#ea580c" strokeWidth="3" strokeDasharray="6 3" />
            <polygon points="475,137 465,129 462,140" fill="#ea580c" />
            <circle cx="485" cy="52" r="20" fill="#fde047" stroke="#eab308" strokeWidth="2" />
            <text x="455" y="96" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#c2410c">背風面下沉乾燥</text>
            {/* Labels */}
            <rect x="35" y="182" width="120" height="26" rx="6" fill="#1d4ed8" />
            <text x="95" y="199" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#ffffff">基隆・宜蘭（冬雨）</text>
            <rect x="395" y="182" width="135" height="26" rx="6" fill="#ea580c" />
            <text x="462" y="199" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#ffffff">高雄・屏東（冬乾晴）</text>
          </svg>
        ),
      };

    // 台灣史：400 年歷史時間軸
    case "soc-7b-1":
      return {
        title: "台灣 400 年歷史關鍵時間軸圖解",
        caption: "抓住「外貿北移（茶／樟腦）」、「日治三時期」與「1987 解嚴民主化」三大轉折點。",
        svg: (
          <svg viewBox="0 0 560 200" className="w-full h-auto" role="img" aria-label="台灣400年歷史時間軸">
            <rect width="560" height="200" rx="12" fill="#fffbeb" />
            <line x1="32" y1="95" x2="528" y2="95" stroke="#b45309" strokeWidth="4" />
            {[
              { x: 55, yr: "1624", name: "荷西時期", note: "大航海轉口\n鹿皮・蔗糖", top: true, color: "#0284c7" },
              { x: 155, yr: "1662", name: "鄭氏時期", note: "軍屯拓墾\n反清復明", top: false, color: "#059669" },
              { x: 265, yr: "1683", name: "清領時期", note: "開港通商\n茶樟腦北移", top: true, color: "#d97706" },
              { x: 380, yr: "1895", name: "日治時期", note: "無方針→內地\n→皇民化", top: false, color: "#dc2626" },
              { x: 495, yr: "1945~", name: "戰後台灣", note: "經濟奇蹟\n1987 解嚴", top: true, color: "#7c3aed" },
            ].map((item, i) => (
              <g key={i}>
                <circle cx={item.x} cy="95" r="8" fill={item.color} stroke="#fff" strokeWidth="2.5" />
                <text x={item.x} y={item.top ? 78 : 122} textAnchor="middle" fontSize="11" fontWeight="bold" fill={item.color}>
                  {item.yr}
                </text>
                <rect
                  x={item.x - 46}
                  y={item.top ? 16 : 130}
                  width="92"
                  height="50"
                  rx="8"
                  fill="#ffffff"
                  stroke={item.color}
                  strokeWidth="1.5"
                />
                <text x={item.x} y={item.top ? 33 : 147} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">
                  {item.name}
                </text>
                {item.note.split("\n").map((line, li) => (
                  <text key={li} x={item.x} y={(item.top ? 47 : 161) + li * 13} textAnchor="middle" fontSize="10" fill="#475569">
                    {line}
                  </text>
                ))}
              </g>
            ))}
          </svg>
        ),
      };

    // 台灣人口金字塔對照
    case "soc-7b-2":
      return {
        title: "三種人口金字塔圖形秒判圖解",
        caption: "看底部寬窄判「出生率（少子化）」，看頂部寬窄判「高齡化程度」；台灣正邁向彈頭／倒金字塔型。",
        svg: (
          <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="三種人口金字塔對照圖">
            <rect width="560" height="190" rx="12" fill="#f8fafc" />
            {/* 1. 低金字塔 */}
            <polygon points="95,35 45,140 145,140" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" />
            <text x="95" y="162" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1e3a8a">金字塔型（成長）</text>
            <text x="95" y="178" textAnchor="middle" fontSize="10" fill="#475569">高出生・開發中國家</text>
            {/* 2. 彈頭型 */}
            <path d="M 280 35 Q 325 65 320 140 L 240 140 Q 235 65 280 35 Z" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" />
            <text x="280" y="162" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#14532d">彈頭型（穩定）</text>
            <text x="280" y="178" textAnchor="middle" fontSize="10" fill="#475569">壯年多・出生率下降</text>
            {/* 3. 倒金字塔 */}
            <polygon points="420,40 510,40 485,140 445,140" fill="#fecdd3" stroke="#e11d48" strokeWidth="2" />
            <text x="465" y="162" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#881337">倒金字塔（衰退）</text>
            <text x="465" y="178" textAnchor="middle" fontSize="10" fill="#475569">少子高齡（台日趨勢）</text>
          </svg>
        ),
      };

    // 東亞中國史：晚清改革四層次階梯圖
    case "soc-8a-1":
      return {
        title: "晚清救亡改革「由淺入深四階梯」圖解",
        caption: "每遇重大戰敗就往更深一層改革：甲午戰敗前學器物，戰敗後改制度，最後走向革命與思想革新。",
        svg: (
          <svg viewBox="0 0 560 200" className="w-full h-auto" role="img" aria-label="晚清改革四階段階梯圖">
            <rect width="560" height="200" rx="12" fill="#fff7ed" />
            {[
              { x: 25, y: 125, w: 120, h: 55, title: "1. 器物層次", sub: "自強運動", note: "船堅砲利・英法聯軍後", bg: "#fed7aa", bd: "#ea580c" },
              { x: 155, y: 95, w: 120, h: 85, title: "2. 制度層次", sub: "戊戌變法", note: "君主立憲・甲午戰敗後", bg: "#fde68a", bd: "#d97706" },
              { x: 285, y: 65, w: 120, h: 115, title: "3. 政體層次", sub: "辛亥革命", note: "推翻帝制・建立民國", bg: "#bfdbfe", bd: "#2563eb" },
              { x: 415, y: 30, w: 120, h: 150, title: "4. 思想層次", sub: "新文化運動", note: "民主科學・白話文", bg: "#ddd6fe", bd: "#7c3aed" },
            ].map((s, i) => (
              <g key={i}>
                <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="8" fill={s.bg} stroke={s.bd} strokeWidth="2" />
                <text x={s.x + 60} y={s.y + 20} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">{s.title}</text>
                <text x={s.x + 60} y={s.y + 36} textAnchor="middle" fontSize="12" fontWeight="bold" fill={s.bd}>{s.sub}</text>
                <text x={s.x + 60} y={s.y + 51} textAnchor="middle" fontSize="9.5" fill="#334155">{s.note}</text>
              </g>
            ))}
          </svg>
        ),
      };

    // 中國地理：三級階梯剖面圖
    case "soc-8a-2":
      return {
        title: "中國「西高東低」三級階梯地形剖面圖",
        caption: "地形由西向東階梯狀下降，造就長江、黃河向東奔流入海，也使東部季風水氣能深入內陸。",
        svg: (
          <svg viewBox="0 0 560 200" className="w-full h-auto" role="img" aria-label="中國三級階梯地形剖面圖">
            <rect width="560" height="200" rx="12" fill="#f0fdf4" />
            <polygon points="20,175 20,45 170,45 195,95 340,95 365,145 490,145 490,175" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="2" />
            <rect x="490" y="145" width="55" height="30" fill="#7dd3fc" />
            <text x="95" y="36" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#365314">第一級階梯（&gt;4000m）</text>
            <text x="95" y="105" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1e293b">青藏高原</text>
            <text x="268" y="84" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#365314">第二級階梯（1000~2000m）</text>
            <text x="268" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">黃土／雲貴高原・四川盆地</text>
            <text x="425" y="133" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#365314">第三級（&lt;500m）</text>
            <text x="425" y="164" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">東北／華北／長江平原</text>
            <text x="518" y="164" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">太平洋</text>
            {/* River direction */}
            <path d="M 130 62 L 470 132" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 3" />
            <text x="330" y="55" fontSize="11" fontWeight="bold" fill="#0284c7">大河由西向東流 ➔ 階梯交界水力豐富</text>
          </svg>
        ),
      };

    // 公民：民刑事行政三大法律責任比較圖
    case "soc-8b-1":
      return {
        title: "三大法律責任（民事／刑事／行政）速判圖解",
        caption: "看到「賠償」選民事、看到「罰金／徒刑」選刑事、看到「罰鍰／吊照」選行政！",
        svg: (
          <svg viewBox="0 0 560 185" className="w-full h-auto" role="img" aria-label="民事刑事行政三大法律責任比較圖">
            <rect width="560" height="185" rx="12" fill="#f8fafc" />
            {[
              { x: 20, title: "民事責任", kw: "損害賠償・回復原狀", ex: "違約、車禍賠醫藥費", path: "可和解／調解／民事訴訟", bg: "#dbeafe", bd: "#2563eb" },
              { x: 195, title: "刑事責任", kw: "徒刑・拘役・罰金", ex: "竊盜、詐欺、酒駕公共危險", path: "檢察官偵查→法院判刑（留案底）", bg: "#fee2e2", bd: "#dc2626" },
              { x: 370, title: "行政責任", kw: "罰鍰・沒入・吊銷駕照", ex: "闖紅燈、違規停車、未戴安全帽", path: "不服救濟：訴願 ➔ 行政訴訟", bg: "#fef3c7", bd: "#d97706" },
            ].map((c, i) => (
              <g key={i}>
                <rect x={c.x} y="18" width="170" height="148" rx="10" fill={c.bg} stroke={c.bd} strokeWidth="2" />
                <text x={c.x + 85} y="44" textAnchor="middle" fontSize="14" fontWeight="bold" fill={c.bd}>{c.title}</text>
                <rect x={c.x + 12} y="56" width="146" height="28" rx="6" fill="#ffffff" />
                <text x={c.x + 85} y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">{c.kw}</text>
                <text x={c.x + 85} y="106" textAnchor="middle" fontSize="10.5" fill="#334155">例：{c.ex}</text>
                <text x={c.x + 85} y="140" textAnchor="middle" fontSize="10" fontWeight="bold" fill={c.bd}>{c.path}</text>
              </g>
            ))}
          </svg>
        ),
      };

    // 世界史與世界地理：歐洲近代化推進圖
    case "soc-9a-1":
      return {
        title: "歐洲近代化「五大浪潮」因果圖解",
        caption: "人文覺醒帶動遠洋探索，科學理性推翻專制，工業革命則催生工廠制度與新帝國主義。",
        svg: (
          <svg viewBox="0 0 560 175" className="w-full h-auto" role="img" aria-label="歐洲近代化五大浪潮因果圖">
            <rect width="560" height="175" rx="12" fill="#eef2ff" />
            {[
              { x: 18, t: "文藝復興", s: "14~16世紀\n人文主義", c: "#db2777" },
              { x: 126, t: "地理大發現", s: "15~16世紀\n海權物種交換", c: "#2563eb" },
              { x: 234, t: "啟蒙運動", s: "17~18世紀\n天賦人權分權", c: "#059669" },
              { x: 342, t: "工業革命", s: "18世紀英國\n蒸氣機工廠制", c: "#d97706" },
              { x: 450, t: "新帝國主義", s: "19世紀末\n爭奪原料市場", c: "#7c3aed" },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y="42" width="94" height="86" rx="10" fill="#ffffff" stroke={b.c} strokeWidth="2" />
                <text x={b.x + 47} y="68" textAnchor="middle" fontSize="12" fontWeight="bold" fill={b.c}>{b.t}</text>
                {b.s.split("\n").map((line, li) => (
                  <text key={li} x={b.x + 47} y={90 + li * 16} textAnchor="middle" fontSize="10" fill="#334155">{line}</text>
                ))}
                {i < 4 && <text x={b.x + 101} y="90" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#64748b">➔</text>}
              </g>
            ))}
          </svg>
        ),
      };

    // 公民經濟：市場供需均衡圖
    case "soc-9b-1":
      return {
        title: "市場「供給與需求曲線」均衡點圖解",
        caption: "需求線（D）向右下方傾斜（價低買多）；供給線（S）向右上方傾斜（價高賣多），交點 E 即市場均衡價格與數量。",
        svg: (
          <svg viewBox="0 0 560 205" className="w-full h-auto" role="img" aria-label="供給與需求曲線均衡圖">
            <rect width="560" height="205" rx="12" fill="#f8fafc" />
            {/* Axes */}
            <line x1="80" y1="25" x2="80" y2="168" stroke="#334155" strokeWidth="2.5" />
            <line x1="80" y1="168" x2="310" y2="168" stroke="#334155" strokeWidth="2.5" />
            <text x="64" y="34" fontSize="12" fontWeight="bold" fill="#0f172a">P (價)</text>
            <text x="295" y="186" fontSize="12" fontWeight="bold" fill="#0f172a">Q (量)</text>
            {/* Demand & Supply */}
            <line x1="110" y1="45" x2="275" y2="152" stroke="#2563eb" strokeWidth="3" />
            <text x="282" y="156" fontSize="12" fontWeight="bold" fill="#2563eb">D 需求</text>
            <line x1="110" y1="152" x2="275" y2="45" stroke="#dc2626" strokeWidth="3" />
            <text x="282" y="48" fontSize="12" fontWeight="bold" fill="#dc2626">S 供給</text>
            {/* Equilibrium */}
            <circle cx="192" cy="98" r="6" fill="#059669" />
            <line x1="80" y1="98" x2="192" y2="98" stroke="#059669" strokeDasharray="4 3" />
            <line x1="192" y1="98" x2="192" y2="168" stroke="#059669" strokeDasharray="4 3" />
            <text x="204" y="96" fontSize="11" fontWeight="bold" fill="#059669">均衡點 E</text>
            {/* Right side summary box */}
            <rect x="345" y="30" width="195" height="140" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="442" y="54" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0f172a">匯率升貶速記</text>
            <text x="360" y="80" fontSize="11" fontWeight="bold" fill="#059669">● 台幣升值（32 ➔ 30）</text>
            <text x="372" y="97" fontSize="10.5" fill="#475569">有利進口・出國旅遊變便宜</text>
            <text x="360" y="126" fontSize="11" fontWeight="bold" fill="#dc2626">● 台幣貶值（30 ➔ 32）</text>
            <text x="372" y="143" fontSize="10.5" fill="#475569">有利台灣出口商換更多台幣</text>
          </svg>
        ),
      };

    default:
      return null;
  }
}
