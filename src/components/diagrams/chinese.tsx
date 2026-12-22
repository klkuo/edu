import React from "react";
import type { DiagramSpec } from "./types";

export function renderDiagram(nodeId: string): DiagramSpec | null {
  switch (nodeId) {
    // NEW: 基礎修辭矩陣
    case "chi-7a-2":
      return {
        title: "會考必考五大修辭（譬喻／轉化／誇飾／映襯／雙關）矩陣",
        caption: "先找「喻詞（如、像、是）」判譬喻；沒有喻詞但賦予人類動作情感的是「轉化（擬人）」；字面與真意雙重呼應則是「雙關」。",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="國文五大基礎修辭矩陣圖">
            <rect width="560" height="185" rx="12" fill="#fef2f2" />
            {[
              { x: 16, t: "譬喻", kw: "像・彷彿・是・成為", ex: "月亮像小船", c: "#dc2626" },
              { x: 124, t: "轉化", kw: "擬人・擬物・形象化", ex: "風兒拍打窗戶", c: "#d97706" },
              { x: 232, t: "誇飾", kw: "超乎常理的放大縮小", ex: "氣得火冒三丈", c: "#059669" },
              { x: 340, t: "映襯", kw: "相反詞彙並列對照", ex: "敗草裡的鮮花", c: "#2563eb" },
              { x: 448, t: "雙關", kw: "諧音或一詞雙義", ex: "晴／情・絲／思", c: "#7c3aed" },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="22" width="96" height="140" rx="10" fill="#ffffff" stroke={b.c} strokeWidth="1.8" />
                <rect x={b.x} y="22" width="96" height="32" rx="9" fill={b.c} />
                <text x={b.x + 48} y="43" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">{b.t}</text>
                <text x={b.x + 48} y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={b.c}>辨識線索</text>
                <text x={b.x + 48} y="93" textAnchor="middle" fontSize="9" fill="#334155">{b.kw}</text>
                <line x1={b.x + 12} y1="108" x2={b.x + 84} y2="108" stroke="#e2e8f0" />
                <text x={b.x + 48} y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">例句</text>
                <text x={b.x + 48} y="146" textAnchor="middle" fontSize="9.2" fill="#0f172a">{b.ex}</text>
              </g>
            ))}
          </svg>
        ),
      };

    // NEW: 文言虛詞判別圖
    case "chi-7b-1":
      return {
        title: "文言四大高頻虛詞（之／於／以／其）一字多義速判圖",
        caption: "遇到文言虛詞不要背死解釋，先看「前後詞性」：放在兩個名詞間多為「的（之）」，放在動詞後多為「代詞（他／它）」。",
        svg: (
          <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="文言虛詞之於以其判別圖">
            <rect width="560" height="190" rx="12" fill="#fffbeb" />
            {[
              { x: 18, y: 18, ch: "之", col: "#dc2626", lines: ["① 的：物之理（助詞）", "② 代詞：學而時習之", "③ 往／去：送孟浩然之廣陵"] },
              { x: 288, y: 18, ch: "於", col: "#2563eb", lines: ["① 在：生於憂患（地點處境）", "② 比：青出於藍（比較級）", "③ 被：受制於人（被動）"] },
              { x: 18, y: 102, ch: "以", col: "#059669", lines: ["① 用：以手撫膺（工具方法）", "② 因為：不以物喜（原因）", "③ 把：以叢草為林（處置）"] },
              { x: 288, y: 102, ch: "其", col: "#7c3aed", lines: ["① 他的／它的：其恕乎（代詞）", "② 難道：其真無馬邪（反問）", "③ 那個：其中往來種作（指示）"] },
            ].map((item) => (
              <g key={item.ch}>
                <rect x={item.x} y={item.y} width="254" height="72" rx="10" fill="#ffffff" stroke={item.col} strokeWidth="1.8" />
                <circle cx={item.x + 30} cy={item.y + 36} r="20" fill={item.col} />
                <text x={item.x + 30} y={item.y + 43} textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffff">{item.ch}</text>
                {item.lines.map((ln, idx) => (
                  <text key={idx} x={item.x + 62} y={item.y + 24 + idx * 18} fontSize="10.5" fontWeight="600" fill="#1e293b">{ln}</text>
                ))}
              </g>
            ))}
          </svg>
        ),
      };

    // NEW: 近體詩格律與對仗圖
    case "chi-8a-1":
      return {
        title: "近體詩（絕句 vs. 律詩）平仄、押韻與對仗格律圖",
        caption: "偶數句必押韻（一韻到底不換韻），第一句可押可不押；律詩固定 8 句，中間「頷聯（3-4）、頸聯（5-6）」必須嚴格對仗！",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="近體詩絕句律詩格律與對仗圖">
            <rect width="560" height="185" rx="12" fill="#f8fafc" />
            <rect x="20" y="18" width="235" height="148" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
            <text x="137" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">絕句（共 4 句）</text>
            <text x="137" y="68" textAnchor="middle" fontSize="11" fill="#334155">第 1 句：可押可不押</text>
            <text x="137" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">第 2 句：必押平聲韻 ●</text>
            <text x="137" y="112" textAnchor="middle" fontSize="11" fill="#334155">第 3 句：絕不押韻</text>
            <text x="137" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">第 4 句：必押平聲韻 ●</text>
            <text x="137" y="155" textAnchor="middle" fontSize="10" fill="#1e40af">※ 絕句不強制對仗</text>

            <rect x="275" y="18" width="265" height="148" rx="10" fill="#faf5ff" stroke="#7c3aed" strokeWidth="1.8" />
            <text x="407" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6d28d9">律詩（共 8 句・4 聯）</text>
            <text x="407" y="68" textAnchor="middle" fontSize="11" fill="#334155">首聯（1–2 句）：自由（第 2 句押韻）</text>
            <rect x="292" y="78" width="230" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="407" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5b21b6">頷聯（3–4 句）：必對仗 ✓</text>
            <rect x="292" y="106" width="230" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="407" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5b21b6">頸聯（5–6 句）：必對仗 ✓</text>
            <text x="407" y="148" textAnchor="middle" fontSize="11" fill="#334155">尾聯（7–8 句）：抒情收尾（仄起平收）</text>
          </svg>
        ),
      };

    // NEW: 論說文三要素架構圖
    case "chi-8a-3":
      return {
        title: "論說文三要素「論點・論據・論證」邏輯架構圖",
        caption: "「論點」是作者的核心主張；「論據」是用來撐住主張的事例、數據或名言；「論證」則是推論方式（舉例、正反對比、因果推論）。",
        svg: (
          <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="論說文三要素金字塔架構圖">
            <rect width="560" height="175" rx="12" fill="#f0fdf4" />
            {/* Roof: 論點 */}
            <rect x="170" y="18" width="220" height="44" rx="10" fill="#059669" />
            <text x="280" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">論點（Claim）</text>
            <text x="280" y="54" textAnchor="middle" fontSize="10" fill="#dcfce7">作者要證明什麼立場／主旨？</text>
            {/* Pillars */}
            <line x1="220" y1="62" x2="115" y2="92" stroke="#059669" strokeWidth="2.5" />
            <line x1="280" y1="62" x2="280" y2="92" stroke="#059669" strokeWidth="2.5" />
            <line x1="340" y1="62" x2="445" y2="92" stroke="#059669" strokeWidth="2.5" />
            {[
              { x: 24, t: "事例論據", d: "歷史典故・生活經驗\n具體可驗證的事件", c: "#2563eb" },
              { x: 198, t: "數據／權威論據", d: "統計圖表・名言佳句\n強化客觀說服力", c: "#d97706" },
              { x: 372, t: "論證方法", d: "正反對比・歸納演繹\n指出邏輯推演關係", c: "#7c3aed" },
            ].map((p) => (
              <g key={p.t}>
                <rect x={p.x} y="92" width="164" height="64" rx="9" fill="#ffffff" stroke={p.c} strokeWidth="1.8" />
                <text x={p.x + 82} y="114" textAnchor="middle" fontSize="12" fontWeight="800" fill={p.c}>{p.t}</text>
                {p.d.split("\n").map((ln, idx) => (
                  <text key={idx} x={p.x + 82} y={132 + idx * 14} textAnchor="middle" fontSize="9.8" fill="#334155">{ln}</text>
                ))}
              </g>
            ))}
          </svg>
        ),
      };

    case "chi-9a-1":
      return {
        title: "108 課綱國文「素養閱讀＋文言拆解」流程圖",
        caption: "不憑感覺猜答案！先鎖題幹關鍵詞 → 回文圈轉折詞與證據句 → 剔除「無中生有、以偏概全」陷阱。",
        svg: (
          <svg viewBox="0 0 560 165" className="h-auto w-full" role="img" aria-label="國文素養閱讀解題三步驟流程圖">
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

    // NEW: 書信稱謂與題辭應用文速查圖
    case "chi-9a-3":
      return {
        title: "書信稱謂「敬辭 vs. 謙辭」與場合題辭速查圖",
        caption: "信封中路寫「收信人」稱謂但要改用給郵差看的「敬詞（台啟／道啟）」，切忌寫「敬啟」；提稱語依輩分選（尊鑒／道鑒／惠鑒）。",
        svg: (
          <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="書信稱謂提稱語與常用題辭速查圖">
            <rect width="560" height="185" rx="12" fill="#fff7ed" />
            <rect x="20" y="18" width="256" height="148" rx="10" fill="#ffffff" stroke="#ea580c" strokeWidth="1.8" />
            <text x="148" y="42" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#c2410c">書信對象・提稱語・啟封詞</text>
            <g fontSize="10.5" fill="#1e293b">
              <text x="34" y="68" fontWeight="700" fill="#9a3412">長輩／父母：</text>
              <text x="114" y="68">膝下・尊前｜敬稟・安啟</text>
              <text x="34" y="94" fontWeight="700" fill="#9a3412">師長：</text>
              <text x="114" y="94">道鑒・函丈｜道啟・鈞啟</text>
              <text x="34" y="120" fontWeight="700" fill="#9a3412">平輩／朋友：</text>
              <text x="114" y="120">惠鑒・大鑒｜台啟・大啟</text>
              <text x="34" y="148" fontWeight="700" fill="#dc2626">⚠ 禁用：不可對人寫「敬啟」（叫對方恭敬開信）</text>
            </g>

            <rect x="292" y="18" width="248" height="148" rx="10" fill="#ffffff" stroke="#0891b2" strokeWidth="1.8" />
            <text x="416" y="42" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0e7490">常考題辭場合配對</text>
            <g fontSize="10.5" fill="#1e293b">
              <text x="308" y="68" fontWeight="700" fill="#155e75">結婚：</text>
              <text x="364" y="68">天作之合・珠聯璧合</text>
              <text x="308" y="94" fontWeight="700" fill="#155e75">祝壽：</text>
              <text x="364" y="94">松柏長青・福如東海</text>
              <text x="308" y="120" fontWeight="700" fill="#155e75">醫院：</text>
              <text x="364" y="120">杏林春暖・華陀再世</text>
              <text x="308" y="146" fontWeight="700" fill="#155e75">教育：</text>
              <text x="364" y="146">杏壇之光・春風化雨</text>
            </g>
          </svg>
        ),
      };

    default:
      return null;
  }
}
