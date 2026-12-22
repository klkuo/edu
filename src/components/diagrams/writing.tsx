import React from "react";
import type { DiagramSpec } from "./types";

export function renderDiagram(nodeId: string): DiagramSpec | null {
  switch (nodeId) {
    // NEW: 告知 -> 五感展示句型升級對照圖
    case "wri-7a-2":
      return {
        title: "寫作「告知（Tell）→ 五感展示（Show）」升級對照圖",
        caption: "少寫「我很緊張／她很開心」等抽象形容詞，改用「心跳、手汗、聲音、光影、氣味」讓閱卷老師自己看見情緒！",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="告知與五感展示描寫法升級對照圖">
            <rect width="560" height="185" rx="12" fill="#fdf2f8" />
            {[
              { y: 20, bad: "我很緊張。", good: "掌心的汗悄悄沾濕了考卷邊角，耳裡只剩下時鐘一秒一秒敲擊的滴答聲。" },
              { y: 74, bad: "奶奶的手很粗糙。", good: "那雙像乾裂樹皮般布滿繭的手掌，輕輕摩挲著我的手背，卻暖得像冬日的陽光。" },
              { y: 128, bad: "街上非常熱鬧。", good: "炸雞排的蒜香混著攤販的吆喝聲在巷口翻湧，燈泡串把人們笑彎的眼角照得通亮。" },
            ].map((row, idx) => (
              <g key={idx}>
                <rect x="20" y={row.y} width="142" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
                <text x="91" y={row.y + 15} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b91c1c">普通告知</text>
                <text x="91" y={row.y + 31} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">{row.bad}</text>
                <text x="176" y={row.y + 25} textAnchor="middle" fontSize="15" fontWeight="900" fill="#db2777">➔</text>
                <rect x="192" y={row.y} width="348" height="40" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
                <text x="206" y={row.y + 15} fontSize="9.5" fontWeight="700" fill="#047857">五感展示升級（視覺／聽覺／觸覺／嗅覺）</text>
                <text x="206" y={row.y + 31} fontSize="10.2" fontWeight="600" fill="#0f172a">{row.good}</text>
              </g>
            ))}
          </svg>
        ),
      };

    case "wri-8a-1":
      return {
        title: "會考作文「正反論證＋四段黃金結構」圖解",
        caption: "議論文／夾敘夾議可採「起：提出立場 → 承：正面例證 → 轉：回應反例與轉折 → 合：昇華結尾」，邏輯清晰穩拿 5～6 級分。",
        svg: (
          <svg viewBox="0 0 560 170" className="h-auto w-full" role="img" aria-label="會考作文四段黃金結構圖">
            <rect width="560" height="170" rx="12" fill="#fdf2f8" />
            {[
              { x: 18, n: "第一段（起）", t: "破題立論", d: "場景／設問切入\n點明立場 約 80 字", c: "#db2777" },
              { x: 152, n: "第二段（承）", t: "正面事例", d: "單一核心故事\n細節展開 約 180 字", c: "#9333ea" },
              { x: 286, n: "第三段（轉）", t: "反例思辨", d: "轉折衝突與對照\n五感放大 約 180 字", c: "#2563eb" },
              { x: 420, n: "第四段（合）", t: "反思昇華", d: "首尾呼應＋體悟\n總結價值 約 110 字", c: "#059669" },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y="30" width="120" height="108" rx="10" fill="#ffffff" stroke={b.c} strokeWidth="2" />
                <text x={b.x + 60} y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={b.c}>{b.n}</text>
                <text x={b.x + 60} y="76" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">{b.t}</text>
                {b.d.split("\n").map((line, li) => (
                  <text key={li} x={b.x + 60} y={98 + li * 16} textAnchor="middle" fontSize="10.2" fill="#475569">{line}</text>
                ))}
              </g>
            ))}
          </svg>
        ),
      };

    case "wri-9a-1":
      return {
        title: "圖表數據解讀與「四段黃金結構」突破圖",
        caption: "遇到統計圖表或無命題作文：第一段摘錄數據現象並自訂觀點 → 第二段剖析成因／舉例 → 第三段換位反思 → 第四段提出行動與體悟。",
        svg: (
          <svg viewBox="0 0 560 170" className="h-auto w-full" role="img" aria-label="圖表寫作與四段黃金結構圖">
            <rect width="560" height="170" rx="12" fill="#fdf2f8" />
            {[
              { x: 18, n: "第一段", t: "觀察數據", d: "點出圖表趨勢\n提出專屬觀點", c: "#db2777" },
              { x: 152, n: "第二段", t: "經驗例證", d: "結合生活觀察\n具象化問題", c: "#9333ea" },
              { x: 286, n: "第三段", t: "多維思辨", d: "比較不同角度\n回應反方觀點", c: "#2563eb" },
              { x: 420, n: "第四段", t: "昇華收束", d: "提出行動解方\n呼應首段核心", c: "#059669" },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y="30" width="120" height="108" rx="10" fill="#ffffff" stroke={b.c} strokeWidth="2" />
                <text x={b.x + 60} y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={b.c}>{b.n}</text>
                <text x={b.x + 60} y="76" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">{b.t}</text>
                {b.d.split("\n").map((line, li) => (
                  <text key={li} x={b.x + 60} y={98 + li * 16} textAnchor="middle" fontSize="10.5" fill="#475569">{line}</text>
                ))}
                {i < 3 && <text x={b.x + 127} y="88" textAnchor="middle" fontSize="14" fontWeight="800" fill="#94a3b8">➔</text>}
              </g>
            ))}
          </svg>
        ),
      };

    // NEW: 會考作文 1～6 級分規準階梯圖
    case "wri-9a-2":
      return {
        title: "心測中心會考寫作測驗「1～6 級分」階梯圖",
        caption: "4 級分重點是「結構完整、不離題」；從 4 跳到 5 的關鍵是「具體細節與轉折」；從 5 跳到 6 的關鍵是「獨特觀點與修辭感染力」！",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="會考作文一至六級分規準階梯圖">
            <rect width="560" height="190" rx="12" fill="#f8fafc" />
            {[
              { x: 18, h: 42, lv: "1級", d: "離題/極短", bg: "#e2e8f0", bd: "#94a3b8" },
              { x: 106, h: 60, lv: "2級", d: "片段雜亂", bg: "#fee2e2", bd: "#f87171" },
              { x: 194, h: 78, lv: "3級", d: "文意不順", bg: "#ffedd5", bd: "#fb923c" },
              { x: 282, h: 98, lv: "4級", d: "切題完整", bg: "#fef08a", bd: "#eab308" },
              { x: 370, h: 120, lv: "5級", d: "細節生動", bg: "#bbf7d0", bd: "#22c55e" },
              { x: 458, h: 142, lv: "6級", d: "洞見精鍊", bg: "#bfdbfe", bd: "#2563eb" },
            ].map((s) => (
              <g key={s.lv}>
                <rect x={s.x} y={168 - s.h} width="78" height={s.h} rx="8" fill={s.bg} stroke={s.bd} strokeWidth="2" />
                <text x={s.x + 39} y={168 - s.h + 22} textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">{s.lv}</text>
                <text x={s.x + 39} y={168 - s.h + 38} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#334155">{s.d}</text>
              </g>
            ))}
            <text x="165" y="42" fontSize="11.5" fontWeight="800" fill="#2563eb">↑ 穩上 5→6 關鍵：首尾呼應＋個人真誠洞見</text>
          </svg>
        ),
      };

    // NEW: 考場 50 分鐘配速條
    case "wri-9b-1":
      return {
        title: "會考寫作測驗「50 分鐘考場配速條」防呆圖",
        caption: "千萬不要邊想邊寫！先花 7 分鐘列四段大綱，才能確保寫作流暢不偏題，最後留 5 分鐘專抓錯別字與標點符號。",
        svg: (
          <svg viewBox="0 0 560 165" className="h-auto w-full" role="img" aria-label="寫作測驗五十分鐘考場配速時間條">
            <rect width="560" height="165" rx="12" fill="#fdf2f8" />
            <text x="280" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill="#831843">寫作測驗 50 分鐘黃金分配（建議目標 500～650 字）</text>
            {/* Segmented bar total width = 500px (10px per min), x starts at 30 */}
            <rect x="30" y="54" width="70" height="44" rx="6" fill="#db2777" />
            <text x="65" y="75" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">7 分鐘</text>
            <text x="65" y="90" textAnchor="middle" fontSize="9.5" fill="#fce7f3">審題大綱</text>

            <rect x="102" y="54" width="376" height="44" rx="6" fill="#2563eb" />
            <text x="290" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">38 分鐘｜動筆寫作（約 15 字／分）</text>
            <text x="290" y="90" textAnchor="middle" fontSize="9.8" fill="#dbeafe">起 6分・承 12分・轉 12分・合 8分</text>

            <rect x="480" y="54" width="50" height="44" rx="6" fill="#059669" />
            <text x="505" y="75" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">5 分鐘</text>
            <text x="505" y="90" textAnchor="middle" fontSize="9.5" fill="#d1fae5">檢查</text>

            <text x="65" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#9d174d">圈題眼・防離題</text>
            <text x="290" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e40af">段落均衡・留白清楚・字跡工整</text>
            <text x="505" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">錯字標點</text>
          </svg>
        ),
      };

    default:
      return null;
  }
}
