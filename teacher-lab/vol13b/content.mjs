export const VERSION = "2026-12-08.vol13b.v1";
export const META = {
 vol:"Vol.13-B", reviewer:"刘老师", prefix:"wl-vol13b-v1:", db:"wonderland-vol13b-v1", cache:"wonderland-vol13b-cache-v1",
 format:"wonderland-teacher-vol13b-response", fileTag:"温德兰_Vol.13-B",
 flow:"真跑记录30 → 作业和点评20<br>→ 复盘贴回30 → 总结15 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.13-B：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。四段都是自己写，不用AI。",
 home:{
  eyebrow:"VOL.13-B · 真跑一周",
  title:"这个周末照着做一遍，<br>再老实写下哪里做到了、哪里没做到。",
  planTitle:"约1小时40分钟，分四段",
  cards:[
   {h:"这次练什么", ps:[
    "① 真跑记录：12月12日、13日每节课，「让孩子自己说整句」的做法用了没有，哪个孩子说出了哪句整句（名字＋英文）。",
    "② 作业和点评：交作业的孩子几个、你点评了几个、点名写了他说的哪句。",
    "③ 复盘贴回：12月12日、13日每节课后当天写的三句复盘，整段贴回来（月神会对教案核对）。",
    "④ 总结：这一周哪里做到了、哪里没做到、下周改什么。"
   ]},
   {h:"开始前准备好", ps:[
    "12月13日（周日）15:00 起做，18:00 前交。每节课后当天先把复盘写进教案，再来贴。",
    "全部自己写，不用AI。写数字和孩子名字，不写「还行」。",
    "没做到的照实写，不扣分；对不上教案的，月神会请你解释。"
   ]}
  ]
 },
 guide:[
  ["怎么做",["① 真跑记录 30 分钟：每节课一条。","② 作业和点评 20 分钟：写数字。","③ 复盘贴回 30 分钟：整段贴教案里的课后复盘。","④ 总结 15 分钟。"]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};
export const MODES = [["run","① 真跑记录"],["hw","② 作业和点评"],["rev","③ 复盘贴回"],["sum","④ 总结"]];
export const PROFILES = {
 he: {name:"何静", cards:[{h:"这次的重点（何静）", ps:["L1-F 12月11日（周五）晚上用 Vol.12③ 的做法试一次，也可以写进这次记录；Starter-E 看孩子是不是给了开头后能补出词。"]}], focus:"你的班有 Starter-E 和 L1-F。写清楚哪个孩子先说、等了几秒。"},
 zuo: {name:"左丽慧", cards:[{h:"这次的重点（左丽慧）", ps:["你有三个班，12月10日（周四）Starter-C 也可以写进记录。复盘每节课后当天写，不要等到周日一起补。"]}], focus:"你有三个班。复盘每节当天写，周日只贴。"}
};
export const SESSION = {
 totalMinutes: 100,
 window: "12月13日（周日）15:00 起做，18:00 前交。每节课后当天先把复盘写进教案。全部自己写，不用AI。",
 phases: [
  {title:"① 真跑记录", minutes:30, detail:"12月12日、13日每节课：用了哪几步、哪个孩子说出了哪句整句", evidence:"记录"},
  {title:"② 作业和点评", minutes:20, detail:"交作业几个、点评几个、点名写了哪句", evidence:"数字"},
  {title:"③ 复盘贴回", minutes:30, detail:"每节课后复盘整段贴回，月神对教案核对", evidence:"原文"},
  {title:"④ 总结", minutes:15, detail:"哪里做到了、哪里没做到、下周改什么", evidence:"总结"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};
export const SOURCES = {note:"由刘老师人工看，月神同时对教案和班级群核对。不换算官方等级，不做两人排名。"};
export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这一周的哪一步对孩子最有用？"},
 {id:"r2", label:"最难", prompt:"哪一步你最难坚持？为什么？"},
 {id:"r3", label:"帮助", prompt:"需要刘老师或月神帮你什么？"},
 {id:"r4", label:"期末检查", prompt:"Vol.13-A 的期末检查方案，真跑下来哪里要改？"}
];

const LES = {
 zuo: [["Starter-C","12月12日（周六）15:00"],["Starter-B","12月12日（周六）19:30"],["L1-A","12月12日（周六）16:40"],["Starter-B","12月13日（周日）15:00"],["L1-A","12月13日（周日）16:40"]],
 he: [["L1-F","12月12日（周六）15:00"],["Starter-E","12月12日（周六）10:40"],["Starter-E","12月13日（周日）10:40"]]
};
const KEY = (c,d) => (c+d).replace(/[^A-Za-z0-9]/g,"") + "";
const run = t => ({
 title:"① 真跑记录", minutes:30, rule:"自己写，不用AI",
 intro:["上面每一节课写一条：用了「举图不说话 → 等3秒 → 只给开头 → 孩子自己说整句 → 先同伴再全班 → 点名表扬」的哪几步；哪个孩子说出了哪句整句（名字＋英文）；哪里没做到。","没上的写「没上」。写你亲耳听到的，不确定的写「没听清」。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每节课一条", writingHint:"",
 writing:LES[t].map(([c,d],i) => ({id:"run"+(i+1), label:c+" "+d, type:"long", rows:4, max:3000, prompt:c+" "+d+"：用了哪几步／谁说了哪句整句／哪里没做到", group:"run"+(i+1), groupTitle:c+" "+d})),
 checksTitle:"自查", checksHint:"",
 checks:[{id:"run_ck", label:"证据", prompt:"我写的孩子名字和英文句子，是我课上亲耳听到的", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几条是凭印象写的？"}],
 sections:["writing","checks"]
});
const hw = t => ({
 title:"② 作业和点评", minutes:20, rule:"自己写，不用AI",
 intro:["12月10日—13日每个班的作业：交的孩子几个、你点评了几个（点了名字、写了他说的哪句）。写数字。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每个班", writingHint:"",
 writing:[...new Set(LES[t].map(x=>x[0]))].flatMap(c => [
  {id:"hw_"+KEY(c,"")+"_in", label:c+"交了", type:"short", prompt:c+"：交了作业的孩子几个／班上一共几个", group:"hw_"+KEY(c,""), groupTitle:c, placeholder:"例如：交了 3 个／一共 6 个"},
  {id:"hw_"+KEY(c,"")+"_cm", label:c+"点评", type:"short", prompt:c+"：点评了几个孩子（点了名字、写了他说的哪句）", group:"hw_"+KEY(c,"")},
  {id:"hw_"+KEY(c,"")+"_note", label:c+"没点评的", type:"short", prompt:c+"：没点评的孩子是谁、为什么", group:"hw_"+KEY(c,"")}
 ]),
 checksTitle:"自查", checksHint:"",
 checks:[{id:"hw_ck", label:"数字来源", prompt:"上面的数字对着班级群数的，不是凭印象", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几个数是凭印象写的？"}],
 sections:["writing","checks"]
});
const rev = t => ({
 title:"③ 复盘贴回", minutes:30, rule:"自己写，不用AI",
 intro:["把12月12日、13日每节课后当天写进教案的复盘，整段贴回来。贴教案里的原文，不要现在重写。","每一节要有三样：孩子的名字、他说的那句英文、下节课要改什么。","月神会对教案核对，写的时间和教案里的修改时间也会看。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每一节的复盘", writingHint:"",
 writing:LES[t].map(([c,d],i) => ({id:"rv"+(i+1), label:c+" "+d, type:"long", rows:6, max:3000, prompt:c+" "+d+"：教案里这一节的课后复盘（整段贴）", group:"rv"+(i+1), groupTitle:c+" "+d})),
 checksTitle:"逐节确认", checksHint:"",
 checks:LES[t].map(([c,d],i) => ({id:"rvk"+(i+1), label:c+" "+d, prompt:c+" "+d+"的复盘当天已写进教案，三样都有", options:["三样都有，当天写的","缺了一样或几样，或不是当天写的"], noteWhen:1, notePrompt:"缺了什么，或什么时候才补的？"})),
 sections:["writing","checks"]
});
const sum = t => ({
 title:"④ 总结", minutes:15, rule:"自己写，不用AI",
 intro:["照实写，不扣分。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"这一周", writingHint:"",
 writing:[
  {id:"s_ok", label:"做到了", type:"long", rows:3, prompt:"这一周你做到了什么（具体：哪个班、哪个孩子、哪一步）"},
  {id:"s_no", label:"没做到", type:"long", rows:3, prompt:"没做到什么，为什么"},
  {id:"s_next", label:"下周改", type:"long", rows:3, prompt:"下周要改的3件事"},
  {id:"s_help", label:"需要帮助", type:"long", rows:2, prompt:"需要刘老师或月神帮你什么"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[{id:"s_ck", label:"照实", prompt:"总结里没有写没发生的事", options:["是","有夸大的，已改"], noteWhen:1, notePrompt:"改了哪一句？"}],
 sections:["writing","checks"]
});
export const PACKETS = {he:{run:run("he"),hw:hw("he"),rev:rev("he"),sum:sum("he")}, zuo:{run:run("zuo"),hw:hw("zuo"),rev:rev("zuo"),sum:sum("zuo")}};
