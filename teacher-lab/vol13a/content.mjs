export const VERSION = "2026-12-08.vol13a.v1";
export const META = {
 vol:"Vol.13-A", reviewer:"刘老师", prefix:"wl-vol13a-v1:", db:"wonderland-vol13a-v1", cache:"wonderland-vol13a-cache-v1",
 format:"wonderland-teacher-vol13a-response", fileTag:"温德兰_Vol.13-A",
 flow:"清单30 → 设计检查方案60（用AI）<br>→ 家长反馈样例20 → 自查15 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.13-A：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。各段分开计时；②③允许并要求用AI，粘贴记录照常保留。",
 home:{
  eyebrow:"VOL.13-A · 期末检查方案",
  title:"期末不靠印象说「孩子学得不错」，<br>每个孩子说出哪些整句，一句一句查。",
  planTitle:"约2小时20分钟，分四段",
  cards:[
   {h:"这次练什么", ps:[
    "① 本学期要查什么：每个班列出学过的单词和句型（对着课本和教案，不用AI）。",
    "② 设计检查方案：每个班一份，每个孩子说3句整句，每人约3分钟，怎么检查、怎么评、谁在哪天查。要用AI。",
    "③ 家长反馈样例：用班上一个孩子，写一份给家长的期末反馈：他会说哪几句、还差哪一句、假期怎么练。要用AI，但孩子的情况要换成真实的。",
    "④ 自查：对照标准，核对自己的方案。"
   ]},
   {h:"开始前准备好", ps:[
    "12月10日（周四）14:00—17:30 开始；12月11日（周五）14:00—16:30 做完，16:30 前交。周五上午例会照常开，不用讲。",
    "一台能上网、能用AI的电脑；打开各班教案和这学期的课本目录。",
    "只检查课本学过的词和句型，不加新词；方案要在12月12日—13日真跑（Vol.13-B）。"
   ]}
  ]
 },
 guide:[
  ["怎么做",[
   "① 清单 30 分钟：每个班列出这学期学过的词和句型，自己对着课本数。",
   "② 设计检查方案 60 分钟：先填班上情况，页面拼成指令发给AI；至少改2轮；交定稿，再逐条核对。",
   "③ 家长反馈样例 20 分钟：选一个孩子，按真实情况写。",
   "④ 自查 15 分钟：逐条核对，老实勾。"
  ]],
  ["一个孩子怎么查",["每个孩子说3句整句：1句课本回答（如 Yes, I have.）、1句自己看图说、1句回答老师的问题。老师只给开头，不替孩子说完。每句记在表里：说出来、给了开头才说出来、没说出来。"]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};
export const MODES = [["list","① 本学期清单"],["plan","② 设计检查方案"],["parent","③ 家长反馈样例"],["check","④ 自查"]];

export const PROFILES = {
 he: {name:"何静", cards:[{h:"这次的重点（何静）", ps:["你有 Starter-E 和 L1-F。L1-F 12月11日（周五）晚上上课，可以先拿 Vol.12③ 的做法试，再放进检查方案；Starter-E 的孩子多数还只说词，检查要给开头。"]}], focus:"你的班有 Starter-E 和 L1-F。检查方案里「给开头才说出来」要单独记，不算没会。"},
 zuo: {name:"左丽慧", cards:[{h:"这次的重点（左丽慧）", ps:["你有三个班，三个班都要有一份检查方案，但三个班可以共用同一张记录表，只换词和句型。Starter-C 要特别注意零基础孩子：目标是「老师给开头，他补出词」。"]}], focus:"你有三个班。可以做一份通用的检查表，三个班只换词和句型。"}
};
export const SESSION = {
 totalMinutes: 140,
 window: "12月10日（周四）14:00—17:30 做①②；12月11日（周五）14:00—16:30 做③④，16:30 前交。周五上午例会照常开，不用讲。",
 phases: [
  {title:"① 本学期清单", minutes:30, detail:"每个班学过的单词和句型，对着课本和教案列出来（不用AI）", evidence:"清单"},
  {title:"② 设计检查方案", minutes:60, detail:"每个班一份：怎么查、每人3句、怎么记、谁哪天查；用AI，至少改2轮，自己动手改3处以上", evidence:"过程记录、定稿和核对"},
  {title:"③ 家长反馈样例", minutes:20, detail:"选班上一个孩子，写给家长的期末反馈：会说哪几句、还差哪句、假期怎么练", evidence:"样例"},
  {title:"④ 自查", minutes:15, detail:"对照标准，核对方案", evidence:"自查表"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};
export const SOURCES = {note:"由刘老师人工看，不换算官方等级，不做两人排名。"};
export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这次哪一段对你最有用？"},
 {id:"r2", label:"贴不贴合", prompt:"每人3句、约3分钟，贴不贴合你的班（人数、时间）？应该怎么改？"},
 {id:"r3", label:"最担心", prompt:"这周末真跑，你最担心哪个班、哪个环节？"},
 {id:"r4", label:"需要帮助", prompt:"需要刘老师或月神帮你什么？"}
];

const CLASSES = {
 zuo: ["Starter-B","Starter-C","L1-A"],
 he: ["Starter-E","L1-F"]
};
const slug = (n) => n.replace(/[^A-Za-z0-9]/g,"").toLowerCase();
const OK = ["核对过，做到了","没做到，已改定稿"];

const list = t => ({
 title:"① 本学期清单", minutes:30, rule:"对着课本和教案列，不用AI",
 intro:["每个班一栏：这学期学过的单词（按单元）、学过的句型（英文原句，回答用课本形式，例如 Yes, I have. / No, I haven't.）。","只列课本里学过的，不加新词。写不全的，写「待核对」，再去对课本。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每个班学过的词和句", writingHint:"一行一个单元。",
 writing:CLASSES[t].flatMap(c => [
  {id:"ls_"+slug(c)+"_w", label:c+"单词", type:"long", rows:4, prompt:c+"：学过的单词（按单元）", group:"ls_"+slug(c), groupTitle:c},
  {id:"ls_"+slug(c)+"_s", label:c+"句型", type:"long", rows:4, prompt:c+"：学过的句型（英文原句）", group:"ls_"+slug(c)},
  {id:"ls_"+slug(c)+"_n", label:c+"孩子", type:"short", prompt:c+"：孩子几个、其中几个多数只说单词", group:"ls_"+slug(c)}
 ]),
 checksTitle:"自查", checksHint:"",
 checks:[{id:"ls_ck", label:"来源", prompt:"上面的清单是对着课本和教案列的，不是凭印象", options:["是，对着课本和教案","有凭印象写的"], noteWhen:1, notePrompt:"哪几项是凭印象写的？12月11日前对课本补好"}],
 sections:["writing","checks"]
});

const RULES = "【要求】\n1. 每个孩子说3句整句：1句课本回答（Yes, I have. / No, I haven't. 这类）、1句看图自己说、1句回答老师的问题。\n2. 每人约3分钟，写清楚：谁先查、谁后查、多少人同时在场、没轮到的孩子做什么。\n3. 老师只给开头，不替孩子说完整句；每句等3秒。\n4. 记录表：每个孩子每句三选一——自己说出来 / 给了开头才说出来 / 没说出来；再写一栏「下学期要练的一句」。\n5. 只用上面列出的词和句型，不加新词。\n6. 老师每句话不超过8个英文单词。\n7. 写出预计的问题和对应办法（例如孩子紧张不开口、零基础孩子）。\n8. 不要写教学理论，不要写「待补」。不知道的先问我，不要自己编。";
const plan = t => ({
 title:"② 设计检查方案", minutes:60, rule:"这一段要用AI",
 intro:["设计这个学期的期末检查方案：每个班一份（可共用同一张记录表，换词和句型）。","先填下面几项，页面会拼成一整段指令，整段发给你用的AI，作为第1轮。","至少改2轮：对照标准，告诉AI哪一条没做到。","最后贴AI原稿，写自己改了什么，再写定稿，逐条核对。自己动手至少改3处，定稿不能和AI原稿一模一样。"],
 audio:[], listening:[], tkt:[], speaking:[],
 setupTitle:"先填我的班", setupHint:"从①复制，写真实的。",
 setup:[
  {id:"p_class", label:"班级", type:"short", prompt:"这份方案用在哪几个班", placeholder:CLASSES[t].join("、")},
  {id:"p_words", label:"词和句型", type:"long", rows:4, prompt:"这些班要查的单词和句型（从①复制，英文原句）"},
  {id:"p_kids", label:"孩子", type:"long", rows:2, prompt:"每个班几个孩子、几岁、谁最容易只说单词、谁零基础"},
  {id:"p_time", label:"时间", type:"long", rows:2, prompt:"你打算哪天哪节课查哪个班，每次留多少分钟"},
  {id:"p_tools", label:"工具", type:"short", prompt:"你能用的工具（记录表、手机录音、教案）", placeholder:"例如：飞书表格、手机录音、教案"}
 ],
 compose:{title:"拼好的指令（整段发给AI，作为第1轮）", hint:"上面每改一个字，这里跟着变。还显示「还没填」的地方，回去补完。",
  template:"你是少儿英语老师的助手。我是温德兰（百色）少儿英语老师，教 4—8 岁孩子，用剑桥 Power Up Starter。请帮我设计这个学期的期末检查方案，查孩子能不能自己说整句。\n\n【班级】{{p_class}}\n【要查的单词和句型】{{p_words}}\n【孩子情况】{{p_kids}}\n【我的时间安排】{{p_time}}\n【我能用的工具】{{p_tools}}\n\n"+RULES},
 writingTitle:"过程记录和定稿", writingHint:"这一段允许、也要求粘贴。第3轮可以不填。",
 writing:[
  {id:"w_tool", label:"用的AI", type:"short", prompt:"这次用的是哪个AI", group:"r0", groupTitle:"用的工具"},
  {id:"w_r1_bad", label:"第1版问题", type:"long", rows:3, prompt:"AI第1版哪里不能直接用（写具体哪一条、哪一句）", group:"r1", groupTitle:"第1轮（发的就是上面拼好的指令）"},
  {id:"w_r2", label:"第2轮发的", type:"long", rows:3, prompt:"第2轮：你发给AI的话", group:"r2", groupTitle:"第2轮"},
  {id:"w_r2_bad", label:"第2轮问题", type:"short", prompt:"AI第2版还有哪里不行（没有了就写「可以用了」）", group:"r2"},
  {id:"w_r3", label:"第3轮发的", type:"long", rows:3, prompt:"第3轮（可不填）：你发给AI的话", group:"r3", groupTitle:"第3轮（可不填）", optional:true},
  {id:"w_ai", label:"AI原稿", type:"long", rows:10, max:20000, prompt:"AI最后一版原稿（整段粘贴，一个字都别改）", group:"fin", groupTitle:"AI原稿、我的修改、定稿"},
  {id:"w_changes", label:"我改了什么", type:"long", rows:5, prompt:"我自己动手改了哪些地方（一条一行，至少3条，写：哪一步、原来是什么、现在是什么）", group:"fin"},
  {id:"w_final", label:"定稿", type:"long", rows:14, max:20000, prompt:"定稿：检查流程（每人3句、几分钟）、谁哪天查、记录表的栏目、预计问题和办法", group:"fin"},
  {id:"w_sheet", label:"记录表样例", type:"long", rows:6, max:6000, prompt:"记录表样例：用班上2个孩子填一行（名字、3句各自的结果、下学期要练的一句）", group:"fin"}
 ],
 checksTitle:"按标准逐条核对定稿", checksHint:"别一口气全勾。每一条勾了，要写证据：定稿第几步、哪一句话。",
 checks:[
  ["每人3句","每个孩子3句：1句课本回答、1句看图说、1句回答问题"],
  ["给开头","老师只给开头，不替孩子说完整句；每句等3秒"],
  ["三选一记录","记录表里每句是三选一：自己说出来／给了开头才说出来／没说出来"],
  ["时间做得到","每人约3分钟，加起来在我的时间里做得完；没轮到的孩子有事做"],
  ["只查学过的","只用①里学过的词和句型，没有新词"],
  ["自己改的","定稿和AI原稿不一样，我自己动手改了3处以上，并写在「我改了什么」里"]
 ].map(([label, prompt], i) => ({id:"c"+(i+1), label, prompt, options:OK, noteWhen:-1, notePrompt:"写证据：定稿第几步、哪一句话；选「没做到，已改定稿」时写：哪一步、原来什么、改成什么"})),
 sections:["setup","compose","writing","checks"]
});

const parent = t => ({
 title:"③ 家长反馈样例", minutes:20, rule:"这一段要用AI，但孩子的情况要换成真实的",
 intro:["选班上一个孩子，写一份给家长的期末反馈（先不发，只交给刘老师看）。","内容：孩子会说哪几句（写英文原句）、还差哪一句、假期怎么练（家长每天5分钟）。","孩子没说出来的，要照实写，不能写成会了。语气温和，不超过8句。"],
 audio:[], listening:[], tkt:[], speaking:[],
 setupTitle:"选一个孩子", setupHint:"",
 setup:[
  {id:"q_kid", label:"孩子", type:"short", prompt:"哪个班、哪个孩子、几岁", placeholder:CLASSES[t][0]+"，Leo，6岁"},
  {id:"q_can", label:"会说的", type:"long", rows:3, prompt:"他这学期自己说出来过的整句（英文，写你亲耳听到的）"},
  {id:"q_gap", label:"还差的", type:"long", rows:2, prompt:"他还差哪一句、卡在哪里（老实写）"}
 ],
 compose:{title:"拼好的指令（发给AI）", hint:"",
  template:"请帮我写一份给家长的期末反馈，孩子是少儿英语学员。不超过8句，温和、具体、照实写，不夸大。\n\n【孩子】{{q_kid}}\n【他自己说出来过的整句】{{q_can}}\n【他还差的】{{q_gap}}\n\n【要求】写他会说的英文原句；写他还差哪一句；给家长一个假期每天5分钟的练法（家长不替孩子说）；不写没发生的事；不写续费、价格。"},
 writingTitle:"样例", writingHint:"",
 writing:[
  {id:"q_ai", label:"AI原稿", type:"long", rows:6, max:6000, prompt:"AI给的原稿", group:"q", groupTitle:"反馈样例"},
  {id:"q_final", label:"定稿", type:"long", rows:8, max:6000, prompt:"定稿（你改过的，写给家长的话）", group:"q"},
  {id:"q_changes", label:"我改了什么", type:"long", rows:3, prompt:"我改了哪几处（至少2处，写哪一句、改成什么）", group:"q"}
 ],
 checksTitle:"核对", checksHint:"",
 checks:[
  ["照实写","定稿里的英文句子都是他自己说出来过的，没写成会了的没说出来的"],
  ["有假期练法","写了家长每天5分钟的练法，并且家长不替孩子说"],
  ["不涉及钱","没有写续费、价格、优惠"]
 ].map(([label, prompt], i) => ({id:"q"+(i+1), label, prompt, options:OK, noteWhen:1, notePrompt:"选「没做到，已改定稿」时写：哪一句、改成什么"})),
 sections:["setup","compose","writing","checks"]
});

const check = t => ({
 title:"④ 自查", minutes:15, rule:"自己写，不用AI",
 intro:["对照下面，核对整份方案，老实勾。写不出证据的，按没做到处理，补好再交。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"这周末要怎么真跑", writingHint:"Vol.13-B 要用这份方案在12月12日—13日真跑一次。",
 writing:[
  {id:"k_when", label:"哪天查哪个班", type:"long", rows:3, prompt:"12月12日—13日，你打算在哪节课、查哪个班的哪几个孩子（先试3个孩子也行）"},
  {id:"k_need", label:"需要准备", type:"long", rows:2, prompt:"真跑之前你还要准备什么、需要刘老师或月神帮什么"}
 ],
 checksTitle:"逐条核对", checksHint:"",
 checks:[
  ["清单完整","每个班的词和句型都列了，来源是课本和教案"],
  ["方案可真跑","方案12月12日—13日能真跑，我写了哪节课、查哪几个孩子"],
  ["不拿孩子比","记录是看每个孩子自己说出了几句，不排名、不比较"]
 ].map(([label, prompt], i) => ({id:"k"+(i+1), label, prompt, options:["做到了","没做到，已补上"], noteWhen:1, notePrompt:"选「没做到，已补上」时写：哪一项、补了什么"})),
 sections:["writing","checks"]
});
export const PACKETS = {he:{list:list("he"),plan:plan("he"),parent:parent("he"),check:check("he")}, zuo:{list:list("zuo"),plan:plan("zuo"),parent:parent("zuo"),check:check("zuo")}};
