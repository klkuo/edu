import type { KnowledgeNode, WritingSubmission } from "@/types/edu";

interface GeminiContent {
  role: "user" | "model";
  parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }>;
}

function describeGeminiError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes("400") || err.message.includes("401") || err.message.includes("403")) {
      return "Gemini API Key 無效或權限不足，已自動切換為內建引導模式。請至右上角「設定」檢查金鑰。";
    }
    if (err.message.includes("429")) {
      return "Gemini API 呼叫頻率或免費額度已達上限，已暫時切換為內建引導模式，請稍後再試。";
    }
    return `Gemini 連線異常（${err.message}），已暫時切換為內建引導模式。`;
  }
  return "Gemini API 暫時無法連線，已自動切換為內建引導模式。";
}

async function callGemini(
  apiKey: string,
  contentsOrPrompt: string | GeminiContent[],
  options?: { imageDataUrl?: string; systemInstruction?: string; temperature?: number }
): Promise<string> {
  let contents: GeminiContent[];
  if (typeof contentsOrPrompt === "string") {
    const parts: GeminiContent["parts"] = [{ text: contentsOrPrompt }];
    if (options?.imageDataUrl && options.imageDataUrl.includes(",")) {
      const [meta, base64] = options.imageDataUrl.split(",");
      const mimeMatch = meta.match(/data:(.*?);base64/);
      parts.push({
        inline_data: {
          mime_type: mimeMatch?.[1] || "image/jpeg",
          data: base64,
        },
      });
    }
    contents = [{ role: "user", parts }];
  } else {
    contents = contentsOrPrompt;
  }

  const payload: Record<string, unknown> = {
    contents,
    generationConfig: { temperature: options?.temperature ?? 0.5 },
  };
  if (options?.systemInstruction) {
    payload.systemInstruction = { parts: [{ text: options.systemInstruction }] };
  }

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(payload),
    }
  );

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "（AI 未回傳內容，請再試一次）";
}

export async function askSocraticTutor(
  node: KnowledgeNode,
  userQuestion: string,
  apiKey?: string,
  history: Array<{ role: "user" | "ai"; text: string }> = []
): Promise<{ text: string; fallbackWarning?: string }> {
  let fallbackWarning: string | undefined;

  if (apiKey?.trim()) {
    try {
      const systemInstruction = `你是台灣國中教育會考（108課綱）的蘇格拉底式 AI 家教。
目前學生正在學習【${node.semester}｜${node.unitTitle}｜${node.title}】。
核心重點：${node.keyPoints.join("；")}
常見迷思：${node.misconceptions.join("；")}

請遵守：
1. 用繁體中文（台灣國中教材用語）回答，可適度使用 $...$ inline LaTeX 寫數學公式。
2. 延續先前對話脈絡回應，不要直接長篇灌輸答案；先肯定學生的想法，點出關鍵觀念或盲點，再用 1 個引導式反問讓學生自己想出下一步。
3. 字數控制在 180 字以內，清晰易讀。`;

      const recentTurns: GeminiContent[] = history
        .slice(-10)
        .filter((m) => m.text.trim().length > 0)
        .map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        }));
      recentTurns.push({ role: "user", parts: [{ text: userQuestion }] });

      // Ensure conversation starts with a user turn (Gemini API requirement)
      while (recentTurns.length > 1 && recentTurns[0].role !== "user") {
        recentTurns.shift();
      }

      const text = await callGemini(apiKey.trim(), recentTurns, { systemInstruction });
      return { text };
    } catch (err) {
      fallbackWarning = describeGeminiError(err);
    }
  }

  // 內建智慧蘇格拉底引導模式（免 API Key 即可立即體驗）
  const q = userQuestion.trim();
  const matchedPoint =
    node.keyPoints.find((kp) => q.split(/\s+/).some((w) => w.length >= 2 && kp.includes(w))) ??
    node.keyPoints[0];
  const tip = node.misconceptions[0] ?? "先確認題目給的已知條件與單位是否一致。";

  return {
    text: `很好的提問！關於「${node.title}」，我們先抓住最核心的關鍵：\n\n💡 核心提示：${matchedPoint}\n⚠️ 常見陷阱提醒：${tip}\n\n🤔 換你想想看：如果把這個觀念套回你剛才問的情境，你覺得第一步應該先確定哪一個條件？把你的想法寫下來，我再陪你往下推！\n\n（目前為內建引導模式；若在右上角「設定」填入 Gemini API Key，即可啟用即時多輪對話 AI 家教）`,
    fallbackWarning,
  };
}

