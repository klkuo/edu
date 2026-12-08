export interface CapPhraseItem {
  phrase: string;
  zh: string;
  exampleEn: string;
  exampleZh: string;
  examTip: string;
}

export interface ConfusableGroup {
  title: string;
  items: { word: string; usage: string; example: string }[];
  trap: string;
}

export const CAP_MUST_KNOW_PHRASES: CapPhraseItem[] = [
  {
    phrase: "used to + V原形",
    zh: "過去曾經（現在已經沒有了）",
    exampleEn: "I used to be afraid of math, but now I enjoy solving puzzles.",
    exampleZh: "我以前很怕數學，但現在很喜歡解題。",
    examTip: "區分 be used to + V-ing / N（習慣於……）！",
  },
  {
    phrase: "be used to + V-ing / N",
    zh: "習慣於……",
    exampleEn: "She is used to getting up at six every morning.",
    exampleZh: "她習慣每天早上六點起床。",
    examTip: "這裡的 to 是介系詞，後面務必接動名詞 V-ing 或名詞。",
  },
  {
    phrase: "look forward to + V-ing / N",
    zh: "期待……",
    exampleEn: "All students are looking forward to going on the graduation trip.",
    exampleZh: "所有學生都非常期待去畢業旅行。",
    examTip: "會考超高頻陷阱！to 是介系詞，後面一定要接 V-ing！",
  },
  {
    phrase: "pay attention to + N / V-ing",
    zh: "注意……",
    exampleEn: "Please pay attention to the units in every science question.",
    exampleZh: "請注意每一題自然科題目的單位。",
    examTip: "同樣是介系詞 to，常與 listen to、belong to 一起考。",
  },
  {
    phrase: "take care of / look after",
    zh: "照顧；照料",
    exampleEn: "My grandma takes good care of the plants on our balcony.",
    exampleZh: "我奶奶把我們陽台上的植物照顧得很好。",
    examTip: "可互換使用，加副詞時為 take good care of。",
  },
  {
    phrase: "run out of",
    zh: "用完；耗盡",
    exampleEn: "We ran out of milk this morning, so Dad went to buy some.",
    exampleZh: "我們今早牛奶喝完了，所以爸爸去買了一些。",
    examTip: "主詞必須是「人」（人 + run out of + 物）。",
  },
  {
    phrase: "make up one's mind",
    zh: "下定決心（= decide）",
    exampleEn: "He finally made up his mind to join the school debate club.",
    exampleZh: "他終於下定決心加入學校的辯論社。",
    examTip: "後面常接 to + V原形，one's 要隨主詞換所有格。",
  },
  {
    phrase: "be supposed to + V原形",
    zh: "應該……；被預期……",
    exampleEn: "Students are supposed to arrive ten minutes before the exam.",
    exampleZh: "學生應該在考試前十分鐘抵達。",
    examTip: "比 should 更常出現在校園規則與閱讀公告題中。",
  },
  {
    phrase: "depend on",
    zh: "取決於；依賴",
    exampleEn: "Whether we hold sports day outdoors depends on the weather.",
    exampleZh: "我們要不要在戶外辦運動會取決於天氣。",
    examTip: "口語回話「It depends.（視情況而定）」也是英聽常客。",
  },
  {
    phrase: "come up with",
    zh: "想出（主意、辦法）",
    exampleEn: "Our group came up with a smart way to save water at school.",
    exampleZh: "我們小組想出了一個在學校省水的好方法。",
    examTip: "不可拆開，受詞一律放在 with 後面。",
  },
  {
    phrase: "turn down / turn up",
    zh: "拒絕；調小音量 ／ 調大音量；出現",
    exampleEn: "Could you turn down the music? I'm studying for tomorrow's test.",
    exampleZh: "你可以把音樂關小聲一點嗎？我正在讀明天的考試。",
    examTip: "代名詞（it / them）必須放中間：turn it down！",
  },
  {
    phrase: "instead of + N / V-ing",
    zh: "代替；而不是……",
    exampleEn: "Let's ride bikes to the library instead of taking a taxi.",
    exampleZh: "我們騎腳踏車去圖書館，不要搭計程車吧。",
    examTip: "instead 單獨放句尾（副詞），instead of 後面要接名詞或 V-ing。",
  },
  {
    phrase: "in addition to + N / V-ing",
    zh: "除了……之外（還有）",
    exampleEn: "In addition to English, she can speak basic Japanese.",
    exampleZh: "除了英文之外，她還會說基礎日語。",
    examTip: "等於 besides，表「包含在內的疊加」；區別 except（排除在外）。",
  },
  {
    phrase: "as soon as",
    zh: "一……就……",
    exampleEn: "Call me as soon as you arrive at the train station.",
    exampleZh: "你一到達火車站就打電話給我。",
    examTip: "時間副詞子句表未來時，子句用現在簡單式代替未來式！",
  },
  {
    phrase: "no longer / not ... anymore",
    zh: "不再……",
    exampleEn: "He is no longer a shy boy; he speaks confidently on stage now.",
    exampleZh: "他不再是個害羞的男孩，現在在台上說話很有自信。",
    examTip: "no longer 放 Be 動詞後、一般動詞前。",
  },
  {
    phrase: "so far",
    zh: "到目前為止",
    exampleEn: "We have reviewed three years of CAP math exams so far.",
    exampleZh: "到目前為止，我們已經複習了三屆會考數學。",
    examTip: "看到 so far 立刻聯想「現在完成式 have / has + p.p.」！",
  },
];

