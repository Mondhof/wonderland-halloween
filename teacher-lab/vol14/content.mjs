export const VERSION = "2026-12-15.vol14.v1";
export const META = {
 vol:"Vol.14", reviewer:"刘老师", prefix:"wl-vol14-v1:", db:"wonderland-vol14-v1", cache:"wonderland-vol14-cache-v1",
 format:"wonderland-teacher-vol14-response", fileTag:"温德兰_Vol.14",
 flow:"回炉20 → 新题20<br>→ 补交旧账30 → 选一个班一个点20 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.14：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。①②限时900秒，到点自动锁定；③④自己写，不用AI。",
 home:{
  eyebrow:"VOL.14 · TKT 补强 · 补交旧账 · 选一个点",
  title:"先把反复错的几个点练稳，<br>再选一个班、一个做法，下周用起来。",
  planTitle:"一次做完，约1小时30分钟，分四段",
  cards:[
   {h:"这次练什么", ps:[
    "① 回炉 20 题：闭卷限时 900 秒（每题 45 秒）。只考你们反复错的 5 个点：开放式问题、eliciting 和 drilling、anticipated problem 和 solution、recast、只给开头。",
    "② 新题 20 题：闭卷限时 900 秒（每题 45 秒）。对着 12月15日听课：给任务、分组和同伴、搭脚手架（不同孩子给不同提示）、先说再写、带着问题看和听。",
    "③ 补交旧账：之前反馈里请你补的几件，没交的在这里补；已经私聊交过的写「已交」。",
    "④ 选一个班一个点：从听课的 5 个做法里选 1 个，写哪个班、哪天、为什么选。这是 Vol.15 的预备。"
   ]},
   {h:"开始前准备好", ps:[
    "12月16日（周三）14:00 起做，17:30 前交。",
    "①②闭卷，不用 AI、不翻译，手机收起来；③④自己写，不用 AI。",
    "题是按 TKT 的题型自编的，不是真题。不换算官方等级，不做两人排名。"
   ]}
  ]
 },
 guide:[
  ["怎么做",[
   "① 回炉：20 题，限时 900 秒，到点自动锁定，没做完的按未答。锁定后看答案和解析。",
   "② 新题：20 题，限时 900 秒，同样锁定。",
   "③ 补交旧账 30 分钟：已经交过的写「已交」，没交的补上。",
   "④ 选一个班一个点 20 分钟：只选一个，不用写太长。"
  ]],
  ["听课 5 个做法（12月15日）",[
   "1. 开头给一个小任务，整节课围着它转。",
   "2. 同一个任务，不同孩子不同提示卡。",
   "3. 先说，再写。",
   "4. 集体写：老师写，孩子说。",
   "5. 带着问题看、听。"
  ]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};
export const MODES = [["tkta","① 回炉"],["tktb","② 新题"],["back","③ 补交旧账"],["pick","④ 选一个班一个点"]];

const CARD_HE = [{h:"这次的重点（何静）", ps:["反馈里请你回的两件：Vol.13-A 真跑下来哪一步做不到、哪节课哪个孩子哭闹怎么处理，放在 ③。「做到了」要写具体哪个班、哪个孩子、哪一步。"]}];
const CARD_ZUO = [{h:"这次的重点（左丽慧）", ps:["反馈里请你补的几件放在 ③：作业点评的孩子名字和句子、Betty 自己说出的整句、下周要改的 3 件事（写成哪个班、哪天、做什么、怎么算做到）。"]}];
export const PROFILES = {
 he: {name:"何静", cards:CARD_HE, focus:"你有 Starter-E 和 L1-F。④ 选一个班就行，别两个都选。"},
 zuo: {name:"左丽慧", cards:CARD_ZUO, focus:"你有三个班。④ 建议选孩子最容易只说单词的那个班（Starter-B 或 L1-A）。"}
};
export const SESSION = {
 totalMinutes: 90,
 window: "12月16日（周三）14:00 起做，17:30 前交。①②闭卷限时，手机收起来；③④自己写，不用AI。",
 phases: [
  {title:"① 回炉", minutes:15, detail:"20道英文题，闭卷，限时900秒（每题45秒）；只考反复错的5个点", evidence:"原答，自动判分"},
  {title:"② 新题", minutes:15, detail:"20道英文题，闭卷，限时900秒；对着12月15日听课的5个做法", evidence:"原答，自动判分"},
  {title:"③ 补交旧账", minutes:30, detail:"反馈里请你补的几件；已私聊交过的写「已交」", evidence:"补交的原文"},
  {title:"④ 选一个班一个点", minutes:20, detail:"从听课5个做法里选1个，写哪个班、哪天、为什么", evidence:"选择和理由"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};
export const SOURCES = {
 tkt: "回炉和新题：按剑桥 TKT 的题型自编，不是真题。回炉题只考你们两位反复错的点。",
 note: "①②按答案自动判；③④由刘老师人工看。不换算官方等级，不做两人排名。"
};
export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这次练习哪一段对你这周上课最有用？具体用在哪个班？"},
 {id:"r2", label:"听课", prompt:"12月15日听课的 5 个做法里，哪一个最适合你的班？哪一个最不适合，为什么？"},
 {id:"r3", label:"最担心", prompt:"下周用这个做法，你最担心哪里做不到？希望刘老师或月神帮你什么？"},
 {id:"r4", label:"题目", prompt:"①②里哪几个词或哪几题你最没把握？"}
];

const L = "ABCDEFGH";
const mc = (id, n, group, groupTitle, prompt, correct, wrongs, pos, explanation, skill) => {
 const options = [...wrongs]; options.splice(pos, 0, correct);
 return {id, label:"Q"+n, type:"choice", letters:true, group, groupTitle, instruction:"For each question, choose the correct answer A, B or C.", prompt:n+". "+prompt, options, answer:pos, explanation:L[pos]+"。"+explanation, skill};
};

// ① 回炉 20 题：5 个反复错的点
const PART_A = (() => {
 const g = "Questions 1–20";
 const P = [1,0,2,1, 0,2,1,0, 2,1,0,2, 1,0,2,1, 0,2,1,0];
 const rows = [
  ["Which is an open question for a five-year-old?","What have you got on your desk?",["Have you got a pencil?","Is this a ruler?"],"开放式问题没有唯一答案，能引出整句。另外两个一个 Yes／No 或一个词就能答完。","开放式问题"],
  ["The teacher wants the children to say \"I like trains.\" Which question is best?","What do you like?",["Do you like trains?","Is it a train?"],"What do you like? 能引出 I like… 整句。Do you like…? 孩子一个 Yes 就答完了。","开放式问题"],
  ["Which question can a child answer with only \"Yes\" or \"No\"?","Is it made of wood?",["What is it made of?","What have you got?"],"Is it…? 是封闭式问题，一个 Yes／No 就够。What…? 是开放式问题。","开放式问题"],
  ["Which pair has one open question and one closed question?","What is this toy made of? / Is this toy made of paper?",["Do you like balloons? / Is it a balloon?","What can you see? / What do you like?"],"第一对：前一个是开放式，后一个是封闭式。第二对两个都是封闭式，第三对两个都是开放式。","开放式问题"],
  ["The teacher shows a picture of a balloon and waits without speaking. A child says \"Balloon!\" Which technique is this?","Eliciting",["Drilling","Concept checking question (CCQ)"],"eliciting：老师不直接说，用图、停顿，让孩子自己说出来。drilling 是老师先说、大家跟着说。","eliciting 和 drilling"],
  ["The teacher says \"board game\" and the whole class repeats it three times. Which technique is this?","Drilling",["Eliciting","Guided discovery"],"drilling：老师先说，全班反复跟着说同一个词或句子。","eliciting 和 drilling"],
  ["Which activity is eliciting?","The teacher points to her ear and waits for the children to say \"listen\".",["The teacher says \"listen\" and the class repeats it.","The teacher writes \"listen\" on the board and reads it aloud."],"第一项：不给词，用手势和停顿让孩子自己说出，是 eliciting。第二项是 drilling，第三项是老师自己给出词。","eliciting 和 drilling"],
  ["Why is eliciting often better than telling when the children may already know the word?","The children can say what they already know, and the teacher hears who knows it.",["It is quicker than drilling.","The children do not have to speak."],"eliciting 让孩子开口，老师也能听出谁会、谁不会。「更快」「不用开口」都不对。","eliciting 和 drilling"],
  ["Which sentence is an anticipated problem?","Some children may say only \"like\" and stop.",["Show the picture and give the start \"I like…\".","Pair work, five minutes."],"anticipated problem 是课前预计孩子会出的问题。第二项是办法（solution），第三项是互动方式和时间。","anticipated problem 和 solution"],
  ["Problem: some children may not remember the word \"paper\". Which is a solution?","Show real paper and give the first sound /p/.",["Some children may forget the word.","Interaction pattern: pairs."],"solution 是针对这个问题的办法，要具体，老师打算怎么做。第二项只是在重复问题。","anticipated problem 和 solution"],
  ["Problem: Alex and Nina only say \"like\". Which solution matches?","Give a sentence frame \"I like ___.\" and wait.",["Make the game longer.","Teach a new word."],"孩子只说 like 停住，办法是给句子框架，让他补完。游戏变长、新词都不对着这个问题。","anticipated problem 和 solution"],
  ["Which pair is correct?","Problem: the shy child may not speak. Solution: she whispers to a partner first.",["Problem: she whispers to a partner first. Solution: the shy child may not speak.","Problem: group work. Solution: ten minutes."],"问题写「孩子可能怎样」，solution 写「老师打算怎么办」，不能反过来；第三项是互动方式和时间。","anticipated problem 和 solution"],
  ["A child says \"He have a car.\" Which teacher response is a recast?","\"Yes, he's got a car!\"",["\"No. Say: he's got a car.\"","\"Wrong. Listen to the rule.\""],"recast：不打断，把正确的说法自然重说一遍。第二、三项是停下来纠正。","recast"],
  ["Why can a recast be better than stopping a child in a speaking game?","The child keeps speaking and still hears the correct form.",["The child learns the grammar rule.","The teacher does not need to listen."],"recast 不打断，孩子继续说，同时听到正确的说法。","recast"],
  ["When is a recast not enough?","When the child does not notice it and makes the same mistake again and again.",["When the child makes a mistake in a game.","When the child speaks quietly."],"孩子没注意到，同一个错一直出现，就要换办法，比如在活动后单独练这一句。","recast"],
  ["In controlled practice a child says \"Yes, I like.\" The target is \"Yes, I do.\" What is best?","She says \"Yes, I do.\" and lets the child try again.",["She says nothing.","She explains in Chinese for two minutes."],"受控练习要练准确的形式：自然重说一遍，再让孩子试一次。","recast"],
  ["A child says only \"train\". The target is \"I like trains.\" What does the teacher say?","\"I like…\" and waits.",["\"I like trains.\"","\"Say it after me: I like trains.\""],"只给开头，等孩子自己说完。老师把整句说了，孩子就只是跟读。","只给开头"],
  ["Why does the teacher give only the first words of the sentence?","The child has to finish the sentence by himself.",["It saves time.","The teacher does not have to prepare."],"只给开头的目的，是让孩子自己说出整句。","只给开头"],
  ["The teacher gave the start and waited, but the child is still silent. What is next?","Show a picture or a gesture for the missing word, then wait again.",["Say the whole sentence for him.","Ask the whole class to say it."],"还是卡住，再加一点点帮助（图或手势），再等；不要马上替孩子说完。","只给开头"],
  ["Which order of help is best for a child who is stuck?","Wait → picture or gesture → first words → whole sentence.",["Whole sentence → first words → wait.","First words → whole sentence → picture."],"从最少的帮助开始，越晚给整句越好。","只给开头"]
 ];
 return rows.map((r,i) => mc("a"+(1+i), 1+i, "t1", g, r[0], r[1], r[2], P[i], r[3], r[4]));
})();

// ② 新题 20 题：对着 12月15日听课
const PART_B = (() => {
 const g = "Questions 21–40";
 const P = [0,2,1,0, 2,1,0,2, 1,0,2,1,0, 2,1,0,1, 0,2,1];
 const rows = [
  ["At the start of a lesson the teacher says, \"We are a green team. We must write a letter to the class.\" What is she doing?","Giving the children a clear task that the whole lesson works towards.",["Revising the last lesson.","Testing the children."],"开头给一个任务，后面每个活动都为这个任务服务，孩子知道为什么要学。","给任务"],
  ["Which is the best small task for Starter children learning \"Do you like…?\"","Ask a partner what he likes and tell the teacher.",["Copy ten words.","Read a long text about toys."],"小任务要让孩子有理由用目标句型：问同桌、再告诉老师。","给任务"],
  ["A good task for a lesson should…","give the children a reason to use the target sentence.",["use new words every time.","be as long as possible."],"任务的作用，是让孩子有理由开口说目标句。","给任务"],
  ["Why do group names such as \"green team\" help young learners?","They feel they belong to a team and share a goal.",["The teacher can speak Chinese all the time.","They do not need to speak."],"小队名字让孩子有归属感和共同目标，愿意一起做。","给任务"],
  ["In a mixed-ability pair, which arrangement is best?","A child who often says only words works with a child who says whole sentences, then they swap.",["The two weakest children work together.","The two strongest children work together."],"会说整句的孩子给示范，弱的孩子听得到，再换角色自己说。","分组和同伴"],
  ["Why do children say a sentence to a partner before saying it to the class?","It lowers the risk, so more children are ready to speak.",["It is faster.","The teacher can rest."],"先对同伴说，不怕错，更多孩子敢开口。","分组和同伴"],
  ["How can a teacher check pair work in a class of six?","She listens to each pair for 30 seconds and notes one sentence from each child.",["She asks one pair to show the class and ignores the others.","She waits for the homework."],"每对听一会儿，记每个孩子说的一句，不只看一对。","分组和同伴"],
  ["During pair work, which is the best thing for the teacher to do?","Walk round, listen, and help only when a pair is stuck.",["Correct every mistake at once.","Stay at the front."],"走动、听，卡住才帮。每个错都马上纠，孩子就不敢说了。","分组和同伴"],
  ["The teacher gives Alex a sentence frame and Anna only a picture. Why?","Different children need different amounts of help for the same task.",["Alex is a worse child.","It is easier to mark."],"同一个任务，会的孩子少给，卡住的孩子多给。","脚手架"],
  ["Which is scaffolding?","\"I like ___.\" written on a card for a child who is stuck.",["Telling the child the answer and moving on.","Giving the child a harder task."],"scaffolding：给一点支撑（句框、图、开头），让孩子自己做到。直接给答案不是。","脚手架"],
  ["When should the teacher take scaffolding away?","When the child can say the sentence without it.",["At the end of the term.","As soon as the lesson starts."],"孩子能不靠支撑做到，就拿掉，换成下一步。","脚手架"],
  ["A child can say \"I like trains.\" What is the best next step?","Ask him to ask a partner \"Do you like trains?\"",["Give him the same card again.","Stop him; he has finished."],"会说了，就往前一步：让他自己提问。","脚手架"],
  ["Which card is best for a child who only says \"like\"?","\"I like ___.\" and \"I don't like ___.\"",["A page of grammar rules.","\"Unit 6, page 41.\""],"给能直接用的句框，孩子填词就能说整句。","脚手架"],
  ["Why do the children say the sentences before they write them?","They write what they have already said, so writing is not a new difficulty.",["Writing is not important.","The teacher can skip checking."],"先说再写，写的是自己说过的话，难度低。","先说再写"],
  ["In collective writing the teacher writes on the board and each child gives one sentence. What is a benefit?","Every child gives something, and the teacher hears who can make a sentence alone.",["The teacher decides all the sentences.","The lesson is shorter."],"每个孩子都说一句，老师能听出谁会谁不会。","先说再写"],
  ["A child cannot start writing. What is the best help?","Give the first words of the sentence on a card.",["Write it for him.","Ask him to wait until next week."],"给开头卡，让他自己写完，不要替写。","先说再写"],
  ["A Starter child can say \"I like trains\" but cannot write it yet. What is the best homework?","A 15-second video of him saying it.",["A paragraph of writing.","Copy the unit twice."],"能说不能写的孩子，作业用 15 秒视频，比抄写更有用。","先说再写"],
  ["Why does the teacher give two questions before the video?","The children watch for a reason, and the teacher can check at once.",["The video is shorter.","So they do not look at the screen."],"带着问题看，孩子有目的，老师停下来就能检查。","带着问题"],
  ["Before a listening, which instruction is best for Starter children?","\"Listen. Which toy does Mia like? Point to the picture.\"",["\"Write all the words you hear.\"","\"Is the audio good?\""],"问题要小、能用指的或一个词答。","带着问题"],
  ["The listening homework says: \"Ask your child one question before the audio.\" Why?","The child listens for a reason, and the parent does not say the answer.",["The parent can do the listening.","The audio is shorter."],"带着问题听，孩子自己找答案，家长只问不答。","带着问题"]
 ];
 return rows.map((r,i) => mc("b"+(21+i), 21+i, "t2", g, r[0], r[1], r[2], P[i], r[3], r[4]));
})();

// ③ 补交旧账
const BACK_HE = [
 {id:"bk1", label:"13-A", type:"long", rows:3, max:2000, optional:true, prompt:"Vol.13-A 的期末检查方案，真跑下来哪一步做不到、或者时间不够？说一件就行。（已经私聊交过的，写「已交」）"},
 {id:"bk2", label:"哭闹", type:"long", rows:4, max:2000, optional:true, prompt:"这周哪节课、哪个孩子哭闹？哭之前发生了什么？你当时怎么处理，后来怎么样？（已经私聊交过的，写「已交」）"},
 {id:"bk3", label:"做到了", type:"long", rows:3, max:2000, optional:true, prompt:"Vol.13-B 总结里「做到了」那一题，写具体：哪个班、哪天、哪个孩子、哪一步。例：E 班 12月13日，Chloe 和 Lucas 用 Do you like…? 互相问答。"},
 {id:"bk4", label:"F班教案", type:"short", optional:true, prompt:"L1-F 教案里写「周二的材质句型需要老师带着说」的那处，已经改成周六了吗？", placeholder:"写：已改 / 还没改"}
];
const BACK_ZUO = [
 {id:"bk1", label:"点评名字", type:"long", rows:4, max:2000, optional:true, prompt:"作业点评：Starter-C 交作业的 4 个孩子，每人写名字＋你点评的他说的那句；Starter-B 的 Betty 同样。没交的那个孩子是谁？（已经私聊交过的，写「已交」）"},
 {id:"bk2", label:"Betty整句", type:"long", rows:3, max:2000, optional:true, prompt:"Starter-B 12月12日、13日两节，Betty 自己说出的整句是哪一句？（英文原话，没有就写「没有」）"},
 {id:"bk3", label:"L1-A作业", type:"short", optional:true, prompt:"L1-A 线上口语作业 4 个孩子都没交，下周你打算怎么做？一句话。"},
 {id:"bk4", label:"下周3件", type:"long", rows:5, max:3000, optional:true, prompt:"下周要改的 3 件事，每件写成：哪个班、哪天、做什么、怎么算做到。例：Starter-C 12月19日课上，每个孩子用 I've got a… 自己说一句，我记下谁说了。"}
];
const back = t => ({
 title:"③ 补交旧账", minutes:30, rule:"自己写，不用AI",
 intro:["这一段是之前反馈里请你补的几件。已经私聊交过的，在对应那一项写「已交」，不用重写。","没交的，在这里补。写数字、名字和英文原话，不写「还行」。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"要补的几件", writingHint:"", writing:t==="he"?BACK_HE:BACK_ZUO,
 checksTitle:"自查", checksHint:"",
 checks:[{id:"bk_ck", label:"照实", prompt:"上面写的孩子名字和英文句子，是课上亲耳听到的，不是凭印象编的", options:["是","有凭印象写的"], noteWhen:1, notePrompt:"哪几条是凭印象写的？"}],
 sections:["writing","checks"]
});

// ④ 选一个班一个点
const CLASS_HE = "L1-F／Starter-E";
const CLASS_ZUO = "Starter-C／Starter-B／L1-A";
const pick = t => ({
 title:"④ 选一个班一个点", minutes:20, rule:"自己写，不用AI",
 intro:["从 12月15日听课的 5 个做法里选 1 个，用在一个班上：","1. 开头给一个小任务　2. 不同孩子不同提示卡　3. 先说，再写　4. 集体写：老师写，孩子说　5. 带着问题看、听","只选一个。写下来，Vol.15 会用到。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"我的选择", writingHint:"",
 writing:[
  {id:"pk_class", label:"哪个班", type:"short", prompt:"选哪个班？（"+(t==="he"?CLASS_HE:CLASS_ZUO)+"）"},
  {id:"pk_day", label:"哪天", type:"short", prompt:"准备在哪一天的哪一节课用？", placeholder:"例如：12月19日（周六）15:00"},
  {id:"pk_way", label:"哪个做法", type:"short", prompt:"选 5 个做法里的哪一个？写编号和名字。", placeholder:"例如：2 不同孩子不同提示卡"},
  {id:"pk_why", label:"为什么", type:"long", rows:3, max:1500, prompt:"为什么选这个班、这个做法？对着这个班的哪个孩子或哪个问题？写具体。"},
  {id:"pk_risk", label:"担心", type:"short", prompt:"你最担心哪里做不到？"}
 ],
 checksTitle:"自查", checksHint:"",
 checks:[{id:"pk_ck", label:"只选一个", prompt:"我只选了一个班、一个做法", options:["是","选了不止一个，已改成一个"], noteWhen:1, notePrompt:"留哪一个？"}],
 sections:["writing","checks"]
});

const BASE = t => ({
 tkta: {title:"① 回炉", minutes:15, limitSeconds:900, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["20道题，全部是英文三选一，每个点 4 题。","只考你们反复错的 5 个点：开放式问题、eliciting 和 drilling、anticipated problem 和 solution、recast、只给开头。","点「开始并计时」后限时900秒（每题45秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT practice: the points you missed again", conceptRule:"Read each question carefully. Choose one answer for each question.", tkt:PART_A},
 tktb: {title:"② 新题", minutes:15, limitSeconds:900, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["20道题，全部是英文三选一，对着12月15日听课：给任务、分组和同伴、搭脚手架、先说再写、带着问题看和听。","点「开始并计时」后限时900秒（每题45秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT Module 3 style practice", conceptRule:"Read each question carefully. Choose one answer for each question. These questions are written in the style of TKT. They are not real TKT questions.", tkt:PART_B},
 back: back(t),
 pick: pick(t)
});
export const PACKETS = {he: BASE("he"), zuo: BASE("zuo")};