export async function evaluateFeynmanExplanation(
  node: KnowledgeNode,
  studentText: string,
  apiKey?: string
): Promise<{ passed: boolean; feedback: string; matchedKeywords: string[]; fallbackWarning?: string }> {
  const matched = node.feynmanKeywords.filter((kw) =>
    studentText.toLowerCase().includes(kw.toLowerCase())
  );
  const ratio = node.feynmanKeywords.length ? matched.length / node.feynmanKeywords.length : 1;
  let fallbackWarning: string | undefined;

  if (apiKey?.trim()) {
    try {
      const prompt = `你是台灣國中會考AI家教，正在進行「費曼學習法檢核」。
主題：${node.title}
檢核問題：${node.feynmanPrompt}
核心重點：${node.keyPoints.join("；")}
學生的白話解釋：「${studentText}」

請判斷學生是否真正理解概念（而非敷衍），回傳 JSON（不要加 markdown 標記）：
{"passed": true或false, "feedback": "120字以內繁體中文回饋：先指出講對的地方，再點出遺漏或可更精確的觀念"}`;
      const raw = await callGemini(apiKey.trim(), prompt);
      const cleaned = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned) as { passed: boolean; feedback: string };
      return { passed: Boolean(parsed.passed), feedback: parsed.feedback, matchedKeywords: matched };
    } catch (err) {
      fallbackWarning = describeGeminiError(err);
    }
  }

  const passed = studentText.trim().length >= 20 && ratio >= 0.4;
  if (passed) {
    return {
      passed: true,
      matchedKeywords: matched,
      feedback: `太棒了！你成功用自己的話抓到了關鍵概念（命中關鍵點：${matched.join("、") || "核心邏輯"}），邏輯清楚，已經通過本單元的費曼檢核！熟練度 +20。`,
      fallbackWarning,
    };
  }
  const missing = node.feynmanKeywords.filter((k) => !matched.includes(k)).slice(0, 3);
  return {
    passed: false,
    matchedKeywords: matched,
    feedback: `方向不錯，但還可以說得更完整！試著把「${missing.join("、")}」這幾個關鍵想法放進你的解釋裡，想像你在教一個完全沒學過的國七同學，再試一次看看！`,
    fallbackWarning,
  };
}

interface MathNcRubric {
  checks: [RegExp, RegExp, RegExp];
  labels: [string, string, string];
  comments: [string, string, string];
  improvements: [string, string];
  sample: string;
}

