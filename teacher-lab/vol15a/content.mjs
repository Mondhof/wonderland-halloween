export const VERSION = "2026-12-15.vol15a.v1";
export const META = {
 vol:"Vol.15-A", reviewer:"刘老师", prefix:"wl-vol15a-v1:", db:"wonderland-vol15a-v1", cache:"wonderland-vol15a-cache-v1",
 format:"wonderland-teacher-vol15a-response", fileTag:"温德兰_Vol.15-A",
 flow:"小任务和流程25 → 提示卡15<br>→ 怎么检查10 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.15-A：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。三段都是自己写，不用AI。",
 home:{
  eyebrow:"VOL.15-A · 课前一页纸",
  title:"把你在 Vol.14④ 选的那个做法，<br>先写成一页纸，再拿去上课。",
  planTitle:"约50分钟，分三段",
  cards:[
   {h:"这次练什么", ps:[
    "① 小任务和流程：你选的班、哪天上；孩子要完成的小任务；10 分钟的步骤，每一步几分钟、老师说什么、孩子说什么；预计孩子会遇到的问题和办法。",
    "② 提示卡：哪个孩子给什么提示，卡上写什么；会的孩子怎么让他更进一步；什么时候把提示拿掉。",
    "③ 怎么检查：哪个孩子要说出哪句整句，你怎么记下来；作业怎么布置。"
   ]},
   {h:"开始前准备好", ps:[
    "12月18日（周五）14:00 起做，16:30 前交。",
    "全部自己写，不用AI。写孩子名字和英文原话，不写「让孩子多说」这类话。",
    "只写一个班、一个做法。5 个做法见 Vol.14 的使用说明。"
   ]}
  ]
 },
 guide:[
  ["怎么做",["① 小任务和流程 25 分钟。","② 提示卡 15 分钟。","③ 怎么检查 10 分钟。"]],
  ["写法要求",["老师说的每句不超过 8 个英文单词，只用孩子学过的词。","每个孩子至少说 2 次完整的句子，回答用课本里的规范短回答，例如 Yes, I do. / No, I don't.。"]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};
export const MODES = [["plan","① 小任务和流程"],["card","② 提示卡"],["chk","③ 怎么检查"]];
export const PROFILES = {
 he: {name:"何静", cards:[{h:"这次的重点（何静）", ps:["只写你在 Vol.14④ 选的那一个班。F 班课前几分钟常被迟到挤掉，步骤要写几分钟，放在开头 5 分钟还是别处，自己定。"]}], focus:"你的班有 Starter-E 和 L1-F。只写一个。"},
 zuo: {name:"左丽慧", cards:[{h:"这次的重点（左丽慧）", ps:["只写你在 Vol.14④ 选的那一个班。Starter-B 只有 Betty 一个孩子来的时候，也要写：她一个人时用哪一步。"]}], focus:"你有三个班。只写一个。"}
};
export const SESSION = {
 totalMinutes: 55,
 window: "12月18日（周五）14:00 起做，16:30 前交。全部自己写，不用AI。",
 phases: [
  {title:"① 小任务和流程", minutes:25, detail:"选的班、哪天、小任务、10分钟步骤、预计问题和办法", evidence:"一页纸"},
  {title:"② 提示卡", minutes:15, detail:"哪个孩子给什么提示、卡上写什么、什么时候拿掉", evidence:"提示卡内容"},
  {title:"③ 怎么检查", minutes:10, detail:"哪个孩子说哪句整句、怎么记、作业怎么布置", evidence:"检查方法"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};
export const SOURCES = {note:"由刘老师人工看，月神同时对教案核对。不换算官方等级，不做两人排名。"};
export const REFLECT = [
 {id:"r1", label:"最有把握", prompt:"这页纸里，哪一步你最有把握做到？"},
 {id:"r2", label:"最担心", prompt:"哪一步你最担心做不到？为什么？"},
 {id:"r3", label:"帮助", prompt:"需要刘老师或月神帮你什么？"},
 {id:"r4", label:"听课", prompt:"12月15日听课里，还有哪个做法你想再试？"}
];
const EMPTY = {audio:[], listening:[], tkt:[], speaking:[], setup:[]};
const plan = t => ({
 title:"① 小任务和流程", minutes:25, rule:"自己写，不用AI", ...EMPTY,
 intro:["写一个班、一个做法，写成 10 分钟的上课环节。","每一步写：几分钟、老师说什么（英文原话，每句不超过 8 个单词）、孩子说什么（英文原话）、用什么道具、哪个孩子先说。"],
 writingTitle:"一页纸", writingHint:"",
 writing:[
  {id:"pl_class", label:"哪个班", type:"short", prompt:"选哪个班？哪天哪一节课？", placeholder:"例如：Starter-E，12月19日（周六）10:40"},
  {id:"pl_way", label:"做法", type:"short", prompt:"用 5 个做法里的哪一个？（1 小任务　2 不同孩子不同提示卡　3 先说再写　4 集体写　5 带着问题看听）", placeholder:"写编号和名字"},
  {id:"pl_task", label:"小任务", type:"long", rows:3, max:1500, prompt:"孩子这节课要完成的小任务是什么？用一句话写给孩子听的版本（英文＋中文都行）。"},
  {id:"pl_steps", label:"10分钟步骤", type:"long", rows:10, max:4000, prompt:"10 分钟的步骤：每一步写几分钟、老师说什么（英文）、孩子说什么（英文）、道具、哪个孩子先说。"},
  {id:"pl_prob", label:"预计问题和办法", type:"long", rows:4, max:2000, prompt:"预计孩子会出的问题（写哪个孩子可能怎样）和你的办法（老师打算怎么办）。至少写 2 组。"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[
  {id:"pl_ck1", label:"老师的话", prompt:"老师说的每一句都不超过 8 个英文单词，只用孩子学过的词", options:["做到了","没做到，已改"], noteWhen:1, notePrompt:"改了哪一句？"},
  {id:"pl_ck2", label:"每个孩子", prompt:"每个孩子至少有 2 次说完整句子的机会", options:["做到了，写在第几步","没做到，已改"], noteWhen:-1, notePrompt:"写在第几步？"}
 ],
 sections:["writing","checks"]
});
const card = t => ({
 title:"② 提示卡", minutes:15, rule:"自己写，不用AI", ...EMPTY,
 intro:["同一个任务，不同孩子给不同的提示。写清楚哪个孩子给什么。","如果你选的是别的做法（不是提示卡），这一段写那个做法里「给孩子的帮助」。"],
 writingTitle:"给孩子的帮助", writingHint:"",
 writing:[
  {id:"cd_who", label:"谁给什么", type:"long", rows:5, max:2500, prompt:"哪个孩子给什么提示？写名字、卡上（或你说的）具体写什么。例：Alex：I like ___. 和 I don't like ___. 两个句框。"},
  {id:"cd_up", label:"会的孩子", type:"short", prompt:"已经会说整句的孩子，你怎么让他更进一步？", placeholder:"例如：让他向同桌提问 Do you like…?"},
  {id:"cd_off", label:"拿掉", type:"short", prompt:"什么时候把提示拿掉？写一个你能看到的标准。", placeholder:"例如：孩子不看卡能说出整句一次"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[{id:"cd_ck", label:"不替说", prompt:"提示只给开头或句框，没有把整句替孩子说完", options:["是","有写成老师替说的，已改"], noteWhen:1, notePrompt:"改了哪一处？"}],
 sections:["writing","checks"]
});
const chk = t => ({
 title:"③ 怎么检查", minutes:10, rule:"自己写，不用AI", ...EMPTY,
 intro:["你怎么知道这节课孩子说出了整句？写下怎么记、怎么布置作业。"],
 writingTitle:"检查", writingHint:"",
 writing:[
  {id:"ck_who", label:"哪个孩子哪句", type:"long", rows:4, max:2000, prompt:"这节课，哪个孩子要说出哪句整句？写名字＋英文原句。至少写 3 个孩子；班上不够 3 个的，写全部。"},
  {id:"ck_how", label:"怎么记", type:"short", prompt:"课上怎么记下来？", placeholder:"例如：手边一张名单，孩子说完整句就在名字后写那句"},
  {id:"ck_hw", label:"作业", type:"short", prompt:"这节课的作业怎么布置？谁点评、点评写什么？", placeholder:"例如：15 秒视频，点评写孩子名字和他说的那句"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[{id:"ck_ck", label:"能检查", prompt:"我写的检查方法，课上做得到、也能事后核对", options:["是","有做不到的，已改"], noteWhen:1, notePrompt:"改了什么？"}],
 sections:["writing","checks"]
});
export const PACKETS = {he:{plan:plan("he"),card:card("he"),chk:chk("he")}, zuo:{plan:plan("zuo"),card:card("zuo"),chk:chk("zuo")}};
