export const VERSION = "2026-12-22.vol17.v1";
export const META = {
 vol:"Vol.17", reviewer:"刘老师", prefix:"wl-vol17-v1:", db:"wonderland-vol17-v1", cache:"wonderland-vol17-cache-v1",
 format:"wonderland-teacher-vol17-response", fileTag:"温德兰_Vol.17",
 flow:"真做记录25 → 作业和点评15<br>→ 复盘贴回25 → 圣诞派对记录15 → 总结15 → 补交15 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.17：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。全部自己写，不用AI。",
 home:{
  eyebrow:"VOL.17 · 本周上完课后 · 照实写",
  title:"这一周上过的课、圣诞派对，<br>老实写下哪个孩子说了什么。",
  planTitle:"约1小时50分钟，分六段",
  cards:[
   {h:"这次练什么", ps:[
    "① 真做记录：本周每节课，你用了 Vol.16 一页纸里的哪几步；哪个孩子说出了哪句整句（名字＋英文原话）。",
    "② 作业和点评：交作业的孩子几个、点评了几个、点名写了他说的哪句。",
    "③ 复盘贴回：每节课后当天写进教案的复盘，整段贴回来。周六的写周六，周日的写周日，分开贴。",
    "④ 圣诞派对记录：12月25日，哪些游戏做了、哪个孩子说了哪个词、什么没做好。",
    "⑤ 总结：做到了什么（具体到孩子）、下周改 3 件事。",
    "⑥ 补交：之前反馈里请你补的几件，没交的在这里补；已经交过的写「已交」。"
   ]},
   {h:"开始前准备好", ps:[
    "本周所有课上完后做。12月27日（周日）21:00 前交。",
    "每节课后当天先把复盘写进教案，再来贴。",
    "全部自己写，不用AI。写孩子名字和英文原话，不写「还行」。没做到的照实写，不扣分。"
   ]}
  ]
 },
 guide:[
  ["怎么做",["① 真做记录 25 分钟：每节课一条。","② 作业和点评 15 分钟：写数字。","③ 复盘贴回 25 分钟：整段贴教案里的课后复盘，周六周日分开。","④ 圣诞派对记录 15 分钟。","⑤ 总结 15 分钟。","⑥ 补交 15 分钟。"]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};
export const MODES = [["run","① 真做记录"],["hw","② 作业和点评"],["rev","③ 复盘贴回"],["xm","④ 圣诞派对记录"],["sum","⑤ 总结"],["back","⑥ 补交"]];
export const PROFILES = {
 he: {name:"何静", cards:[{h:"这次的重点（何静）", ps:["每个孩子写名字＋他说的那句英文原话，Lucky、Eva 说的半句也写下来。Starter-E 周六、周日两节分开写。"]}], focus:"你本周有 L1-F、Starter-E。"},
 zuo: {name:"左丽慧", cards:[{h:"这次的重点（左丽慧）", ps:["Vol.15-B 还没收到，请在 ⑥ 补上。每个孩子写名字＋他说的那句英文原话；同一个句子前后写成一样。"]}], focus:"你本周有 Starter-C、Starter-B、L1-A。"}
};
export const SESSION = {
 totalMinutes: 110,
 window: "本周所有课上完后做，12月27日（周日）21:00 前交。每节课后当天先把复盘写进教案。全部自己写，不用AI。",
 phases: [
  {title:"① 真做记录", minutes:25, detail:"本周每节课：用了一页纸的哪几步、哪个孩子说出了哪句整句", evidence:"记录"},
  {title:"② 作业和点评", minutes:15, detail:"交作业几个、点评几个、点名写了哪句", evidence:"数字"},
  {title:"③ 复盘贴回", minutes:25, detail:"每节课后复盘整段贴回，周六周日分开，月神对教案核对", evidence:"原文"},
  {title:"④ 圣诞派对记录", minutes:15, detail:"12月25日：游戏、孩子说的词、没做好的", evidence:"记录"},
  {title:"⑤ 总结", minutes:15, detail:"做到了什么、没做到、下周改3件事", evidence:"总结"},
  {title:"⑥ 补交", minutes:15, detail:"之前反馈里请你补的几件", evidence:"补交的原文"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};
export const SOURCES = {note:"由刘老师人工看，月神同时对教案和班级群核对。不换算官方等级，不做两人排名。"};
export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这一周哪个孩子进步最明显？他说出了哪一句？"},
 {id:"r2", label:"最难", prompt:"哪一步你最难做到？为什么？"},
 {id:"r3", label:"帮助", prompt:"需要刘老师或月神帮你什么？"},
 {id:"r4", label:"下周", prompt:"下周（12月28日起的一周）最想先改哪一件事？"}
];

const LES = {
 zuo: [["Starter-C","12月24日（周四）晚，Funny Faces"],["Starter-C","12月26日（周六），My Body 复习"],["Starter-B","12月26日（周六），He's got／She's got"],["L1-A","12月26日（周六），短元音 u"],["Starter-B／L1-A","12月27日（周日）有课的写在这里，没课写没上"]],
 he: [["L1-F","12月26日（周六），Unit 7 Free time"],["Starter-E","12月26日（周六），圣诞节延伸"],["Starter-E","12月27日（周日），Unit 7 Free time"],["L1-F","12月25日（周五）若有课写在这里，没有写没上"]]
};
const KEY = (c,d) => (c+d).replace(/[^A-Za-z0-9]/g,"") + "";
const EMPTY = {audio:[], listening:[], tkt:[], speaking:[], setup:[]};
const run = t => ({
 title:"① 真做记录", minutes:25, rule:"自己写，不用AI", ...EMPTY,
 intro:["下面每一节课写一条：用了 Vol.16 一页纸里的哪几步（不是那一节的，写「没用一页纸」）；哪个孩子说出了哪句整句（名字＋英文原话，至少写 3 个孩子；不够 3 个的写全部）；哪里没做到。","半句也写：孩子只说出了半句，就写那半句。写你亲耳听到的，不确定的写「没听清」。没上的写「没上」，课改了的写「改成了什么」。"],
 writingTitle:"每节课一条", writingHint:"",
 writing:LES[t].map(([c,d],i) => ({id:"run"+(i+1), label:c+" "+d, type:"long", rows:4, max:3000, prompt:c+"，"+d+"：用了哪几步／谁说了哪句（名字＋英文原话）／哪里没做到", group:"run"+(i+1), groupTitle:c+" "+d})),
 checksTitle:"自查", checksHint:"",
 checks:[{id:"run_ck", label:"证据", prompt:"我写的孩子名字和英文句子，是我课上亲耳听到的", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几条是凭印象写的？"}],
 sections:["writing","checks"]
});
const hw = t => ({
 title:"② 作业和点评", minutes:15, rule:"自己写，不用AI", ...EMPTY,
 intro:["本周每个班的作业：交的孩子几个、你点评了几个（点了名字、写了他说的哪句）。写数字。","交了的孩子都要点评，没交的写名字，不写「没交的孩子」。"],
 writingTitle:"每个班", writingHint:"",
 writing:[...new Set(LES[t].map(x=>x[0].split("／")[0]))].flatMap(c => [
  {id:"hw_"+KEY(c,"")+"_in", label:c+"交了", type:"short", prompt:c+"：交了作业的孩子几个／班上一共几个", group:"hw_"+KEY(c,""), groupTitle:c, placeholder:"例如：交了 3 个／一共 6 个"},
  {id:"hw_"+KEY(c,"")+"_cm", label:c+"点评", type:"short", prompt:c+"：点评了几个孩子（点了名字、写了他说的哪句）", group:"hw_"+KEY(c,"")},
  {id:"hw_"+KEY(c,"")+"_note", label:c+"没点评的", type:"short", prompt:c+"：没点评的孩子是谁（写名字）、为什么", group:"hw_"+KEY(c,"")}
 ]),
 checksTitle:"自查", checksHint:"",
 checks:[{id:"hw_ck", label:"数字来源", prompt:"上面的数字对着班级群数的，不是凭印象", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几个数是凭印象写的？"}],
 sections:["writing","checks"]
});
const rev = t => ({
 title:"③ 复盘贴回", minutes:25, rule:"自己写，不用AI", ...EMPTY,
 intro:["把本周每节课后当天写进教案的复盘，整段贴回来。贴教案里的原文，不要现在重写。","每一节要有三样：孩子的名字、他说的那句英文、下节课要改什么。","周六的复盘只写周六那节，周日的只写周日那节，分开贴，不要贴成一整段。月神会对教案核对，写的时间和教案里的修改时间也会看。"],
 writingTitle:"每一节的复盘", writingHint:"",
 writing:LES[t].map(([c,d],i) => ({id:"rv"+(i+1), label:c+" "+d, type:"long", rows:6, max:3000, prompt:c+"，"+d+"：教案里这一节的课后复盘（整段贴；没上的写没上）", group:"rv"+(i+1), groupTitle:c+" "+d})),
 checksTitle:"逐节确认", checksHint:"",
 checks:LES[t].map(([c,d],i) => ({id:"rvk"+(i+1), label:c+" "+d, prompt:c+"，"+d+"的复盘当天已写进教案，三样都有（没上的选第一项）", options:["三样都有，当天写的（或没上）","缺了一样或几样，或不是当天写的"], noteWhen:1, notePrompt:"缺了什么，或什么时候才补的？"})),
 sections:["writing","checks"]
});
const xm = t => ({
 title:"④ 圣诞派对记录", minutes:15, rule:"自己写，不用AI", ...EMPTY,
 intro:["12月25日（周五）19:30—21:00，鼎盛邻里荟。照实写，没做的游戏写「没做」。"],
 writingTitle:"这一晚", writingHint:"",
 writing:[
  {id:"xm_games", label:"做了哪些", type:"short", prompt:"6 个游戏里做了哪几个、没做哪几个？", placeholder:"例如：做了 1、3、5、6；没做 2、4（时间不够）"},
  {id:"xm_kids", label:"谁说了什么", type:"long", rows:5, max:2500, prompt:"至少 3 个孩子：名字、他说了 bell／Santa／candy／deer／snowman 里的哪个词，或哪句话（英文原话）。"},
  {id:"xm_no", label:"没做好", type:"long", rows:3, max:2000, prompt:"哪里没做好或出了问题？（人多、小孩跟不上、规则没听懂、记不过来……）写具体。"},
  {id:"xm_next", label:"下次", type:"short", prompt:"下次办这样的活动，你会改哪一件事？"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[{id:"xm_ck", label:"照实", prompt:"上面写的孩子名字和他说的词，是我当晚亲耳听到的", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几条是凭印象写的？"}],
 sections:["writing","checks"]
});
const sum = t => ({
 title:"⑤ 总结", minutes:15, rule:"自己写，不用AI", ...EMPTY,
 intro:["照实写，不扣分。"],
 writingTitle:"这一周", writingHint:"",
 writing:[
  {id:"s_ok", label:"做到了", type:"long", rows:3, prompt:"这一周你做到了什么？具体到：哪个班、哪个孩子、哪一步、他说出了哪句英文。"},
  {id:"s_no", label:"没做到", type:"long", rows:3, prompt:"没做到什么，为什么？"},
  {id:"s_best", label:"最有用", type:"long", rows:2, prompt:"这一周哪个做法对哪个孩子最有用？写孩子名字和他说的一句话。"},
  {id:"s_next", label:"下周改", type:"long", rows:4, prompt:"下周要改的 3 件事，每件写成：哪个班、哪天、做什么。写满 3 件。"},
  {id:"s_help", label:"需要帮助", type:"long", rows:2, prompt:"需要刘老师或月神帮你什么？"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[{id:"s_ck", label:"照实", prompt:"总结里没有写没发生的事", options:["是","有夸大的，已改"], noteWhen:1, notePrompt:"改了哪一句？"}],
 sections:["writing","checks"]
});
const BACK_HE = [
 {id:"bk1", label:"抄写点评", type:"long", rows:4, max:2500, optional:true, prompt:"Vol.15-B：Starter-E 抄写交了 5 个孩子，你只点评了 Ivy。另外 4 个交了的孩子是谁？每人一句点评（写名字＋他写的那个词或那句）。已交过的写「已交」。"},
 {id:"bk2", label:"复盘分开", type:"long", rows:4, max:3000, optional:true, prompt:"Vol.15-B：Starter-E 12月19日（周六）Lesson 20 和 12月20日（周日）Lesson 21 的复盘，分开贴：周六只写拼读，周日只写 Unit 4—6 复习。已交过的写「已交」。"},
 {id:"bk3", label:"最有用", type:"short", optional:true, prompt:"Vol.15-B：「带着问题听」或「抢卡」这类做法，对哪个孩子最有用？写名字和他说出的一句话。已交过的写「已交」。"}
];
const BACK_ZUO = [
 {id:"bk1", label:"15-B整份", type:"long", rows:6, max:3500, optional:true, prompt:"Vol.15-B 还没收到。请补：12月19日、20日每节课（Starter-C、Starter-B、L1-A），用没用一页纸、哪个孩子说出了哪句（名字＋英文原话）。已经交过的写「已交」，不用重写。"},
 {id:"bk2", label:"作业第4个", type:"short", optional:true, prompt:"Vol.14 反馈：Starter-C 交作业的是 4 个孩子，你写了 3 个。第 4 个是谁？没交的是谁？已交过的写「已交」。"},
 {id:"bk3", label:"Betty", type:"short", optional:true, prompt:"Vol.14 反馈：Starter-B 的 Betty，12月19日你先叫她、只给开头 \"I've got a…\" 了吗？她说出了什么？已交过的写「已交」。"}
];
const back = t => ({
 title:"⑥ 补交", minutes:15, rule:"自己写，不用AI", ...EMPTY,
 intro:["这一段是之前反馈里请你补的几件。已经交过的，在对应那一项写「已交」，不用重写。","没交的，在这里补。写名字和英文原话，不写「还行」。"],
 writingTitle:"要补的几件", writingHint:"", writing:t==="he"?BACK_HE:BACK_ZUO,
 checksTitle:"自查", checksHint:"",
 checks:[{id:"bk_ck", label:"照实", prompt:"上面写的孩子名字和英文句子，是课上亲耳听到的，不是凭印象编的", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几条是凭印象写的？"}],
 sections:["writing","checks"]
});
export const PACKETS = {he:{run:run("he"),hw:hw("he"),rev:rev("he"),xm:xm("he"),sum:sum("he"),back:back("he")}, zuo:{run:run("zuo"),hw:hw("zuo"),rev:rev("zuo"),xm:xm("zuo"),sum:sum("zuo"),back:back("zuo")}};
