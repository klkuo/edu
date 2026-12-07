import type { KnowledgeNode, WritingSubmission } from "@/types/edu";

async function callGemini(apiKey: string, prompt: string, imageDataUrl?: string): Promise<string> {
  const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [
    { text: prompt },
  ];

  if (imageDataUrl && imageDataUrl.includes(",")) {
    const [meta, base64] = imageDataUrl.split(",");
    const mimeMatch = meta.match(/data:(.*?);base64/);
    parts.push({
      inline_data: {
        mime_type: mimeMatch?.[1] || "image/jpeg",
        data: base64,
      },
    });
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { temperature: 0.5 },
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini API 錯誤 (${res.status})`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "（AI 未回傳內容，請再試一次）";
}

export async function askSocraticTutor(
  node: KnowledgeNode,
  userQuestion: string,
  apiKey?: string
): Promise<string> {
  if (apiKey?.trim()) {
    try {
      const prompt = `你是台灣國中教育會考（108課綱）的蘇格拉底式AI家教。
目前學生正在學習【${node.semester}｜${node.unitTitle}｜${node.title}】。
核心重點：${node.keyPoints.join("；")}
常見迷思：${node.misconceptions.join("；")}

學生的問題：「${userQuestion}」

請遵守：
1. 用繁體中文（台灣國中教材用語）回答。
2. 不要直接長篇灌輸答案，先肯定學生的提問，點出關鍵觀念，再用 1 個引導式反問讓學生自己想出下一步。
3. 字數控制在 180 字以內，清晰易讀。`;
      return await callGemini(apiKey.trim(), prompt);
    } catch {
      // fallback below
    }
  }

  // 內建智慧蘇格拉底引導模式（免 API Key 即可立即體驗）
  const q = userQuestion.trim();
  const matchedPoint =
    node.keyPoints.find((kp) => q.split(/\s+/).some((w) => w.length >= 2 && kp.includes(w))) ??
    node.keyPoints[0];
  const tip = node.misconceptions[0] ?? "先確認題目給的已知條件與單位是否一致。";

  return `很好的提問！關於「${node.title}」，我們先抓住最核心的關鍵：\n\n💡 核心提示：${matchedPoint}\n⚠️ 常見陷阱提醒：${tip}\n\n🤔 換你想想看：如果把這個觀念套回你剛才問的情境，你覺得第一步應該先確定哪一個條件？把你的想法寫下來，我再陪你往下推！\n\n（目前為內建引導模式；若在右上角「設定」填入 Gemini API Key，即可啟用即時對話 AI 家教）`;
}

export async function evaluateFeynmanExplanation(
  node: KnowledgeNode,
  studentText: string,
  apiKey?: string
): Promise<{ passed: boolean; feedback: string; matchedKeywords: string[] }> {
  const matched = node.feynmanKeywords.filter((kw) =>
    studentText.toLowerCase().includes(kw.toLowerCase())
  );
  const ratio = node.feynmanKeywords.length ? matched.length / node.feynmanKeywords.length : 1;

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
    } catch {
      // fallback below
    }
  }

  const passed = studentText.trim().length >= 20 && ratio >= 0.4;
  if (passed) {
    return {
      passed: true,
      matchedKeywords: matched,
      feedback: `太棒了！你成功用自己的話抓到了關鍵概念（命中關鍵點：${matched.join("、") || "核心邏輯"}），邏輯清楚，已經通過本單元的費曼檢核！熟練度 +20。`,
    };
  }
  const missing = node.feynmanKeywords.filter((k) => !matched.includes(k)).slice(0, 3);
  return {
    passed: false,
    matchedKeywords: matched,
    feedback: `方向不錯，但還可以說得更完整！試著把「${missing.join("、")}」這幾個關鍵想法放進你的解釋裡，想像你在教一個完全沒學過的國七同學，再試一次看看！`,
  };
}

export async function gradeWritingOrMath(
  mode: "writing" | "math_non_choice",
  promptTitle: string,
  promptInstruction: string,
  content: string,
  imageDataUrl?: string,
  apiKey?: string
): Promise<Omit<WritingSubmission, "id" | "createdAt">> {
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
      const raw = await callGemini(apiKey.trim(), prompt, imageDataUrl);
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
    } catch {
      // fallback below
    }
  }

  // 內建規準檢核模式
  const len = content.trim().length;
  const paragraphs = content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  if (mode === "math_non_choice") {
    const hasRatio = /:|比|相似|AA/.test(content);
    const hasUnit = /1\.6|1\.2|600|公分|公尺/.test(content);
    const hasAnswer = /8\s*公尺|8m|800/.test(content);
    const pts = (hasRatio ? 1 : 0) + (hasUnit ? 1 : 0) + (hasAnswer ? 1 : 0);
    return {
      promptTitle,
      mode,
      content: content || "（手寫照片上傳作答）",
      estimatedLevel: `${pts} 分（滿分 3 分）`,
      feedback: {
        strengths: [
          hasRatio ? "有寫出相似或比例式核心策略。" : "已嘗試列出算式推導。",
          hasUnit ? "有注意到公分與公尺的單位換算。" : "表達簡潔清楚。",
        ],
        improvements: [
          !hasRatio ? "會考數學非選必須寫明「為何相似（同一時刻陽光平行＋皆垂直地面 ⇒ AA 相似）」才能拿滿策略分。" : "可再明確標示設旗桿高為 x 公尺。",
          !hasUnit ? "務必先統一單位（160cm = 1.6m、120cm = 1.2m，或 6m = 600cm），避免比例式左右單位不一致扣分。" : "最後寫上明確的「答：8 公尺」收尾。",
        ],
        rubricScores: [
          { label: "解題策略（相似判別）", score: hasRatio ? "達標" : "待補強", comment: "需交代 AA 相似理由" },
          { label: "比例式與單位換算", score: hasUnit ? "達標" : "待補強", comment: "公分與公尺須統一單位" },
          { label: "計算與最終答案", score: hasAnswer ? "正確" : "待確認", comment: "1.6 : 1.2 = x : 6 ⇒ x = 8 公尺" },
        ],
        upgradedSample:
          "【3 分滿分示範寫法】\n1. 因同一時刻陽光為平行光線，且人與旗桿皆垂直地面（90°），故人與影組成的直角三角形與旗桿與影組成的直角三角形為 AA 相似。\n2. 設旗桿高為 x 公尺，將單位統一為公尺：小明高 1.6 公尺、影長 1.2 公尺。\n3. 由對應邊成比例得 1.6 : 1.2 = x : 6 ⇒ 1.2x = 9.6 ⇒ x = 8。\n答：旗桿高度為 8 公尺。",
      },
    };
  }

  const level = len >= 450 && paragraphs >= 4 ? "5級分" : len >= 250 && paragraphs >= 3 ? "4級分" : len >= 100 ? "3級分" : "2級分";
  return {
    promptTitle,
    mode,
    content: content || "（手寫照片上傳作答）",
    estimatedLevel: level,
    feedback: {
      strengths: [
        `目前總字數約 ${len} 字、共 ${paragraphs} 段，已具備基本敘述脈絡。`,
        "能緊扣題目核心方向進行發揮。",
      ],
      improvements: [
        len < 450 ? "建議擴充至 500～650 字（4～5 段），把核心事件的五感細節與心境轉折放大描寫，才能穩上 5 級分。" : "可強化首尾呼應與比喻修辭，往 6 級分邁進。",
        "檢查段落間是否有過渡句承上啟下，避免各段像條列式拼湊。（設定 Gemini API Key 可啟用逐句紅筆批改與手寫照片辨識）",
      ],
      rubricScores: [
        { label: "立意取材", score: len >= 300 ? "佳（4~5級）" : "待擴充", comment: "建議結合一個具體生活小事件而非泛談大道理" },
        { label: "結構組織", score: paragraphs >= 4 ? "完整" : "建議分 4 段", comment: "破題 → 事件經過 → 轉折細節 → 反思昇華" },
        { label: "遣詞造句與標點", score: "穩健", comment: "善用譬喻／感官動詞取代『很開心、很難過』等空泛詞" },
      ],
      upgradedSample:
        "【升分改寫示範（開頭破題）】\n指尖在螢幕上機械式地滑動，一個又一個寫著「震驚」、「必看」的標題像霓虹燈般閃過，卻在關掉手機的那一刻，腦海裡只剩一片空白。這讓我開始思考：當我們的注意力被標題切得支離破碎，我們究竟是在閱讀世界，還是被演算法牽著走？",
    },
  };
}
