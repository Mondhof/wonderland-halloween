import {cardsFor} from '../week-shared.mjs';

export const VERSION = "2026-11-29.vol10.v1";
export const META = {
 vol:"Vol.10", reviewer:"刘老师", prefix:"wl-vol10-v1:", db:"wonderland-vol10-v1", cache:"wonderland-vol10-cache-v1",
 format:"wonderland-teacher-vol10-response", fileTag:"温德兰_Vol.10",
 flow:"一次做完：TKT回炉17 → TKT模块三25<br>→ 错题复盘40 → 备周末课60 → 补复盘确认10 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.10：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。五段分开计时、分开锁定；①限时1000秒、②限时1500秒，到点自动锁定；④允许并要求用AI，粘贴记录照常保留。",
 home:{
  eyebrow:"VOL.10 · TKT 回炉＋模块三 · 复盘习惯 · 备周末课",
  title:"先把反复丢分的词练扎实，<br>再把复盘写到孩子身上。",
  planTitle:"一次做完，约2小时30分钟，分五段",
  cards:[
   {h:"这次练什么", ps:[
    "① TKT 回炉 20 题：闭卷限时 1000 秒（每题 50 秒）。考术语表一、二里你们丢过分、容易混的词。",
    "② TKT 模块三 30 题：闭卷限时 1500 秒（每题 50 秒）。考怎么管理课堂：老师的话、提问、互动方式、纠错、表扬、检查孩子学没学会。",
    "③ 错题复盘：错得最多的 3 个词，写清为什么选错、用在你哪个班哪一句话上。",
    "④ 备周末课：用 AI 备 12月5日、6日要上的一段课，至少改 2 轮，定稿自己动手改 3 处以上。",
    "⑤ 补复盘确认：11月26日—29日各班课后复盘，逐班确认补完了。"
   ]},
   {h:"开始前准备好", ps:[
    "12月2日（周三）14:00—14:30 先补好 11月26日—29日各班的课后复盘。这是硬性的：没补完，Vol.10 算未完成。",
    "14:30 开始做，17:30 前交。一台能上网、能用 AI 的电脑；打开各班教案；手机收起来。",
    "①②闭卷，不用 AI、不翻译；④才用 AI。",
    "题是按 TKT 模块三的题型自编的，不是真题。不换算官方等级，不做两人排名。"
   ]}
  ]
 },
 guide:[
  ["怎么做",[
   "① TKT 回炉：20 题，限时 1000 秒，到点自动锁定，没做完的按未答。锁定后看答案和解析。",
   "② TKT 模块三：30 题，限时 1500 秒，同样到点自动锁定。",
   "③ 错题复盘 40 分钟：对着刚才看到的解析，选错得最多的 3 个词，一个一个写。",
   "④ 备周末课 60 分钟：从你周六、周日要上的班里选一个，页面拼成指令发给 AI，至少改 2 轮；交每轮记录、AI 原稿、你自己的修改和定稿，再按标准逐条核对。",
   "⑤ 补复盘确认 10 分钟：逐班勾确认。没补完的写清哪个班、哪天、缺什么。"
  ]],
  ["复盘怎么写才算数",[
   "每节课上完 24 小时内写进教案——这周先这样做。",
   "三样都要有：一个孩子的名字、他说的那句英文、下节课要改什么。",
   "不写「孩子们参与积极」「后续需加强」这类话。"
  ]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};

export const MODES = [["tkta","① TKT 回炉"],["tktb","② TKT 模块三"],["review","③ 错题复盘"],["ai","④ 备周末课"],["check","⑤ 补复盘确认"]];

export const PROFILES = {
 he: {name:"何静", cards:cardsFor("he"), focus:"这次 TKT 回炉专门练你丢过分的词：教学方法和教案组成。备周末课备哪个班都行，但定稿一定要自己动手改，不能和 AI 原稿一模一样。"},
 zuo: {name:"左丽慧", cards:cardsFor("zuo"), focus:"你的术语基本不丢分，这次回炉换成情境辨析题，选项很接近。更要紧的是复盘：每节课点一个孩子的名字，写他说的那句英文。"}
};

export const SESSION = {
 totalMinutes: 152,
 window: "12月2日（周三）14:00—18:00 坐班备课。14:00—14:30 先补好 11月26日—29日各班的课后复盘（硬性，没补完，Vol.10 算未完成）；14:30—17:30 做 Vol.10，17:30 前交。①②闭卷限时，手机收起来；④要用AI，带能用AI的电脑，打开各班教案。",
 phases: [
  {title:"① TKT 回炉", minutes:17, detail:"20道英文题，闭卷，限时1000秒（每题50秒）；考你们丢过分、容易混的词", evidence:"原答，自动判分"},
  {title:"② TKT 模块三", minutes:25, detail:"30道英文题，闭卷，限时1500秒（每题50秒）；考课堂管理：老师的话、提问、互动方式、纠错、表扬、检查学习", evidence:"原答，自动判分"},
  {title:"③ 错题复盘", minutes:40, detail:"错得最多的3个词，写为什么选错、用在你哪个班哪句话上；自查有没有做完", evidence:"复盘记录"},
  {title:"④ 备周末课", minutes:60, detail:"用AI备12月5日、6日要上的一段课；至少改2轮；定稿自己动手改3处以上，并按标准核对", evidence:"过程记录、定稿和核对"},
  {title:"⑤ 补复盘确认", minutes:10, detail:"逐班确认11月26日—29日的课后复盘已补完，三样都有", evidence:"逐班确认"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};

export const SOURCES = {
 tkt: "TKT 回炉和模块三题：按剑桥 TKT Module 1、2、3 的题型自编，不是真题；术语都在术语表里。情境题出自两位老师自己的课。",
 note: "①②按答案自动判；③④⑤由刘老师人工看，月神同时对教案核对。不换算官方等级，不做两人排名。"
};

export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这次练习哪一段对你这周上课最有用？具体用在哪个班、哪一步？"},
 {id:"r2", label:"贴不贴合", prompt:"这次练习贴不贴合你班上的实际（孩子年龄、进度、人数、道具、时间）？哪里不贴合，你觉得应该怎么改？"},
 {id:"r3", label:"最担心", prompt:"这周你最担心哪个班、哪一步？希望刘老师帮你看哪里？"},
 {id:"r4", label:"TKT", prompt:"①②里哪几个词你最没把握？"}
];

// ---------- 题目生成 ----------
const TECH = ["A｜realia","B｜eliciting","C｜drilling","D｜concept checking question (CCQ)","E｜guided discovery","F｜TPR (Total Physical Response)","G｜recast","H｜flashcards"];
const PLAN = ["A｜main aim","B｜subsidiary aim","C｜personal aim","D｜anticipated problem","E｜solution","F｜interaction pattern","G｜timing","H｜procedure"];
const MGT = ["A｜demonstrating","B｜closed question","C｜open question","D｜wait time","E｜delayed correction","F｜self-correction","G｜monitoring","H｜specific praise"];
const L = "ABCDEFGH";
const match = (id, n, group, groupTitle, instruction, options, prompt, answer, explanation, skill) =>
 ({id, label:"Q"+n, type:"match", group, groupTitle, instruction, options, prompt:n+". "+prompt, answer, explanation, skill});
// 单选：correct 放到第 pos 位（0=A，1=B，2=C），解析前面自动写字母
const mc = (id, n, group, groupTitle, prompt, correct, wrongs, pos, explanation, skill) => {
 const options = [...wrongs]; options.splice(pos, 0, correct);
 return {id, label:"Q"+n, type:"choice", letters:true, group, groupTitle, instruction:"For each question, choose the correct answer A, B or C.", prompt:n+". "+prompt, options, answer:pos, explanation:L[pos]+"。"+explanation, skill};
};

// ---- Part A：何静（20 题）——教学方法和教案组成回炉 ----
const HE_A = (() => {
 const g1 = "Questions 1–7", i1 = "Match the teacher's actions with the teaching techniques A–H. There is one extra option you do not need.";
 const g2 = "Questions 8–12", i2 = "Read the notes from a teacher's lesson plan. Match each note with the lesson plan heading A–H. There are three extra options you do not need.";
 const g3 = "Questions 13–20";
 return [
  match("a01",1,"t1",g1,i1,TECH,"The teacher puts one pencil and four pencils on the desk and says both sentences. She does not explain. She lets the children decide which sentence goes with which group.",4,"E guided discovery：不讲规则，摆出例子让孩子自己发现规律。它和 CCQ 的区别：guided discovery 是让孩子发现规律；CCQ 是讲完以后问一个小问题，检查孩子懂没懂。","教学方法"),
  match("a02",2,"t1",g1,i1,TECH,"After teaching \"She's got a bag\", the teacher points to a picture and asks, \"Is the bag in her hand or on the floor?\"",3,"D CCQ：讲完以后，用一个很简单、答案只有一两个选择的问题，查孩子是不是真懂意思，代替 Do you understand?。","教学方法"),
  match("a03",3,"t1",g1,i1,TECH,"The teacher holds up a picture of a lamp, says nothing and points to her ear. She waits until a child says \"lamp\".",1,"B eliciting：老师不直接说出来，用图、手势、停顿，让孩子自己说出来。和 drilling 不同：drilling 是老师先说、大家跟着说。","教学方法"),
  match("a04",4,"t1",g1,i1,TECH,"A child says, \"I has a book.\" The teacher smiles and says, \"Yes! You have a book. I have a book too.\" Then the game goes on.",6,"G recast：不停下来讲错，把正确的说法自然地重说一遍。","教学方法"),
  match("a05",5,"t1",g1,i1,TECH,"The teacher says, \"Jump! Clap! Turn around!\" and the children do each action as they hear it.",5,"F TPR：听指令，用动作回应。","教学方法"),
  match("a06",6,"t1",g1,i1,TECH,"The class says \"Have you got a mirror?\" after the teacher four times, a little faster each time.",2,"C drilling：全班跟着老师反复说同一句。","教学方法"),
  match("a07",7,"t1",g1,i1,TECH,"The teacher holds up small pictures of a bed, a sofa and a table, one by one, to teach three new words.",7,"H flashcards：闪卡。多出来的选项是 A realia（真实物品），这题用的是图片，不是真东西。","教学方法"),
  match("a08",8,"t2",g2,i2,PLAN,"Children work in groups of three. One child asks and the other two answer.",5,"F interaction pattern：谁和谁说（group work）。","教案组成"),
  match("a09",9,"t2",g2,i2,PLAN,"I will give each instruction in no more than six words and show the action as I say it.",2,"C personal aim：老师自己这节课要改进的地方。它写的是「我」要做的事，不是孩子要学会什么。","教案组成"),
  match("a10",10,"t2",g2,i2,PLAN,"Warm-up: 3 minutes. New sentences: 7 minutes. Pair game: 10 minutes.",6,"G timing：每一步用几分钟。","教案组成"),
  match("a11",11,"t2",g2,i2,PLAN,"Some shy children may say nothing when I ask them in front of the class.",3,"D anticipated problem：课前预计孩子会出的问题。","教案组成"),
  match("a12",12,"t2",g2,i2,PLAN,"Let the shy children whisper the answer to a partner first, then say it to the class.",4,"E solution：针对预计问题的解决办法。多出来的选项是 A main aim、B subsidiary aim、H procedure。","教案组成"),
  mc("a13",13,"t3",g3,"Which note is a personal aim?","I will wait three seconds before I help a child who is stuck.",["The children will be able to say \"Yes, I have.\" and \"No, I haven't.\"","Pair work, ten minutes."],0,"personal aim 写老师自己要改的地方。另一句说孩子能做到什么，是 main aim；「Pair work, ten minutes.」写的是互动方式和时间。","教案组成"),
  mc("a14",14,"t3",g3,"In a class of six children, which interaction pattern gives each child the most speaking time?","Children ask and answer in pairs at the same time.",["The teacher asks one child at a time while the others watch.","The whole class repeats after the teacher."],1,"同时两人一组问答，每个孩子都在说。老师一个一个问，其他孩子在等；全班跟读，每个孩子说得少，也听不出谁会。","教案组成"),
  mc("a15",15,"t3",g3,"The lesson is 90 minutes long. For 4–5 year olds, the plan says: \"Game: 25 minutes.\" What is the best change?","Split it into two or three shorter activities with a change of pace.",["Keep it. Longer games always teach more.","Replace it with a 25-minute worksheet."],2,"4—5岁的孩子在一个活动上坐不住那么久，要拆成几个短活动。「更长更好」不对；换成 25 分钟练习单更坐不住。","教案组成"),
  mc("a16",16,"t3",g3,"Which is guided discovery?","The teacher shows one bag and three bags, says a sentence for each, and asks the children what is different.",["The teacher writes the rule on the board and the children copy it.","The teacher explains the rule and then asks, \"Do you understand?\""],2,"guided discovery 是不讲规则，让孩子自己发现。另外两个都是老师先讲规则，其中问「Do you understand?」查不出孩子懂没懂。","教学方法"),
  mc("a17",17,"t3",g3,"After teaching \"The cat is under the table\", which is the best concept checking question?","Is the cat on the table or below the table?",["Does everyone understand \"under\"?","Can you say \"under\" again?"],0,"CCQ 要用一个简单问题，让孩子必须表现出真懂意思。问「大家懂了吗」孩子都会说懂；「再说一遍」只是跟读。","教学方法"),
  mc("a18",18,"t3",g3,"The coursebook has only one short activity for the target sentence. Which is a supplementary material the teacher could add?","A set of picture cards she made for a matching game.",["The answer key in the teacher's book.","The audio script of the unit."],1,"supplementary materials 是课本以外自己补充的材料，比如自己做的图卡。答案页和录音原文本来就是课程自带的材料。","教具教材"),
  mc("a19",19,"t3",g3,"Which note belongs under \"procedure\" in a lesson plan?","Show the lamp card. Ask \"What's this?\" Children answer \"It's a lamp.\"",["Some children may say only \"lamp\".","I will speak more slowly."],0,"procedure 是具体步骤：老师做什么、说什么，孩子答什么。另外两句分别是 anticipated problem 和 personal aim。","教案组成"),
  mc("a20",20,"t3",g3,"Main aim: the children can say \"There are three apples.\" Which is the best subsidiary aim?","To revise the numbers 1 to 10 while counting.",["To finish the whole of Unit 5.","To make the lesson fun."],2,"subsidiary aim 是附带的次要目标，要具体，和主要目标配套。「上完整个单元」太大，「让课有趣」没法检查。","教案组成")
 ];
})();

// ---- Part A：左丽慧（20 题）——情境辨析，选项接近 ----
const ZUO_A = (() => {
 const g = "Questions 1–20";
 const P = [0,1,2,1,2,0,1,2,0,1,2,0,1,2,0,2,1,0,1,2];
 const rows = [
  ["A lesson practises \"What are you doing?\" Which main aim is best?","By the end of the lesson, each child can ask and answer \"What are you doing? — I'm jumping.\" while doing an action.",["By the end of the lesson, the children will have played the action game and enjoyed it.","By the end of the lesson, the children will know the present continuous."],"main aim 要写孩子最后能做到什么，具体到句型。「玩了游戏」是活动，不是目标；「知道现在进行时」是知识，看不出孩子能做什么。","教案组成"],
  ["The main aim is to ask and answer \"What are you doing?\" Which is the best subsidiary aim?","To revise action words such as jump, run and dance.",["To ask and answer \"What are you doing?\" correctly.","To finish page 80 of the coursebook."],"subsidiary aim 是附带的次要目标，比如顺带复习动作词。第一句就是 main aim；「上完第 80 页」是进度，不是学习目标。","教案组成"],
  ["Which note is a personal aim?","I will give instructions in English and gestures only.",["The children will use only English in pair work.","Pair work: five minutes."],"personal aim 写老师自己要改的地方。「孩子只用英语」是对孩子的要求；「Pair work: five minutes」写的是互动方式和时间。","教案组成"],
  ["Which is the best anticipated problem for the lesson on \"What are you doing?\"","Some children may say \"I running\" and leave out \"am\".",["The children will practise \"I'm running\".","The teacher will show a picture of a runner."],"anticipated problem 写孩子可能出的错和困难。另外两句是步骤，属于 procedure。","教案组成"],
  ["The anticipated problem is that children say \"I running\". Which solution is best?","Model \"I'm running\" with a gesture, and have the children say \"I'm\" together before the game.",["Explain in Chinese that \"am\" is needed.","Ignore it, because the children are young."],"solution 要针对问题，在课上做得到：示范、手势、先练 I'm。用中文讲语法对低龄孩子没用；不管，问题还会在。","教案组成"],
  ["In a class of seven, which plan gives the most children speaking time with \"What are you doing?\"","Children stand in two lines. Each child mimes and asks the partner opposite, then they swap.",["One child mimes at the front while the other six answer together.","The teacher mimes and the class answers together every time."],"两排面对面同时问答，每个孩子都有开口的机会，还能互换。其余两种大部分孩子在等，或者只跟着全班说。","教案组成"],
  ["Which is the best use of the last ten minutes of a lesson?","A quick game where every child says the target sentence once, then goodbye.",["Introduce the new words of the next unit.","A written test with no speaking."],"最后阶段要让每个孩子再用一次目标句，再收尾。教下一单元新词太多；纯书面测试没有开口。","课堂时间"],
  ["Which resource is best for teaching \"in\", \"on\" and \"under\" to 4-year-olds?","A real box and a toy: put the toy in, on and under the box.",["Flashcards of a box.","A worksheet with prepositions."],"realia 真实物品最直观：孩子能看到、摸到位置的变化。卡片和练习单不够具体。","教具教材"],
  ["Which resource suits teaching five new animal words when real animals are not possible?","Large flashcards held up one by one, with the children saying each word.",["The words written in Chinese and English on the board.","A written spelling test."],"flashcards 适合教新词：一张一张出示，孩子看图说词。黑板写字和拼写测试都不是看图开口。","教具教材"],
  ["Which is eliciting when the teacher wants the children to say \"banana\"?","She peels half a banana and asks, \"What's this?\" while the children guess.",["She says \"banana\" and the children repeat it three times.","She writes \"banana\" on the board."],"eliciting 是不直接给词，引导孩子自己说出来。第二项是 drilling，第三项是老师自己给出词。","教学方法"],
  ["Which is drilling?","The class says \"I'm jumping\" together, then in two groups, then one by one.",["The children play freely in pairs.","The teacher explains the meaning of \"I'm jumping\"."],"drilling 是反复说同一句：全班、小组、个人。自由玩不是 drilling；解释意思也不是。","教学方法"],
  ["After presenting \"There's a bag under the chair\", which is the best CCQ?","Where is the bag: on the chair or under the chair?",["Is that clear?","Who can say it again?"],"CCQ 用简单的二选一问题查意思。「清楚了吗」查不出；「谁再说一遍」只是跟读。","教学方法"],
  ["How can the teacher help children notice that \"is\" goes with one thing and \"are\" with more, without telling the rule?","Put one and three real objects on the table, say a sentence for each, and let the children match the sentences to the groups.",["Write \"is = one, are = more\" on the board for the children to copy.","Explain using the word \"plural\"."],"guided discovery：摆出例子，让孩子自己发现。写规则让孩子抄、讲「复数」，都是老师先讲规则。","教学方法"],
  ["Which activity is TPR?","The teacher says, \"Touch your nose, clap, jump,\" and the children do the actions.",["The children copy the word \"nose\" from the board.","The children colour a picture of a nose."],"TPR 是听指令用动作回应。抄词、涂色都没有动作回应指令。","教学方法"],
  ["A child says \"Two cat.\" Which is a recast?","\"Yes, two cats! Two cats are sleeping.\"",["\"No. Say cats with an s. Again.\"","(The teacher says nothing and goes on.)"],"recast 是自然地把正确的说法重说一遍，不打断。第二项是直接纠正，第三项是不理会。","教学方法"],
  ["Today's lesson ended with \"There are three apples.\" How should the next lesson start?","With a short game that revises \"There are\" with real objects.",["With a spelling test of the word \"apples\".","With the sentences of Unit 6."],"连续的课：下节课先用 warmer 复习上节课的句型。直接教新单元，旧的还没巩固。","连续的课"],
  ["The picture in the coursebook is too small for eight children to see. Which supplementary material is best?","A big copy of the picture or big flashcards.",["Asking all the children to share one book.","Skipping the picture."],"supplementary materials：放大的图或大卡片，让每个孩子都能看到。挤在一本书上看不清；跳过图就没了情境。","教具教材"],
  ["Which is informal assessment during a game?","The teacher listens to the pairs and ticks each child's name when he says the whole sentence.",["A written test at the end of the term.","A meeting with the parents."],"informal assessment 是课堂里边玩边听、边记。期末测试和家长会都不是课上的检查。","课堂评估"],
  ["Which worksheet is best for 5-year-olds?","One clear task, big pictures, and a model answer for the first item.",["Three tasks on one page with long Chinese instructions.","Sentences to write without any example."],"练习单要简单：一个任务、大图、第一题有示范。任务多、说明长、没有示范，孩子会不知道做什么。","教具教材"],
  ["Which procedure is best for introducing \"Can you swim?\"","Show a swimming picture, ask \"Can you swim?\" with a gesture, children answer \"Yes, I can.\", then pairs ask each other.",["Children write \"Can you swim?\" five times, then pairs ask each other.","Pairs ask each other first, then the teacher shows the sentence."],"procedure：先呈现，再带着答，最后孩子自己用。先抄写没有口语练习；先让孩子问，他们还不会这个句子。","环节顺序"]
 ];
 return rows.map((r,i) => mc("z"+String(i+1).padStart(2,"0"), i+1, "t1", g, r[0], r[1], r[2], P[i], r[3], r[4]));
})();

// ---- Part B：模块三（两人相同，30 题）----
const PART_B = (() => {
 const g1 = "Questions 21–28", i1 = "Match each description with the term A–H. Each term is used once.";
 const g2 = "Questions 29–50";
 const M = [
  [21,"During a fluency game the teacher writes down \"There is three apples\". After the game she writes it on the board and the class fixes it together.",4,"E delayed correction：先记下来，活动结束后再一起改，不打断孩子说话。","纠错反馈"],
  [22,"\"Do you like apples?\" The children can answer only \"Yes\" or \"No\".",1,"B closed question：封闭式问题，答案只有是／不是，或者一两个词。","老师语言"],
  [23,"While the children play in pairs, the teacher walks round, listens and takes notes on a class list.",6,"G monitoring：边走边听边记，了解每对孩子的情况，再决定帮谁。","检查学习"],
  [24,"The teacher picks up a card, puts it in a box and says, \"Like this. Now you.\"",0,"A demonstrating：示范。让孩子看到怎么做，比用很多话解释有效。","老师语言"],
  [25,"\"You said the whole sentence by yourself, Mia!\"",7,"H specific praise：具体的表扬，点名、说出孩子做对了什么。","纠错反馈"],
  [26,"The teacher asks a question and counts silently to three before she helps.",3,"D wait time：提问后等几秒，给孩子思考和开口的时间，不替孩子回答。","老师语言"],
  [27,"The teacher holds up three fingers and raises her eyebrows. The child stops and says, \"Oh. There are three apples.\"",5,"F self-correction：老师只给提示，让孩子自己发现并改正。","纠错反馈"],
  [28,"\"What can you see in the picture?\" The children can give many different answers.",2,"C open question：开放式问题，没有唯一答案，能让孩子说出更多。","老师语言"]
 ];
 const matches = M.map(m => match("b"+m[0], m[0], "t4", g1, i1, MGT, m[1], m[2], m[3], m[4]));
 const P = [1,0,2,1,2,0,1,2,0,1,0,2,1,2,0,1,0,2,1,0,2,1];
 const rows = [
  ["You want 4–5 year olds to start a pair game. Which instruction is best?","\"Pairs. Ask. Answer. Like this.\" (and shows it with a child)",["\"Now I would like you to find a partner and take turns to ask and answer the questions on the card.\"","\"Please make sure you understand the rules of the game.\""],"指令要短，一步一步，配合示范。长句子和「确认你们明白」孩子听不懂，也不知道要做什么。","老师语言"],
  ["Before a new game, how can the teacher best make sure the children know what to do?","She plays one round with a volunteer while the others watch, then lets one pair try.",["She explains every rule in Chinese for two minutes.","She asks, \"Does everyone understand?\" and starts when the children say yes."],"先示范，再让一对孩子试一遍，最容易发现孩子懂没懂。长时间中文讲规则、问「懂了吗」都查不出来。","老师语言"],
  ["The teacher asks \"What's your name?\" and a child has been silent for two seconds. What is the best next step?","She smiles, waits a few more seconds, and gives only the start \"My name…\" if the child is still stuck.",["She answers for the child: \"Her name is Lucy.\"","She moves on to another child straight away."],"先等，再只给开头，让孩子自己说完。替孩子答，孩子就没有机会说；马上换人，这个孩子就被放弃了。","老师语言"],
  ["Which question is most likely to get a full sentence from a child?","\"What do you like?\"",["\"Do you like bananas?\"","\"Is it a banana?\""],"开放式问题 What do you like? 能引出 I like bananas.。另外两个是封闭式问题，一个词就能答。","老师语言"],
  ["A story lesson with six children aged 8–9. The teacher wants the children to say more English and she wants to talk less. Which plan is best?","Children look at a picture in pairs and say one English word each. Then the teacher gives the sentence from the book and the whole class says it.",["The teacher tells the whole story in Chinese and then asks questions in Chinese.","The teacher reads the story twice and the children copy the sentences."],"先让孩子说词，再带全班说书上的原句，孩子开口多，老师说得少。用中文讲故事、抄句子，孩子没有说英语。","互动模式"],
  ["Why might a teacher put a shy child with a confident partner?","So the shy child can hear a good model and speak to one person, which feels safer.",["So the confident child can answer for the shy child.","So the game finishes faster."],"两个人一组更安全，也能听到好的示范。让别人替他回答，他就更不开口。","互动模式"],
  ["During a fluency game a child says \"Grapes is green.\" What is the best response?","She notes it, lets the game go on, and practises \"Grapes are green\" with the class after the game.",["She stops the game and explains \"is\" and \"are\" in Chinese.","She says nothing now and never comes back to it."],"练流利度时先不打断，记下来，游戏后一起练。打断并讲中文，孩子不想说了；完全不管，错句一直留着。","纠错反馈"],
  ["In a controlled practice a child says \"I got a book.\" Which teacher response is a recast?","\"Yes, I have! You've got a book.\"",["\"No. That's wrong. Say it again.\"","\"Look at the board and find the mistake.\""],"recast 是用正确的说法自然重说，不打断。另外两个是直接说错、让孩子找错，都不是 recast。","纠错反馈"],
  ["Which praise is best for a five-year-old who has just said a whole sentence?","\"You said the whole sentence by yourself, Leo!\"",["\"Good job, everyone!\"","\"You are so clever!\""],"具体表扬：点名，说他做对了什么。「大家真棒」「你真聪明」孩子不知道哪里好。","纠错反馈"],
  ["A child says \"I have three apple.\" The teacher wants the child to correct it. What can she do first?","Hold up three fingers and say \"Three…?\" with a questioning face.",["Write the correct sentence on the board.","Ask another child to say the right sentence."],"先给提示，让这个孩子自己改。直接写出正确句子或让别人说，孩子就没有机会自己发现。","纠错反馈"],
  ["During pair work the teacher stands at the front and looks at her plan. What is the main problem?","She cannot hear what the pairs say, so she cannot check or help.",["The children will speak too quietly.","The pairs will finish too early."],"monitoring：要走到孩子身边去听。站在前面看教案，听不到每对孩子说什么，也不知道谁需要帮助。","检查学习"],
  ["At the end of a lesson, how can the teacher find out whether each child can say the target sentence?","Each child says it to her at the door, and she ticks a class list.",["She asks, \"Do you understand?\"","She looks at who is smiling."],"每个孩子说一遍，老师勾名单，才知道谁会谁不会。问「懂了吗」、看笑不笑，都查不出来。","检查学习"],
  ["The teacher gives a 15-second speaking video as homework. How should she follow it up?","She replies in the group to each child who handed in, naming the child and the sentence he said, and reminds the others.",["She waits until the end of the month and replies to all of them.","She replies only to the best video."],"作业要及时点评：点名、说他说了哪句，没交的提醒。拖到月底、只回最好的，孩子和家长都看不到作业有人看。","检查学习"],
  ["How should a teacher plan a 90-minute class for 4–5 year olds?","She changes the activity every 8 to 10 minutes and mixes moving, singing and speaking.",["She uses one long activity so the children can concentrate.","She gives a worksheet for the last 40 minutes."],"低龄孩子注意力短，要常换活动，动、唱、说搭配。一个活动太长，或最后 40 分钟做练习单，孩子都坐不住。","低龄儿童"],
  ["After a noisy game the children are still shouting. Which is the best way to get their attention?","She uses a signal the children already know, such as clapping a pattern or \"Freeze!\".",["She shouts \"Be quiet!\" louder.","She waits in silence for five minutes even if nothing changes."],"课堂管理：用孩子熟悉的固定信号。喊得更大声，孩子更吵；干等五分钟没有作用。","课堂管理"],
  ["The class has five children and one bag of real fruit. How can the teacher give every child more speaking turns?","She puts the fruit into small bags so each pair or small group can ask and answer at the same time.",["She keeps the bag at the front and shows each piece herself.","She shows pictures of the fruit on the screen only."],"每组都有实物，同时练，每个孩子说得多。老师一个一个展示，孩子在等。","课堂管理"],
  ["After the shopping game, which feedback is best?","Two things the children did well, with examples, and one sentence to improve.",["The names of the pairs who did worst.","\"OK. Sit down.\""],"反馈要具体：做对了什么（有例子），再给一个要改的。点名批评或不给反馈，孩子学不到。","纠错反馈"],
  ["Two pairs finish the task early while the others are still working. What is the best thing to do?","She gives the early pairs an extra task, for example swap partners and add one more question.",["She stops the whole class.","She lets them chat in Chinese."],"早完成的孩子给一个延伸任务，不影响别人。停掉全班或让他们用中文闲聊，都浪费时间。","课堂管理"],
  ["In a 10-minute stage the teacher talks for most of the time and the children say six single words. What should she change?","She talks less and gives the children more turns, for example pairs asking each other.",["She talks more so the children hear more English.","She adds a Chinese explanation so they understand."],"孩子开口太少，要减少老师说话，增加孩子的轮数。老师再多说、加中文，孩子更没机会说。","老师语言"],
  ["Mia says whole sentences. Eva, who is 4, says only words. What is the best way to help both?","She gives Eva the first words of the sentence and lets her finish, and asks Mia to ask Eva the question.",["She asks only Mia so the lesson keeps moving.","She slows the whole class down to Eva's level."],"分层：给 Eva 开头，让她自己说完；让 Mia 当提问的人。只问 Mia，Eva 没机会；全班放慢，Mia 学不到。","低龄儿童"],
  ["In a story lesson a child retells the story in Chinese. What should the teacher do?","She accepts it as understanding, then helps the child say one English sentence from the book.",["She says \"No Chinese!\" and moves on.","She says the English answer for the child and moves on."],"孩子用中文说明他听懂了，先接受，再带他说一句书上的英文。禁止中文孩子不敢说；替他说英文，他没开口。","互动模式"],
  ["Which note in a teacher's lesson record is most useful for planning the next lesson?","\"Leo and Lucy said only words for 'There are'. Next lesson: give them the start 'There are…'.\"",["\"The class was active and happy.\"","\"Next lesson: Unit 6.\""],"有用的记录要有孩子的名字、他们说了什么、下节课怎么改。「气氛好」「下节上第六单元」没法用来改课。","检查学习"]
 ];
 const mcs = rows.map((r,i) => mc("b"+(29+i), 29+i, "t5", g2, r[0], r[1], r[2], P[i], r[3], r[4]));
 return [...matches, ...mcs];
})();

// ---------- ③ 错题复盘 ----------
const review = () => ({
 title:"③ 错题复盘", minutes:40, rule:"自己写，不用AI",
 intro:["回头看刚才①②锁定后显示的答案和解析，选出你错得最多的 3 个词。","每个词写三样：这个词是什么意思；为什么选错；这个词用在你哪个班哪一句话上，写一句你上课真要说的英文。","没有 3 个错的词也要写满 3 个：选你最没把握的。","最后自查：两部分有没有在限时内做完。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"错得最多的 3 个词", writingHint:"写具体。「我没记住」不算原因，要写是哪两个词混了、混在哪。",
 writing:[1,2,3].flatMap(n => [
  {id:"rv"+n+"_w", label:"词"+n, type:"short", prompt:"第"+n+"个词（英文）", group:"rv"+n, groupTitle:"第 "+n+" 个词"},
  {id:"rv"+n+"_m", label:"词"+n+"意思", type:"long", rows:2, prompt:"这个词是什么意思？用自己的话写，再给一个例子", group:"rv"+n},
  {id:"rv"+n+"_why", label:"词"+n+"选错", type:"long", rows:2, prompt:"为什么选错？是把它和哪个词混了、混在哪", group:"rv"+n},
  {id:"rv"+n+"_use", label:"词"+n+"用在课上", type:"long", rows:2, prompt:"这个词用在你哪个班哪一句话上？写一句你上课真要说的英文", group:"rv"+n, placeholder:"例如：Starter-E 周六，What can you see? 让孩子先说单词，再带整句"}
 ]).concat([
  {id:"rv_time", label:"限时", type:"choice", prompt:"①②两部分，你有没有在限时内做完", options:["两部分都在限时内做完","①没做完","②没做完","两部分都没做完"], group:"rv_all", groupTitle:"自查"},
  {id:"rv_slow", label:"最花时间", type:"short", prompt:"最花时间的是哪几题，为什么（写题号）", group:"rv_all"}
 ]),
 sections:["writing"]
});

// ---------- ④ 备周末课 ----------
const CLASSES = {
 zuo: [
  {k:"c", name:"Starter-C", now:"12月5日（周六）15:00"},
  {k:"a", name:"L1-A", now:"12月5日（周六）16:40、12月6日（周日）16:40"},
  {k:"b", name:"Starter-B", now:"12月5日（周六）19:30、12月6日（周日）15:00"}
 ],
 he: [
  {k:"e", name:"Starter-E", now:"12月5日（周六）、12月6日（周日）10:40"},
  {k:"f", name:"L1-F", now:"12月5日（周六）15:00"}
 ]
};
const STANDARDS = ["不用中文讲规则","有检查问题（CCQ）","每个孩子至少说2次整句","老师每句不超过8个词","有实物或PPT以外的活动","听力有任务（这段没有听力就写不涉及）","活动之间有过渡语","每一步写了几分钟"];
const RULES = "【要求】\n1. 写成10分钟的上课环节，按步骤写，每一步写清楚：几分钟、老师说什么（英文原话）、孩子说什么（英文原话）、用什么道具。\n2. 全程不用中文讲语法规则；用实物、动作、图片让孩子自己发现，再用简单的检查问题（CCQ）确认孩子懂了，不要问 Do you understand?。\n3. 老师说的每一句不超过8个英文单词，只用孩子学过的词。\n4. 每个孩子至少说2次完整的句子；回答用规范的短回答。\n5. 至少一个活动不用PPT，用实物或卡片。\n6. 每换一个活动，写一句英文过渡语。\n7. 只用上面列出的单词和句型，不加新词。\n8. 不要写教学理论，不要写「待补」。不知道的先问我，不要自己编。";
const CK = ["核对过，做到了","没做到，已改定稿"];
const ai = t => ({
 title:"④ 备周末课", minutes:60, rule:"这一段要用AI",
 intro:["从你12月5日、6日要上的班里挑一个，备这周目标句型那一段，10分钟。"+(t==="zuo"?"建议备孩子最容易只说单词的那个班：目标是每个孩子都说出整句，课后复盘能点到他的名字。":"建议备 Starter-E 或 L1-F 里孩子回答最不规范的那个班：每问一句等 3 秒，孩子的回答用 Yes, I have. / No, I haven't. 这样的规范短回答。"),"先填下面6项，页面会拼成一整段指令，整段发给你用的AI。","至少改2轮：每轮对照最下面的标准，告诉AI哪一条没做到、要改成什么。","最后贴AI原稿，写自己改了什么，再写定稿，逐条核对。定稿和AI原稿不能一模一样，自己动手至少改3处。","定稿周末一定用上。交卷后写进本班教案那一节。"],
 audio:[], listening:[], tkt:[], speaking:[],
 setupTitle:"先填这节课", setupHint:"写真实的，课本页码、单词、句型对着课本和教案抄。",
 setup:[
  {id:"b_class", label:"班级", type:"short", prompt:"哪个班、哪天的课", placeholder:CLASSES[t][0].name+"，"+CLASSES[t][0].now.split("、")[0]},
  {id:"b_kids", label:"孩子", type:"short", prompt:"班上孩子的真实情况：几个人、几岁、谁最敢说、谁最容易卡、常错在哪"},
  {id:"b_lesson", label:"页码词句", type:"long", rows:2, prompt:"这节课的课本页码、单词、目标句型（英文，对着课本和教案抄）"},
  {id:"b_problem", label:"上节问题", type:"long", rows:2, prompt:"这个班上一节课最想重来的那个问题（谁、哪句话）"},
  {id:"b_fix", label:"这次做法", type:"short", prompt:"这次一定要用上的做法（例如：问完等3秒、先让孩子说词再带整句）"},
  {id:"b_props", label:"道具", type:"short", prompt:"你手边能真用上的道具", placeholder:"例如：真实物、单词卡、图片卡、袋子、课本音频第几轨"}
 ],
 compose:{title:"拼好的指令（整段发给AI，作为第1轮）", hint:"上面每改一个字，这里跟着变。还显示「还没填」的地方，回去补完。",
  template:"你是少儿英语老师的助手。请帮我设计这周一节课里「目标句型」这一段，10分钟。教材是剑桥 Power Up 第二版 Starter（Power Up 0）。\n\n【班级】{{b_class}}\n【学生】{{b_kids}}\n【这节课的页码、单词、目标句型】{{b_lesson}}\n【我手边的道具】{{b_props}}\n【上一节这个班出的问题，这次要解决】{{b_problem}}\n【这次一定要用上的做法】{{b_fix}}\n\n"+RULES},
 writingTitle:"过程记录", writingHint:"这一段允许、也要求粘贴。第3轮可以不填。",
 writing:[
  {id:"m_tool", label:"用的AI", type:"short", prompt:"这次用的是哪个AI", group:"r0", groupTitle:"用的工具"},
  {id:"m_r1_bad", label:"第1版问题", type:"multi", prompt:"AI第1版没做到标准里的哪几条（至少选1条）", options:STANDARDS, group:"r1", groupTitle:"第1轮（发的就是上面拼好的指令）"},
  {id:"m_r1_note", label:"第1版问题说明", type:"short", prompt:"具体哪一句、哪一步不行（中文一两句）", group:"r1"},
  {id:"m_r2", label:"第2轮发的", type:"long", rows:3, prompt:"第2轮：你发给AI的话（直接说哪一条没做到、要改成什么）", group:"r2", groupTitle:"第2轮"},
  {id:"m_r2_bad", label:"第2轮问题", type:"short", prompt:"AI第2版还有哪里不行（没有了就写「可以用了」）", group:"r2"},
  {id:"m_r3", label:"第3轮发的", type:"long", rows:3, prompt:"第3轮（可不填）：你发给AI的话", group:"r3", groupTitle:"第3轮（可不填）", optional:true},
  {id:"m_r3_bad", label:"第3轮问题", type:"short", prompt:"AI第3版还有哪里不行", group:"r3", optional:true},
  {id:"m_final_ai", label:"AI原稿", type:"long", rows:10, max:20000, prompt:"AI最后一版原稿（整段粘贴，一个字都别改）", group:"fin", groupTitle:"AI原稿、我的修改、定稿"},
  {id:"m_changes", label:"我改了什么", type:"long", rows:4, prompt:"我自己动手改了哪些地方（一条一行，至少3条，写清第几步、从什么改成什么）", group:"fin"},
  {id:"m_final", label:"定稿", type:"long", rows:12, max:20000, prompt:"定稿：周末真要用的版本。每一步写：几分钟｜老师说（英文）｜孩子说（英文）｜道具", group:"fin"}
 ],
 checksTitle:"按标准逐条核对定稿", checksHint:"别一口气全勾「做到了」。没做到的，改好定稿再勾。",
 checks:[
  ["不讲中文规则","定稿里没有一句用中文讲语法规则"],
  ["检查问题","有至少2个检查问题（CCQ），没有 Do you understand?／Do you know?"],
  ["孩子整句","每个孩子至少说2次完整的句子，回答是规范的短回答"],
  ["老师的话短","老师每句不超过8个英文单词，我一句句数过"],
  ["老师的话对","老师的英文我一句句读过，没有错句"],
  ["PPT以外","至少一个活动用实物或卡片，不靠PPT"],
  ["过渡语","每换一个活动都有一句英文过渡语"],
  ["上节的问题","定稿里能看出上一节那个问题这次怎么解决"],
  ["自己改的","定稿和AI原稿不一样，我自己动手改了3处以上，并写在「我改了什么」里"]
 ].map(([label, prompt], i) => ({id:"c"+(i+1), label, prompt, options:CK, noteWhen:1, notePrompt:"选「没做到，已改定稿」时写：哪一步、原来什么、改成什么"})),
 sections:["setup","compose","writing","checks"]
});

// ---------- ⑤ 补复盘确认 ----------
const CHECK_CLASSES = {
 zuo: [["Starter-B","11月28日（周六）、11月29日（周日）"],["Starter-C","11月26日（周四）、11月28日（周六）"],["L1-A","11月28日（周六）、11月29日（周日）"]],
 he: [["Starter-E","11月28日（周六）、11月29日（周日）"],["L1-F","11月27日（周五）、11月28日（周六）"]]
};
const checkPacket = t => ({
 title:"⑤ 补复盘确认", minutes:10, rule:"自己确认，不用AI",
 intro:["逐班确认：11月26日—29日各节课的课后复盘，你已经补完。","「补完」的意思是每节都有三样：一个孩子的名字、他说的那句英文、下节课要改什么。只写「孩子们参与积极」不算。","确认过，才勾「都补完了」。没补完或没写全的，写清哪个班、哪天、缺什么。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[], writing:[],
 checksTitle:"逐班确认", checksHint:"月神会同时对教案核对，你写的和教案里的放在一起看。",
 checks:CHECK_CLASSES[t].map(([cls, days], i) => ({id:"ck"+(i+1), label:cls, prompt:days+"的课后复盘我已补完：每节都点了孩子的名字，写了他说的那句英文，写了下节课要改什么", options:["都补完了，三样都有","有没补完或没写全的"], noteWhen:1, notePrompt:"哪个班、哪天、缺什么？写清楚，补好后再交卷"})),
 sections:["checks"]
});

const BASE = t => ({
 tkta: {title:"① TKT 回炉", minutes:17, limitSeconds:1000, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:t==="he"
   ? ["20道题，全部是英文：1—7题配对教学方法，8—12题配对教案组成，13—20题三选一。","这20题专门练你在 Vol.8、Vol.9 里丢过分的词：guided discovery 和 CCQ、personal aim、interaction pattern、timing。","点「开始并计时」后限时1000秒（每题50秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"]
   : ["20道题，全部是英文，全是三选一的情境题。","你的术语基本不丢分，所以这次的选项很接近，要想清楚哪一个才是「最合适」的。","点「开始并计时」后限时1000秒（每题50秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT Module 1 and 2 practice", conceptRule:"Read each question carefully. Choose one answer for each question.", tkt:t==="he"?HE_A:ZUO_A},
 tktb: {title:"② TKT 模块三", minutes:25, limitSeconds:1500, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["30道题，全部是英文：21—28题配对描述和术语，29—50题三选一，情境来自你们自己的课。","考的是 TKT 模块三：怎么管理课堂和孩子的学习。","点「开始并计时」后限时1500秒（每题50秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT Module 3 practice", conceptRule:"Read each question carefully. Choose one answer for each question. These questions are written in the style of TKT Module 3. They are not real TKT questions.", tkt:PART_B},
 review: review(),
 ai: ai(t),
 check: checkPacket(t)
});
export const PACKETS = {he: BASE("he"), zuo: BASE("zuo")};