const MATH_NC_RUBRICS: Record<string, MathNcRubric> = {
  "math-nc-1": {
    checks: [/相似|AA|平行/, /1\.6|1\.2|600|公分|公尺/, /8\s*公尺|8m|800/],
    labels: ["解題策略（相似判別）", "比例式與單位換算", "計算與最終答案"],
    comments: ["需交代 AA 相似理由", "公分與公尺須統一單位", "1.6 : 1.2 = x : 6 ⇒ x = 8 公尺"],
    improvements: [
      "會考數學非選必須寫明「為何相似（同一時刻陽光平行＋皆垂直地面 ⇒ AA 相似）」才能拿滿策略分。",
      "務必先統一單位（160cm = 1.6m、120cm = 1.2m，或 6m = 600cm），最後明確寫上「答：8 公尺」。",
    ],
    sample:
      "【3 分滿分示範寫法】\n1. 因同一時刻陽光為平行光線，且人與旗桿皆垂直地面（90°），故兩直角三角形為 AA 相似。\n2. 設旗桿高為 x 公尺，統一單位：小明高 1.6 公尺、影長 1.2 公尺。\n3. 由對應邊成比例得 1.6 : 1.2 = x : 6 ⇒ 1.2x = 9.6 ⇒ x = 8。\n答：旗桿高度為 8 公尺。",
  },
  "math-nc-2": {
    checks: [/買\s*2\s*送\s*1|0\.7|7\s*折|打折/, /140|147|122\.5|7\s*元/, /17\.5|乙較便宜|乙超商/],
    labels: ["方案列式策略", "6 瓶方案比較計算", "5 瓶方案比較與結論"],
    comments: ["清楚寫出甲乙兩家計價規則", "6 瓶：甲 140 元 vs 乙 147 元", "5 瓶：甲 140 元 vs 乙 122.5 元"],
    improvements: [
      "需分別列出甲超商「買 2 送 1」實際付費瓶數（6 瓶付 4 瓶；5 瓶仍須付 4 瓶）。",
      "務必在 (1)(2) 兩小題都寫出明確比較與差額（甲省 7 元／乙省 17.5 元）。",
    ],
    sample:
      "【3 分滿分示範寫法】\n(1) 買 6 瓶：甲超商只需付 4 瓶錢 = 35×4 = 140 元；乙超商打 7 折 = 35×6×0.7 = 147 元。甲較便宜，便宜 7 元。\n(2) 買 5 瓶：甲超商買 2 送 1（3 瓶）再單買 2 瓶，共付 4 瓶錢 = 140 元；乙超商 = 35×5×0.7 = 122.5 元。乙較便宜，便宜 17.5 元。",
  },
  "math-nc-3": {
    checks: [/摺疊|AF|AB|10|畢氏/, /DF|8|CF|2/, /8\/3|2\.67|2\s*又\s*2\/3/],
    labels: ["摺疊等長與畢氏定理", "DF 與 CF 長度推導", "CE 長度方程式求解"],
    comments: ["由摺疊得 AF = AB = 10、EF = BE", "Rt△ADF 中 DF = √(10²−6²) = 8，故 CF = 10−8 = 2", "設 CE = x，則 (6−x)² = x² + 2² ⇒ 12x = 32 ⇒ x = 8/3"],
    improvements: [
      "第一行應寫出摺疊關鍵條件「AF = AB = 10、BE = FE」，不可直接跳到數字。",
      "求解 CE 時設 CE = x、FE = BE = 6 − x，代入 Rt△ECF 畢氏定理：(6 − x)² = x² + 2² ⇒ 36 − 12x + x² = x² + 4 ⇒ x = 8/3。",
    ],
    sample:
      "【3 分滿分示範寫法】\n(1) 依題意 AB = CD = 10、BC = AD = 6，由摺疊性質知 AF = AB = 10。在 Rt△ADF 中，由畢氏定理得 DF = √(10² − 6²) = 8，故 CF = CD − DF = 10 − 8 = 2。\n(2) 設 CE = x，則 BE = 6 − x；由摺疊知 EF = BE = 6 − x。在 Rt△ECF 中，(6 − x)² = x² + 2² ⇒ 36 − 12x = 4 ⇒ 12x = 32 ⇒ x = 8/3。\n答：(1) DF = 8、CF = 2；(2) CE = 8/3。",
  },
  "math-nc-4": {
    checks: [/40\s*-\s*2x|40−2x|寬.*x/, /配方法|\(\s*x\s*-\s*10\s*\)|\(\s*x−10\s*\)|頂點/, /200/],
    labels: ["列出面積二次函數", "配方法求頂點", "最大面積與 x 值結論"],
    comments: ["靠牆邊不圍，平行牆邊長為 40−2x", "y = −2(x−10)² + 200", "x = 10 公尺時有最大面積 200 平方公尺"],
    improvements: [
      "記得註明「靠牆邊不需圍籬」，故三邊長分別為 x、x、40 − 2x，並說明範圍 0 < x < 20。",
      "題目指定使用「配方法」，須清楚呈現 y = −2(x² − 20x + 100) + 200 的步驟。",
    ],
    sample:
      "【3 分滿分示範寫法】\n設垂直牆壁兩邊長皆為 x 公尺，則平行牆壁邊長為 (40 − 2x) 公尺（0 < x < 20）。\n面積 y = x(40 − 2x) = −2x² + 40x = −2(x² − 20x + 100) + 200 = −2(x − 10)² + 200。\n因係數 −2 < 0 開口向下，當 x = 10 時有最大值 200。\n答：x = 10 公尺，最大面積 200 平方公尺。",
  },
  "math-nc-5": {
    checks: [/RHS|全等|90|垂直/, /PA\s*=\s*PB|對應邊/, /10|5\s*√\s*3|5√3|30°|30/],
    labels: ["切線垂直半徑條件", "RHS 全等證明 PA = PB", "特殊角求出 OP 與 PA"],
    comments: ["OA ⊥ PA、OB ⊥ PB（切線性質）", "Rt△OAP ≅ Rt△OBP (RHS) ⇒ PA = PB", "30°-60°-90°：OP = 10、PA = 5√3"],
    improvements: [
      "證明全等時必須完整寫出三個條件：∠OAP = ∠OBP = 90°、OA = OB（半徑）、OP = OP（公用邊），並註明 RHS。",
      "由全等得 ∠APO = 30°，再用 30°-60°-90° 邊長比 1 : √3 : 2 求 OP 與 PA。",
    ],
    sample:
      "【3 分滿分示範寫法】\n(1) 連接 OA、OB、OP。因 PA、PB 為切線，故 ∠OAP = ∠OBP = 90°。在 Rt△OAP 與 Rt△OBP 中，OA = OB（半徑）、OP = OP（公用邊），故 △OAP ≅ △OBP（RHS），得 PA = PB。\n(2) 由全等知 ∠APO = ∠APB/2 = 30°，在 30°-60°-90° △OAP 中，OP = 2×OA = 10，PA = √3×OA = 5√3。\n答：OP = 10，PA = 5√3。",
  },
  "math-nc-6": {
    checks: [/10|C\(5,2\)|列舉|樹狀/, /2\/5|4\/10|0\.4|40%/, /不公平|小於|</],
    labels: ["全部等可能結果列舉", "同色中獎機率計算", "公平性判斷與說明"],
    comments: ["取後不放回共 5×4÷2 = 10 種組合", "兩紅 3 種＋兩白 1 種 = 4 種 ⇒ 4/10 = 2/5", "2/5 = 0.4 < 1/2，對玩家不公平"],
    improvements: [
      "務必區分「取後不放回」與「取後放回」，可用編號 R1, R2, R3, W1, W2 畫樹狀圖或表格列舉 10 種組合。",
      "最後一定要把 2/5 與 1/2 明確比較大小，寫出「因此遊戲對玩家不公平」。",
    ],
    sample:
      "【3 分滿分示範寫法】\n將球編號為 R1, R2, R3, W1, W2。一次抽 2 球（取後不放回），共有 10 種等可能組合。\n其中兩球同色有：(R1,R2)、(R1,R3)、(R2,R3)、(W1,W2) 共 4 種。\n故中獎機率 = 4/10 = 2/5。\n因 2/5 = 0.4 < 0.5 = 1/2，故此遊戲對玩家不公平。",
  },
};

