export const VERSION = "2026-12-22.vol16.v1";
export const META = {
 vol:"Vol.16", reviewer:"刘老师", prefix:"wl-vol16-v1:", db:"wonderland-vol16-v1", cache:"wonderland-vol16-cache-v1",
 format:"wonderland-teacher-vol16-response", fileTag:"温德兰_Vol.16",
 flow:"回炉12 → 本周新题20<br>→ 课前一页纸30 → 圣诞派对小抄20 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.16：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。①②限时，到点自动锁定；③④自己写，不用AI。",
 home:{
  eyebrow:"VOL.16 · 本周上课前 · 对着本周教案",
  title:"先把上两周错过的几个点练稳，<br>再把本周要上的课和圣诞派对写成能用的一页纸。",
  planTitle:"一次做完，约1小时40分钟，分四段",
  cards:[
   {h:"这次练什么", ps:[
    "① 回炉 12 题：闭卷限时 540 秒。只考 Vol.13—15 里你们还错过的 3 个点：开放式问题、recast（自然重说）、Starter 孩子的作业（能说不能写）。",
    "② 本周新题 20 题：闭卷限时 900 秒。对着本周要上的内容：Unit 7 的 -ing 和 Can you…?、Unit 5 复习的 he／she、短元音 u 拼读、圣诞游戏怎么说规则。",
    "③ 课前一页纸：从你本周要上的课里选一节，写成能直接用的 10 分钟。重点是上周反馈里的几个地方：句子前后写成一样、卡上不写整句、记录顺序和发言顺序一致、Starter 作业不写字。",
    "④ 圣诞派对小抄：12月25日（周五）19:30—21:00 的游戏，每个游戏你说哪一句英文、孩子先说什么、怎么记谁说了。"
   ]},
   {h:"开始前准备好", ps:[
    "12月23日（周三）14:00 起做，17:30 前交。",
    "①②闭卷，不用 AI、不翻译，手机收起来；③④自己写，不用 AI。",
    "题是按 TKT 的题型自编的，不是真题。不换算官方等级，不做两人排名。"
   ]}
  ]
 },
 guide:[
  ["怎么做",[
   "① 回炉：12 题，限时 540 秒，到点自动锁定，锁定后看答案和解析。",
   "② 本周新题：20 题，限时 900 秒，同样锁定。",
   "③ 课前一页纸 30 分钟：只选一节课，写成能直接用的 10 分钟。",
   "④ 圣诞派对小抄 20 分钟：写几句能直接用的话，不用写长。"
  ]],
  ["本周你要上的内容（来自你们自己的教案）",[
   "Unit 7 Free time：climb、jump、run、swim、walk；Can you…? — Yes, I can. / No, I can't.；What are you doing? — I am …ing。",
   "Unit 5 复习：hair、eyes、ears、mouth、legs；He's got… / She's got…；How many eyes does he have?",
   "短元音 u：sun、up、jug、cup、bug、mud、bun、run。",
   "圣诞派对（12月25日）：bell、Santa、candy、deer、snowman；Merry Christmas!"
  ]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};
export const MODES = [["tkta","① 回炉"],["tktb","② 本周新题"],["plan","③ 课前一页纸"],["xmas","④ 圣诞派对小抄"]];

const CARD_HE = [{h:"这次的重点（何静）", ps:["上周反馈里最常提的是：写具体。孩子的名字加他说的那句英文原话；一个孩子前后用同一个句子；Starter-E 的作业不写字，只录 15 秒视频。③ 就照这三条写。"]}];
const CARD_ZUO = [{h:"这次的重点（左丽慧）", ps:["上周反馈里最常提的是：同一个句子在小任务、步骤、检查里写成一样（has got／hasn't got 选一种）；卡上只写开头，不写整句；记录表的名字顺序和孩子上课发言顺序一致。③ 就照这三条写。"]}];
export const PROFILES = {
 he: {name:"何静", cards:CARD_HE, focus:"你有 Starter-E 和 L1-F。③ 选一节就行，建议选 Starter-E 12月27日（周日）的 Unit 7。"},
 zuo: {name:"左丽慧", cards:CARD_ZUO, focus:"你有三个班。③ 选一节就行，建议选 Starter-C 12月26日（周六）的 My Body 复习。"}
};
export const SESSION = {
 totalMinutes: 100,
 window: "12月23日（周三）14:00 起做，17:30 前交。①②闭卷限时，手机收起来；③④自己写，不用AI。",
 phases: [
  {title:"① 回炉", minutes:9, detail:"12道英文题，闭卷，限时540秒；只考上两周还错过的3个点", evidence:"原答，自动判分"},
  {title:"② 本周新题", minutes:15, detail:"20道英文题，闭卷，限时900秒；对着本周要上的内容", evidence:"原答，自动判分"},
  {title:"③ 课前一页纸", minutes:30, detail:"选本周一节课，写成能直接用的10分钟，句子前后一致", evidence:"一页纸"},
  {title:"④ 圣诞派对小抄", minutes:20, detail:"12月25日的游戏：你说哪句、孩子说什么、怎么记", evidence:"小抄"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};
export const SOURCES = {
 tkt: "回炉和新题：按剑桥 TKT 的题型自编，不是真题。",
 note: "①②按答案自动判；③④由刘老师人工看。不换算官方等级，不做两人排名。"
};
export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这次练习哪一段对你这周上课最有用？具体用在哪个班？"},
 {id:"r2", label:"最担心", prompt:"这周哪一节课你最担心？担心哪里？"},
 {id:"r3", label:"帮助", prompt:"需要刘老师或月神帮你什么？"},
 {id:"r4", label:"题目", prompt:"①②里哪几个词或哪几题你最没把握？"}
];

const L = "ABCDEFGH";
const mc = (id, n, group, groupTitle, prompt, correct, wrongs, pos, explanation, skill) => {
 const options = [...wrongs]; options.splice(pos, 0, correct);
 return {id, label:"Q"+n, type:"choice", letters:true, group, groupTitle, instruction:"For each question, choose the correct answer A, B or C.", prompt:n+". "+prompt, options, answer:pos, explanation:L[pos]+"。"+explanation, skill};
};

// ① 回炉 12 题
const PART_A = (() => {
 const g = "Questions 1–12";
 const P = [1,0,2,1, 0,2,1,0, 2,0,1,2];
 const rows = [
  ["The teacher wants the children to say \"I've got a mirror.\" Which question is best?","What have you got?",["Have you got a mirror?","Is it a mirror?"],"What have you got? 是开放式问题，能引出 I've got… 整句。另外两个一个 Yes／No 就答完了。","开放式问题"],
  ["Which question needs more than \"Yes\" or \"No\"?","What are you doing?",["Are you running?","Can you jump?"],"What are you doing? 要说 I am …ing。另外两个都能用 Yes／No 答完。","开放式问题"],
  ["Which pair has one open question and one closed question?","What can you do? / Can you swim?",["Can you jump? / Can you run?","What are you doing? / What can you see?"],"第一对：前一个是开放式，后一个是封闭式。第二对两个都是封闭式，第三对两个都是开放式。","开放式问题"],
  ["The teacher wants whole sentences about a toy. Which question is NOT a good choice?","Is it a robot?",["What is it made of?","What do you like about it?"],"Is it a robot? 孩子一个 Yes 就够。其他两个能引出整句。","开放式问题"],
  ["A child says \"She have long hair.\" Which teacher response is a recast?","\"Yes, she's got long hair!\"",["\"No. Say: she's got.\"","\"Wrong. Listen again.\""],"recast：不打断，把正确的说法自然重说一遍。后两个是停下来纠正。","recast"],
  ["A child says \"I am run.\" in a game. Which response is a recast?","\"Yes, you're running! Run, run, run!\"",["\"No! That is wrong.\"","\"Repeat after me: I am running. Five times.\""],"recast：游戏继续，同时让孩子听到 running 的正确说法。","recast"],
  ["When is a recast enough?","When the meaning is clear and the game is going well.",["When the child makes the same mistake after three recasts.","When the child does not speak."],"意思清楚、游戏顺的时候，自然重说一遍就行。同一个错一再出现，要换办法。","recast"],
  ["A child still says \"She have\" after three recasts. What is best?","Practise that one sentence after the game: \"She's got long hair. Your turn.\"",["Recast again and again during the game.","Stop the game and explain the grammar rule."],"recast 不管用，就在活动后单独练这一句，让孩子再说一次。","recast"],
  ["A Starter child can say \"I can jump.\" but cannot write it yet. What is the best homework?","A 15-second video of him saying it to his parents.",["Write the sentence five times.","A grammar worksheet."],"能说不能写的孩子，作业用 15 秒视频，比抄写有用。","Starter 作业"],
  ["Which homework instruction is best for the parents of a Starter child?","\"Ask your child: Can you jump? Film 15 seconds of the answer.\"",["\"Do exercise 3 on page 74.\"","\"Make your child write the unit words ten times.\""],"给家长的作业说明要具体、孩子能做到：问一个问题，录 15 秒。","Starter 作业"],
  ["Why is video homework good for Starter children?","The teacher can hear the sentence the child really says.",["It is easier for the teacher to mark.","The child does not have to speak."],"视频能听到孩子真正说出的句子，不是家长写的。","Starter 作业"],
  ["When you comment on a child's video homework, what should you write?","The child's name and the sentence he said.",["\"Good job.\"","\"Please practise more.\""],"点评要写名字和他说的那句，才知道他说了什么、下一步练什么。","Starter 作业"]
 ];
 return rows.map((r,i) => mc("a"+(1+i), 1+i, "t1", g, r[0], r[1], r[2], P[i], r[3], r[4]));
})();

// ② 本周新题 20 题
const PART_B = (() => {
 const g = "Questions 13–32";
 const P = [0,2,1,0, 2,1,0,2, 1,0,2,1, 0,2,1,0, 2,1,0,1];
 const rows = [
  ["Which sentence tells us an action is happening now?","I am swimming.",["I can swim.","I like swimming."],"I am swimming. 是现在正在做。I can swim. 说能力，I like swimming. 说喜好。","-ing 和 Unit 7"],
  ["Which pair is spelled correctly?","run → running, swim → swimming",["run → runing, swim → swiming","run → runing, swim → swimming"],"run、swim 这类短词，最后一个字母要多写一个再加 -ing：running、swimming。","-ing 和 Unit 7"],
  ["How can the teacher first teach \"What are you doing?\" to Starter children?","She does an action, says \"I'm jumping\", and the children do it and copy her.",["She writes the grammar rule on the board.","She asks the children to translate the question."],"先做动作、说句子，孩子跟着做，意思就懂了，不需要规则和翻译。","-ing 和 Unit 7"],
  ["A child says \"I swimming.\" Which is the best response?","\"Yes, you're swimming!\"",["\"No. 'I swim' is wrong.\"","\"Say it five times.\""],"自然重说：Yes, you're swimming! 孩子继续说，同时听到 are 和 -ing 的正确说法。","-ing 和 Unit 7"],
  ["Which answer matches \"Can you jump?\"","Yes, I can.",["Yes, I am.","Yes, I jump."],"Can you…? 用 Yes, I can. / No, I can't. 回答。","Can you…?"],
  ["Alex cannot answer \"Can you swim?\" What does the teacher give him?","An answer card \"Yes, I can. / No, I can't.\", and she waits.",["She answers for him.","She asks another child to answer."],"给一点支撑（答案卡）再等他自己说，是脚手架，不是替他说。","Can you…?"],
  ["Which activity lets every child practise \"Can you…?\" with an action?","The children mime an action card and ask a partner \"Can you…?\"",["The teacher asks one child at a time.","The children copy the words from the board."],"两人一组、做动作、互相问，每个孩子都开口，不是只有一个孩子说。","Can you…?"],
  ["Why do the children do the action before they say the sentence?","The action shows the meaning, so the sentence is easier to say.",["The sentence is shorter.","The teacher can skip checking."],"动作帮孩子懂意思，再说句子更容易。","Can you…?"],
  ["Which pair is correct about a girl?","Has she got long hair? / Yes, she has.",["Has she got long hair? / Yes, she's.","Have she got long hair? / Yes, she has."],"Has she got…? 用 Yes, she has. / No, she hasn't. 回答。第二个答句不对，第三个问句不对。","he／she 复习"],
  ["A child looks at a picture of a girl and says \"He's got two eyes.\" What is the problem?","He is the wrong word; the picture is a girl.",["\"two\" is wrong.","\"eyes\" is wrong."],"图里是女孩，要用 She's got…。hair、eyes 这些词都没错。","he／she 复习"],
  ["Which activity practises \"He's got… / She's got…\" best with Starter children?","\"Look at the picture. Who's got long hair? Point.\"",["\"Write the rule for has got.\"","\"Translate has got into Chinese.\""],"看图、指认，先听懂，再自己说，适合 Starter。","he／she 复习"],
  ["How can the teacher check he／she in a class of five?","She holds up a boy or girl picture; each child says He's got… or She's got…, and she notes who can.",["She asks the whole class to say it together.","She gives a test next week."],"一人一次、当场记，才知道每个孩子会不会。全班一起说听不出谁会。","he／she 复习"],
  ["Which three sounds are in \"sun\"?","/s/ /ʌ/ /n/",["/s/ /uː/ /n/","/s/ /ɒ/ /n/"],"sun 的元音是短的 /ʌ/，不是字母名 u，也不是 /ɒ/。","短元音 u"],
  ["Which word has the short vowel /ʌ/ in the middle?","cup",["cap","cop"],"cup 的元音是 /ʌ/。cap 是 /æ/，cop 是 /ɒ/。","短元音 u"],
  ["The children know short a, i and o. Which activity helps them hear the difference now they learn u?","The children listen to \"bag / big / bug\" and hold up the a, i or u card.",["The children read a long text.","The children copy the words five times."],"听词、举卡，是练听辨，孩子不用写字。","短元音 u"],
  ["A child reads \"cup\" as \"cap\". What is the best help?","Say the three sounds slowly /k/ /ʌ/ /p/, blend them, and let him try again.",["Tell him it is wrong and move on.","Explain the rule in Chinese."],"把三个音一个个说慢，再拼起来，让他自己再试一次。","短元音 u"],
  ["Which instruction is best for Starter children in a ring-toss game?","\"Say the word. Then throw.\"",["\"Before you throw the ring you must first say the word and then you can throw it.\"","\"Do you understand the rules of the game?\""],"指令短，一步一件事，孩子才记得住。","游戏指令"],
  ["After giving the rules, the teacher asks: \"Do you say first or throw first?\" What is this?","An instruction-checking question.",["Eliciting.","Drilling."],"用问题检查孩子是否听懂了规则，叫 instruction-checking question（ICQ）。","游戏指令"],
  ["What should the teacher do first when explaining a new game?","Show the game with one child, then explain with a few words.",["Explain for five minutes.","Start the game and explain while playing."],"先示范再说，孩子看得懂，少说话。","游戏指令"],
  ["In a mixed group, how can the teacher make sure every child speaks in the game?","Each child says the word before his turn.",["Only the fastest children play.","The teacher says every word."],"先说词再玩，每个孩子都要开口一次。","游戏指令"]
 ];
 return rows.map((r,i) => mc("b"+(13+i), 13+i, "t2", g, r[0], r[1], r[2], P[i], r[3], r[4]));
})();

const EMPTY = {audio:[], listening:[], tkt:[], speaking:[], setup:[]};

// ③ 课前一页纸
const plan = t => ({
 title:"③ 课前一页纸", minutes:30, rule:"自己写，不用AI", ...EMPTY,
 intro:["选本周你要上的一节课，写成能直接用的 10 分钟。","写之前先看上周反馈里的几处：① 同一个句子在小任务、步骤、检查里写成一样；② 卡上只写开头或句框，不写整句；③ 记录表名字顺序 = 课上发言顺序；④ Starter 的作业是录 15 秒视频，不写字。"],
 writingTitle:"一页纸", writingHint:"",
 writing:[
  {id:"pl_class", label:"哪一节", type:"short", prompt:"选哪个班、哪天、教案里的哪一课？", placeholder:t==="he"?"例如：Starter-E，12月27日（周日）10:40，Unit 7 Free time":"例如：Starter-C，12月26日（周六）15:00，My Body 复习"},
  {id:"pl_sent", label:"目标句子", type:"short", prompt:"这一节你只盯一个目标句子：写英文原句，肯定和否定都写出来，选一种写法。", placeholder:t==="he"?"例如：Can you jump? — Yes, I can. / No, I can't.":"例如：She's got long hair. / She hasn't got long hair."},
  {id:"pl_task", label:"小任务", type:"long", rows:2, max:1200, prompt:"孩子这一节要完成的小任务，一句英文（孩子听得懂的）。里面用的就是上面那个目标句子。"},
  {id:"pl_steps", label:"10分钟步骤", type:"long", rows:10, max:4000, prompt:"10 分钟的步骤：每一步写几分钟、老师说什么（英文原话，每句不超过 8 个单词）、孩子说什么（英文原话）、道具、哪个孩子先说。步骤里的句子要和上面的目标句子写成一样。"},
  {id:"pl_card", label:"提示卡", type:"long", rows:5, max:2500, prompt:"至少 3 个孩子，每人写：名字、卡上（或你说的）具体只写什么。只写开头或句框，不写整句。例：Mia：She has got ____.（只有这一个空）"},
  {id:"pl_up", label:"会的孩子", type:"short", prompt:"已经会说整句的孩子，你怎么让他更进一步？", placeholder:"例如：让他自己去问同桌 Can you…?"},
  {id:"pl_rec", label:"记录", type:"long", rows:4, max:2000, prompt:"课上怎么记孩子说了什么？写你手边那张名单：名字的顺序必须和课上孩子发言的顺序一样；写符号（✓ 独立说完　△ 提示后说完　○ 没开口）。每个孩子说完当场划，不留到最后。"},
  {id:"pl_hw", label:"作业", type:"short", prompt:"这节课的作业：Starter 写「录 15 秒视频说哪一句」；L1 写清是哪份练习、第几页。点评写什么？", placeholder:"例如：录 15 秒视频说 Can you jump?，点评写名字和他说的那句"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[
  {id:"pl_ck1", label:"句子一致", prompt:"小任务、步骤、提示卡、记录里的目标句子，写法完全一样", options:["一样","有不一样的，已改"], noteWhen:1, notePrompt:"改了哪一处？"},
  {id:"pl_ck2", label:"卡上不写整句", prompt:"提示卡上只有开头或句框，没有把整句替孩子写完", options:["是","有整句的，已改"], noteWhen:1, notePrompt:"改了哪张卡？"},
  {id:"pl_ck3", label:"顺序", prompt:"记录名单的顺序和课上发言顺序一样", options:["一样","不一样，已改"], noteWhen:1, notePrompt:"课上先说的是谁？"}
 ],
 sections:["writing","checks"]
});

// ④ 圣诞派对小抄
const xmas = t => ({
 title:"④ 圣诞派对小抄", minutes:20, rule:"自己写，不用AI", ...EMPTY,
 intro:["12月25日（周五）19:30—21:00，鼎盛邻里荟。5 个词：bell、Santa、candy、deer、snowman；一句话：Merry Christmas!","游戏：1 摸箱子　2 纸杯游戏　3 套圈　4 抓棍子　5 大喊三声召唤圣诞老人　6 和圣诞老人唱 Jingle Bells。下面写你要带的那几个。"],
 writingTitle:"小抄", writingHint:"",
 writing:[
  {id:"xm_g3", label:"套圈", type:"long", rows:3, max:1500, prompt:"游戏3 套圈：你说的规则，每句不超过 8 个英文单词（写英文原话）；孩子套之前先说什么。"},
  {id:"xm_g1", label:"摸箱子", type:"long", rows:3, max:1500, prompt:"游戏1 摸箱子：孩子摸到东西后说什么句子？说不出来时，你只给哪几个词的开头？"},
  {id:"xm_g5", label:"喊三声", type:"short", prompt:"游戏5：有孩子不敢大喊时，你怎么办？", placeholder:"例如：先让他跟着我小声说一遍，再和同伴一起喊"},
  {id:"xm_rec", label:"怎么记", type:"long", rows:3, max:1500, prompt:"人多的时候，你怎么知道哪个孩子说了哪个词？你和另一位老师怎么分工记？写具体。"},
  {id:"xm_prob", label:"预计问题", type:"long", rows:4, max:2000, prompt:"预计会出的问题和办法，至少 2 组。例：大小孩子混在一起，小的跟不上，我怎么办。"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[
  {id:"xm_ck1", label:"规则短", prompt:"我写的每一句游戏规则都不超过 8 个英文单词，一步一件事", options:["是","有长的，已改"], noteWhen:1, notePrompt:"改了哪一句？"},
  {id:"xm_ck2", label:"学过的词", prompt:"孩子说的词和句子，都是 bell、Santa、candy、deer、snowman 和 Merry Christmas!，没有加新词", options:["是","加了新词，已改"], noteWhen:1, notePrompt:"去掉了哪个词？"}
 ],
 sections:["writing","checks"]
});

const BASE = t => ({
 tkta: {title:"① 回炉", minutes:9, limitSeconds:540, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["12道题，全部是英文三选一，每个点 4 题。","只考上两周还错过的 3 个点：开放式问题、recast（自然重说）、Starter 孩子的作业。","点「开始并计时」后限时540秒（每题45秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT practice: the points you missed", conceptRule:"Read each question carefully. Choose one answer for each question.", tkt:PART_A},
 tktb: {title:"② 本周新题", minutes:15, limitSeconds:900, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["20道题，全部是英文三选一，对着本周要上的内容：Unit 7 的 -ing 和 Can you…?、he／she、短元音 u、圣诞游戏的规则怎么说。","点「开始并计时」后限时900秒（每题45秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT Module 3 style practice", conceptRule:"Read each question carefully. Choose one answer for each question. These questions are written in the style of TKT. They are not real TKT questions.", tkt:PART_B},
 plan: plan(t),
 xmas: xmas(t)
});
export const PACKETS = {he: BASE("he"), zuo: BASE("zuo")};
