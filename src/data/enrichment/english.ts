import type { StudyEnrichment } from "./types";

export const ENRICHMENT: Record<string, StudyEnrichment> = {
  "eng-7a-1": {
    storyTitle: "一句英文只能有一個動詞老大，千萬別「一山容二虎」！",
    storyBody: "台灣學生最愛寫 `I am like pizza.`——其實 `am`（Be 動詞）跟 `like`（一般動詞）都是動詞老大，擠在同一句會打架！想講「我喜歡披薩」，直接讓 `like` 自己站 C 位：`I like pizza.`",
    mythStatement: "想問「你正在吃早餐嗎？」英文應該說 `Do you eating breakfast?`？",
    mythIsTrue: false,
    mythReveal: "錯！現在進行式結構是 `Be + V-ing`，疑問句必須把 **Be 動詞** 移到句首：`Are you eating breakfast?`（不是 `Do`！）。",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "三單動詞別忘了加 s / es", body: "主詞是 `he / she / it / my mom / Tom` 的現在簡單式，動詞字尾務必加 `s`；一旦出現助動詞 `does / doesn't`，後面的動詞立刻變回原形！" },
      { tag: "🔊 母語小劇場", title: "點餐與打招呼真實對話", body: "點擊聽看看母語者怎麼用現在式與進行式自然對話：", audioText: "Woman: Look! It is raining outside right now. Man: Oh no! Do you have an umbrella with you? Woman: Yes, I always keep one in my bag!" },
    ],
  },
  "eng-7b-1": {
    storyTitle: "時間副詞是英文時態的「時光機遙控器」！",
    storyBody: "會考文法題之所以好拿分，是因為題目常常把「暗號」直接放在句尾：看到 `yesterday / last week / ago` 按下過去鍵（V-ed / did）；看到 `tomorrow / next year` 按下未來鍵（will / be going to）！",
    mythStatement: "既然 `always` 和 `never` 都是頻率副詞，它們應該放在「一般動詞的後面、Be 動詞的前面」？",
    mythIsTrue: false,
    mythReveal: "剛好寫反啦！口訣「**Be 助之後、實動之前**」：例如 `She is always happy.`、`He never eats garlic.`",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "If 條件句「現在代替未來」", body: "如果說明天會發生什麼事：`If it rains tomorrow, we will stay home.`（`if` 那一半絕不可寫 `will rain`！）。" },
      { tag: "🔊 母語小劇場", title: "週末計畫與過去經驗", body: "聽聽看怎麼自然切換過去式與未來式：", audioText: "Boy: What did you do last Sunday? Girl: I visited my grandparents in Tainan. And next Sunday, I am going to go hiking with my family!" },
    ],
  },
  "eng-8a-1": {
    storyTitle: "中式英文大翻車！為什麼 `Although ..., but ...` 會讓老外皺眉頭？",
    storyBody: "中文習慣說「**雖然**下雨，**但是**我們還是去了」，直譯成英文就會撞上文法紅燈！英文裡 `although` 跟 `but`（還有 `because` 跟 `so`）就像兩個不能同時上車的司機，**一句永遠只能留一個！**",
    mythStatement: "「我花兩個小時讀英文」可以說成 `I cost two hours reading English.`？",
    mythIsTrue: false,
    mythReveal: "大錯！主詞是「人」要用 `spend`：`I spent two hours reading English.`；主詞是「物」才用 `cost`（而且 `cost` 只能花錢，不能花時間）！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "to V vs V-ing 高頻分家", body: "偏未來計畫（`want / plan / decide / hope`）接 `to V`；偏當下體驗／持續（`enjoy / practice / keep / finish / mind / avoid`）接 `V-ing`！" },
      { tag: "🔊 母語小劇場", title: "購物與花費真實對話", body: "點擊聽看看 `spend / cost / take` 怎麼同場登場：", audioText: "Girl: How much did that jacket cost you? Boy: It cost twelve hundred dollars, and it took me an hour to find the right size!" },
    ],
  },
  "eng-8b-1": {
    storyTitle: "千萬別對外國人說 `I am boring.`，對方會以為你在自我檢討！",
    storyBody: "`-ed` 形容詞（`bored / excited / interested`）是**人「感到」如何**；`-ing` 形容詞（`boring / exciting / interesting`）才是**事物「令人」如何**！如果你說 `I am boring.`，意思可是「我這個人好無聊喔」！",
    mythStatement: "感官動詞與使役動詞（如 `make / let / see / hear`）後面必須接 `to + V原形`？",
    mythIsTrue: false,
    mythReveal: "錯！主動語態時 `make / let / have` 後面直接接「原形動詞」（例：`Mom made me clean my room.`）；`see / hear / watch` 則接原形或 `V-ing`！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "修飾比較級的黃金副詞", body: "想說「好得多、貴多了」，比較級前面用 `much / a lot / even / far`（`much better`），絕不能用 `very better`！" },
      { tag: "🔊 母語小劇場", title: "味覺與使役日常對話", body: "聽聽看母語者怎麼用連綴動詞與使役動詞：", audioText: "Man: This soup smells amazing! Did you make it yourself? Woman: Yes! My mom taught me how, and it tastes even better with a little pepper." },
    ],
  },
  "eng-9a-1": {
    storyTitle: "搞懂 `have gone to` 跟 `have been to`，才不會說出靈異事件！",
    storyBody: "如果有人當面跟你說 `I have gone to Japan.`，聽起來就像「我人現在在日本（不在這裡）」超詭異！想表達「我曾經去過日本（現在已經回來）」，一定要用 **`have been to Japan`**！",
    mythStatement: "間接問句應該寫成 `Do you know where does he live?`？",
    mythIsTrue: false,
    mythReveal: "會考 9 年級必考陷阱！間接問句已經不是獨立問句，**不准倒裝、不加助動詞**，正確寫法是 `Do you know where he lives?`",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "since vs for 秒殺判斷", body: "`since` 後接「過去時間點／過去式子句」（`since 2020` / `since I was ten`）；`for` 後接「一段時間長度」（`for three years`）。" },
      { tag: "🔊 母語小劇場", title: "完成式與關係子句對話", body: "聽聽看母語者怎麼自然接出現在完成式：", audioText: "Woman: Have you ever tried stinky tofu in Taipei? Man: Not yet! Actually, I have lived here for two years, and I still haven't tried it." },
    ],
  },
  "eng-9b-1": {
    storyTitle: "英聽跟長篇閱讀不是靠「每個字都聽懂」，而是抓轉折詞！",
    storyBody: "會考出題老師最喜歡在對話裡先丟兩個干擾選項，然後在最後一句說 **`But... / Actually... / Oh, wait...`** 把答案大逆轉！聽到轉折詞立刻豎起耳朵，正解九成就在後面！",
    mythStatement: "讀長篇英文閱讀測驗時，遇到看不懂的單字就一定要停下來整句重讀直到猜出來？",
    mythIsTrue: false,
    mythReveal: "錯！這會害你時間不夠寫完最後兩大題組。遇到生字先依詞性略過（如 `He bought a ___ from the bakery.` 知道是某種食物就好），先抓主旨與問句定位句！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "閱讀題組「先看題目再看文章」", body: "先掃視題幹的 `Why / When / True / Best title`，帶著問題回文章裡「尋寶定位」，作答速度直接快一倍。" },
      { tag: "🔊 母語小劇場", title: "典型會考英聽「大逆轉」演練", body: "聽聽看這段經典對話，真正要買的電影票是幾點？", audioText: "Man: Two tickets for the 4:30 show, please. Woman: Sorry, 4:30 is sold out. How about 6:10? Man: Hmm... wait, let's have dinner first and take the 6:10 show then!" },
    ],
  },
  "eng-7a-2": {
    storyTitle: "為什麼英文說「在早上」用 in，遇到「星期五早上」卻要變 on？",
    storyBody: "把時間介系詞想像成 Google Maps 的縮放比例尺！精確到「幾點幾分」的釘選圖標用 **at**；「一整天」的日曆格子用 **on**（只要黏上某一天，早午晚都跟著被日曆吸收變 `on`！）；超過一天以上的月份、季節、年份大區塊全部用 **in**。",
    mythStatement: "因為表達「喜歡」是當下的感覺，所以英文可以說「I am liking pizza right now.」？",
    mythIsTrue: false,
    mythReveal: "陷阱！`like, love, know, want, have(擁有)` 屬於狀態／情感的「靜態動詞」，即使加了 `now` 也不常寫成進行式，應說 `I like pizza.`。",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "進行式拼字重複字尾口訣", body: "「短母音＋單子音」結尾單音節動詞要先雙寫最後一個字母：`run → running`、`swim → swimming`、`sit → sitting`；但 `eat → eating`（雙母音）不用！" },
      { tag: "🎧 母語小劇場", title: "聽聽祈使句與時間介系詞怎麼講", body: "注意 `Let's` 邀請一起行動、`Don't` 直接禁止，加上 `please` 立刻變禮貌。", audioText: "Woman: Don't run near the pool! The show starts at seven on Saturday evening. Boy: Sorry! Let's walk slowly to the seats." },
    ],
  },
  "eng-7a-3": {
    storyTitle: "為什麼「Doesn't」像一台把動詞打回原形的時光機？",
    storyBody: "在現在簡單式裡，第三人稱單數（he / she / it）喜歡把「單數記號 `-s`」別在衣服上。一旦助動詞 **`does / doesn't`** 登場，它會立刻說：「記號交給我背就好！」所以後面的主要動詞馬上卸下 `-s` 變回乾淨原形。",
    mythStatement: "想表達「他從不遲到」，應該寫成「He never is late.」？",
    mythIsTrue: false,
    mythReveal: "語序反了！牢記頻率副詞鐵律「**be 後動前**」——正確說法是 `He is never late.`（放 be 動詞後面），遇到一般動詞才放前面（`He never arrives late.`）。",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "「does」和「can」不重複加 s", body: "只要句中已經出現 `do / does / can / may / will`，主要動詞 100% 必須是原形，秒殺文法單題！" },
      { tag: "🎧 母語小劇場", title: "聽聽頻率副詞的日常對話", body: "留意 `always`、`usually` 和 `never` 在 be 動詞與一般動詞前後的位置。", audioText: "Girl: Does your sister usually ride a bike to school? Boy: No, she doesn't. She is always early, so she walks." },
    ],
  },
  "eng-7b-2": {
    storyTitle: "小心！「read」拼字完全沒變，讀音卻從「綠」變成「紅」？",
    storyBody: "英文裡最會偽裝的動詞就是 **`read`**！它的原形念 `/rid/`，過去式拼法一模一樣卻念成紅色的 `/rɛd/`。下次看到 `He read a story.` 沒加 `s`，千萬別以為題目印錯——它正用過去式偷跟你打招呼！",
    mythStatement: "表達「昨天操場上有很多人」，英文可以寫「There had many people on the playground yesterday.」？",
    mythIsTrue: false,
    mythReveal: "超常見中式英文！中文說「有」，英文表示「存在」必須用 **`There was / There were`**（過去式），絕不能用 `There had`。",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "過去時間信號雷達", body: "看到 `yesterday / last night / three days ago / just now / in 2020`，動詞立刻切到過去式，疑問與否定交給 `Did / didn't + 原形`。" },
      { tag: "🎧 母語小劇場", title: "聽聽 did 還原與 read 的差異", body: "仔細分辨問句裡的 `Did you buy`（原形）與答句裡的 `I bought / I read`（過去式）。", audioText: "Man: Did you buy anything at the bookstore yesterday? Woman: Yes, I bought a comic book and read it all night." },
    ],
  },
  "eng-7b-3": {
    storyTitle: "看見烏雲密布想說「要下雨了」，該選 will 還是 be going to？",
    storyBody: "母語者心裡有把尺：當你是「突然靈光一閃／當下答應」（Oh, I forgot! I **will** call her now.）用 **`will`**；當你「早就買好票計畫好」或「親眼看到滿天烏雲徵兆」就用 **`be going to`**！",
    mythStatement: "英文說「明天會下雨」，簡短寫成「It will rainy tomorrow.」是完全正確的？",
    mythIsTrue: false,
    mythReveal: "漏掉關鍵零件啦！`rainy` 是**形容詞**，前面一定要配 be 動詞 → `It will be rainy.`；或者直接把 `rain` 當動詞 → `It will rain.`！",
    deepPoints: [
      { tag: "🧠 天氣三公式", title: "同一個意思的三種主詞寫法", body: "`It rains a lot.`（動詞）／`It is very rainy.`（形容詞）／`There is a lot of rain.`（名詞），寫作與克漏字超實用。" },
      { tag: "🎧 母語小劇場", title: "日期與未來行程示範", body: "記住問日期用 `What is the date` 搭配序數 `May fifth`。", audioText: "Boy: What is the date today? Girl: It is May fourth. It is going to rain tomorrow, so we will stay inside." },
    ],
  },
  "eng-8a-2": {
    storyTitle: "「我停下來抽菸」跟「我戒菸了」只差在 to 還是 -ing？",
    storyBody: "英文最神奇的文法之一：`stop to smoke` 是「停下正在走的路，跑去抽一根菸」；`stop smoking` 則是「徹底停止抽菸這個動作（戒菸）」！一字之差，健康命運完全相反！",
    mythStatement: "只要英文句子裡出現「to」，後面的動詞就一定要接原形？",
    mythIsTrue: false,
    mythReveal: "大陷阱！在 **`look forward to`**（期待）、**`be used to`**（習慣於）、`say no to` 裡面，`to` 是**介系詞**，後面必須接 **`V-ing`**！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "不定詞偏未來、動名詞偏經驗", body: "`want / plan / hope / decide / need` 都在講「還沒做的未來動作」所以接 `to V`；`enjoy / finish / practice / keep / avoid` 偏「進行中或做完的經驗」所以接 `V-ing`。" },
      { tag: "🎧 母語小劇場", title: "聽聽 remember 與 look forward to", body: "分辨「記得要去關燈」與「期待見到大家」。", audioText: "Woman: Remember to turn off the lights before leaving! Man: Sure! I look forward to seeing you tomorrow." },
    ],
  },
  "eng-8a-3": {
    storyTitle: "「花錢花時間」四兄弟怎麼分？記住誰當主詞就全通了！",
    storyBody: "中文不管什麼都說「花」——我花兩小時、車票花 20 元、走路花十分鐘。但英文非常挑主詞：只有 **`spend / pay`** 允許「人」當主詞；**`cost`** 要給「物品」當主詞；**`take`** 則是交給「`It` 或一件事」當主詞！",
    mythStatement: "英文表達「我每天搭公車、走路去學校」可以說「by the bus and by foot」？",
    mythIsTrue: false,
    mythReveal: "兩個都錯！`by` 後面**絕不加 `the / a`**（應說 `by bus`），而走路是固定搭配 **`on foot`**（或直接當動詞 `walk`）。",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "四大花費動詞主詞速查", body: "人 + spend 時間/錢 + V-ing/on N；人 + pay 錢 + for N；物 + cost 人 + 錢；It + take 人 + 時間 + to V。" },
      { tag: "🎧 母語小劇場", title: "問路與交通花費實戰", body: "注意 `How long does it take` 問時間、`How much does it cost` 問價格。", audioText: "Man: How long does it take to get to the museum by MRT? Woman: It takes about fifteen minutes, and the ticket costs fifty dollars." },
    ],
  },
  "eng-8b-2": {
    storyTitle: "「The soup tastes well.」——難道這碗湯會自己品嚐美食？",
    storyBody: "`well` 當副詞修飾動作，所以說「湯嚐得很好（好像湯自己長了舌頭在吃東西）」！其實 `taste / smell / look / sound / feel` 在這裡是「**連綴動詞**」，功能像等號 `=`，後面必須接**形容詞**（`tastes good`）！",
    mythStatement: "使役動詞 make 永遠省略 to，就算改成被動語態也一樣不用加 to？",
    mythIsTrue: false,
    mythReveal: "進階大考點！主動句 `She made me clean it.` 無 `to`；但一旦翻轉成**被動語態**，省略的 `to` 必須**強勢回歸**：`I was made to clean it.`！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "感官動詞 V 原 vs V-ing 差異", body: "`I saw him cross the road.`（看到他**走完整條**馬路）；`I saw him crossing the road.`（只瞥見他**正在過**馬路那一瞬間）。" },
      { tag: "🎧 母語小劇場", title: "聽聽連綴與使役動詞自然語感", body: "注意名詞前加 `like`（`tastes like`）而形容詞前不加。", audioText: "Boy: Wow, this cake smells amazing! It tastes like strawberries. Girl: Thanks! Mom made me clean the kitchen before baking it." },
    ],
  },
  "eng-8b-3": {
    storyTitle: "同樣都有「if ... tomorrow」，一句加 will、另一句卻不准加？",
    storyBody: "秘密就在 `if` 的兩張身分證！當它代表「**如果**」（條件副詞子句）時，英文遵守「**主將從現**」（`If it rains tomorrow, I will stay home.`）；但當它代表「**是否**」（放在 know/ask 後面的名詞子句）時，未來動作就要老實寫 **`will`**！",
    mythStatement: "在「One of my favorite singers ___ very famous.」這句裡，因為 singers 是複數，空格要填 are？",
    mythIsTrue: false,
    mythReveal: "陷阱！真正的主詞是 `of` **前面**的 **`One`**（「其中**一位**歌手」），所以動詞必須配單數 **`is`**！",
    deepPoints: [
      { tag: "🎯 分配圖速記", title: "the other vs another 差在「最後剩多少」", body: "全部只有 2 個 → `one ... the other`；3 個以上 → `one ... another ... the other`；一群人部分 vs 其餘全部 → `some ... the others`。" },
      { tag: "🎧 母語小劇場", title: "聽聽雙重 if 的時態對照", body: "分辨第一個 `if`（如果）用現在式，第二個 `if`（是否）用 `will`。", audioText: "Woman: Do you know if Ken will come tomorrow? Man: I'm not sure, but if he comes, we will play basketball together." },
    ],
  },
  "eng-9a-2": {
    storyTitle: "為什麼英文永遠不能說「The accident was happened.」？",
    storyBody: "被動語態的邏輯是「把原本承受動作的受詞搬到主詞位置」。但像 **`happen`（發生）、`die`（死亡）、`appear`（出現）** 這些不及物動詞根本沒有受詞，找不到人當受害者，所以天生**沒有被動語態**！",
    mythStatement: "在「Do you know where does Tim live?」這句間接問句裡，保留 does 才顯得文法完整？",
    mythIsTrue: false,
    mythReveal: "完全錯！間接問句本質是「名詞子句」，必須改回**肯定直述語序**並刪掉 `do/does/did`（記得三單 s 要還給動詞）→ `Do you know where Tim lives?`。",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "whether 勝過 if 的三個絕境", body: "①緊鄰 `or not` ②放在句首當主詞 ③接在介系詞之後——遇到這三種位置一律只填 `whether`，不填 `if`！" },
      { tag: "🎧 母語小劇場", title: "聽聽被動語態與間接問句結合", body: "注意 `was built` 過去被動與 `whether ... opens` 間接問句直述語序。", audioText: "Man: Excuse me, could you tell me when this museum was built? Woman: It was built in 1920, and I can check whether it opens on Mondays." },
    ],
  },
  "eng-9a-3": {
    storyTitle: "為什麼「The girl who I met her yesterday」多了一個超尷尬的 her？",
    storyBody: "關係代名詞 `who / which / that` 本來就是去「頂替」子句裡那個重複名詞的替身演員！既然替身 `who` 已經站在台上，原本的 `her` 就必須退場，留著就變成「同一個女孩出現兩次」的疊影啦！",
    mythStatement: "在「Tom rarely eats fast food, ___ he?」的附加問句裡，因為前面沒有 not，所以空格要填 doesn't？",
    mythIsTrue: false,
    mythReveal: "超大考點！`rarely / seldom / hardly / never / few / little` 本身就帶有**否定語意**，所以「前否後肯」，附加問句必須填肯定 **`does`**！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "附和句呼應原句動詞家族", body: "`I am busy. → So am I.`；`She has been to Japan. → So have I.`；`They didn't go. → Neither did I.`——千萬別全都無腦接 `do`。" },
      { tag: "🎧 母語小劇場", title: "聽聽關係子句與附和句實戰", body: "留意 `seldom` 搭配肯定附加問句與否定附和 `neither do I`。", audioText: "Girl: The student who won first prize seldom stays up late, does he? Boy: No, he doesn't, and neither do I." },
    ],
  },
  "eng-9b-2": {
    storyTitle: "會考長篇閱讀碰到 5 個不認識的字，其實也能拿 A++？",
    storyBody: "大考中心故意在 300 字長文中夾帶 1～2 個高難度詞彙，其實就是在考「**上下文推理**」！只要先抓緊 `Unlike / However / Although` 等轉折路標與前後句的解釋，就算看不懂那個生字，也一樣能精準答對。",
    mythStatement: "做英文閱讀測驗時，如果某個選項內容符合現實生活常識，就算文章沒特別寫到，也可以優先選它？",
    mythIsTrue: false,
    mythReveal: "萬年殺手！閱讀理解只服從**文本證據**（According to the reading）。選項如果只是「現實裡聽起來合理但文章根本沒說」，一律淘汰！",
    deepPoints: [
      { tag: "⚡ 考場秒殺法", title: "括號剪枝法秒讀長難句", body: "遇到 30 字的長句，先把 `who/which/that...` 關係子句與 `in/at/on/with...` 介系詞片語暫時框起來，剩下「主詞＋動詞＋受詞」立刻一目了然！" },
      { tag: "🎧 聽力＋閱讀聯動", title: "練習聽完長段轉折推論重點", body: "留意 `Although` 與 `Instead` 引導的真實結論。", audioText: "Announcement: Although the outdoor concert was planned for Saturday, it will be moved inside because of the heavy rain. Instead, please go to Hall B at five o'clock." },
    ],
  },
};
