import type { SemesterSubjectSyllabus } from "./syllabus-lang-math";

export const SYLLABUS_SOC_SCI_WRI: SemesterSubjectSyllabus[] = [
  // ==================== 社會 (7A ~ 9B，每學期皆涵蓋 歷史＋地理＋公民) ====================
  {
    semester: "7A",
    subjectId: "social",
    theme: "認識台灣：台灣地理環境、史前至清領前期、個人與家庭校園",
    chapters: [
      {
        title: "地理：台灣的位置、地形、氣候與水文",
        code: "地 Aa-Ⅳ-1 / 地 Ab-Ⅳ-2",
        subDiscipline: "地理",
        topics: ["經緯度、時區換算與地圖比例尺", "台灣五大地形、海岸離島特色", "季風氣候、梅雨颱風與荒溪型河川水資源"],
        linkedNodeId: "soc-7a-1",
      },
      {
        title: "歷史：史前台灣、大航海時代與鄭氏／清領前期",
        code: "歷 Aa-Ⅳ-1 / 歷 Ba-Ⅳ-1",
        subDiscipline: "歷史",
        topics: ["史前文化與原住民族社會", "荷蘭、西班牙大航海轉口貿易與鄭氏治台", "清領前期渡臺禁令、拓墾水圳與分類械鬥"],
        linkedNodeId: "soc-7b-1",
      },
      {
        title: "公民：自我認同、人權尊嚴、家庭與校園自治",
        code: "公 Aa-Ⅳ-1 / 公 Ab-Ⅳ-2",
        subDiscipline: "公民",
        topics: ["人性尊嚴、性別平等與多元文化尊重", "家庭功能與親屬關係（血親、姻親）", "學生自治、校規正當程序與社區參與"],
        linkedNodeId: "soc-7a-2",
      },
    ],
  },
  {
    semester: "7B",
    subjectId: "social",
    theme: "台灣近代化：人口產業、清末開港至戰後台灣、社會規範與文化",
    chapters: [
      {
        title: "地理：台灣人口結構、產業轉型與區域發展",
        code: "地 Ac-Ⅳ-1 / 地 Ad-Ⅳ-1",
        subDiscipline: "地理",
        topics: ["人口金字塔、高齡少子化與人口遷移", "第一／二／三級產業與高科技科學園區", "北中南東區域特色與國土保育"],
        linkedNodeId: "soc-7b-2",
      },
      {
        title: "歷史：清領後期開港、日治時期與戰後台灣",
        code: "歷 Ca-Ⅳ-1 / 歷 Da-Ⅳ-2",
        subDiscipline: "歷史",
        topics: ["開港通商（茶糖樟腦）與政經重心北移、牡丹社事件與建省", "日治三時期統治政策、基礎建設與文化啟蒙", "戰後土地改革、經濟奇蹟與 1987 解嚴民主化"],
        linkedNodeId: "soc-7b-1",
      },
      {
        title: "公民：社會規範、多元文化與社會福利制度",
        code: "公 Ac-Ⅳ-1 / 公 Ad-Ⅳ-2",
        subDiscipline: "公民",
        topics: ["風俗習慣、倫理道德、宗教信仰與法律差異", "志願結社、媒體識讀與公共意見", "社會保險（健保、勞保）與社會救助"],
        linkedNodeId: "soc-7a-2",
      },
    ],
  },
  {
    semester: "8A",
    subjectId: "social",
    theme: "東亞視野：中國與東北亞地理、先秦至清末史、民主政治與政府",
    chapters: [
      {
        title: "地理：中國自然環境、人口經濟與東北亞（日韓）",
        code: "地 Ba-Ⅳ-1 / 地 Bb-Ⅳ-2",
        subDiscipline: "地理",
        topics: ["中國三級階梯地形、季風／乾燥／高地氣候分區", "南稻北麥農業、改革開放經濟特區與一帶一路", "日本與朝鮮半島自然環境、少子化與工業特色"],
        linkedNodeId: "soc-8a-2",
      },
      {
        title: "歷史：從商周到唐宋變革、明清貿易與晚清救亡",
        code: "歷 Ga-Ⅳ-1 / 歷 Ha-Ⅳ-2",
        subDiscipline: "歷史",
        topics: ["封建到郡縣大一統、選官演變（察舉→九品→科舉）", "絲路交流、鄭和下西洋與大航海白銀流入", "鴉片戰爭後改革四階段：自強→戊戌→革命→新文化"],
        linkedNodeId: "soc-8a-1",
      },
      {
        title: "公民：國家主權、憲法基本權與中央／地方政府",
        code: "公 Ba-Ⅳ-1 / 公 Bb-Ⅳ-1",
        subDiscipline: "公民",
        topics: ["國家四要素與主權在民原則", "五權分立（行政、立法、司法、考試、監察）職權與制衡", "中央與地方均權制度及地方自治"],
        linkedNodeId: "soc-8b-1",
      },
    ],
  },
  {
    semester: "8B",
    subjectId: "social",
    theme: "亞洲與民刑事法治：東南亞／南亞／西亞、近代東亞、法律責任與救濟",
    chapters: [
      {
        title: "地理：東南亞、南亞（印度）與西亞北非",
        code: "地 Bc-Ⅳ-1 / 地 Bd-Ⅳ-1",
        subDiscipline: "地理",
        topics: ["東南亞熱帶栽培業、東協與華僑文化", "南亞季風、種姓制度與印度資訊軟體產業", "西亞北非乾燥氣候、石油資源與伊斯蘭文化"],
        linkedNodeId: "soc-8b-2",
      },
      {
        title: "歷史：中華民國建立、二戰東亞與當代兩岸關係",
        code: "歷 Ia-Ⅳ-2 / 歷 Ja-Ⅳ-1",
        subDiscipline: "歷史",
        topics: ["北洋軍閥、五四運動與國民政府北伐訓政", "中日戰爭與國共內戰", "戰後中國經濟改革與東亞區域互動"],
        linkedNodeId: "soc-8a-1",
      },
      {
        title: "公民：法律位階、民刑事與行政責任、少年法治",
        code: "公 Ca-Ⅳ-1 / 公 Cb-Ⅳ-2",
        subDiscipline: "公民",
        topics: ["民事賠償（調解和解）、刑事罰金徒刑、行政罰鍰區分", "行政救濟（訴願→行政訴訟）與罪刑法定原則", "滿 14／18 歲責任年齡與《少年事件處理法》"],
        linkedNodeId: "soc-8b-1",
      },
    ],
  },
  {
    semester: "9A",
    subjectId: "social",
    theme: "世界史地整合：歐美俄地理、上古至近代世界史、政黨選舉與經濟入門",
    chapters: [
      {
        title: "地理：歐洲、俄羅斯與美洲自然與人文",
        code: "地 Ca-Ⅳ-1 / 地 Cb-Ⅳ-1",
        subDiscipline: "地理",
        topics: ["溫帶海洋性 vs 地中海型（夏乾冬雨）氣候與農業", "歐盟統合與俄羅斯寒帶資源", "北美洲科技農業工業帶與中南美洲殖民文化"],
        linkedNodeId: "soc-9a-1",
      },
      {
        title: "歷史：古文明、文藝復興、地理大發現與工業革命",
        code: "歷 Ma-Ⅳ-1 / 歷 Na-Ⅳ-1",
        subDiscipline: "歷史",
        topics: ["古希臘羅馬與三大宗教起源", "文藝復興、宗教改革、地理大發現與啟蒙運動", "工業革命、民族主義與新帝國主義擴張"],
        linkedNodeId: "soc-9a-1",
      },
      {
        title: "公民：選舉投票、政黨政治與消費者權益",
        code: "公 Bc-Ⅳ-1 / 公 Da-Ⅳ-1",
        subDiscipline: "公民",
        topics: ["普通、平等、直接、無記名四大選舉原則與單一選區兩票制", "稀少性、選擇與機會成本基本定義", "契約自由與網路購物七日鑑賞期"],
        linkedNodeId: "soc-9b-1",
      },
    ],
  },
  {
    semester: "9B",
    subjectId: "social",
    theme: "全球視野與經濟學決戰：非洲大洋洲極地、二戰冷戰、供需與國際貿易",
    chapters: [
      {
        title: "地理：非洲、大洋洲、兩極地區與全球化議題",
        code: "地 Cc-Ⅳ-1 / 地 Da-Ⅳ-1",
        subDiscipline: "地理",
        topics: ["非洲高原地形、熱帶氣候對稱分布與經濟轉型", "澳洲農牧礦產與紐西蘭冰河地形", "全球暖化、碳排放與永續發展"],
        linkedNodeId: "soc-9a-1",
      },
      {
        title: "歷史：兩次世界大戰、冷戰格局與當代全球化",
        code: "歷 Oa-Ⅳ-1 / 歷 Pa-Ⅳ-1",
        subDiscipline: "歷史",
        topics: ["一戰、經濟大恐慌與極權興起、二戰與聯合國成立", "美蘇冷戰（北約 vs 華沙）與韓戰越戰對東亞影響", "冷戰結束後歐洲統合與多元文化衝突"],
        linkedNodeId: "soc-9a-1",
      },
      {
        title: "公民：機會成本、供需法則、比較利益與匯率貿易",
        code: "公 Da-Ⅳ-1 / 公 Db-Ⅳ-3",
        subDiscipline: "公民",
        topics: ["機會成本計算（放棄選項中最高價值者）與市場供需均衡", "比較利益分工原則與專業化貿易", "匯率升貶對進出口／旅遊影響與理財風險"],
        linkedNodeId: "soc-9b-1",
      },
    ],
  },

  // ==================== 自然 (7A ~ 9B，涵蓋 生物 / 理化 / 地球科學) ====================
  {
    semester: "7A",
    subjectId: "science",
    theme: "生命微觀與個體運作（生物上）",
    chapters: [
      {
        title: "科學方法、細胞構造與物質進出",
        code: "Aa-Ⅳ-1 / Da-Ⅳ-1",
        subDiscipline: "生物",
        topics: ["操縱、控制、應變變因設計與顯微鏡操作", "動植物細胞胞器比較（細胞壁、葉綠體、粒線體）", "擴散作用與滲透作用（高張／等張／低張溶液）"],
        linkedNodeId: "sci-7a-1",
      },
      {
        title: "養分、酵素與植物光合作用",
        code: "Bb-Ⅳ-2 / Dc-Ⅳ-1",
        subDiscipline: "生物",
        topics: ["醣類、蛋白質、脂質消化與酵素專一性／溫酸鹼影響", "葉片構造與光合作用（光反應＋暗反應）", "人體消化系統與小腸絨毛吸收"],
        linkedNodeId: "sci-7a-1",
      },
      {
        title: "生物體運輸、協調與恆定性",
        code: "Db-Ⅳ-2 / Db-Ⅳ-4",
        subDiscipline: "生物",
        topics: ["植物維管束（木質部、韌皮部）與蒸散作用", "人體心臟、血管、血液循環與淋巴免疫", "神經系統（反射 vs 意識）、內分泌激素與體溫／血糖／水分恆定"],
        linkedNodeId: "sci-7a-2",
      },
    ],
  },
  {
    semester: "7B",
    subjectId: "science",
    theme: "生殖遺傳、演化分類與生態系（生物下）",
    chapters: [
      {
        title: "細胞分裂、減數分裂與生殖方式",
        code: "Fc-Ⅳ-1 / Fc-Ⅳ-2",
        subDiscipline: "生物",
        topics: ["染色體 2n → 2n（體細胞）vs 2n → n（配子）", "無性生殖（營養器官繁殖、分裂、出芽）vs 有性生殖", "開花植物授粉受精（胚珠→種子、子房→果實）與動物卵生／胎生"],
        linkedNodeId: "sci-7b-1",
      },
      {
        title: "孟德爾遺傳法則、突變與生物技術",
        code: "Fc-Ⅳ-3 / Fd-Ⅳ-1",
        subDiscipline: "生物",
        topics: ["顯隱性基因、棋盤方格機率計算與人類 ABO 血型遺傳", "性染色體（XX / XY）決定性別與遺傳諮詢概念", "基因突變與基因轉殖應用"],
        linkedNodeId: "sci-7b-1",
      },
      {
        title: "演化、生物分類與生態系能量流動",
        code: "Gc-Ⅳ-1 / Gc-Ⅳ-2",
        subDiscipline: "生物",
        topics: ["達爾文天擇說與化石證據", "五界生物分類（原核、原生、真菌、植物、動物）與二名法", "食物網、10% 能量金字塔、碳氮循環與環境保育"],
        linkedNodeId: "sci-7b-2",
      },
    ],
  },
  {
    semester: "8A",
    subjectId: "science",
    theme: "理化入門：測量密度、波動光學、熱學與物質結構",
    chapters: [
      {
        title: "基本測量、密度與溶液濃度",
        code: "Aa-Ⅳ-1 / Ab-Ⅳ-1",
        subDiscipline: "理化",
        topics: ["長度質量體積估計值與天平使用", "密度公式 $D = \\dfrac{M}{V}$ 與純物質特性判別", "重量百分濃度、溶解度與飽和溶液結晶"],
        linkedNodeId: "sci-8a-1",
      },
      {
        title: "波動、聲音與光學透鏡成像",
        code: "Ba-Ⅳ-1 / Ba-Ⅳ-2",
        subDiscipline: "理化",
        topics: ["波速 $v = f \\times \\lambda$、聲波回聲與音調響度音色", "光的反射（平面鏡）與折射（全反射、視深）", "凸透鏡與凹透鏡成像規律、近視遠視矯正"],
        linkedNodeId: "sci-8a-1",
      },
      {
        title: "溫度熱量、比熱與元素週期表",
        code: "Ba-Ⅳ-3 / Ja-Ⅳ-1",
        subDiscipline: "理化",
        topics: ["溫標換算、熱量 $H = m \\times s \\times \\Delta T$ 與熱平衡計算", "熱傳導、對流、輻射與三態潛熱", "道耳頓原子說、質子中子電子與週期表（鹼金族、鹵素、鈍氣）"],
        linkedNodeId: "sci-8a-2",
      },
    ],
  },
  {
    semester: "8B",
    subjectId: "science",
    theme: "化學反應核心與流體力學（理化八下）",
    chapters: [
      {
        title: "化學反應、質量守恆與莫耳計算",
        code: "Je-Ⅳ-1 / Je-Ⅳ-2",
        subDiscipline: "理化",
        topics: ["質量守恆定律與化學反應式係數平衡", "原子量、分子量與莫耳數（$6 \\times 10^{23}$）橋梁換算", "氧化還原反應與金屬活性大小順序（活性表）"],
        linkedNodeId: "sci-8b-1",
      },
      {
        title: "電解質、酸鹼鹽與有機化合物",
        code: "Jc-Ⅳ-1 / Jd-Ⅳ-1",
        subDiscipline: "理化",
        topics: ["電解質解離、pH 值與氫離子濃度 10 倍關係", "酸鹼中和放熱反應與指示劑變色、反應速率影響因素", "烴類、醇類、有機酸、酯化反應與聚合物"],
        linkedNodeId: "sci-8b-1",
      },
      {
        title: "力與平衡、壓力與阿基米德浮力",
        code: "Ka-Ⅳ-1 / Ka-Ⅳ-2",
        subDiscipline: "理化",
        topics: ["虎克定律、兩力平衡與靜／動摩擦力判別", "固體壓力 $P = \\dfrac{F}{A}$、液體壓力 $P = h \\times D$ 與大氣壓力", "浮力 $B = V_{\\text{排}} \\times D_{\\text{液}}$（浮體 $B = W$ vs 沉體 $B < W$）"],
        linkedNodeId: "sci-8b-1",
      },
    ],
  },
  {
    semester: "9A",
    subjectId: "science",
    theme: "牛頓力學、功與能、靜電電路與地科入門",
    chapters: [
      {
        title: "直線運動與牛頓三大運動定律",
        code: "Ka-Ⅳ-3 / Ka-Ⅳ-4",
        subDiscipline: "理化",
        topics: ["位移 vs 路徑長、x-t 圖與 v-t 圖斜率及面積判讀", "慣性定律、F = ma 加速度計算與作用力／反作用力", "圓周運動向心力與萬有引力"],
        linkedNodeId: "sci-9a-1",
      },
      {
        title: "功、功率、簡單機械與力學能守恆",
        code: "Ba-Ⅳ-4 / Ka-Ⅳ-5",
        subDiscipline: "理化",
        topics: ["$W = F \\times S$（平行才作功）與功率 $P = \\dfrac{W}{t}$", "槓桿、滑輪與斜面省力不省功原則", "動能 $\\dfrac{1}{2}mv^2$、重力位能 $mgh$ 與力學能守恆"],
        linkedNodeId: "sci-9a-1",
      },
      {
        title: "靜電、歐姆定律與地科（岩石、板塊與天文）",
        code: "Ia-Ⅳ-1 / Eb-Ⅳ-1",
        subDiscipline: "地球科學",
        topics: ["摩擦起電、感應起電、串並聯電路與 V = IR", "三大岩類、外營力地形與台灣板塊構造地震帶", "太陽系、晝夜四季、月相盈虧、日月食與潮汐"],
        linkedNodeId: "sci-9b-1",
      },
    ],
  },
  {
    semester: "9B",
    subjectId: "science",
    theme: "電功率電磁學、大氣氣象與會考自然跨科整合",
    chapters: [
      {
        title: "電能、電功率、電池與電磁感應",
        code: "Ia-Ⅳ-2 / Ib-Ⅳ-1",
        subDiscipline: "理化",
        topics: ["電功率 P = IV、家用並聯安全用電與度數（kWh）計算", "鋅銅電池、電解水與電鍍原理", "電流磁效應（安培右手定則）、電磁力與法拉第電磁感應"],
        linkedNodeId: "sci-9b-1",
      },
      {
        title: "大氣組成、天氣系統與全球氣候變遷",
        code: "Ec-Ⅳ-1 / Ed-Ⅳ-1",
        subDiscipline: "地球科學",
        topics: ["高氣壓／低氣壓氣流旋轉方向、鋒面（冷暖滯留鋒）", "台灣四季天氣（梅雨、颱風、東北季風）與等壓線判讀", "溫室效應、聖嬰現象與永續能源"],
        linkedNodeId: "sci-9b-1",
      },
      {
        title: "自然科實驗探究與跨單元素養題組",
        code: "INa-Ⅳ-1",
        subDiscipline: "理化",
        topics: ["實驗控制變因檢核與數據圖表誤差分析", "生物＋理化＋地科跨領域情境題實戰", "歷屆會考高頻計算與觀念題總整理"],
        linkedNodeId: "sci-9b-1",
      },
    ],
  },

  // ==================== 寫作測驗 (7A ~ 9B) ====================
  {
    semester: "7A",
    subjectId: "writing",
    theme: "審題立意、基本四段結構與五感細節描寫",
    chapters: [
      {
        title: "審題三問與避免離題技巧",
        code: "寫-Ⅳ-1",
        subDiscipline: "記敘抒情",
        topics: ["拆解題眼與限制條件", "從「流水帳」轉為「聚焦單一核心事件」", "草擬 4 段大綱（起承轉合）"],
        linkedNodeId: "wri-7a-1",
      },
      {
        title: "「展示而非告知」五感描寫法",
        code: "寫-Ⅳ-1",
        subDiscipline: "記敘抒情",
        topics: ["用動作、神情、聲音取代空泛情緒形容詞", "運用基礎譬喻與擬人增添畫面感", "正確標點符號與段落縮排格式"],
        linkedNodeId: "wri-7a-1",
      },
    ],
  },
  {
    semester: "7B",
    subjectId: "writing",
    theme: "人物刻畫、對話推進與生活取材庫建立",
    chapters: [
      {
        title: "人物描寫與情感轉折",
        code: "寫-Ⅳ-1",
        subDiscipline: "記敘抒情",
        topics: ["透過具體小動作與口頭禪立體化人物", "事件衝突與內心轉折的慢動作放大寫法", "結尾點出體悟而不說教"],
        linkedNodeId: "wri-7a-1",
      },
      {
        title: "個人專屬素材庫整理",
        code: "寫-Ⅳ-1",
        subDiscipline: "記敘抒情",
        topics: ["整理親情、友情、挫折成長、校園日常四類萬用素材", "將同一素材依不同題目角度靈活改寫", "目標穩定寫滿 450～550 字"],
        linkedNodeId: "wri-7a-1",
      },
    ],
  },
  {
    semester: "8A",
    subjectId: "writing",
    theme: "論說文架構、舉例論證與首尾呼應",
    chapters: [
      {
        title: "論說文核心公式（主張→理由→事例→小結）",
        code: "寫-Ⅳ-2",
        subDiscipline: "論說思辨",
        topics: ["明確提出立場與多角度分層論述", "古今人物、生活觀察與新聞實例活用", "正反對比增強說服力"],
        linkedNodeId: "wri-8a-1",
      },
      {
        title: "吸睛破題與首尾呼應技巧",
        code: "寫-Ⅳ-2",
        subDiscipline: "論說思辨",
        topics: ["場景切入法、設問法、對比破題法（告別老套開頭）", "過渡句銜接段落使文氣流暢", "結尾回扣開頭意象並昇華觀點"],
        linkedNodeId: "wri-8a-1",
      },
    ],
  },
  {
    semester: "8B",
    subjectId: "writing",
    theme: "夾敘夾議、修辭升級與常見病句診斷",
    chapters: [
      {
        title: "夾敘夾議：敘事與思辨雙軌並進",
        code: "寫-Ⅳ-2",
        subDiscipline: "論說思辨",
        topics: ["以具體經驗引出深刻觀點（最易拿 5～6 級分的文體）", "長短句交錯控制文章節奏", "精準用詞替換口語化贅字"],
        linkedNodeId: "wri-8a-1",
      },
      {
        title: "常見錯別字、病句與詞彙升級",
        code: "寫-Ⅳ-2",
        subDiscipline: "論說思辨",
        topics: ["主謂搭配不當、成分殘缺與重複累贅修正", "4 級分 → 5 級分範文對照拆解", "自我檢查清單建立"],
        linkedNodeId: "wri-8a-1",
      },
    ],
  },
  {
    semester: "9A",
    subjectId: "writing",
    theme: "會考新型引導寫作（圖表、無命題、生活議題）",
    chapters: [
      {
        title: "圖表數據解讀與無命題寫作策略",
        code: "寫-Ⅳ-3",
        subDiscipline: "圖表引導",
        topics: ["精簡摘要圖表趨勢（切忌照抄全部數字）", "深入剖析現象背後原因＋個人經驗＋反思建議", "無須訂題時的開門見山破題法"],
        linkedNodeId: "wri-9a-1",
      },
      {
        title: "心測中心 1～6 級分規準深度對照",
        code: "寫-Ⅳ-3",
        subDiscipline: "圖表引導",
        topics: ["立意取材、結構組織、遣詞造句、錯別字四大指標", "解析歷屆 6 級分官方範文亮點", "AI 即時批改與逐段升分改寫訓練"],
        linkedNodeId: "wri-9a-1",
      },
    ],
  },
  {
    semester: "9B",
    subjectId: "writing",
    theme: "考場 50 分鐘限時實戰與 6 級分臨門衝刺",
    chapters: [
      {
        title: "50 分鐘考場配速與審題防呆",
        code: "寫-Ⅳ-3",
        subDiscipline: "圖表引導",
        topics: ["7 分鐘審題列大綱 → 38 分鐘寫作 → 5 分鐘錯別字與標點檢查", "版面整潔、段落比例均衡與 550～650 字黃金篇幅", "歷屆會考真題全真模擬批改"],
        linkedNodeId: "wri-9a-1",
      },
    ],
  },
];