export const CAP_CONFUSABLE_GROUPS: ConfusableGroup[] = [
  {
    title: "花費四天王：spend / cost / take / pay",
    items: [
      { word: "spend", usage: "人 + spend + 時間/錢 + on N / (in) V-ing", example: "I spent two hours reading." },
      { word: "cost", usage: "物 + cost + (人) + 錢", example: "The dictionary cost me 500 dollars." },
      { word: "take", usage: "It + takes + 人 + 時間 + to V", example: "It took her 15 minutes to walk home." },
      { word: "pay", usage: "人 + pay + 錢 + for 物", example: "He paid 80 dollars for the lunch." },
    ],
    trap: "看到主詞是「人」優先選 spend / pay；主詞是「物 / It」選 cost（錢）或 take（時間）！",
  },
  {
    title: "借入 vs 借出：borrow / lend / keep",
    items: [
      { word: "borrow", usage: "借入：borrow A from B", example: "May I borrow a pen from you?" },
      { word: "lend", usage: "借出：lend A to B / lend B A", example: "She lent her notes to me." },
      { word: "keep", usage: "借用（持續一段時間，搭配 for）", example: "You can keep this book for two weeks." },
    ],
    trap: "borrow / lend 都是瞬間動作，不能跟「for + 一段時間」連用，要改用 keep！",
  },
  {
    title: "情緒形容詞：-ed vs -ing",
    items: [
      { word: "bored / excited / interested", usage: "修飾「人感到……」", example: "The students were excited about the trip." },
      { word: "boring / exciting / interesting", usage: "修飾「事物令人……」", example: "The baseball game was exciting." },
    ],
    trap: "搭配介系詞也要記：interested in、excited about、bored with、surprised at！",
  },
  {
    title: "因為：because vs because of",
    items: [
      { word: "because", usage: "連接詞，後接「完整子句 (S + V)」", example: "We stayed home because it rained heavily." },
      { word: "because of", usage: "介系詞片語，後接「名詞 / V-ing」", example: "We stayed home because of the heavy rain." },
    ],
    trap: "英文中 because 絕不能與 so 同時出現在同一個句子裡！",
  },
  {
    title: "說的四個字：say / speak / talk / tell",
    items: [
      { word: "say", usage: "強調「說的內容」", example: "He said that he would come." },
      { word: "speak", usage: "接「語言」或電話找人", example: "She speaks three languages." },
      { word: "talk", usage: "雙向交談：talk to/with sb. about sth.", example: "Let's talk about our plan." },
      { word: "tell", usage: "告訴某人：tell sb. sth. / tell a story/lie", example: "Tell me the truth." },
    ],
    trap: "說故事、說謊、告訴某人做某事（tell sb. to V）固定用 tell！",
  },
  {
    title: "另一個／其他：another / the other / others",
    items: [
      { word: "one ... the other", usage: "限定「總共只有兩個」", example: "I have two cats. One is white, and the other is black." },
      { word: "another", usage: "三者以上「泛指另一個（單數）」", example: "This cup is dirty. Give me another one." },
      { word: "some ... others", usage: "沒有明確上限的「一些……另一些……」", example: "Some like tea, and others like coffee." },
    ],
    trap: "題目有給明確總數（如 two / three / ten）且剩下的全算進去，就一定要加 the！",
  },
  {
    title: "數量詞：few / a few / little / a little",
    items: [
      { word: "a few / few", usage: "接「可數複數名詞」（a few 有一點；few 幾乎沒有）", example: "A few friends came to help." },
      { word: "a little / little", usage: "接「不可數名詞」（a little 有一點；little 幾乎沒有）", example: "There is little water left." },
    ],
    trap: "沒有 a 的 few / little 帶有「否定」語氣，附加問句要配肯定（e.g. ..., is there?）！",
  },
  {
    title: "影響（動 vs 名）：affect vs effect",
    items: [
      { word: "affect (v.)", usage: "動詞：直接影響某事", example: "Lack of sleep affects your memory." },
      { word: "effect (n.)", usage: "名詞：影響、效果（have an effect on）", example: "Music has a calming effect on me." },
    ],
    trap: "A = Action（動詞 affect），E = End result（名詞 effect）！",
  },
  {
    title: "上升（及物 vs 不及物）：raise vs rise",
    items: [
      { word: "raise (vt.)", usage: "舉起、飼養、募款（後面必須接受詞）", example: "Please raise your hand." },
      { word: "rise (vi.)", usage: "自行上升、日出（後面不接受詞）", example: "The sun rises in the east." },
    ],
    trap: "價格上漲（Prices rise）、太陽升起（The sun rises）都不接受詞，不可用 raise！",
  },
  {
    title: "帶來／帶去：bring / take / carry",
    items: [
      { word: "bring", usage: "帶來（朝說話者方向）", example: "Remember to bring your homework to school." },
      { word: "take", usage: "帶走（離開說話者方向）", example: "Take an umbrella with you when you go out." },
      { word: "carry", usage: "搬運、提（強調重量，無方向性）", example: "Can you help me carry this heavy box?" },
    ],
    trap: "依說話者所在位置判斷方向：來我這裡用 bring，帶去別處用 take！",
  },
];
