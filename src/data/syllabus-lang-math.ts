import type { Semester, SubjectId } from "@/types/edu";

export interface SyllabusChapter {
  title: string;
  code: string;
  subDiscipline?: string;
  topics: string[];
  linkedNodeId?: string;
}

export interface SemesterSubjectSyllabus {
  semester: Semester;
  subjectId: SubjectId;
  theme: string;
  chapters: SyllabusChapter[];
}

export const SYLLABUS_LANG_MATH: SemesterSubjectSyllabus[] = [
  // ==================== 國文 (7A ~ 9B) ====================
  {
    semester: "7A",
    subjectId: "chinese",
    theme: "語文基礎扎根：形音義、基礎修辭與記敘抒情文閱讀",
    chapters: [
      {
        title: "字音字形與詞彙結構",
        code: "Ab-Ⅳ-1 / Ab-Ⅳ-3",
        subDiscipline: "語文常識",
        topics: ["一字多音與同音異字辨析", "六書造字原則入門（象形、指事、會意、形聲）", "詞性辨識與偏義複詞"],
        linkedNodeId: "chi-7a-1",
      },
      {
        title: "基礎修辭與句型分析",
        code: "Ac-Ⅳ-2",
        subDiscipline: "語文常識",
        topics: ["譬喻（明喻、暗喻、略喻、借喻）", "轉化（擬人、擬物）與誇飾、排比", "敘事句、表態句、有無句、判斷句四大基本句型"],
        linkedNodeId: "chi-7a-1",
      },
      {
        title: "現代記敘文與古典小品入門",
        code: "Ad-Ⅳ-1 / Be-Ⅳ-1",
        subDiscipline: "白話閱讀",
        topics: ["順敘、倒敘、插敘與人物刻畫", "《論語》選讀與《世說新語》短篇文言入門", "標點符號正確運用"],
        linkedNodeId: "chi-7a-1",
      },
    ],
  },
  {
    semester: "7B",
    subjectId: "chinese",
    theme: "文言文語感建立與現代詩、說明文解析",
    chapters: [
      {
        title: "文言文高頻虛詞與古今異義",
        code: "Ad-Ⅳ-2 / Ab-Ⅳ-4",
        subDiscipline: "文言文",
        topics: ["之、乎、者、也、以、於、為常見用法", "古今異義詞（走、去、妻子、絕境）", "文言省略主語與賓語還原"],
        linkedNodeId: "chi-7b-1",
      },
      {
        title: "古典寓言與敘事短文",
        code: "Ad-Ⅳ-2",
        subDiscipline: "文言文",
        topics: ["《戰國策》、《孟子》、《韓非子》寓言寓意推論", "人物對話語氣與立場辨識", "成語典故與正確語境運用"],
        linkedNodeId: "chi-7b-1",
      },
      {
        title: "現代詩意象與說明文架構",
        code: "Ad-Ⅳ-1 / Bc-Ⅳ-1",
        subDiscipline: "白話閱讀",
        topics: ["新詩象徵、意象與留白手法", "說明文舉例、分類、比較與數據呈現", "工具書查檢與部首檢字"],
        linkedNodeId: "chi-7b-1",
      },
    ],
  },
  {
    semester: "8A",
    subjectId: "chinese",
    theme: "近體詩格律、書法漢字文化與論說文思辨",
    chapters: [
      {
        title: "近體詩（絕句、律詩）與對聯格律",
        code: "Ad-Ⅳ-1 / Cc-Ⅳ-1",
        subDiscipline: "語文常識",
        topics: ["絕句與律詩字數、押韻、頷頸對仗規則", "平仄判讀與春聯上下聯貼法（仄起平收）", "古典詩詞季節與節慶意象判讀"],
        linkedNodeId: "chi-8a-1",
      },
      {
        title: "經典散文與山水遊記",
        code: "Ad-Ⅳ-2",
        subDiscipline: "文言文",
        topics: ["陶淵明、柳宗元、蘇軾遊記寫景與寄情", "移步換形與定點描寫", "借景抒情與託物言志比較"],
        linkedNodeId: "chi-8a-1",
      },
      {
        title: "論說文三要素與邏輯推論",
        code: "Bd-Ⅳ-1",
        subDiscipline: "白話閱讀",
        topics: ["論點、論據、論證結構拆解", "正反舉例、類比推論與歸納演繹", "書法字體演變（甲骨、金文、篆、隸、楷、行、草）"],
        linkedNodeId: "chi-8a-1",
      },
    ],
  },
  {
    semester: "8B",
    subjectId: "chinese",
    theme: "長篇文言敘事、樂府古詩與章回小說",
    chapters: [
      {
        title: "課外文言文斷句與人物評價",
        code: "Be-Ⅳ-2 / Ad-Ⅳ-2",
        subDiscipline: "文言文",
        topics: ["《史記》人物列傳與敘事脈絡抓取", "轉折詞（然、而、顧）與因果詞（遂、乃、故）定位主旨", "文言倒裝句與被動句式"],
        linkedNodeId: "chi-8b-1",
      },
      {
        title: "樂府詩、古體詩與詞曲入門",
        code: "Ad-Ⅳ-1",
        subDiscipline: "語文常識",
        topics: ["樂府詩（如〈木蘭詩〉）與近體詩格律差異", "宋詞（豪放派 vs 婉約派）與元曲特色", "借代、雙關、映襯、頂真等進階修辭"],
        linkedNodeId: "chi-8b-1",
      },
      {
        title: "古典章回小說與現代小說賞析",
        code: "Ad-Ⅳ-1",
        subDiscipline: "白話閱讀",
        topics: ["《水滸傳》、《三國演義》、《儒林外史》人物形象", "小說情節（開端、發展、高潮、結局）與視角", "跨文本人物比較"],
        linkedNodeId: "chi-8b-1",
      },
    ],
  },
  {
    semester: "9A",
    subjectId: "chinese",
    theme: "108 課綱長文素養閱讀、雙文本對照與經典總整理",
    chapters: [
      {
        title: "長文素養閱讀與圖表判讀",
        code: "Ad-Ⅳ-3 / Bc-Ⅳ-2",
        subDiscipline: "白話閱讀",
        topics: ["資訊圖表、統計數據與說明文本交叉驗證", "誘答選項四陷阱：無中生有、以偏概全、因果倒置、偷換概念", "先題後文快速定位證據句"],
        linkedNodeId: "chi-9a-1",
      },
      {
        title: "雙文本／多文本觀點比較",
        code: "Ad-Ⅳ-3",
        subDiscipline: "白話閱讀",
        topics: ["古今對讀（文言甲文＋白話乙文）主旨異同", "同一議題不同立場之論證比較", "跨領域科普／歷史／社會文本閱讀"],
        linkedNodeId: "chi-9a-1",
      },
      {
        title: "古典散文名篇與題辭應用文",
        code: "Bb-Ⅳ-3",
        subDiscipline: "語文常識",
        topics: ["〈出師表〉、〈陋室銘〉、〈愛蓮說〉、〈岳陽樓記〉核心主旨", "婚喪喜慶與各行各業實用題辭", "常見成語誤用辨析"],
        linkedNodeId: "chi-9a-1",
      },
    ],
  },
  {
    semester: "9B",
    subjectId: "chinese",
    theme: "國學常識總掃描與會考 70 分鐘實戰配速",
    chapters: [
      {
        title: "應用文：書信、便條、柬帖與稱謂",
        code: "Ab-Ⅳ-6 / Bb-Ⅳ-4",
        subDiscipline: "語文常識",
        topics: ["謙稱（家、舍）與尊稱（令）正確運用", "提稱語、結尾問候語與信封啟封詞", "年齡代稱（志學～期頤）與干支時辰"],
        linkedNodeId: "chi-9b-1",
      },
      {
        title: "會考全卷模擬與時間分配策略",
        code: "Ad-Ⅳ-4",
        subDiscipline: "白話閱讀",
        topics: ["42 題單題與題組 70 分鐘配速演練", "課外文言文題組秒殺斷句法", "歷屆會考高頻錯題總清零"],
        linkedNodeId: "chi-9b-1",
      },
    ],
  },

  // ==================== 英語 (7A ~ 9B) ====================
  {
    semester: "7A",
    subjectId: "english",
    theme: "基礎句型架構：Be 動詞、一般動詞現在式與進行式",
    chapters: [
      {
        title: "Be 動詞、人稱代名詞與指示代名詞",
        code: "B-Ⅳ-1 / B-Ⅳ-2",
        subDiscipline: "文法句型",
        topics: ["主格／所有格／受格變化", "Be 動詞肯定、否定與 Yes/No、Wh- 疑問句", "名詞單複數與冠詞 a / an / the"],
        linkedNodeId: "eng-7a-1",
      },
      {
        title: "現在進行式、祈使句與介系詞",
        code: "B-Ⅳ-2",
        subDiscipline: "文法句型",
        topics: ["be + V-ing 表此刻動作與動詞加 ing 規則", "祈使句（Don't / Let's）與場所介系詞 in/on/at/under", "There is / There are 句型與時間表達"],
        linkedNodeId: "eng-7a-1",
      },
      {
        title: "一般動詞現在簡單式與助動詞 can",
        code: "B-Ⅳ-2",
        subDiscipline: "文法句型",
        topics: ["第三人稱單數動詞變化（s / es / ies）", "助動詞 do / does 疑問與否定（後接原形動詞）", "can 表能力與請求"],
        linkedNodeId: "eng-7a-1",
      },
    ],
  },
  {
    semester: "7B",
    subjectId: "english",
    theme: "時間軸擴展：過去簡單式、未來式與頻率副詞",
    chapters: [
      {
        title: "頻率副詞、可數／不可數名詞與數量詞",
        code: "B-Ⅳ-3",
        subDiscipline: "文法句型",
        topics: ["always / usually / often / sometimes / seldom / never 句中位置", "How many / How much 與量詞 a cup of / two pieces of", "所有格代名詞（mine, yours, theirs）"],
        linkedNodeId: "eng-7b-1",
      },
      {
        title: "過去簡單式（Be 動詞與一般動詞）",
        code: "B-Ⅳ-3",
        subDiscipline: "文法句型",
        topics: ["was / were 與規則／不規則動詞過去式", "did 疑問與否定句（後接原形）", "過去時間副詞 yesterday, ... ago, last ..."],
        linkedNodeId: "eng-7b-1",
      },
      {
        title: "未來式與日期、天氣表達",
        code: "B-Ⅳ-3",
        subDiscipline: "文法句型",
        topics: ["will + V原形 與 be going to + V原形", "天氣主詞 It / We 與序數日期表達", "基礎對話聽力辨識（時間、價格、地點）"],
        linkedNodeId: "eng-7b-1",
      },
    ],
  },
  {
    semester: "8A",
    subjectId: "english",
    theme: "句型串聯核心：連接詞、不定詞／動名詞與花費動詞",
    chapters: [
      {
        title: "過去進行式與從屬連接詞",
        code: "B-Ⅳ-4 / B-Ⅳ-5",
        subDiscipline: "文法句型",
        topics: ["when / while 搭配過去進行式", "because / so 與 although / but 不可並用規則", "授與動詞（give / buy / send 雙受詞轉換）"],
        linkedNodeId: "eng-8a-1",
      },
      {
        title: "不定詞（to V）與動名詞（V-ing）",
        code: "B-Ⅳ-5",
        subDiscipline: "文法句型",
        topics: ["want / plan / decide + to V vs enjoy / practice / keep + V-ing", "虛主詞 It is + adj. + (for 人) + to V", "動名詞當主詞視為單數、介系詞後接 V-ing"],
        linkedNodeId: "eng-8a-1",
      },
      {
        title: "四大花費動詞與問路交通表達",
        code: "B-Ⅳ-5",
        subDiscipline: "文法句型",
        topics: ["spend / cost / take / pay 主詞與受詞搭配", "交通方式 by + 交通工具 vs take a + 交通工具", "實用生活告示與海報閱讀"],
        linkedNodeId: "eng-8a-1",
      },
    ],
  },
  {
    semester: "8B",
    subjectId: "english",
    theme: "修飾與補語深化：比較級最高級、感官與使役動詞",
    chapters: [
      {
        title: "形容詞與副詞比較級／最高級",
        code: "B-Ⅳ-6",
        subDiscipline: "文法句型",
        topics: ["原級 as...as、比較級 -er / more...than、最高級 the -est / most", "修飾比較級用 much / even / a lot（禁用 very）", "情狀副詞構成與動詞修飾"],
        linkedNodeId: "eng-8b-1",
      },
      {
        title: "連綴動詞、使役動詞與感官動詞",
        code: "B-Ⅳ-6",
        subDiscipline: "文法句型",
        topics: ["look / sound / smell / taste / feel + adj. / like N", "make / let / have + O + V原形；help + O + (to) V", "see / hear / watch / feel + O + V原形 / V-ing"],
        linkedNodeId: "eng-8b-1",
      },
      {
        title: "條件句 if 與不定代名詞",
        code: "B-Ⅳ-6",
        subDiscipline: "文法句型",
        topics: ["If 條件子句「以現在式代替未來式」", "one / another / the other / others / both / all / most of", "反身代名詞（myself, themselves）"],
        linkedNodeId: "eng-8b-1",
      },
    ],
  },
  {
    semester: "9A",
    subjectId: "english",
    theme: "會考重磅三大文法：現在完成式、被動語態與關係子句",
    chapters: [
      {
        title: "現在完成式與過去分詞（p.p.）",
        code: "B-Ⅳ-7 / B-Ⅳ-8",
        subDiscipline: "文法句型",
        topics: ["have / has + p.p. 表經驗、完成與持續", "since + 過去時間點 vs for + 一段時間", "have been to vs have gone to 辨析"],
        linkedNodeId: "eng-9a-1",
      },
      {
        title: "被動語態與名詞子句（that / whether / Wh-）",
        code: "B-Ⅳ-8",
        subDiscipline: "文法句型",
        topics: ["各時態被動語態（am/is/are, was/were, will be, has been + p.p.）", "間接問句語序（疑問詞 + 主詞 + 動詞）", "情緒形容詞 -ed（人感到）vs -ing（事物令人）"],
        linkedNodeId: "eng-9a-1",
      },
      {
        title: "關係子句（形容詞子句）與附和句",
        code: "B-Ⅳ-8",
        subDiscipline: "文法句型",
        topics: ["關係代名詞 who / which / that 主格與受格省略", "so...that / too...to / enough to 轉換", "倒裝附和句 So do I / Neither does he"],
        linkedNodeId: "eng-9a-1",
      },
    ],
  },
  {
    semester: "9B",
    subjectId: "english",
    theme: "2000 基礎字彙整合、長篇素養閱讀與會考英聽實戰",
    chapters: [
      {
        title: "會考英語聽力三大題型實戰",
        code: "Ae-Ⅳ-5",
        subDiscipline: "英語聽力",
        topics: ["辨識句意、基本問答、言談理解預讀技巧", "抓轉折詞（but / actually / however）避開干擾選項", "只播兩遍不可暫停之專注配速訓練"],
        linkedNodeId: "eng-9b-1",
      },
      {
        title: "長篇閱讀理解與克漏字高階推論",
        code: "Ae-Ⅳ-6",
        subDiscipline: "閱讀理解",
        topics: ["長句切分（快速找出關係子句與真正主動詞）", "Context Clues 上下文猜生字與作者態度判讀", "1200 核心單字與高頻片語總複習"],
        linkedNodeId: "eng-9b-1",
      },
    ],
  },

  // ==================== 數學 (7A ~ 9B) ====================
  {
    semester: "7A",
    subjectId: "math",
    theme: "負數運算、因倍數與一元一次方程式建模",
    chapters: [
      {
        title: "負數、數線、絕對值與科學記號",
        code: "N-7-1 / N-7-6 / N-7-8",
        subDiscipline: "數與代數",
        topics: [
          "正負數四則運算與數線距離 $|a - b|$",
          "指數律與科學記號 $a \\times 10^n$（$1 \\le a < 10$）",
          "括號與正負次方判別（$(-2)^2$ 與 $-2^2$）",
        ],
        linkedNodeId: "math-7a-1",
      },
      {
        title: "標準分解式、因倍數與分數四則",
        code: "N-7-2 / N-7-3",
        subDiscipline: "數與代數",
        topics: ["質數、合數與短除法標準分解式", "最大公因數與最小公倍數應用題", "負分數四則運算與乘方比較大小"],
        linkedNodeId: "math-7a-3",
      },
      {
        title: "一元一次方程式與應用問題",
        code: "A-7-1 / A-7-2 / A-7-3",
        subDiscipline: "數與代數",
        topics: ["以符號代表數與代數式化簡", "等量公理、移項法則與去分母", "距離速率、折數利潤、年齡分配應用列式"],
        linkedNodeId: "math-7a-2",
      },
    ],
  },
  {
    semester: "7B",
    subjectId: "math",
    theme: "二元聯立、直角坐標平面、比例與不等式",
    chapters: [
      {
        title: "二元一次聯立方程式與直角坐標",
        code: "A-7-4 / A-7-5 / G-7-1",
        subDiscipline: "函數與統計",
        topics: ["代入消去法與加減消去法", "直角坐標平面、象限與直線方程式 y = ax + b", "聯立解與兩直線交點／平行／重合關係"],
        linkedNodeId: "math-7b-1",
      },
      {
        title: "比與比例式、正反比",
        code: "N-7-9",
        subDiscipline: "數與代數",
        topics: ["內項乘積等於外項乘積、連比設 r 倍數", "正比（y = kx）與反比（xy = k）辨別與應用", "比例尺與地圖面積換算"],
        linkedNodeId: "math-7b-1",
      },
      {
        title: "一元一次不等式與統計圖表",
        code: "A-7-7 / D-7-1 / S-7-2",
        subDiscipline: "函數與統計",
        topics: ["不等式兩邊同乘除負數必須變號", "數線圖示解範圍與應用題整數解", "線對稱圖形、三視圖、平均數／中位數／眾數"],
        linkedNodeId: "math-7b-2",
      },
    ],
  },
  {
    semester: "8A",
    subjectId: "math",
    theme: "乘法公式、平方根畢氏定理、因式分解與一元二次方程式",
    chapters: [
      {
        title: "乘法公式與多項式四則運算",
        code: "A-8-1 / A-8-2 / A-8-3",
        subDiscipline: "數與代數",
        topics: ["和平方、差平方、平方差三大乘法公式", "多項式加減乘除與除法原理（被除式 = 除式×商式 + 餘式）", "分離係數法與缺項補 0"],
        linkedNodeId: "math-8a-1",
      },
      {
        title: "平方根運算與畢氏定理",
        code: "N-8-1 / N-8-2 / S-8-6",
        subDiscipline: "幾何",
        topics: ["平方根近似值、最簡根式與分母有理化", "畢氏定理 $a^2 + b^2 = c^2$ 與常用畢氏數", "坐標平面兩點距離公式與立體展開圖最短距離"],
        linkedNodeId: "math-8a-1",
      },
      {
        title: "因式分解與一元二次方程式",
        code: "A-8-4 / A-8-6 / A-8-7",
        subDiscipline: "數與代數",
        topics: ["提公因式、乘法公式分解、十字交乘法", "配方法與公式解、判別式 $D = b^2 - 4ac$", "一元二次方程式幾何與利潤應用題"],
        linkedNodeId: "math-8a-2",
      },
    ],
  },
  {
    semester: "8B",
    subjectId: "math",
    theme: "數列級數、函數、三角形全等與四邊形幾何證明",
    chapters: [
      {
        title: "等差數列、等差級數與等比數列",
        code: "N-8-3 / N-8-4 / N-8-6",
        subDiscipline: "數與代數",
        topics: ["等差第 $n$ 項 $a_n = a_1 + (n-1)d$ 與等差中項", "等差級數和 $S_n = \\dfrac{n(a_1 + a_n)}{2}$ 公式與圖形規律題", "等比數列公比與應用"],
        linkedNodeId: "math-8b-2",
      },
      {
        title: "線型函數與圖形",
        code: "F-8-1 / F-8-2",
        subDiscipline: "函數與統計",
        topics: ["一次函數 y = ax + b 與常數函數 y = c", "函數值代入與圖形平移觀察", "生活計費分段函數圖表判讀"],
        linkedNodeId: "math-8b-2",
      },
      {
        title: "三角形全等、尺規作圖與平行四邊形",
        code: "S-8-5 / S-8-8 / S-8-9",
        subDiscipline: "幾何",
        topics: ["SSS / SAS / ASA / AAS / RHS 全等性質與中垂線／角平分線性質", "三角形邊角關係（大邊對大角、兩邊和大於第三邊）", "平行線截角、平行四邊形、矩形、菱形、正方形、梯形判別"],
        linkedNodeId: "math-8b-1",
      },
    ],
  },
  {
    semester: "9A",
    subjectId: "math",
    theme: "相似形、圓形性質與幾何推理證明（會考幾何大軸）",
    chapters: [
      {
        title: "連比、平行線截比例線段與相似形",
        code: "S-9-1 / S-9-2 / S-9-3",
        subDiscipline: "幾何",
        topics: ["AA / SAS / SSS 相似判別與對應邊比例", "相似三角形面積比＝邊長比平方", "直角三角形母子相似與測量高度實戰"],
        linkedNodeId: "math-9a-1",
      },
      {
        title: "圓的點線關係、圓心角與圓周角",
        code: "S-9-5 / S-9-6 / S-9-7",
        subDiscipline: "幾何",
        topics: ["弦心距、切線垂直半徑與圓外切線段等長", "圓心角＝所對弧度、圓周角＝弧度一半、直徑對 90°", "圓內接四邊形對角互補"],
        linkedNodeId: "math-9a-2",
      },
      {
        title: "推理證明與三角形三心（外心／內心／重心）",
        code: "S-9-8 / S-9-9 / S-9-11",
        subDiscipline: "幾何",
        topics: ["幾何代數證明寫作規範（對應會考非選）", "外心（中垂線）、內心（角平分線、面積 $\\dfrac{1}{2}rs$）、重心（中線 $2:1$）", "直角與等腰三角形三心特殊位置"],
        linkedNodeId: "math-9a-2",
      },
    ],
  },
  {
    semester: "9B",
    subjectId: "math",
    theme: "二次函數、立體圖形、統計盒狀圖與古典機率",
    chapters: [
      {
        title: "二次函數圖形與最大／最小值",
        code: "F-9-1 / F-9-2",
        subDiscipline: "函數與統計",
        topics: ["頂點式 $y = a(x - h)^2 + k$ 開口方向、對稱軸與平移", "配方法求頂點與生活最大利潤／拋物線拱橋問題", "拋物線與 $x$ 軸交點個數判別"],
        linkedNodeId: "math-9b-1",
      },
      {
        title: "統計四分位數、盒狀圖與古典機率",
        code: "D-9-1 / D-9-2 / D-9-3",
        subDiscipline: "函數與統計",
        topics: ["全距、四分位距 $\\text{IQR} = Q_3 - Q_1$ 與盒狀圖判讀（每區間 25%）", "樹狀圖與表格列舉計算古典機率", "期望與公平性素養題分析"],
        linkedNodeId: "math-9b-1",
      },
      {
        title: "立體圖形（柱體、錐體）與非選壓軸訓練",
        code: "S-9-12 / S-9-13",
        subDiscipline: "幾何",
        topics: ["柱體與錐體體積、表面積及展開圖", "會考數學非選擇題 3 分給分規準與步驟寫作", "跨單元（幾何＋代數＋函數）整合演練"],
        linkedNodeId: "math-9b-2",
      },
    ],
  },
];