const WRITING_SAMPLES: Record<string, string> = {
  "wp-114-chart":
    "【升分改寫示範（圖表破題）】\n攤開調查圖表，超過七成的國中生放學後不是埋首補習與作業，就是沉浸在短影音的螢光螢幕裡，反觀運動與課外閱讀卻雙雙不及四分之一。這組懸殊的數字，映照出我們這一代最真實的矛盾：在升學壓力與碎片娛樂的夾縫中，我們以為自己擁有了休息，卻漸漸忘記怎麼真正地為生活充電。",
  "wp-112-chart":
    "【升分改寫示範（圖表破題）】\n當懸疑推理以超過六成的支持率穩居青少年最愛影劇榜首，歷史紀錄卻僅占一成四時，我忽然明白：我們著迷的或許不只是劇情反轉，而是在層層線索與緊湊節奏中，暫時抽離重複枯燥的課堂，體驗一次「由自己解開謎底」的掌控感。",
  "wp-113":
    "【升分改寫示範（開頭破題）】\n指尖在螢幕上機械式地滑動，一個又一個寫著「震驚」、「必看」的標題像霓虹燈般閃過，卻在關掉手機的那一刻，腦海裡只剩一片空白。這讓我開始思考：當我們的注意力被標題切得支離破碎，我們究竟是在閱讀世界，還是被演算法牽著走？",
  "wp-115-multi":
    "【升分改寫示範（六詞選二）】\n模擬考倒數的日曆一頁頁撕落，我像踩在倉鼠跑輪裡一樣不停往前奔跑，直到那天在操場角落停下腳步「喘息」，才發現原來「轉彎」不是認輸，而是為了看清下一段路該往哪裡走，避免在無止盡的盲從中耗盡力氣。",
  "wp-111":
    "【升分改寫示範（思辨破題）】\n書桌上堆疊如山的測驗卷，曾是我以為通往滿分的唯一門票。直到一次段考慘敗，我才終於領悟：沒有方向的埋頭苦幹只是在原地打轉；真正的努力，是先用清醒的「選擇」找對弱點，再把每一分汗水都澆灌在最關鍵的地方。",
  "wp-narrative":
    "【升分改寫示範（五感破題）】\n放學後的黃昏總是急促，直到腳踏車落鏈的那一刻，我被迫停在巷口老榕樹下。晚風捲著淡淡的九層塔香氣拂過臉頰，阿嬤遞來一張小板凳與冰涼的麥茶，我這才第一次抬起頭，看見平日匆匆擦肩的雲霞竟燒得如此溫柔。",
};

