import type { KnowledgeNode } from "@/types/edu";

/**
 * 108 課綱 1-to-1 章節專屬學習室節點（補足全六科 99 章節各自獨立學習室）
 */
export const CHAPTER_DEDICATED_NODES: KnowledgeNode[] = [
  {
    "id": "chi-7a-2",
    "subjectId": "chinese",
    "semester": "7A",
    "subDiscipline": "語文常識",
    "unitTitle": "基礎修辭與句型分析",
    "curriculumCode": "Ac-Ⅳ-2",
    "title": "基礎修辭與句型分析",
    "summary": "聚焦 7A「基礎修辭與句型分析」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "譬喻（明喻、暗喻、略喻、借喻）",
      "轉化（擬人、擬物）與誇飾、排比",
      "敘事句、表態句、有無句、判斷句四大基本句型",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「基礎修辭與句型分析」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「基礎修辭與句型分析」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "基礎修辭",
      "句型分析",
      "譬喻",
      "明喻"
    ],
    "edges": [
      {
        "targetId": "chi-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-7a-3",
    "subjectId": "chinese",
    "semester": "7A",
    "subDiscipline": "白話閱讀",
    "unitTitle": "現代記敘文與古典小品入門",
    "curriculumCode": "Ad-Ⅳ-1 / Be-Ⅳ-1",
    "title": "現代記敘文與古典小品入門",
    "summary": "聚焦 7A「現代記敘文與古典小品入門」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "順敘、倒敘、插敘與人物刻畫",
      "《論語》選讀與《世說新語》短篇文言入門",
      "標點符號正確運用",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「現代記敘文與古典小品入門」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「現代記敘文與古典小品入門」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "現代記敘文",
      "古典小品入門",
      "順敘",
      "倒敘"
    ],
    "edges": [
      {
        "targetId": "chi-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-7b-2",
    "subjectId": "chinese",
    "semester": "7B",
    "subDiscipline": "文言文",
    "unitTitle": "古典寓言與敘事短文",
    "curriculumCode": "Ad-Ⅳ-2",
    "title": "古典寓言與敘事短文",
    "summary": "聚焦 7B「古典寓言與敘事短文」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "《戰國策》、《孟子》、《韓非子》寓言寓意推論",
      "人物對話語氣與立場辨識",
      "成語典故與正確語境運用",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「古典寓言與敘事短文」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「古典寓言與敘事短文」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "古典寓言",
      "敘事短文",
      "《戰國策》",
      "《孟子》"
    ],
    "edges": [
      {
        "targetId": "chi-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-7b-3",
    "subjectId": "chinese",
    "semester": "7B",
    "subDiscipline": "白話閱讀",
    "unitTitle": "現代詩意象與說明文架構",
    "curriculumCode": "Ad-Ⅳ-1 / Bc-Ⅳ-1",
    "title": "現代詩意象與說明文架構",
    "summary": "聚焦 7B「現代詩意象與說明文架構」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "新詩象徵、意象與留白手法",
      "說明文舉例、分類、比較與數據呈現",
      "工具書查檢與部首檢字",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「現代詩意象與說明文架構」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「現代詩意象與說明文架構」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "現代詩意象",
      "說明文架構",
      "新詩象徵",
      "意象"
    ],
    "edges": [
      {
        "targetId": "chi-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-8a-2",
    "subjectId": "chinese",
    "semester": "8A",
    "subDiscipline": "文言文",
    "unitTitle": "經典散文與山水遊記",
    "curriculumCode": "Ad-Ⅳ-2",
    "title": "經典散文與山水遊記",
    "summary": "聚焦 8A「經典散文與山水遊記」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "陶淵明、柳宗元、蘇軾遊記寫景與寄情",
      "移步換形與定點描寫",
      "借景抒情與託物言志比較",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「經典散文與山水遊記」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「經典散文與山水遊記」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "經典散文",
      "山水遊記",
      "陶淵明",
      "柳宗元"
    ],
    "edges": [
      {
        "targetId": "chi-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-8a-3",
    "subjectId": "chinese",
    "semester": "8A",
    "subDiscipline": "白話閱讀",
    "unitTitle": "論說文三要素與邏輯推論",
    "curriculumCode": "Bd-Ⅳ-1",
    "title": "論說文三要素與邏輯推論",
    "summary": "聚焦 8A「論說文三要素與邏輯推論」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "論點、論據、論證結構拆解",
      "正反舉例、類比推論與歸納演繹",
      "書法字體演變（甲骨、金文、篆、隸、楷、行、草）",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「論說文三要素與邏輯推論」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「論說文三要素與邏輯推論」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "論說文三要素",
      "邏輯推論",
      "論點",
      "論據"
    ],
    "edges": [
      {
        "targetId": "chi-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-8b-2",
    "subjectId": "chinese",
    "semester": "8B",
    "subDiscipline": "語文常識",
    "unitTitle": "樂府詩、古體詩與詞曲入門",
    "curriculumCode": "Ad-Ⅳ-1",
    "title": "樂府詩、古體詩與詞曲入門",
    "summary": "聚焦 8B「樂府詩、古體詩與詞曲入門」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "樂府詩（如〈木蘭詩〉）與近體詩格律差異",
      "宋詞（豪放派 vs 婉約派）與元曲特色",
      "借代、雙關、映襯、頂真等進階修辭",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「樂府詩、古體詩與詞曲入門」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「樂府詩、古體詩與詞曲入門」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "樂府詩",
      "古體詩",
      "詞曲入門",
      "如〈木蘭詩〉"
    ],
    "edges": [
      {
        "targetId": "chi-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-8b-3",
    "subjectId": "chinese",
    "semester": "8B",
    "subDiscipline": "白話閱讀",
    "unitTitle": "古典章回小說與現代小說賞析",
    "curriculumCode": "Ad-Ⅳ-1",
    "title": "古典章回小說與現代小說賞析",
    "summary": "聚焦 8B「古典章回小說與現代小說賞析」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "《水滸傳》、《三國演義》、《儒林外史》人物形象",
      "小說情節（開端、發展、高潮、結局）與視角",
      "跨文本人物比較",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「古典章回小說與現代小說賞析」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「古典章回小說與現代小說賞析」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "古典章回小說",
      "現代小說賞析",
      "《水滸傳》",
      "《三國演義》"
    ],
    "edges": [
      {
        "targetId": "chi-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-9a-2",
    "subjectId": "chinese",
    "semester": "9A",
    "subDiscipline": "白話閱讀",
    "unitTitle": "雙文本／多文本觀點比較",
    "curriculumCode": "Ad-Ⅳ-3",
    "title": "雙文本／多文本觀點比較",
    "summary": "聚焦 9A「雙文本／多文本觀點比較」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "古今對讀（文言甲文＋白話乙文）主旨異同",
      "同一議題不同立場之論證比較",
      "跨領域科普／歷史／社會文本閱讀",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「雙文本／多文本觀點比較」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「雙文本／多文本觀點比較」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "雙文本",
      "多文本觀點比較",
      "古今對讀",
      "主旨異同"
    ],
    "edges": [
      {
        "targetId": "chi-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-9a-3",
    "subjectId": "chinese",
    "semester": "9A",
    "subDiscipline": "語文常識",
    "unitTitle": "古典散文名篇與題辭應用文",
    "curriculumCode": "Bb-Ⅳ-3",
    "title": "古典散文名篇與題辭應用文",
    "summary": "聚焦 9A「古典散文名篇與題辭應用文」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "〈出師表〉、〈陋室銘〉、〈愛蓮說〉、〈岳陽樓記〉核心主旨",
      "婚喪喜慶與各行各業實用題辭",
      "常見成語誤用辨析",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「古典散文名篇與題辭應用文」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「古典散文名篇與題辭應用文」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "古典散文名篇",
      "題辭應用文",
      "〈出師表〉",
      "〈陋室銘〉"
    ],
    "edges": [
      {
        "targetId": "chi-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "chi-9b-2",
    "subjectId": "chinese",
    "semester": "9B",
    "subDiscipline": "白話閱讀",
    "unitTitle": "會考全卷模擬與時間分配策略",
    "curriculumCode": "Ad-Ⅳ-4",
    "title": "會考全卷模擬與時間分配策略",
    "summary": "聚焦 9B「會考全卷模擬與時間分配策略」，系統化掌握 108 課綱核心語文概念與會考閱讀／單題解題策略。",
    "keyPoints": [
      "42 題單題與題組 70 分鐘配速演練",
      "課外文言文題組秒殺斷句法",
      "歷屆會考高頻錯題總清零",
      "會考解題心法：先抓取題幹關鍵條件與語境線索，排除望文生義或過度推論的干擾選項。"
    ],
    "misconceptions": [
      "在「會考全卷模擬與時間分配策略」相關題型中，切忌只憑字面直覺作答，務必放回完整上下文語境驗證。",
      "比較選項時應先刪除明顯與文意相反或無中生有的敘述，再比對剩餘選項的精準度。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用你自己的話向同學說明「會考全卷模擬與時間分配策略」最核心的判斷規則，並舉一個實際例子說明怎麼避開考題陷阱。",
    "feynmanKeywords": [
      "會考全卷模擬",
      "時間分配策略",
      "題單題",
      "題組"
    ],
    "edges": [
      {
        "targetId": "chi-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "解題三步驟：抓題幹限制詞（最恰當／錯誤／推論）→ 定位關鍵句 → 刪去過度推論項"
    ]
  },
  {
    "id": "eng-7a-2",
    "subjectId": "english",
    "semester": "7A",
    "subDiscipline": "文法句型",
    "unitTitle": "現在進行式、祈使句與介系詞",
    "curriculumCode": "B-Ⅳ-2",
    "title": "現在進行式、祈使句與介系詞",
    "summary": "專攻 7A「現在進行式、祈使句與介系詞」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "be + V-ing 表此刻動作與動詞加 ing 規則",
      "祈使句（Don't / Let's）與場所介系詞 in/on/at/under",
      "There is / There are 句型與時間表達",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「現在進行式、祈使句與介系詞」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「現在進行式、祈使句與介系詞」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "現在進行式",
      "祈使句",
      "介系詞",
      "be"
    ],
    "edges": [
      {
        "targetId": "eng-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "現在進行式：Be (am/is/are) + V-ing",
      "祈使句：原形動詞開頭；否定 Don't + V原形"
    ],
    "exampleSentences": [
      {
        "en": "Look! The students are practicing basketball on the playground.",
        "zh": "看！學生們正在操場上練習打籃球。",
        "highlight": "Look! + are practicing（現在進行式）"
      },
      {
        "en": "Don't run in the hallway, please.",
        "zh": "請不要在走廊上奔跑。",
        "highlight": "Don't + 原形動詞（否定祈使句）"
      }
    ]
  },
  {
    "id": "eng-7a-3",
    "subjectId": "english",
    "semester": "7A",
    "subDiscipline": "文法句型",
    "unitTitle": "一般動詞現在簡單式與助動詞 can",
    "curriculumCode": "B-Ⅳ-2",
    "title": "一般動詞現在簡單式與助動詞 can",
    "summary": "專攻 7A「一般動詞現在簡單式與助動詞 can」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "第三人稱單數動詞變化（s / es / ies）",
      "助動詞 do / does 疑問與否定（後接原形動詞）",
      "can 表能力與請求",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「一般動詞現在簡單式與助動詞 can」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「一般動詞現在簡單式與助動詞 can」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "助動詞",
      "can",
      "es",
      "ies"
    ],
    "edges": [
      {
        "targetId": "eng-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "三單動詞變化：一般 +s；ch/sh/s/x/o +es；子音+y 去y+ies",
      "助動詞 do / does / can 後面接原形動詞"
    ],
    "exampleSentences": [
      {
        "en": "She studies English for thirty minutes every night.",
        "zh": "她每天晚上讀三十分鐘英文。",
        "highlight": "studies（第三人稱單數現在式）"
      },
      {
        "en": "Does your brother play the guitar?",
        "zh": "你哥哥會彈吉他嗎？",
        "highlight": "Does + 主詞 + 原形動詞"
      }
    ]
  },
  {
    "id": "eng-7b-2",
    "subjectId": "english",
    "semester": "7B",
    "subDiscipline": "文法句型",
    "unitTitle": "過去簡單式（Be 動詞與一般動詞）",
    "curriculumCode": "B-Ⅳ-3",
    "title": "過去簡單式（Be 動詞與一般動詞）",
    "summary": "專攻 7B「過去簡單式（Be 動詞與一般動詞）」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "was / were 與規則／不規則動詞過去式",
      "did 疑問與否定句（後接原形）",
      "過去時間副詞 yesterday, ... ago, last ...",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「過去簡單式（Be 動詞與一般動詞）」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「過去簡單式（Be 動詞與一般動詞）」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "過去簡單式",
      "Be",
      "動詞",
      "一般動詞"
    ],
    "edges": [
      {
        "targetId": "eng-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "過去簡單式：V-ed 或不規則變化；did + 原形動詞",
      "時間線索：yesterday, last week, two days ago"
    ],
    "exampleSentences": [
      {
        "en": "We visited the science museum with our teacher yesterday.",
        "zh": "我們昨天和老師一起參觀了科博館。",
        "highlight": "visited ... yesterday（過去式）"
      },
      {
        "en": "Did you bring your umbrella this morning?",
        "zh": "你今天早上有帶雨傘嗎？",
        "highlight": "Did + 主詞 + bring（原形）"
      }
    ]
  },
  {
    "id": "eng-7b-3",
    "subjectId": "english",
    "semester": "7B",
    "subDiscipline": "文法句型",
    "unitTitle": "未來式與日期、天氣表達",
    "curriculumCode": "B-Ⅳ-3",
    "title": "未來式與日期、天氣表達",
    "summary": "專攻 7B「未來式與日期、天氣表達」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "will + V原形 與 be going to + V原形",
      "天氣主詞 It / We 與序數日期表達",
      "基礎對話聽力辨識（時間、價格、地點）",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「未來式與日期、天氣表達」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「未來式與日期、天氣表達」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "未來式",
      "日期",
      "天氣表達",
      "will"
    ],
    "edges": [
      {
        "targetId": "eng-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "未來式：will + V原形 / be going to + V原形",
      "天氣表達：It is rainy/sunny. / It rains a lot in summer."
    ],
    "exampleSentences": [
      {
        "en": "It is going to rain this afternoon, so take a raincoat.",
        "zh": "今天下午要下雨了，所以帶件雨衣吧。",
        "highlight": "be going to + V原形"
      },
      {
        "en": "We have a lot of rain in Taipei in winter.",
        "zh": "台北冬天有很多雨。",
        "highlight": "人/地方 + have + rain（名詞）"
      }
    ]
  },
  {
    "id": "eng-8a-2",
    "subjectId": "english",
    "semester": "8A",
    "subDiscipline": "文法句型",
    "unitTitle": "不定詞（to V）與動名詞（V-ing）",
    "curriculumCode": "B-Ⅳ-5",
    "title": "不定詞（to V）與動名詞（V-ing）",
    "summary": "專攻 8A「不定詞（to V）與動名詞（V-ing）」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "want / plan / decide + to V vs enjoy / practice / keep + V-ing",
      "虛主詞 It is + adj. + (for 人) + to V",
      "動名詞當主詞視為單數、介系詞後接 V-ing",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「不定詞（to V）與動名詞（V-ing）」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「不定詞（to V）與動名詞（V-ing）」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "不定詞",
      "to",
      "動名詞",
      "V-ing"
    ],
    "edges": [
      {
        "targetId": "eng-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "接 to V：want, plan, decide, hope, need",
      "接 V-ing：enjoy, practice, keep, finish, mind, avoid"
    ],
    "exampleSentences": [
      {
        "en": "I enjoy listening to English podcasts while walking home.",
        "zh": "我喜歡走路回家時聽英文播客。",
        "highlight": "enjoy + V-ing"
      },
      {
        "en": "They decided to join the beach cleanup this Saturday.",
        "zh": "他們決定這週六參加淨灘活動。",
        "highlight": "decide + to V"
      }
    ]
  },
  {
    "id": "eng-8a-3",
    "subjectId": "english",
    "semester": "8A",
    "subDiscipline": "文法句型",
    "unitTitle": "四大花費動詞與問路交通表達",
    "curriculumCode": "B-Ⅳ-5",
    "title": "四大花費動詞與問路交通表達",
    "summary": "專攻 8A「四大花費動詞與問路交通表達」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "spend / cost / take / pay 主詞與受詞搭配",
      "交通方式 by + 交通工具 vs take a + 交通工具",
      "實用生活告示與海報閱讀",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「四大花費動詞與問路交通表達」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「四大花費動詞與問路交通表達」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "四大花費動詞",
      "問路交通表達",
      "spend",
      "cost"
    ],
    "edges": [
      {
        "targetId": "eng-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "人 + spend + 時間/錢 + (in) V-ing / on N",
      "物 + cost + 人 + 錢｜It + takes + 人 + 時間 + to V"
    ],
    "exampleSentences": [
      {
        "en": "It took me twenty minutes to solve that math problem.",
        "zh": "我花了二十分鐘解開那題數學。",
        "highlight": "It takes + 人 + 時間 + to V"
      },
      {
        "en": "She spent five hundred dollars on a new backpack.",
        "zh": "她花了五百元買一個新背包。",
        "highlight": "人 + spend + 錢 + on 物"
      }
    ]
  },
  {
    "id": "eng-8b-2",
    "subjectId": "english",
    "semester": "8B",
    "subDiscipline": "文法句型",
    "unitTitle": "連綴動詞、使役動詞與感官動詞",
    "curriculumCode": "B-Ⅳ-6",
    "title": "連綴動詞、使役動詞與感官動詞",
    "summary": "專攻 8B「連綴動詞、使役動詞與感官動詞」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "look / sound / smell / taste / feel + adj. / like N",
      "make / let / have + O + V原形；help + O + (to) V",
      "see / hear / watch / feel + O + V原形 / V-ing",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「連綴動詞、使役動詞與感官動詞」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「連綴動詞、使役動詞與感官動詞」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "連綴動詞",
      "使役動詞",
      "感官動詞",
      "look"
    ],
    "edges": [
      {
        "targetId": "eng-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "連綴動詞 look/sound/smell/taste/feel + 形容詞 / like + 名詞",
      "使役 make/let/have + O + 原形動詞"
    ],
    "exampleSentences": [
      {
        "en": "The soup smells delicious, and it tastes even better!",
        "zh": "這碗湯聞起來很香，喝起來更棒！",
        "highlight": "smell / taste + 形容詞"
      },
      {
        "en": "Our coach made us run three laps around the field.",
        "zh": "教練要我們繞操場跑三圈。",
        "highlight": "make + 受詞 + 原形動詞"
      }
    ]
  },
  {
    "id": "eng-8b-3",
    "subjectId": "english",
    "semester": "8B",
    "subDiscipline": "文法句型",
    "unitTitle": "條件句 if 與不定代名詞",
    "curriculumCode": "B-Ⅳ-6",
    "title": "條件句 if 與不定代名詞",
    "summary": "專攻 8B「條件句 if 與不定代名詞」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "If 條件子句「以現在式代替未來式」",
      "one / another / the other / others / both / all / most of",
      "反身代名詞（myself, themselves）",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「條件句 if 與不定代名詞」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「條件句 if 與不定代名詞」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "條件句",
      "if",
      "不定代名詞",
      "If"
    ],
    "edges": [
      {
        "targetId": "eng-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "If 條件子句：If + 現在簡單式, 主句 + will + V原形",
      "不定代名詞：one... the other（兩者）/ one... another（三者以上）"
    ],
    "exampleSentences": [
      {
        "en": "If it is sunny tomorrow, we will go biking by the river.",
        "zh": "如果明天放晴，我們就去河濱騎腳踏車。",
        "highlight": "If 現在式代替未來式"
      },
      {
        "en": "I have two pens. One is blue, and the other is red.",
        "zh": "我有兩支筆，一支藍色，另一支紅色。",
        "highlight": "兩者限定：one ... the other"
      }
    ]
  },
  {
    "id": "eng-9a-2",
    "subjectId": "english",
    "semester": "9A",
    "subDiscipline": "文法句型",
    "unitTitle": "被動語態與名詞子句（that / whether / Wh-）",
    "curriculumCode": "B-Ⅳ-8",
    "title": "被動語態與名詞子句（that / whether / Wh-）",
    "summary": "專攻 9A「被動語態與名詞子句（that / whether / Wh-）」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "各時態被動語態（am/is/are, was/were, will be, has been + p.p.）",
      "間接問句語序（疑問詞 + 主詞 + 動詞）",
      "情緒形容詞 -ed（人感到）vs -ing（事物令人）",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「被動語態與名詞子句（that / whether / Wh-）」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「被動語態與名詞子句（that / whether / Wh-）」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "被動語態",
      "名詞子句",
      "that",
      "whether"
    ],
    "edges": [
      {
        "targetId": "eng-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "被動語態：be + p.p. (+ by + 行為者)",
      "名詞子句／間接問句：疑問詞 + 主詞 + 動詞（不可倒裝！）"
    ],
    "exampleSentences": [
      {
        "en": "This historic bridge was built over a hundred years ago.",
        "zh": "這座歷史古橋建於一百多年前。",
        "highlight": "was built（過去式被動語態）"
      },
      {
        "en": "Do you know where the nearest MRT station is?",
        "zh": "你知道最近的捷運站在哪裡嗎？",
        "highlight": "間接問句語序：where + S + V"
      }
    ]
  },
  {
    "id": "eng-9a-3",
    "subjectId": "english",
    "semester": "9A",
    "subDiscipline": "文法句型",
    "unitTitle": "關係子句（形容詞子句）與附和句",
    "curriculumCode": "B-Ⅳ-8",
    "title": "關係子句（形容詞子句）與附和句",
    "summary": "專攻 9A「關係子句（形容詞子句）與附和句」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "關係代名詞 who / which / that 主格與受格省略",
      "so...that / too...to / enough to 轉換",
      "倒裝附和句 So do I / Neither does he",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「關係子句（形容詞子句）與附和句」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「關係子句（形容詞子句）與附和句」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "關係子句",
      "形容詞子句",
      "附和句",
      "關係代名詞"
    ],
    "edges": [
      {
        "targetId": "eng-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "關係代名詞：人用 who/that，物用 which/that；逗號後不可用 that",
      "too + adj. + to V（太…而不能）＝ so + adj. + that + 否定句"
    ],
    "exampleSentences": [
      {
        "en": "The boy who is wearing a red cap is my cousin.",
        "zh": "戴紅帽子的那個男孩是我表弟。",
        "highlight": "關係代名詞 who 修飾先行詞 boy"
      },
      {
        "en": "The box is too heavy for me to lift.",
        "zh": "這箱子太重了，我搬不動。",
        "highlight": "too ... to ... 句型"
      }
    ]
  },
  {
    "id": "eng-9b-2",
    "subjectId": "english",
    "semester": "9B",
    "subDiscipline": "閱讀理解",
    "unitTitle": "長篇閱讀理解與克漏字高階推論",
    "curriculumCode": "Ae-Ⅳ-6",
    "title": "長篇閱讀理解與克漏字高階推論",
    "summary": "專攻 9B「長篇閱讀理解與克漏字高階推論」，強化會考必考文法句型結構、高頻搭配詞與語境辨析能力。",
    "keyPoints": [
      "長句切分（快速找出關係子句與真正主動詞）",
      "Context Clues 上下文猜生字與作者態度判讀",
      "1200 核心單字與高頻片語總複習",
      "會考解題心法：作答文法題務必先圈出「時間副詞、主詞單複數與連接詞」，再鎖定正確動詞變化。"
    ],
    "misconceptions": [
      "練習「長篇閱讀理解與克漏字高階推論」時，最常因忽略前後句時態一致或主詞單複數而掉入會考陷阱。",
      "不可逐字中翻英直譯句型，應以英文母語句構與固定搭配詞（collocation）為判斷依據。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用一句簡單英文例句示範「長篇閱讀理解與克漏字高階推論」的用法，並用中文解釋為何這裡不能換成其他詞性或時態。",
    "feynmanKeywords": [
      "長篇閱讀理解",
      "克漏字高階推論",
      "長句切分",
      "快速找出關係子句"
    ],
    "edges": [
      {
        "targetId": "eng-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "長難句拆解法：先抓主詞＋主要動詞，再括號隔離介系詞片語與關係子句",
      "克漏字黃金步驟：先讀完整段抓時態與轉折（but / however / so），再看選項"
    ],
    "exampleSentences": [
      {
        "en": "Although the chart shows a rise in sales, costs also grew sharply.",
        "zh": "雖然圖表顯示銷量上升，但成本也大幅增加。",
        "highlight": "Although 轉折對比句型"
      }
    ]
  },
  {
    "id": "math-7b-3",
    "subjectId": "math",
    "semester": "7B",
    "subDiscipline": "數與代數",
    "unitTitle": "比與比例式、正反比",
    "curriculumCode": "N-7-9",
    "title": "比與比例式、正反比",
    "summary": "深入拆解 7B「比與比例式、正反比」，建立清晰的定義推導、圖形轉譯與會考計算／幾何解題流程。",
    "keyPoints": [
      "內項乘積等於外項乘積、連比設 r 倍數",
      "正比（y = kx）與反比（xy = k）辨別與應用",
      "比例尺與地圖面積換算",
      "會考解題心法：拿到題目先標註已知條件與單位，將文字敘述轉化為算式、比例式或輔助線圖形。"
    ],
    "misconceptions": [
      "在「比與比例式、正反比」計算中，務必留意正負號、單位換算與題目限制條件（如邊長必大於 0、整數解）。",
      "切忌只背結論公式而不懂推導條件，會考常透過變換條件或生活情境測驗觀念是否真正理解。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請不用看公式，用自己的話說出「比與比例式、正反比」的核心原理，並說明解這類題目第一步要先找什麼條件。",
    "feynmanKeywords": [
      "比例式",
      "正反比",
      "連比設",
      "倍數"
    ],
    "edges": [
      {
        "targetId": "math-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "比例式內項乘積＝外項乘積：$a:b = c:d \\Rightarrow ad = bc$",
      "正比：$y = kx$（$k \\neq 0$）；反比：$xy = k$（$k \\neq 0$）"
    ],
    "realLifeScenarios": [
      {
        "title": "飲料特調與地圖比例尺",
        "scenario": "紅茶與鮮奶比例為 $3:2$，若要調出 $500\\text{ mL}$ 鮮奶茶，設紅茶 $3r$、鮮奶 $2r$，得 $5r=500 \\Rightarrow r=100$。",
        "takeaway": "連比與分配問題一律設參數 $r$，計算最穩不出錯。"
      }
    ]
  },
  {
    "id": "math-8a-3",
    "subjectId": "math",
    "semester": "8A",
    "subDiscipline": "幾何",
    "unitTitle": "平方根運算與畢氏定理",
    "curriculumCode": "N-8-1 / N-8-2 / S-8-6",
    "title": "平方根運算與畢氏定理",
    "summary": "深入拆解 8A「平方根運算與畢氏定理」，建立清晰的定義推導、圖形轉譯與會考計算／幾何解題流程。",
    "keyPoints": [
      "平方根近似值、最簡根式與分母有理化",
      "畢氏定理 $a^2 + b^2 = c^2$ 與常用畢氏數",
      "坐標平面兩點距離公式與立體展開圖最短距離",
      "會考解題心法：拿到題目先標註已知條件與單位，將文字敘述轉化為算式、比例式或輔助線圖形。"
    ],
    "misconceptions": [
      "在「平方根運算與畢氏定理」計算中，務必留意正負號、單位換算與題目限制條件（如邊長必大於 0、整數解）。",
      "切忌只背結論公式而不懂推導條件，會考常透過變換條件或生活情境測驗觀念是否真正理解。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請不用看公式，用自己的話說出「平方根運算與畢氏定理」的核心原理，並說明解這類題目第一步要先找什麼條件。",
    "feynmanKeywords": [
      "平方根運算",
      "畢氏定理",
      "平方根近似值",
      "最簡根式"
    ],
    "edges": [
      {
        "targetId": "math-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "畢氏定理：$a^2 + b^2 = c^2$（$c$ 為斜邊）",
      "常見畢氏數：$(3,4,5)$、$(5,12,13)$、$(7,24,25)$、$(8,15,17)$"
    ],
    "realLifeScenarios": [
      {
        "title": "梯子靠牆高度計算",
        "scenario": "長 $2.5$ 公尺的梯子斜靠牆壁，梯腳距牆底 $0.7$ 公尺，由 $7\\text{-}24\\text{-}25$ 縮小 $10$ 倍立刻得知梯頂距地面 $2.4$ 公尺。",
        "takeaway": "背熟四組畢氏數與倍數縮放，會考計算速度翻倍！"
      }
    ]
  },
  {
    "id": "math-8b-3",
    "subjectId": "math",
    "semester": "8B",
    "subDiscipline": "函數與統計",
    "unitTitle": "線型函數與圖形",
    "curriculumCode": "F-8-1 / F-8-2",
    "title": "線型函數與圖形",
    "summary": "深入拆解 8B「線型函數與圖形」，建立清晰的定義推導、圖形轉譯與會考計算／幾何解題流程。",
    "keyPoints": [
      "一次函數 y = ax + b 與常數函數 y = c",
      "函數值代入與圖形平移觀察",
      "生活計費分段函數圖表判讀",
      "會考解題心法：拿到題目先標註已知條件與單位，將文字敘述轉化為算式、比例式或輔助線圖形。"
    ],
    "misconceptions": [
      "在「線型函數與圖形」計算中，務必留意正負號、單位換算與題目限制條件（如邊長必大於 0、整數解）。",
      "切忌只背結論公式而不懂推導條件，會考常透過變換條件或生活情境測驗觀念是否真正理解。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請不用看公式，用自己的話說出「線型函數與圖形」的核心原理，並說明解這類題目第一步要先找什麼條件。",
    "feynmanKeywords": [
      "線型函數",
      "圖形",
      "一次函數",
      "ax"
    ],
    "edges": [
      {
        "targetId": "math-8b-2",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "一次函數：$y = ax + b$（$a \\neq 0$），$a$ 決定傾斜方向、$b$ 為 $y$ 軸截距",
      "常數函數：$y = b$（水平直線）"
    ],
    "realLifeScenarios": [
      {
        "title": "手機月租費與計程車跳表",
        "scenario": "基本月租 $199$ 元加上每分鐘 $2$ 元通話費，總費用 $y = 2x + 199$ 即標準線型函數。",
        "takeaway": "題目給「固定底費＋每單位費率」就是 $y = ax + b$！"
      }
    ]
  },
  {
    "id": "math-9a-3",
    "subjectId": "math",
    "semester": "9A",
    "subDiscipline": "幾何",
    "unitTitle": "推理證明與三角形三心（外心／內心／重心）",
    "curriculumCode": "S-9-8 / S-9-9 / S-9-11",
    "title": "推理證明與三角形三心（外心／內心／重心）",
    "summary": "深入拆解 9A「推理證明與三角形三心（外心／內心／重心）」，建立清晰的定義推導、圖形轉譯與會考計算／幾何解題流程。",
    "keyPoints": [
      "幾何代數證明寫作規範（對應會考非選）",
      "外心（中垂線）、內心（角平分線、面積 $\\\\dfrac{1}{2}rs$）、重心（中線 $2:1$）",
      "直角與等腰三角形三心特殊位置",
      "會考解題心法：拿到題目先標註已知條件與單位，將文字敘述轉化為算式、比例式或輔助線圖形。"
    ],
    "misconceptions": [
      "在「推理證明與三角形三心（外心／內心／重心）」計算中，務必留意正負號、單位換算與題目限制條件（如邊長必大於 0、整數解）。",
      "切忌只背結論公式而不懂推導條件，會考常透過變換條件或生活情境測驗觀念是否真正理解。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請不用看公式，用自己的話說出「推理證明與三角形三心（外心／內心／重心）」的核心原理，並說明解這類題目第一步要先找什麼條件。",
    "feynmanKeywords": [
      "推理證明",
      "三角形三心",
      "外心",
      "內心"
    ],
    "edges": [
      {
        "targetId": "math-9a-2",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "外心：中垂線交點，$OA=OB=OC=R$；直角△外心在斜邊中點",
      "內心：角平分線交點，面積 $= \\dfrac{1}{2}sr$（$s$ 為周長）",
      "重心：中線交點，分中線 $2:1$，切出 6 塊等面積小三角形"
    ],
    "realLifeScenarios": [
      {
        "title": "三村莊共用消防站選址",
        "scenario": "若要讓消防站到三個村莊（頂點）距離相等，應選在「外心」；若要到三條馬路（三邊）距離相等，則選在「內心」。",
        "takeaway": "「到頂點等距→外心」、「到三邊等距→內心」是會考年年必考轉換！"
      }
    ]
  },
  {
    "id": "math-9b-3",
    "subjectId": "math",
    "semester": "9B",
    "subDiscipline": "函數與統計",
    "unitTitle": "統計四分位數、盒狀圖與古典機率",
    "curriculumCode": "D-9-1 / D-9-2 / D-9-3",
    "title": "統計四分位數、盒狀圖與古典機率",
    "summary": "深入拆解 9B「統計四分位數、盒狀圖與古典機率」，建立清晰的定義推導、圖形轉譯與會考計算／幾何解題流程。",
    "keyPoints": [
      "全距、四分位距 $\\\\text{IQR} = Q_3 - Q_1$ 與盒狀圖判讀（每區間 25%）",
      "樹狀圖與表格列舉計算古典機率",
      "期望與公平性素養題分析",
      "會考解題心法：拿到題目先標註已知條件與單位，將文字敘述轉化為算式、比例式或輔助線圖形。"
    ],
    "misconceptions": [
      "在「統計四分位數、盒狀圖與古典機率」計算中，務必留意正負號、單位換算與題目限制條件（如邊長必大於 0、整數解）。",
      "切忌只背結論公式而不懂推導條件，會考常透過變換條件或生活情境測驗觀念是否真正理解。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請不用看公式，用自己的話說出「統計四分位數、盒狀圖與古典機率」的核心原理，並說明解這類題目第一步要先找什麼條件。",
    "feynmanKeywords": [
      "統計四分位數",
      "盒狀圖",
      "古典機率",
      "全距"
    ],
    "edges": [
      {
        "targetId": "math-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "四分位距 $\\text{IQR} = Q_3 - Q_1$（代表中間 50% 資料的分散度）",
      "古典機率 $P(A) = \\dfrac{\\text{符合條件的事件數}}{\\text{全部等可能情形數}}$"
    ],
    "realLifeScenarios": [
      {
        "title": "兩班段考成績盒狀圖比較",
        "scenario": "甲班中位數較高但箱子很長，代表整體平均較高但同學程度落差大；乙班箱子短代表分數集中穩定。",
        "takeaway": "盒狀圖只看得出 25%/50%/75% 位置，看不出「算術平均數」與「確切人數」！"
      }
    ]
  },
  {
    "id": "soc-7a-3",
    "subjectId": "social",
    "semester": "7A",
    "subDiscipline": "歷史",
    "unitTitle": "歷史：史前台灣、大航海時代與鄭氏／清領前期",
    "curriculumCode": "歷 Aa-Ⅳ-1 / 歷 Ba-Ⅳ-1",
    "title": "歷史：史前台灣、大航海時代與鄭氏／清領前期",
    "summary": "整合 7A「歷史：史前台灣、大航海時代與鄭氏／清領前期」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "史前文化與原住民族社會",
      "荷蘭、西班牙大航海轉口貿易與鄭氏治台",
      "清領前期渡臺禁令、拓墾水圳與分類械鬥",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「歷史：史前台灣、大航海時代與鄭氏／清領前期」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「歷史：史前台灣、大航海時代與鄭氏／清領前期」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "歷史",
      "史前台灣",
      "大航海時代",
      "鄭氏"
    ],
    "edges": [
      {
        "targetId": "soc-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-7b-3",
    "subjectId": "social",
    "semester": "7B",
    "subDiscipline": "公民",
    "unitTitle": "公民：社會規範、多元文化與社會福利制度",
    "curriculumCode": "公 Ac-Ⅳ-1 / 公 Ad-Ⅳ-2",
    "title": "公民：社會規範、多元文化與社會福利制度",
    "summary": "整合 7B「公民：社會規範、多元文化與社會福利制度」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "風俗習慣、倫理道德、宗教信仰與法律差異",
      "志願結社、媒體識讀與公共意見",
      "社會保險（健保、勞保）與社會救助",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「公民：社會規範、多元文化與社會福利制度」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「公民：社會規範、多元文化與社會福利制度」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "公民",
      "社會規範",
      "多元文化",
      "社會福利制度"
    ],
    "edges": [
      {
        "targetId": "soc-7a-2",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-8a-3",
    "subjectId": "social",
    "semester": "8A",
    "subDiscipline": "公民",
    "unitTitle": "公民：國家主權、憲法基本權與中央／地方政府",
    "curriculumCode": "公 Ba-Ⅳ-1 / 公 Bb-Ⅳ-1",
    "title": "公民：國家主權、憲法基本權與中央／地方政府",
    "summary": "整合 8A「公民：國家主權、憲法基本權與中央／地方政府」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "國家四要素與主權在民原則",
      "五權分立（行政、立法、司法、考試、監察）職權與制衡",
      "中央與地方均權制度及地方自治",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「公民：國家主權、憲法基本權與中央／地方政府」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「公民：國家主權、憲法基本權與中央／地方政府」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "公民",
      "國家主權",
      "憲法基本權",
      "中央"
    ],
    "edges": [
      {
        "targetId": "soc-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-8b-3",
    "subjectId": "social",
    "semester": "8B",
    "subDiscipline": "歷史",
    "unitTitle": "歷史：中華民國建立、二戰東亞與當代兩岸關係",
    "curriculumCode": "歷 Ia-Ⅳ-2 / 歷 Ja-Ⅳ-1",
    "title": "歷史：中華民國建立、二戰東亞與當代兩岸關係",
    "summary": "整合 8B「歷史：中華民國建立、二戰東亞與當代兩岸關係」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "北洋軍閥、五四運動與國民政府北伐訓政",
      "中日戰爭與國共內戰",
      "戰後中國經濟改革與東亞區域互動",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「歷史：中華民國建立、二戰東亞與當代兩岸關係」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「歷史：中華民國建立、二戰東亞與當代兩岸關係」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "歷史",
      "中華民國建立",
      "二戰東亞",
      "當代兩岸關係"
    ],
    "edges": [
      {
        "targetId": "soc-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-9a-2",
    "subjectId": "social",
    "semester": "9A",
    "subDiscipline": "歷史",
    "unitTitle": "歷史：古文明、文藝復興、地理大發現與工業革命",
    "curriculumCode": "歷 Ma-Ⅳ-1 / 歷 Na-Ⅳ-1",
    "title": "歷史：古文明、文藝復興、地理大發現與工業革命",
    "summary": "整合 9A「歷史：古文明、文藝復興、地理大發現與工業革命」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "古希臘羅馬與三大宗教起源",
      "文藝復興、宗教改革、地理大發現與啟蒙運動",
      "工業革命、民族主義與新帝國主義擴張",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「歷史：古文明、文藝復興、地理大發現與工業革命」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「歷史：古文明、文藝復興、地理大發現與工業革命」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "歷史",
      "古文明",
      "文藝復興",
      "地理大發現"
    ],
    "edges": [
      {
        "targetId": "soc-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-9a-3",
    "subjectId": "social",
    "semester": "9A",
    "subDiscipline": "公民",
    "unitTitle": "公民：選舉投票、政黨政治與消費者權益",
    "curriculumCode": "公 Bc-Ⅳ-1 / 公 Da-Ⅳ-1",
    "title": "公民：選舉投票、政黨政治與消費者權益",
    "summary": "整合 9A「公民：選舉投票、政黨政治與消費者權益」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "普通、平等、直接、無記名四大選舉原則與單一選區兩票制",
      "稀少性、選擇與機會成本基本定義",
      "契約自由與網路購物七日鑑賞期",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「公民：選舉投票、政黨政治與消費者權益」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「公民：選舉投票、政黨政治與消費者權益」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "公民",
      "選舉投票",
      "政黨政治",
      "消費者權益"
    ],
    "edges": [
      {
        "targetId": "soc-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-9b-2",
    "subjectId": "social",
    "semester": "9B",
    "subDiscipline": "地理",
    "unitTitle": "地理：非洲、大洋洲、兩極地區與全球化議題",
    "curriculumCode": "地 Cc-Ⅳ-1 / 地 Da-Ⅳ-1",
    "title": "地理：非洲、大洋洲、兩極地區與全球化議題",
    "summary": "整合 9B「地理：非洲、大洋洲、兩極地區與全球化議題」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "非洲高原地形、熱帶氣候對稱分布與經濟轉型",
      "澳洲農牧礦產與紐西蘭冰河地形",
      "全球暖化、碳排放與永續發展",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「地理：非洲、大洋洲、兩極地區與全球化議題」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「地理：非洲、大洋洲、兩極地區與全球化議題」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "地理",
      "非洲",
      "大洋洲",
      "兩極地區"
    ],
    "edges": [
      {
        "targetId": "soc-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "soc-9b-3",
    "subjectId": "social",
    "semester": "9B",
    "subDiscipline": "歷史",
    "unitTitle": "歷史：兩次世界大戰、冷戰格局與當代全球化",
    "curriculumCode": "歷 Oa-Ⅳ-1 / 歷 Pa-Ⅳ-1",
    "title": "歷史：兩次世界大戰、冷戰格局與當代全球化",
    "summary": "整合 9B「歷史：兩次世界大戰、冷戰格局與當代全球化」的時空脈絡與因果關係，培養會考圖表判讀與跨領域社會素養。",
    "keyPoints": [
      "一戰、經濟大恐慌與極權興起、二戰與聯合國成立",
      "美蘇冷戰（北約 vs 華沙）與韓戰越戰對東亞影響",
      "冷戰結束後歐洲統合與多元文化衝突",
      "會考解題心法：先鎖定題幹中的「時間點、地理區域或法規制度」關鍵詞，再比對因果邏輯與圖表數據。"
    ],
    "misconceptions": [
      "複習「歷史：兩次世界大戰、冷戰格局與當代全球化」時切忌死背零散名詞，應將事件／制度放回時間軸或空間分布圖中理解前因後果。",
      "作答素養題組時，所有推論都必須有題文或圖表證據支持，避免用個人刻板印象作答。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用因果關係（「因為……所以……」）向同學解釋「歷史：兩次世界大戰、冷戰格局與當代全球化」中最重要的一個歷史事件、地理現象或公民制度。",
    "feynmanKeywords": [
      "歷史",
      "兩次世界大戰",
      "冷戰格局",
      "當代全球化"
    ],
    "edges": [
      {
        "targetId": "soc-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "社會素養口訣：先鎖定「時空座標（年代／地區／法規）」，再驗證「因果箭頭」方向是否顛倒"
    ]
  },
  {
    "id": "sci-7a-3",
    "subjectId": "science",
    "semester": "7A",
    "subDiscipline": "生物",
    "unitTitle": "養分、酵素與植物光合作用",
    "curriculumCode": "Bb-Ⅳ-2 / Dc-Ⅳ-1",
    "title": "養分、酵素與植物光合作用",
    "summary": "掌握 7A「養分、酵素與植物光合作用」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "醣類、蛋白質、脂質消化與酵素專一性／溫酸鹼影響",
      "葉片構造與光合作用（光反應＋暗反應）",
      "人體消化系統與小腸絨毛吸收",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「養分、酵素與植物光合作用」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「養分、酵素與植物光合作用」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "養分",
      "酵素",
      "植物光合作用",
      "醣類"
    ],
    "edges": [
      {
        "targetId": "sci-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "光合作用：$\\text{水} + \\text{二氧化碳} \\xrightarrow{\\text{光能／葉綠體}} \\text{葡萄糖} + \\text{氧氣} + \\text{水}$",
      "澱粉檢驗：碘液由黃褐色變藍黑色；葡萄糖檢驗：本氏液隔水加熱由藍變綠／黃／橙／紅"
    ],
    "realLifeScenarios": [
      {
        "title": "發燒為何會沒食慾？",
        "scenario": "人體消化酵素最適溫度約 $37^\\circ\\text{C}$，發燒使體溫過高導致酵素活性下降，消化速度變慢。",
        "takeaway": "低溫只會「暫時抑制」酵素活性，高溫則會使蛋白質變性而「永久失活」！"
      }
    ]
  },
  {
    "id": "sci-7b-3",
    "subjectId": "science",
    "semester": "7B",
    "subDiscipline": "生物",
    "unitTitle": "孟德爾遺傳法則、突變與生物技術",
    "curriculumCode": "Fc-Ⅳ-3 / Fd-Ⅳ-1",
    "title": "孟德爾遺傳法則、突變與生物技術",
    "summary": "掌握 7B「孟德爾遺傳法則、突變與生物技術」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "顯隱性基因、棋盤方格機率計算與人類 ABO 血型遺傳",
      "性染色體（XX / XY）決定性別與遺傳諮詢概念",
      "基因突變與基因轉殖應用",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「孟德爾遺傳法則、突變與生物技術」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「孟德爾遺傳法則、突變與生物技術」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "孟德爾遺傳法則",
      "突變",
      "生物技術",
      "顯隱性基因"
    ],
    "edges": [
      {
        "targetId": "sci-7b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "顯隱性雜交：$Aa \\times Aa \\rightarrow 1\\,AA : 2\\,Aa : 1\\,aa$（表現型 $3:1$）",
      "人類性別決定：母親卵子只提供 $X$，父親精子提供 $X$ 或 $Y$，每胎生男生女機率皆為 $\\dfrac{1}{2}$"
    ],
    "realLifeScenarios": [
      {
        "title": "ABO 血型親子鑑定推論",
        "scenario": "A 型（$I^A i$）與 B 型（$I^B i$）父母，透過棋盤方格可知子代有可能生出 A、B、AB、O 四種任何血型！",
        "takeaway": "判斷血型可能性時，一定要把「異型合子 $I^A i$、$I^B i$」考慮進去。"
      }
    ]
  },
  {
    "id": "sci-8a-3",
    "subjectId": "science",
    "semester": "8A",
    "subDiscipline": "理化",
    "unitTitle": "波動、聲音與光學透鏡成像",
    "curriculumCode": "Ba-Ⅳ-1 / Ba-Ⅳ-2",
    "title": "波動、聲音與光學透鏡成像",
    "summary": "掌握 8A「波動、聲音與光學透鏡成像」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "波速 $v = f \\\\times \\\\lambda$、聲波回聲與音調響度音色",
      "光的反射（平面鏡）與折射（全反射、視深）",
      "凸透鏡與凹透鏡成像規律、近視遠視矯正",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「波動、聲音與光學透鏡成像」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「波動、聲音與光學透鏡成像」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "波動",
      "聲音",
      "光學透鏡成像",
      "波速"
    ],
    "edges": [
      {
        "targetId": "sci-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "波速公式：$v = f \\times \\lambda = \\dfrac{\\lambda}{T}$",
      "聲速（空氣中）：$v \\approx 331 + 0.6T\\text{ (m/s)}$",
      "凸透鏡成像口訣：物近像遠像變大（實像區）"
    ],
    "realLifeScenarios": [
      {
        "title": "近視與遠視眼鏡選擇",
        "scenario": "近視是成像在視網膜前方，須配戴「凹透鏡」發散光線使像後移；遠視／老花則配戴「凸透鏡」會聚光線。",
        "takeaway": "凹透鏡不論物距遠近，永遠只成「正立縮小虛像」！"
      }
    ]
  },
  {
    "id": "sci-8b-2",
    "subjectId": "science",
    "semester": "8B",
    "subDiscipline": "理化",
    "unitTitle": "電解質、酸鹼鹽與有機化合物",
    "curriculumCode": "Jc-Ⅳ-1 / Jd-Ⅳ-1",
    "title": "電解質、酸鹼鹽與有機化合物",
    "summary": "掌握 8B「電解質、酸鹼鹽與有機化合物」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "電解質解離、pH 值與氫離子濃度 10 倍關係",
      "酸鹼中和放熱反應與指示劑變色、反應速率影響因素",
      "烴類、醇類、有機酸、酯化反應與聚合物",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「電解質、酸鹼鹽與有機化合物」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「電解質、酸鹼鹽與有機化合物」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "電解質",
      "酸鹼鹽",
      "有機化合物",
      "電解質解離"
    ],
    "edges": [
      {
        "targetId": "sci-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "$[\\text{H}^+] = 10^{-\\text{pH}}\\,\\text{M}$；pH 每差 1，$[\\text{H}^+]$ 差 10 倍",
      "酸鹼中和：$\\text{H}^+ + \\text{OH}^- \\rightarrow \\text{H}_2\\text{O} + \\text{熱量}$（放熱反應）"
    ],
    "realLifeScenarios": [
      {
        "title": "胃酸過多吃胃藥（制酸劑）",
        "scenario": "胃藥含弱鹼性物質（如碳酸氫鈉或氫氧化鋁），可中和過多胃酸（鹽酸），使胃液 pH 值上升。",
        "takeaway": "酸液稀釋時 pH 值會趨近 7，但永遠不會大於 7 變成鹼性！"
      }
    ]
  },
  {
    "id": "sci-8b-3",
    "subjectId": "science",
    "semester": "8B",
    "subDiscipline": "理化",
    "unitTitle": "力與平衡、壓力與阿基米德浮力",
    "curriculumCode": "Ka-Ⅳ-1 / Ka-Ⅳ-2",
    "title": "力與平衡、壓力與阿基米德浮力",
    "summary": "掌握 8B「力與平衡、壓力與阿基米德浮力」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "虎克定律、兩力平衡與靜／動摩擦力判別",
      "固體壓力 $P = \\\\dfrac{F}{A}$、液體壓力 $P = h \\\\times D$ 與大氣壓力",
      "浮力 $B = V_{\\\\text{排}} \\\\times D_{\\\\text{液}}$（浮體 $B = W$ vs 沉體 $B < W$）",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「力與平衡、壓力與阿基米德浮力」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「力與平衡、壓力與阿基米德浮力」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "平衡",
      "壓力",
      "阿基米德浮力",
      "虎克定律"
    ],
    "edges": [
      {
        "targetId": "sci-8b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "固體壓力 $P = \\dfrac{F}{A}$；液體壓力 $P = h \\times D$",
      "浮體浮力 $B = W_{\\text{物}}$；沉體浮力 $B = V_{\\text{物}} \\times D_{\\text{液}}$"
    ],
    "realLifeScenarios": [
      {
        "title": "貨輪從淡水河駛入海水",
        "scenario": "船隻始終為浮體，故所受浮力等於船重「維持不變」；因海水密度較大，吃水線變淺（沒入體積變小）。",
        "takeaway": "判斷浮力第一秒先問：「是浮體還是沉體？」浮體直接看物重！"
      }
    ]
  },
  {
    "id": "sci-9a-2",
    "subjectId": "science",
    "semester": "9A",
    "subDiscipline": "理化",
    "unitTitle": "功、功率、簡單機械與力學能守恆",
    "curriculumCode": "Ba-Ⅳ-4 / Ka-Ⅳ-5",
    "title": "功、功率、簡單機械與力學能守恆",
    "summary": "掌握 9A「功、功率、簡單機械與力學能守恆」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "$W = F \\\\times S$（平行才作功）與功率 $P = \\\\dfrac{W}{t}$",
      "槓桿、滑輪與斜面省力不省功原則",
      "動能 $\\\\dfrac{1}{2}mv^2$、重力位能 $mgh$ 與力學能守恆",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「功、功率、簡單機械與力學能守恆」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「功、功率、簡單機械與力學能守恆」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "功率",
      "簡單機械",
      "力學能守恆",
      "times"
    ],
    "edges": [
      {
        "targetId": "sci-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "作功 $W = F \\times S$（力與位移須平行）；功率 $P = \\dfrac{W}{t}$",
      "動能 $E_k = \\dfrac{1}{2}mv^2$；重力位能 $U = mgh$"
    ],
    "realLifeScenarios": [
      {
        "title": "提書包水平等速走進教室",
        "scenario": "手對書包施力向上，但書包位移方向水平，兩者互相垂直（$90^\\circ$），故手對書包作功為 $0$！",
        "takeaway": "簡單機械（滑輪、槓桿、斜面）可以省力或省時，但永遠「不能省功」！"
      }
    ]
  },
  {
    "id": "sci-9a-3",
    "subjectId": "science",
    "semester": "9A",
    "subDiscipline": "地球科學",
    "unitTitle": "靜電、歐姆定律與地科（岩石、板塊與天文）",
    "curriculumCode": "Ia-Ⅳ-1 / Eb-Ⅳ-1",
    "title": "靜電、歐姆定律與地科（岩石、板塊與天文）",
    "summary": "掌握 9A「靜電、歐姆定律與地科（岩石、板塊與天文）」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "摩擦起電、感應起電、串並聯電路與 V = IR",
      "三大岩類、外營力地形與台灣板塊構造地震帶",
      "太陽系、晝夜四季、月相盈虧、日月食與潮汐",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「靜電、歐姆定律與地科（岩石、板塊與天文）」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「靜電、歐姆定律與地科（岩石、板塊與天文）」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "靜電",
      "歐姆定律",
      "地科",
      "岩石"
    ],
    "edges": [
      {
        "targetId": "sci-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ]
  },
  {
    "id": "sci-9b-2",
    "subjectId": "science",
    "semester": "9B",
    "subDiscipline": "地球科學",
    "unitTitle": "大氣組成、天氣系統與全球氣候變遷",
    "curriculumCode": "Ec-Ⅳ-1 / Ed-Ⅳ-1",
    "title": "大氣組成、天氣系統與全球氣候變遷",
    "summary": "掌握 9B「大氣組成、天氣系統與全球氣候變遷」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "高氣壓／低氣壓氣流旋轉方向、鋒面（冷暖滯留鋒）",
      "台灣四季天氣（梅雨、颱風、東北季風）與等壓線判讀",
      "溫室效應、聖嬰現象與永續能源",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「大氣組成、天氣系統與全球氣候變遷」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「大氣組成、天氣系統與全球氣候變遷」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "大氣組成",
      "天氣系統",
      "全球氣候變遷",
      "高氣壓"
    ],
    "edges": [
      {
        "targetId": "sci-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "電功率 $P = I \\times V = I^2 R = \\dfrac{V^2}{R}$",
      "1 度電 $= 1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J}$"
    ],
    "realLifeScenarios": [
      {
        "title": "延長線同時插電鍋與吹風機跳電",
        "scenario": "家用插座皆為並聯，高功率電器同時使用使總電流 $I_{\\text{總}} = I_1 + I_2$ 超過保險絲安全上限而斷電。",
        "takeaway": "度數是「電能」單位（千瓦×小時），不是電功率單位！"
      }
    ]
  },
  {
    "id": "sci-9b-3",
    "subjectId": "science",
    "semester": "9B",
    "subDiscipline": "理化",
    "unitTitle": "自然科實驗探究與跨單元素養題組",
    "curriculumCode": "INa-Ⅳ-1",
    "title": "自然科實驗探究與跨單元素養題組",
    "summary": "掌握 9B「自然科實驗探究與跨單元素養題組」的科學原理、實驗變因控制與圖表數據分析，直擊會考自然科素養題。",
    "keyPoints": [
      "實驗控制變因檢核與數據圖表誤差分析",
      "生物＋理化＋地科跨領域情境題實戰",
      "歷屆會考高頻計算與觀念題總整理",
      "會考解題心法：看實驗題先分清「操作變因、控制變因、應變變因」，看圖表題先確認橫縱軸物理量與單位。"
    ],
    "misconceptions": [
      "在「自然科實驗探究與跨單元素養題組」題型中，常因未看清圖表座標軸單位或混淆相關概念（如速率與加速度、質量與重量）而失分。",
      "自然科強調「證據與變因控制」，若實驗同時改變兩個以上條件，便無法得出單一因果結論。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用生活中的一個實際現象舉例說明「自然科實驗探究與跨單元素養題組」的科學原理，並指出實驗中必須固定不變的控制變因。",
    "feynmanKeywords": [
      "自然科實驗探究",
      "跨單元素養題組",
      "實驗控制變因檢核",
      "數據圖表誤差分析"
    ],
    "edges": [
      {
        "targetId": "sci-9b-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "北半球氣流口訣：高氣壓「順時針外流、中心下沉、晴朗」；低氣壓「逆時針內流、中心上升、陰雨」",
      "等壓線越密集，水平氣壓梯度力越大、風速越強"
    ],
    "realLifeScenarios": [
      {
        "title": "台灣五六月梅雨季成因",
        "scenario": "北方大陸冷氣團與南方太平洋暖氣團勢力相當在台灣上空形成「滯留鋒」，帶來連日陰雨。",
        "takeaway": "冷鋒過境後氣溫驟降、氣壓上升；暖鋒過境後氣溫回升。"
      }
    ]
  },
  {
    "id": "wri-7a-2",
    "subjectId": "writing",
    "semester": "7A",
    "subDiscipline": "記敘抒情",
    "unitTitle": "「展示而非告知」五感描寫法",
    "curriculumCode": "寫-Ⅳ-1",
    "title": "「展示而非告知」五感描寫法",
    "summary": "訓練 7A「「展示而非告知」五感描寫法」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "用動作、神情、聲音取代空泛情緒形容詞",
      "運用基礎譬喻與擬人增添畫面感",
      "正確標點符號與段落縮排格式",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「「展示而非告知」五感描寫法」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「「展示而非告知」五感描寫法」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "用動作",
      "神情",
      "運用基礎譬喻",
      "擬人增添畫面感"
    ],
    "edges": [
      {
        "targetId": "wri-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-7b-1",
    "subjectId": "writing",
    "semester": "7B",
    "subDiscipline": "記敘抒情",
    "unitTitle": "人物描寫與情感轉折",
    "curriculumCode": "寫-Ⅳ-1",
    "title": "人物描寫與情感轉折",
    "summary": "訓練 7B「人物描寫與情感轉折」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "透過具體小動作與口頭禪立體化人物",
      "事件衝突與內心轉折的慢動作放大寫法",
      "結尾點出體悟而不說教",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「人物描寫與情感轉折」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「人物描寫與情感轉折」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "人物描寫",
      "情感轉折",
      "透過具體小動作",
      "口頭禪立體化人物"
    ],
    "edges": [
      {
        "targetId": "wri-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-7b-2",
    "subjectId": "writing",
    "semester": "7B",
    "subDiscipline": "記敘抒情",
    "unitTitle": "個人專屬素材庫整理",
    "curriculumCode": "寫-Ⅳ-1",
    "title": "個人專屬素材庫整理",
    "summary": "訓練 7B「個人專屬素材庫整理」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "整理親情、友情、挫折成長、校園日常四類萬用素材",
      "將同一素材依不同題目角度靈活改寫",
      "目標穩定寫滿 450～550 字",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「個人專屬素材庫整理」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「個人專屬素材庫整理」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "整理親情",
      "友情",
      "挫折成長",
      "目標穩定寫滿"
    ],
    "edges": [
      {
        "targetId": "wri-7a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-8a-2",
    "subjectId": "writing",
    "semester": "8A",
    "subDiscipline": "論說思辨",
    "unitTitle": "吸睛破題與首尾呼應技巧",
    "curriculumCode": "寫-Ⅳ-2",
    "title": "吸睛破題與首尾呼應技巧",
    "summary": "訓練 8A「吸睛破題與首尾呼應技巧」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "場景切入法、設問法、對比破題法（告別老套開頭）",
      "過渡句銜接段落使文氣流暢",
      "結尾回扣開頭意象並昇華觀點",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「吸睛破題與首尾呼應技巧」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「吸睛破題與首尾呼應技巧」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "吸睛破題",
      "首尾呼應技巧",
      "場景切入法",
      "設問法"
    ],
    "edges": [
      {
        "targetId": "wri-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-8b-1",
    "subjectId": "writing",
    "semester": "8B",
    "subDiscipline": "論說思辨",
    "unitTitle": "夾敘夾議：敘事與思辨雙軌並進",
    "curriculumCode": "寫-Ⅳ-2",
    "title": "夾敘夾議：敘事與思辨雙軌並進",
    "summary": "訓練 8B「夾敘夾議：敘事與思辨雙軌並進」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "以具體經驗引出深刻觀點（最易拿 5～6 級分的文體）",
      "長短句交錯控制文章節奏",
      "精準用詞替換口語化贅字",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「夾敘夾議：敘事與思辨雙軌並進」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「夾敘夾議：敘事與思辨雙軌並進」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "夾敘夾議",
      "敘事",
      "思辨雙軌並進",
      "最易拿"
    ],
    "edges": [
      {
        "targetId": "wri-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-8b-2",
    "subjectId": "writing",
    "semester": "8B",
    "subDiscipline": "論說思辨",
    "unitTitle": "常見錯別字、病句與詞彙升級",
    "curriculumCode": "寫-Ⅳ-2",
    "title": "常見錯別字、病句與詞彙升級",
    "summary": "訓練 8B「常見錯別字、病句與詞彙升級」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "主謂搭配不當、成分殘缺與重複累贅修正",
      "4 級分 → 5 級分範文對照拆解",
      "自我檢查清單建立",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「常見錯別字、病句與詞彙升級」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「常見錯別字、病句與詞彙升級」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "常見錯別字",
      "病句",
      "詞彙升級",
      "主謂搭配不當"
    ],
    "edges": [
      {
        "targetId": "wri-8a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-9a-2",
    "subjectId": "writing",
    "semester": "9A",
    "subDiscipline": "圖表引導",
    "unitTitle": "心測中心 1～6 級分規準深度對照",
    "curriculumCode": "寫-Ⅳ-3",
    "title": "心測中心 1～6 級分規準深度對照",
    "summary": "訓練 9A「心測中心 1～6 級分規準深度對照」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "立意取材、結構組織、遣詞造句、錯別字四大指標",
      "解析歷屆 6 級分官方範文亮點",
      "AI 即時批改與逐段升分改寫訓練",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「心測中心 1～6 級分規準深度對照」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「心測中心 1～6 級分規準深度對照」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "心測中心",
      "級分規準深度對照",
      "立意取材",
      "結構組織"
    ],
    "edges": [
      {
        "targetId": "wri-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  },
  {
    "id": "wri-9b-1",
    "subjectId": "writing",
    "semester": "9B",
    "subDiscipline": "圖表引導",
    "unitTitle": "50 分鐘考場配速與審題防呆",
    "curriculumCode": "寫-Ⅳ-3",
    "title": "50 分鐘考場配速與審題防呆",
    "summary": "訓練 9B「50 分鐘考場配速與審題防呆」，對照會考寫作測驗 1～6 級分規準，系統提升審題立意、結構組織與細節描寫力。",
    "keyPoints": [
      "7 分鐘審題列大綱 → 38 分鐘寫作 → 5 分鐘錯別字與標點檢查",
      "版面整潔、段落比例均衡與 550～650 字黃金篇幅",
      "歷屆會考真題全真模擬批改",
      "會考高分心法：寫作首重「切題＋具體細節＋個人反思」，避免空泛喊口號或流水帳式平鋪直敘。"
    ],
    "misconceptions": [
      "練習「50 分鐘考場配速與審題防呆」時，切忌把時間全花在堆砌華麗詞藻卻忽略段落扣題與真實生活細節。",
      "務必預留 5 分鐘回頭檢查錯別字、標點符號與段落比例，避免非戰之罪拉低級分。"
    ],
    "capFrequency": "high",
    "feynmanPrompt": "請用自己的話說明「50 分鐘考場配速與審題防呆」為什麼能幫助作文從 4 級分突破到 5～6 級分，並舉一個具體寫作技巧。",
    "feynmanKeywords": [
      "分鐘考場配速",
      "審題防呆",
      "分鐘審題列大綱",
      "分鐘寫作"
    ],
    "edges": [
      {
        "targetId": "wri-9a-1",
        "type": "extension",
        "reason": "串聯同領域核心整合單元，對照歷屆會考真題與進階考點。"
      }
    ],
    "formulasOrRules": [
      "會考 5～6 級分公式：精準破題（100字）→ 具體五感事件（250字）→ 觀點轉折與反思（150字）→ 餘韻結尾（80字）"
    ]
  }
];
