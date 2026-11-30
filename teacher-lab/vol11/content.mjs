import {cardsFor} from '../week-shared.mjs';

export const VERSION = "2026-11-29.vol11.v1";
export const META = {
 vol:"Vol.11", reviewer:"刘老师", prefix:"wl-vol11-v1:", db:"wonderland-vol11-v1", cache:"wonderland-vol11-cache-v1",
 format:"wonderland-teacher-vol11-response", fileTag:"温德兰_Vol.11",
 flow:"分两次做：现状盘点30 → 构思系统60<br>→ 做出样品75 → 复盘情况核对30 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.11：答卷 1 份」。作业包里的听力稿，在群里单独发给月神，让月神生成音频和家长扫码页。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。四段分开计时、分开锁定；②③允许并要求用AI，粘贴记录照常保留。",
 home:{
  eyebrow:"VOL.11 · 我们自己的 AI 练习和作业系统",
  title:"先数清现在的作业和复盘，<br>再自己设计一套每周都能用的做法。",
  planTitle:"分两次做，约3小时15分钟，分四段",
  cards:[
   {h:"这次练什么", ps:[
    "① 现状盘点：每个班近两周的作业、几个孩子交了、点评了几个、复盘填了几节。写数字，对着群和教案数。",
    "② 构思系统：为每个班设计一周的做法，交 5 张卡的初稿：备课指令卡、课后三行复盘卡、作业包、点评卡、每周汇总卡。要用 AI。",
    "③ 做出样品：选一个班，按这 5 张卡做出下周完整的一套，包括一份作业包的听力稿。要用 AI。",
    "④ 复盘情况核对：近 8 周每个班哪几节有复盘、哪几节没有、为什么。这一段是给刘老师的反馈，也是本周的重点。"
   ]},
   {h:"开始前准备好", ps:[
    "一台能上网、能用 AI 的电脑；打开各班教案和班级群；有 Vol.9、Vol.10 的备课指令可以参考。",
    "①④自己做，不用 AI；②③用 AI，要记录过程。",
    "孩子的开口视频，直接发到飞书英语群，月神会按孩子和班级自动归档，不用另外等家长同意。",
    "做完交卷，周五 16:30 前交。周五上午例会照常开，不用你们讲。"
   ]}
  ]
 },
 guide:[
  ["怎么做",[
   "① 现状盘点 30 分钟：每个班近两周，对着班级群和教案，把数字填出来。",
   "② 构思系统 60 分钟：先填你们班的情况，页面拼成指令发给 AI；至少改 2 轮；交 5 张卡的定稿，每张写「为什么适合我这个班」。",
   "③ 做出样品 75 分钟：选一个班，按 5 张卡做出下周完整一套，听力稿按月神能直接出音频的格式写。",
   "④ 复盘情况核对 30 分钟：近 8 周每个班逐节核对，老实写；月神会同时对教案核对。"
  ]],
  ["听力稿怎么写",[
   "每个词读两遍，词和词之间停 3 秒，写成「Listen and circle. Number 1. apple. apple. Number 2. …」。",
   "句子部分写成「听一句，跟一句」，最后一句让孩子自己回答，写「Now you.」后面留白 5 秒。",
   "写好稿子，在英语部群发给月神，让月神生成音频和家长扫码页。"
  ]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};

export const MODES = [["audit","① 现状盘点"],["design","② 构思系统"],["pack","③ 做出样品"],["recheck","④ 复盘情况核对"]];

export const PROFILES = {
 he: {name:"何静", cards:cardsFor("he"), focus:"你的班有 Starter-E 和 L1-F。这次最该盘清楚的是：作业有没有人交、交了有没有点评、复盘每节有没有写。"},
 zuo: {name:"左丽慧", cards:cardsFor("zuo"), focus:"你有三个班。这次最该盘清楚的是：复盘每节有没有点到孩子、作业有没有人交、交了有没有点评。"}
};

export const SESSION = {
 totalMinutes: 195,
 window: "分两次做。12月3日（周四）14:00—17:30 做①②，有时间开始③；12月4日（周五）14:00—16:30 做③④，16:30 前交。",
 windowBy: {
  he: "分两次做。12月3日（周四）14:00—17:30 做①②，有时间开始③（这周不录备课视频）；周四晚上 19:30—21:00 坐班时，可以继续③。12月4日（周五）上午例会照常开，不用讲；14:00—16:30 做③④，16:30 前交。",
  zuo: "分两次做。12月3日（周四）14:00—17:30 做①②，有时间开始③（这周不录备课视频）；周四晚上要上 Starter-C，不安排。12月4日（周五）上午例会照常开，不用讲；14:00—16:30 做③④，16:30 前交。"
 },
 phases: [
  {title:"① 现状盘点", minutes:30, detail:"每个班近两周的作业、交了几个、点评了几个、复盘填了几节；对着群和教案写数字（不用AI）", evidence:"数字和来源"},
  {title:"② 构思系统", minutes:60, detail:"为每个班设计一周的做法，交5张卡的初稿；用AI，至少改2轮，自己动手改3处以上", evidence:"过程记录、5张卡定稿"},
  {title:"③ 做出样品", minutes:75, detail:"选一个班，按5张卡做出下周完整的一套：备课、复盘预填、作业包（含听力稿）、点评、汇总", evidence:"整套样品"},
  {title:"④ 复盘情况核对", minutes:30, detail:"近8周每个班哪几节有复盘、哪几节没有、为什么；按3条标准自评（不用AI）", evidence:"自评表，月神对教案核对"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};

export const SOURCES = {
 note: "①④由刘老师人工看，月神同时对班级群和教案核对；②③看过程记录、定稿和样品。不换算官方等级，不做两人排名。"
};

export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这次练习哪一段对你以后上课最有用？具体用在哪个班、哪一步？"},
 {id:"r2", label:"贴不贴合", prompt:"这套做法贴不贴合你班上的实际（孩子年龄、人数、家长、时间）？哪里不贴合，你觉得应该怎么改？"},
 {id:"r3", label:"最难坚持", prompt:"5 张卡里，哪一张你最难每周坚持做？为什么？需要刘老师或月神帮你什么？"},
 {id:"r4", label:"复盘", prompt:"④里你发现自己的复盘最大的问题是什么？"}
];

const CLASSES = {
 zuo: [
  {k:"b", name:"Starter-B", lessons:"周六 19:30、周日 15:00"},
  {k:"c", name:"Starter-C", lessons:"周四 19:30、周六 15:00"},
  {k:"a", name:"L1-A", lessons:"周六 16:40、周日 16:40"}
 ],
 he: [
  {k:"e", name:"Starter-E", lessons:"周六 10:40、周日 10:40"},
  {k:"f", name:"L1-F", lessons:"周五 19:30、周六 15:00"}
 ]
};
const names = t => CLASSES[t].map(c => c.name).join("、");

// ---------- ① 现状盘点 ----------
const audit = t => ({
 title:"① 现状盘点", minutes:30, rule:"自己数，不看笔记、不用AI",
 intro:["每个班近两周（11月16日—11月29日），对着班级群和教案，把下面的数字填出来。","写数字，不写「还行」「差不多」。不确定的数，写「约」，再写你是怎么数的。","最后一项：这些数字你是怎么数的。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每个班近两周", writingHint:"作业指要求孩子回家做的事：听力、开口视频、抄写、读书都算。",
 writing:CLASSES[t].flatMap(c => [
  {id:"au_"+c.k+"_hw", label:c.name+"作业", type:"long", rows:2, prompt:"这两周布置了哪些作业（日期＋内容）", group:"au_"+c.k, groupTitle:c.name+"｜上课 "+c.lessons},
  {id:"au_"+c.k+"_in", label:c.name+"交了", type:"short", prompt:"交了作业的孩子有几个／班上一共几个", group:"au_"+c.k, placeholder:"例如：交了 3 个／一共 6 个"},
  {id:"au_"+c.k+"_cm", label:c.name+"点评", type:"short", prompt:"你点评了几个孩子（点了名字、说了他做得怎么样）", group:"au_"+c.k},
  {id:"au_"+c.k+"_fp", label:c.name+"复盘", type:"short", prompt:"这两周应该写复盘几节／填了几节／其中点了孩子名字的几节", group:"au_"+c.k, placeholder:"例如：应写 4 节／填了 3 节／点了名字的 1 节"}
 ]).concat([
  {id:"au_src", label:"怎么数的", type:"long", rows:2, prompt:"这些数字你是对着什么数的（群里的消息、教案、家长发来的视频……）", group:"au_all", groupTitle:"怎么数的"}
 ]),
 checksTitle:"自查", checksHint:"",
 checks:[{id:"au_ck", label:"数字来源", prompt:"上面的数字我是对着班级群和教案数的，不是凭印象填的", options:["是，对着群和教案数的","有凭印象填的"], noteWhen:1, notePrompt:"哪几个数是凭印象填的？写出来，周五核对时再数一遍"}],
 sections:["writing","checks"]
});

// ---------- ② 构思系统 ----------
const CARDS = "1 课前备课指令卡：把 Vol.9、Vol.10 里「备一段课」的指令，固定成每周都能直接用的模板（只换班级、孩子、页码、句型、上周问题）。\n2 课后三行复盘卡：第一行目标句型；第二行哪个孩子说出来了、哪个没有（写名字和那句英文）；第三行下周要改什么。课后 24 小时内写进教案。\n3 作业包：一份听力（月神生成音频和家长扫码页）＋一条 15 秒孩子开口视频＋一段给家长的说明（怎么听、怎么拍、几点前发）。\n4 点评卡：给每个交作业的孩子写一句，点名，写他说了哪一句；没交的孩子，写一句提醒。\n5 每周汇总卡：每周日把本周的复盘发给月神或 AI，让它列出「下周要调整的 3 件事」。";
const design = t => ({
 title:"② 构思系统", minutes:60, rule:"这一段要用AI",
 intro:["为你的每个班设计一周的做法：课前备课、上课、课后复盘、作业、点评、每周汇总，连成一个圈，每周照着做。","先填下面5项，页面会拼成一整段指令，整段发给你用的AI，作为第1轮。","至少改2轮：对照下面的标准，告诉AI哪张卡不能直接用、要改成什么。","最后贴AI原稿，写自己改了什么，再写5张卡的定稿。每张卡都要写「为什么适合我这个班」。","自己动手至少改3处，定稿不能和AI原稿一模一样。"],
 audio:[], listening:[], tkt:[], speaking:[],
 setupTitle:"先填我的班和我的一周", setupHint:"从①复制数字，写真实的。",
 setup:[
  {id:"d_class", label:"班级", type:"short", prompt:"这套做法要用在哪几个班", placeholder:names(t)},
  {id:"d_kids", label:"孩子", type:"long", rows:2, prompt:"每个班孩子的真实情况：几个人、几岁、谁最敢说、谁最容易卡、家长在群里活不活跃"},
  {id:"d_pain", label:"最大的问题", type:"long", rows:2, prompt:"从①里挑出最大的 2 个问题（写数字，例如：Starter-C 作业 0 人交；L1-A 复盘 3 节只有套话）"},
  {id:"d_week", label:"我的一周", type:"long", rows:2, prompt:"你每周能用来做这套事的时间：坐班时段、周日家长点评时段、每天上课后能腾出的时间"},
  {id:"d_tools", label:"能用的工具", type:"short", prompt:"你能用的工具", placeholder:"例如：飞书教案、班级群、月神、某个AI、手机录音"}
 ],
 compose:{title:"拼好的指令（整段发给AI，作为第1轮）", hint:"上面每改一个字，这里跟着变。还显示「还没填」的地方，回去补完。",
  template:"你是少儿英语老师的助手。我是温德兰（百色）少儿英语老师，教 4—8 岁的孩子，用剑桥 Power Up Starter。请帮我设计一套每周都能照着做的「备课—上课—复盘—作业—点评—汇总」做法。\n\n【我带的班】{{d_class}}\n【孩子和家长的真实情况】{{d_kids}}\n【现在最大的问题】{{d_pain}}\n【我每周能用的时间】{{d_week}}\n【我能用的工具】{{d_tools}}\n\n【请交 5 张卡，每张卡不超过一页，老师看完就能直接用】\n"+CARDS+"\n\n【要求】\n1. 每张卡都写：什么时候做、花几分钟、做什么、交出什么。\n2. 每张卡写一句「为什么适合我这个班」，要对着我上面写的孩子和问题，不要写空话。\n3. 课后复盘卡必须要求写出孩子的名字和他说的那句英文，不接受「孩子们参与积极」这类话。\n4. 作业包要孩子在家 5 分钟内做得完；开口视频 15 秒；给家长的说明不超过 5 句，家长看得懂。\n5. 整套每周花的时间，不超过我写的可用时间。\n6. 不要写教学理论，不要写「待补」。不知道的先问我，不要自己编。"},
 writingTitle:"过程记录和5张卡", writingHint:"这一段允许、也要求粘贴。第3轮可以不填。",
 writing:[
  {id:"d_tool", label:"用的AI", type:"short", prompt:"这次用的是哪个AI", group:"r0", groupTitle:"用的工具"},
  {id:"d_r1_bad", label:"第1版问题", type:"long", rows:3, prompt:"AI第1版哪几张卡不能直接用？为什么（写卡的编号和具体哪一句）", group:"r1", groupTitle:"第1轮（发的就是上面拼好的指令）"},
  {id:"d_r2", label:"第2轮发的", type:"long", rows:3, prompt:"第2轮：你发给AI的话（直接说哪张卡不能用、要改成什么）", group:"r2", groupTitle:"第2轮"},
  {id:"d_r2_bad", label:"第2轮问题", type:"short", prompt:"AI第2版还有哪里不行（没有了就写「可以用了」）", group:"r2"},
  {id:"d_r3", label:"第3轮发的", type:"long", rows:3, prompt:"第3轮（可不填）：你发给AI的话", group:"r3", groupTitle:"第3轮（可不填）", optional:true},
  {id:"d_ai", label:"AI原稿", type:"long", rows:10, max:20000, prompt:"AI最后一版原稿（整段粘贴，一个字都别改）", group:"fin", groupTitle:"AI原稿和我的修改"},
  {id:"d_changes", label:"我改了什么", type:"long", rows:4, prompt:"我自己动手改了哪些地方（一条一行，至少3条，写清哪张卡、从什么改成什么）", group:"fin"},
  {id:"c1", label:"卡1备课指令", type:"long", rows:8, max:8000, prompt:"定稿：课前备课指令卡（写成能直接发给AI的模板，把要换的地方用【】标出）", group:"card", groupTitle:"5 张卡的定稿"},
  {id:"c1_why", label:"卡1为什么适合", type:"short", prompt:"为什么适合我这个班", group:"card"},
  {id:"c2", label:"卡2课后复盘", type:"long", rows:6, max:6000, prompt:"定稿：课后三行复盘卡（写出三行的格式，再用你一个班上一节课写一个例子）", group:"card"},
  {id:"c2_why", label:"卡2为什么适合", type:"short", prompt:"为什么适合我这个班", group:"card"},
  {id:"c3", label:"卡3作业包", type:"long", rows:6, max:6000, prompt:"定稿：作业包（听力、15秒开口视频、给家长的说明各一句话说清楚；几点前交；怎么交）", group:"card"},
  {id:"c3_why", label:"卡3为什么适合", type:"short", prompt:"为什么适合我这个班", group:"card"},
  {id:"c4", label:"卡4点评", type:"long", rows:6, max:6000, prompt:"定稿：点评卡（给交了作业的孩子的一句话模板；给没交的孩子的一句提醒）", group:"card"},
  {id:"c4_why", label:"卡4为什么适合", type:"short", prompt:"为什么适合我这个班", group:"card"},
  {id:"c5", label:"卡5每周汇总", type:"long", rows:6, max:6000, prompt:"定稿：每周汇总卡（每周日发什么、发给谁、让它回答什么问题）", group:"card"},
  {id:"c5_why", label:"卡5为什么适合", type:"short", prompt:"为什么适合我这个班", group:"card"}
 ],
 checksTitle:"逐条核对", checksHint:"别一口气全勾「做到了」。没做到的，改好定稿再勾。",
 checks:[
  ["都有为什么","5张卡每张都有「为什么适合我这个班」，对着我的孩子和问题写，不是空话"],
  ["复盘要孩子名字","卡2要求写孩子的名字和他说的那句英文，不接受「孩子们参与积极」"],
  ["时间做得到","整套每周花的时间，在我的可用时间里做得完"],
  ["家长做得到","作业包孩子在家5分钟内做得完，给家长的说明不超过5句"],
  ["自己改的","定稿和AI原稿不一样，我自己动手改了3处以上，并写在「我改了什么」里"]
 ].map(([label, prompt], i) => ({id:"dc"+(i+1), label, prompt, options:["核对过，做到了","没做到，已改定稿"], noteWhen:1, notePrompt:"选「没做到，已改定稿」时写：哪一张卡、原来什么、改成什么"})),
 sections:["setup","compose","writing","checks"]
});

// ---------- ③ 做出样品 ----------
const FOOD = "Listen and circle. Number 1. apple. apple. Number 2. watermelon. watermelon. Number 3. rice. rice.（每个词读两遍，词和词之间停 3 秒）\nListen and say. There is an apple. There are grapes. How many grapes are there? Now you.（听一句，跟一句；Now you 后面留 5 秒，让孩子自己回答）";
const pack = t => ({
 title:"③ 做出样品", minutes:75, rule:"这一段要用AI",
 intro:["选一个班，按5张卡做出下周（12月7日—13日）完整的一套：备课那段、课后复盘预填、作业包、点评、汇总。","作业包里的听力稿，要写成月神能直接生成音频的格式（见下面的写法）。写好后，在英语部群单独发给月神，让月神生成音频和家长扫码页。","孩子的开口视频，直接发到飞书英语群，月神会按孩子和班级自动归档，不用等家长同意。","这一段允许、也要求用AI，但听力稿、点评、复盘预填里要换成你班上真实的孩子名字和句子。"],
 audio:[], listening:[], tkt:[], speaking:[],
 setupTitle:"先填这个班", setupHint:"对着教案下周的那一节填。",
 setup:[
  {id:"p_class", label:"班级", type:"short", prompt:"选哪个班", placeholder:CLASSES[t][0].name},
  {id:"p_lesson", label:"下周的课", type:"long", rows:2, prompt:"下周这个班上哪几节：日期、课本页码、单词、目标句型（英文，对着教案和课本抄）"},
  {id:"p_kids", label:"孩子", type:"short", prompt:"班上孩子的名字（真名或班上叫法）和各自的情况：谁最敢说、谁最容易卡"}
 ],
 compose:{title:"拼好的指令（整段发给AI）", hint:"生成作业包的各部分，再自己对着班上的孩子改。",
  template:"你是少儿英语老师的助手。请帮我做下周的一套作业包，教材是剑桥 Power Up Starter，孩子 4—8 岁。\n\n【班级】{{p_class}}\n【下周的课（日期、页码、单词、句型）】{{p_lesson}}\n【孩子】{{p_kids}}\n\n请写出：\n1. 听力稿：格式照下面，写成可以直接让人读成音频的稿子。\n"+FOOD+"\n2. 15 秒开口视频的作业要求：一句话，孩子对着镜头说哪一句。\n3. 给家长的说明：不超过 5 句，家长看得懂：怎么听、怎么拍、几点前发到哪里。\n4. 给交了视频的孩子的点评模板：点名，写他说了哪一句。\n5. 给没交的孩子的一句提醒。\n\n【要求】句子都是课本里学过的，不加新词；每个词读两遍，词和词之间停 3 秒；不写教学理论。"},
 writingTitle:"这套样品", writingHint:"这一段允许粘贴。每一项都要换成你班上真实的内容。",
 writing:[
  {id:"p_prep", label:"备课那段", type:"long", rows:10, max:20000, prompt:"备课：下周第一节的目标句型那一段（10分钟）。每一步写：几分钟｜老师说（英文）｜孩子说（英文）｜道具", group:"pk", groupTitle:"整套样品"},
  {id:"p_fp", label:"复盘预填", type:"long", rows:6, max:6000, prompt:"复盘预填：下周第一节的三行复盘。第一行写目标句型；第二行预先写好要重点听哪两三个孩子（写名字）、要听到哪一句英文；第三行留给上完课填「下周要改什么」", group:"pk"},
  {id:"p_listen", label:"听力稿", type:"long", rows:10, max:8000, prompt:"作业包·听力稿：照格式写，每个词读两遍、词间停3秒，句子听一句跟一句，Now you 后面留5秒", group:"pk"},
  {id:"p_video", label:"开口视频", type:"long", rows:3, prompt:"作业包·15秒开口视频：孩子对着镜头说哪一句，怎么拍，几点前发到飞书英语群", group:"pk"},
  {id:"p_parent", label:"给家长的说明", type:"long", rows:4, prompt:"作业包·给家长的说明（不超过5句）", group:"pk"},
  {id:"p_comment", label:"点评模板", type:"long", rows:4, prompt:"点评：给交了视频的孩子的一句话（用班上一个孩子举例）；给没交的孩子的一句提醒", group:"pk"},
  {id:"p_summary", label:"汇总卡", type:"long", rows:4, prompt:"每周汇总：下周日发给月神或AI的那句话（发什么、让它回答什么问题）", group:"pk"},
  {id:"p_changes", label:"我改了什么", type:"long", rows:4, prompt:"用AI生成后，我自己动手改了哪些地方（一条一行，至少3条）", group:"pk"}
 ],
 checksTitle:"核对样品", checksHint:"别一口气全勾「做到了」。",
 checks:[
  ["听力稿格式","听力稿每个词读两遍、词间停3秒，句子是听一句跟一句，Now you 后面留了5秒"],
  ["都是学过的","样品里的词和句型都是课本学过的，没有新词"],
  ["有孩子名字","复盘预填和点评模板里都有班上真实孩子的名字"],
  ["家长看得懂","给家长的说明不超过5句，写清怎么听、怎么拍、几点前发到哪里"],
  ["已发月神","听力稿我已经在英语部群发给月神，让月神生成音频和家长扫码页"]
 ].map(([label, prompt], i) => ({id:"pc"+(i+1), label, prompt, options:["核对过，做到了","没做到，已改"], noteWhen:1, notePrompt:"选「没做到，已改」时写：哪一项、原来什么、改成什么"})),
 sections:["setup","compose","writing","checks"]
});

// ---------- ④ 复盘情况核对 ----------
const recheck = t => ({
 title:"④ 复盘情况核对", minutes:30, rule:"自己写，不用AI",
 intro:["这一段是给刘老师的反馈，也是本周的重点。请老实写。","近 8 周（10月5日—11月29日）每个班，对着教案「课后复盘」一节一节数：一共上了几节、有复盘的几节、点了孩子名字的几节、写了孩子说的那句英文的几节、写了下节课要改什么的几节。","没有复盘的节，写清是哪几天、为什么没写。","月神会同时对教案核对，你写的和教案里的放在一起看；对不上的，会请你解释。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每个班近8周", writingHint:"数字写阿拉伯数字，对着教案数，不要凭印象。",
 writing:CLASSES[t].flatMap(c => [
  {id:"rk_"+c.k+"_n", label:c.name+"节数", type:"short", prompt:"近8周一共上了几节／有复盘的几节", group:"rk_"+c.k, groupTitle:c.name, placeholder:"例如：上了 14 节／有复盘 11 节"},
  {id:"rk_"+c.k+"_s", label:c.name+"三样", type:"short", prompt:"点了孩子名字的几节／写了孩子说的那句英文的几节／写了下节课要改什么的几节", group:"rk_"+c.k, placeholder:"例如：点名 2 节／写英文句子 2 节／写下节要改 0 节"},
  {id:"rk_"+c.k+"_e", label:c.name+"没写的", type:"long", rows:2, prompt:"没有复盘或只写了套话的节：哪几天、为什么没写", group:"rk_"+c.k}
 ]).concat([
  {id:"rk_why", label:"最大原因", type:"choice", prompt:"复盘写不具体，最主要的原因是", options:["课上没听清是哪个孩子说了哪句","课后太累，没有时间写","不知道怎么写才算具体","觉得写了也没人看"], group:"rk_all", groupTitle:"原因和打算"},
  {id:"rk_why_note", label:"原因说明", type:"long", rows:2, prompt:"具体说一件事：哪个班、哪一节、当时为什么没写具体", group:"rk_all"},
  {id:"rk_plan", label:"这周怎么做", type:"long", rows:3, prompt:"这周起，你怎么保证课后 24 小时内把复盘写具体（写具体做法：几点写、在哪里记、谁提醒你）", group:"rk_all"}
 ]),
 checksTitle:"按3条标准自评", checksHint:"对着你写的最近一节复盘（任选一个班）逐条核对。",
 checks:[
  ["点了孩子名字","最近一节的复盘里，点了至少一个孩子的名字"],
  ["写了那句英文","最近一节的复盘里，写了这个孩子说的那句英文"],
  ["写了下节要改","最近一节的复盘里，写了下节课要改什么"]
 ].map(([label, prompt], i) => ({id:"rc"+(i+1), label, prompt, options:["做到了","没做到，已补上"], noteWhen:1, notePrompt:"选「没做到，已补上」时写：哪个班、哪一节、补了什么"})),
 sections:["writing","checks"]
});

const BASE = t => ({
 audit: audit(t),
 design: design(t),
 pack: pack(t),
 recheck: recheck(t)
});
export const PACKETS = {he: BASE("he"), zuo: BASE("zuo")};