export async function gradeWritingOrMath(
  mode: "writing" | "math_non_choice",
  promptTitle: string,
  promptInstruction: string,
  content: string,
  imageDataUrl?: string,
  apiKey?: string,
  promptId?: string
): Promise<Omit<WritingSubmission, "id" | "createdAt"> & { fallbackWarning?: string }> {
  let fallbackWarning: string | undefined;

  if (apiKey?.trim()) {
    try {
      const rubric =
        mode === "writing"
          ? "依台灣國中教育會考寫作測驗 1～6 級分規準（立意取材、結構組織、遣詞造句、錯別字格式標點）評分"
          : "依台灣國中教育會考數學非選擇題 0～3 分給分規準（解題策略正確性、推理步驟完整性、單位與計算準確度）評分";

      const prompt = `你是台灣國中教育會考專業閱卷老師。請${rubric}。
題目：${promptTitle}
題幹說明：${promptInstruction}
學生作答文字：${content || "（學生以手寫照片作答，請直接判讀圖片內容）"}

請嚴格回傳 JSON（不要加 markdown 標記）：
{
  "estimatedLevel": "${mode === "writing" ? "例如：5級分" : "例如：2分（滿分3分）"}",
  "strengths": ["優點1", "優點2"],
  "improvements": ["具體修改建議1", "具體修改建議2"],
  "rubricScores": [
    {"label": "${mode === "writing" ? "立意取材" : "解題策略"}", "score": "分數/評等", "comment": "簡評"},
    {"label": "${mode === "writing" ? "結構組織" : "推理過程"}", "score": "分數/評等", "comment": "簡評"},
    {"label": "${mode === "writing" ? "遣詞造句與標點" : "計算與單位"}", "score": "分數/評等", "comment": "簡評"}
  ],
  "upgradedSample": "一段示範如何升級到滿分的改寫或完整標準解題步驟（120~200字）"
}`;
      const raw = await callGemini(apiKey.trim(), prompt, { imageDataUrl });
      const cleaned = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      return {
        promptTitle,
        mode,
        content: content || "（手寫照片上傳作答）",
        estimatedLevel: parsed.estimatedLevel || (mode === "writing" ? "4級分" : "2分（滿分3分）"),
        feedback: {
          strengths: parsed.strengths || [],
          improvements: parsed.improvements || [],
          rubricScores: parsed.rubricScores || [],
          upgradedSample: parsed.upgradedSample || "",
        },
      };
    } catch (err) {
      fallbackWarning = describeGeminiError(err);
    }
  }

  // 手寫照片辨識需要即時多模態 AI，未啟用或連線失敗時避免誤判為 0 字低分
  if (!content.trim() && imageDataUrl) {
    const sample =
      mode === "math_non_choice"
        ? ((promptId && MATH_NC_RUBRICS[promptId]) || MATH_NC_RUBRICS["math-nc-1"]).sample
        : (promptId && WRITING_SAMPLES[promptId]) || WRITING_SAMPLES["wp-113"];
    return {
      promptTitle,
      mode,
      content: "（手寫照片上傳作答）",
      estimatedLevel: "需啟用 AI 辨識",
      fallbackWarning:
        fallbackWarning ?? "手寫照片 OCR 閱卷批改需先在右上角「設定」填入 Gemini API Key。",
      feedback: {
        strengths: ["已成功接收手寫照片附件，並完成壓縮預覽。"],
        improvements: [
          "內建離線規準檢核僅能分析文字內容，無法直接判讀手寫照片。",
          "請至右上角「設定」填入有效的 Gemini API Key 以啟用照片 OCR 批改，或改將作答內容輸入文字欄。",
        ],
        rubricScores: [
          { label: "照片辨識狀態", score: "待連線", comment: "需使用 Gemini 多模態模型判讀手寫稿紙" },
          { label: "文字備援模式", score: "可使用", comment: "直接輸入文字即可先進行結構／關鍵步驟檢核" },
          { label: "滿分參考示範", score: "已提供", comment: "可先對照下方示範寫法自我檢視" },
        ],
        upgradedSample: sample,
      },
    };
  }

  // 內建規準檢核模式（依 promptId 對應專屬評分規準與滿分範例）
  const len = content.trim().length;
  const paragraphs = content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  if (mode === "math_non_choice") {
    const rubric = (promptId && MATH_NC_RUBRICS[promptId]) || MATH_NC_RUBRICS["math-nc-1"];
    const hit0 = rubric.checks[0].test(content);
    const hit1 = rubric.checks[1].test(content);
    const hit2 = rubric.checks[2].test(content);
    const pts = (hit0 ? 1 : 0) + (hit1 ? 1 : 0) + (hit2 ? 1 : 0);
    return {
      promptTitle,
      mode,
      content: content || "（手寫照片上傳作答）",
      estimatedLevel: `${pts} 分（滿分 3 分）`,
      fallbackWarning,
      feedback: {
        strengths: [
          hit0 ? `已掌握關鍵策略：${rubric.labels[0]}。` : "已嘗試列出算式推導。",
          hit1 ? `步驟涵蓋核心計算：${rubric.labels[1]}。` : "表達簡潔清楚。",
        ],
        improvements: [rubric.improvements[0], rubric.improvements[1]],
        rubricScores: [
          { label: rubric.labels[0], score: hit0 ? "達標" : "待補強", comment: rubric.comments[0] },
          { label: rubric.labels[1], score: hit1 ? "達標" : "待補強", comment: rubric.comments[1] },
          { label: rubric.labels[2], score: hit2 ? "正確" : "待確認", comment: rubric.comments[2] },
        ],
        upgradedSample: rubric.sample,
      },
    };
  }

  const level =
    len >= 450 && paragraphs >= 4
      ? "5級分"
      : len >= 250 && paragraphs >= 3
      ? "4級分"
      : len >= 100
      ? "3級分"
      : "2級分";
  const sample = (promptId && WRITING_SAMPLES[promptId]) || WRITING_SAMPLES["wp-113"];
  return {
    promptTitle,
    mode,
    content: content || "（手寫照片上傳作答）",
    estimatedLevel: level,
    fallbackWarning,
    feedback: {
      strengths: [
        `目前總字數約 ${len} 字、共 ${paragraphs} 段，已具備基本敘述脈絡。`,
        "能緊扣題目核心方向進行發揮。",
      ],
      improvements: [
        len < 450
          ? "建議擴充至 500～650 字（4～5 段），把核心事件的五感細節與心境轉折放大描寫，才能穩上 5 級分。"
          : "可強化首尾呼應與比喻修辭，往 6 級分邁進。",
        "檢查段落間是否有過渡句承上啟下，避免各段像條列式拼湊。（設定 Gemini API Key 可啟用逐句紅筆批改與手寫照片辨識）",
      ],
      rubricScores: [
        { label: "立意取材", score: len >= 300 ? "佳（4~5級）" : "待擴充", comment: "建議結合一個具體生活小事件而非泛談大道理" },
        { label: "結構組織", score: paragraphs >= 4 ? "完整" : "建議分 4 段", comment: "破題 → 事件經過 → 轉折細節 → 反思昇華" },
        { label: "遣詞造句與標點", score: "穩健", comment: "善用譬喻／感官動詞取代『很開心、很難過』等空泛詞" },
      ],
      upgradedSample: sample,
    },
  };
}
