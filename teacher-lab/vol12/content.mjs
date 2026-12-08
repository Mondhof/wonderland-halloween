export const VERSION = "2026-12-08.vol12.v1";
export const META = {
 vol:"Vol.12", reviewer:"刘老师", prefix:"wl-vol12-v1:", db:"wonderland-vol12-v1", cache:"wonderland-vol12-cache-v1",
 format:"wonderland-teacher-vol12-response", fileTag:"温德兰_Vol.12",
 flow:"一次做完：回炉20 → 新题30<br>→ 周末课整句改造60 → 上周复盘写进教案30 → 交卷",
 submitHint:"下载后，把答卷文件发到英语部群，最后只发一条 @月神，写「交 Vol.12：答卷 1 份」。个人反馈只私聊你本人。",
 exportNotice:"答卷保存在当前浏览器，不自动上传。四段分开计时、分开锁定；①限时900秒、②限时1500秒，到点自动锁定；③允许并要求用AI，粘贴记录照常保留。",
 home:{
  eyebrow:"VOL.12 · 让孩子说整句 · 把复盘写到孩子身上",
  title:"孩子只说单词，是因为我们给的机会不够。<br>这次练怎么让他自己把整句说出来。",
  planTitle:"一次做完，约2小时15分钟，分四段",
  cards:[
   {h:"这次练什么", ps:[
    "① 回炉 20 题：闭卷限时 900 秒（每题 45 秒）。只考 Vol.10 里你们两位错过的点：eliciting 和 CCQ、anticipated problem 和 solution、subsidiary aim、开放式问题、教的句子要和课本一致。",
    "② 新题 30 题：闭卷限时 1500 秒（每题 50 秒）。考怎么让孩子说整句：提问和等待、给提示的顺序、纠错、检查孩子学没学会、作业怎么点评。",
    "③ 周末课整句改造：从这周末要上的课里选一个班，把「老师先说一串、孩子跟读」改成「孩子自己把整句说出来」，用 AI，至少改 2 轮，自己动手改 3 处以上。",
    "④ 上周复盘写进教案：12月3日—6日上过的每一节，把「点孩子名字＋他说的整句＋下节改什么」写进教案，再回来贴给我看。"
   ]},
   {h:"开始前准备好", ps:[
    "12月9日（周三）14:00—14:30 先把上周末的复盘补好（硬性）；14:30 开始做，17:30 前交。",
    "一台能上网、能用 AI 的电脑；打开各班教案；手机收起来。",
    "①②闭卷，不用 AI、不翻译；③用 AI；④自己写。",
    "题是按 TKT 的题型自编的，不是真题。不换算官方等级，不做两人排名。"
   ]}
  ]
 },
 guide:[
  ["怎么做",[
   "① 回炉：20 题，限时 900 秒，到点自动锁定，没做完的按未答。锁定后看答案和解析。",
   "② 新题：30 题，限时 1500 秒，同样到点自动锁定。",
   "③ 周末课整句改造 60 分钟：选一个班，页面拼成指令发给 AI，至少改 2 轮；交每轮记录、AI 原稿、你自己的修改和定稿，再按标准逐条核对。",
   "④ 上周复盘写进教案 30 分钟：先去教案里写，写好再把每一节的复盘贴回来，逐节确认三样都有。"
  ]],
  ["孩子说整句，老师怎么给机会",[
   "先举图或实物，不说话，等孩子自己说出词。",
   "孩子只说了词，老师只给开头（例如 I've got…），再等 3 秒，让孩子自己说完。",
   "再让孩子先小声说给同伴，再说给全班。",
   "孩子说对整句，点名表扬：「你自己说完整句了，Mia！」"
  ]],
  ["自查要写证据",["每一项自查勾「做到了」之后，要写证据：教案哪一节、哪一句话。没写证据，按没勾处理。"]],
  ["交卷",["在「交卷」里回答 4 个问题，看缺项，下载答卷。把文件发到英语部群，最后只发一条 @月神。网页不会自动上传。"]]
 ]
};

export const MODES = [["tkta","① 回炉"],["tktb","② 新题"],["ai","③ 周末课整句改造"],["check","④ 上周复盘写进教案"]];

const CARD_HE = [
 {h:"Vol.10、11 两位老师共同的毛病（何静）", ps:[
  "1. 孩子只说单词：Starter-E 12月5日、6日的复盘里，跟读视频只收到 Lucky 一位；11月29日 5 个视频全是 ears、eyes，没有一句 He's got。",
  "2. 复盘第三句还没有：12月4日—6日的复盘点了孩子名字，也写了他们说的整句，但还缺「下节课改什么」。",
  "3. 定稿和 AI 原稿太像：Vol.10 自己改了 2 处（要求 3 处）。",
  "4. 术语：Vol.10 回炉错 3 题——anticipated problem 和 solution、procedure、supplementary materials 的分辨。",
  "5. 教的句子和课本不一致：E 班孩子答 Yes, I have got.，课本是 Yes, I have."
 ]},
 {h:"这次练的方法", ps:["举卡不说话 → 等 3 秒 → 只给开头 → 孩子自己说完整句 → 先小声说给同伴 → 再说给全班 → 点名表扬那一句。"]}
];
const CARD_ZUO = [
 {h:"Vol.10、11 两位老师共同的毛病（左丽慧）", ps:[
  "1. 孩子说单词、不说整句：12月5日有位 4 岁零基础孩子的作业，句子是妈妈读的，孩子只说出 lamp 和 computer。",
  "2. 复盘写成预设话：Starter-B、L1-A 12月5日、6日，Starter-C 12月3日、5日，现在教案里还是课前写的预设话，或者是空的。",
  "3. 自查和事实对不上：Vol.11 自查「复盘点了名」，自己填的是 0 节。",
  "4. 术语：Vol.10 回炉错 2 题——eliciting 和 CCQ 分不清；subsidiary aim 要写具体、能检查。",
  "5. 教的句子和课本不一致：No, I have not. 课本和录音是 No, I haven't."
 ]},
 {h:"这次练的方法", ps:["举卡不说话 → 等 3 秒 → 只给开头 → 孩子自己说完整句 → 先小声说给同伴 → 再说给全班 → 点名表扬那一句。"]}
];
export const PROFILES = {
 he: {name:"何静", cards:CARD_HE, focus:"你的班有 Starter-E 和 L1-F。③选哪个班都行，但「孩子说整句」那几步要具体到谁先说、等几秒；这周五晚上 L1-F 就用上。"},
 zuo: {name:"左丽慧", cards:CARD_ZUO, focus:"你有三个班。③建议选孩子最容易只说单词的那个班（Starter-B 或 L1-A）；④要补的节数比较多，先去教案里写。"}
};

export const SESSION = {
 totalMinutes: 135,
 window: "12月9日（周三）14:00—18:00 坐班备课。14:00—14:30 先把上周末的复盘补好；14:30—17:30 做 Vol.12，17:30 前交。①②闭卷限时，手机收起来；③要用AI，带能用AI的电脑，打开各班教案。",
 phases: [
  {title:"① 回炉", minutes:15, detail:"20道英文题，闭卷，限时900秒（每题45秒）；只考你们在 Vol.10 里错过的点", evidence:"原答，自动判分"},
  {title:"② 新题", minutes:25, detail:"30道英文题，闭卷，限时1500秒（每题50秒）；考提问和等待、给提示的顺序、纠错、检查学习、作业点评", evidence:"原答，自动判分"},
  {title:"③ 周末课整句改造", minutes:60, detail:"选一个班，把「老师先说、孩子跟读」改成「孩子自己说整句」；用AI，至少改2轮；定稿自己动手改3处以上，并按标准核对", evidence:"过程记录、定稿和核对"},
  {title:"④ 上周复盘写进教案", minutes:30, detail:"12月3日—6日上过的每一节，教案里写好三句复盘，再贴回来逐节确认", evidence:"逐节贴回的复盘，月神对教案核对"},
  {title:"交卷", minutes:5, detail:"4个问题，自查缺项，下载答卷", evidence:"答卷发英语部群并@月神"}
 ]
};

export const SOURCES = {
 tkt: "回炉和新题：按剑桥 TKT 的题型自编，不是真题；回炉题只考你们两位在 Vol.10 里错过的点。",
 note: "①②按答案自动判；③④由刘老师人工看，月神同时对教案核对。不换算官方等级，不做两人排名。"
};

export const REFLECT = [
 {id:"r1", label:"有用", prompt:"这次练习哪一段对你这周上课最有用？具体用在哪个班、哪一步？"},
 {id:"r2", label:"贴不贴合", prompt:"「先等、再给开头、再让孩子自己说完」这套做法，贴不贴合你班上的孩子（年龄、人数、水平）？哪里不贴合，应该怎么改？"},
 {id:"r3", label:"最担心", prompt:"这周末你最担心哪个班、哪个孩子？希望刘老师帮你看哪里？"},
 {id:"r4", label:"题目", prompt:"①②里哪几个词或哪几题你最没把握？"}
];

// ---------- 题目 ----------
const TECH = ["A｜realia","B｜eliciting","C｜drilling","D｜concept checking question (CCQ)","E｜guided discovery","F｜TPR (Total Physical Response)","G｜recast","H｜flashcards"];
const PLAN = ["A｜main aim","B｜subsidiary aim","C｜personal aim","D｜anticipated problem","E｜solution","F｜interaction pattern","G｜timing","H｜procedure"];
const L = "ABCDEFGH";
const match = (id, n, group, groupTitle, instruction, options, prompt, answer, explanation, skill) =>
 ({id, label:"Q"+n, type:"match", group, groupTitle, instruction, options, prompt:n+". "+prompt, answer, explanation, skill});
const mc = (id, n, group, groupTitle, prompt, correct, wrongs, pos, explanation, skill) => {
 const options = [...wrongs]; options.splice(pos, 0, correct);
 return {id, label:"Q"+n, type:"choice", letters:true, group, groupTitle, instruction:"For each question, choose the correct answer A, B or C.", prompt:n+". "+prompt, options, answer:pos, explanation:L[pos]+"。"+explanation, skill};
};

// 回炉 20 题（两位共用，出自 Vol.10 错过的点）
const PART_A = (() => {
 const g1 = "Questions 1–7", i1 = "Match the teacher's actions with the teaching techniques A–H. There is one extra option you do not need.";
 const g2 = "Questions 8–12", i2 = "Read the notes from a teacher's lesson plan. Match each note with the lesson plan heading A–H. There are three extra options you do not need.";
 const g3 = "Questions 13–20";
 const P = [1,0,2,1,0,2,1,0];
 const rows = [
  ["Which question is an open question?","What can you see in the picture?",["Is it a star?","Do you like stars?"],"开放式问题没有唯一答案，能引出整句。另外两个是封闭式问题，一个 Yes／No 或一个词就能答完。Vol.10 第 32 题你们两位都因为这个点丢分。","老师语言"],
  ["The main aim is \"The children can say \\\"I've got a lamp.\\\"\" Which is the best subsidiary aim?","To revise bed, clock and mirror while the children say \"I've got a…\".",["To make the lesson fun.","To finish page 41."],"subsidiary aim 要具体、能检查，和主要目标配套。「让课有趣」没法检查；「上完第 41 页」是进度，不是学习目标。","教案组成"],
  ["Which is a supplementary material?","Picture cards the teacher drew for a guessing game.",["The audio on the CD that comes with the book.","The pictures in the coursebook."],"supplementary materials 是课本以外自己补充的材料。课本图片、课本配的录音都是课程自带的，不算。","教具教材"],
  ["After teaching \"under\", which question checks understanding best?","Is the ball on the box or under the box?",["Do you understand?","Say \"under\" again."],"CCQ 用一个简单的二选一问题，让孩子必须表现出真懂意思。「Do you understand?」孩子都会点头；「再说一遍」只是跟读。","教学方法"],
  ["The teacher wants a child to say \"lamp\" on her own. Which is eliciting?","She holds up a lamp and points to her ear, waiting for a child to say the word.",["She says \"lamp\" and the children repeat it four times.","She writes \"lamp\" on the board and reads it aloud."],"eliciting 是不直接给词，用图、手势、停顿，引导孩子自己说出来。第二项是 drilling（跟读），第三项是老师自己给出词。","教学方法"],
  ["Which pair is correct?","Problem: some children say only one word. Solution: give the first words of the sentence and wait.",["Problem: give the first words of the sentence and wait. Solution: some children say only one word.","Problem: pair work, ten minutes. Solution: Unit 5."],"anticipated problem 是课前预计孩子会出的问题；solution 是针对这个问题的办法。第二项把两个反过来；第三项是互动方式和进度，不是问题和办法。","教案组成"],
  ["The coursebook and the audio say \"No, I haven't.\" A teacher teaches \"No, I have not.\" Why can this be a problem?","The children hear \"haven't\" in the book and on the audio, so the class should use the same form.",["\"No, I have not.\" is wrong English.","The children cannot say two words."],"「No, I have not.」本身不是错的英语。问题在于孩子课本上、录音里听到的是 haven't，老师教的和孩子听到的要一致，孩子才不会糊涂。","教的和课本一致"],
  ["For ten minutes the teacher talks and the children say only single words. What is the best change?","She talks less and gives the children more turns, for example pairs asking and answering.",["She talks more so the children hear more English.","She makes the game longer."],"孩子说得太少，要减少老师的话，给孩子更多开口的机会。「老师多说」「游戏拉长」都不会让孩子多说整句。","老师语言"]
 ];
 return [
  match("a01",1,"t1",g1,i1,TECH,"The teacher holds up a picture of a clock and waits without speaking. A child says, \"Clock!\"",1,"B eliciting：老师不直接说，用图、停顿，让孩子自己说出来。和 drilling 不同：drilling 是老师先说、大家跟着说。","教学方法"),
  match("a02",2,"t1",g1,i1,TECH,"After teaching \"The cat is in the box\", the teacher asks, \"Is the cat inside the box or outside the box?\"",3,"D CCQ：讲完以后，用一个二选一的小问题，查孩子是不是真懂意思。左丽慧 Vol.10 第 3 题把 eliciting 选成了 CCQ，这两个要分清：先让孩子说出来 = eliciting；说完再问一个问题查懂没懂 = CCQ。","教学方法"),
  match("a03",3,"t1",g1,i1,TECH,"The children look at \"There is a bag.\" and \"There are two bags.\" The teacher does not give the rule. She asks, \"What is different?\"",4,"E guided discovery：不讲规则，摆出例子，让孩子自己发现规律。","教学方法"),
  match("a04",4,"t1",g1,i1,TECH,"The teacher says \"Have you got a lamp?\" The whole class says it after her three times, then in two groups.",2,"C drilling：全班、小组反复说同一句。","教学方法"),
  match("a05",5,"t1",g1,i1,TECH,"A child says, \"He have two eyes.\" The teacher says, \"Yes! He's got two eyes.\" and goes on.",6,"G recast：不停下来讲错，把正确的说法自然地重说一遍。","教学方法"),
  match("a06",6,"t1",g1,i1,TECH,"The teacher says, \"Touch your nose. Clap. Turn around.\" The children do the actions without speaking.",5,"F TPR：听指令，用动作回应。","教学方法"),
  match("a07",7,"t1",g1,i1,TECH,"To teach apple, banana and orange, the teacher brings a real apple, a real banana and a real orange.",0,"A realia：真实物品。多出来的选项是 H flashcards：这里用的是真东西，不是图卡。","教学方法"),
  match("a08",8,"t2",g2,i2,PLAN,"Lucas and Lucky may say only \"eyes\", not the whole sentence.",3,"D anticipated problem：课前预计孩子会出的问题。","教案组成"),
  match("a09",9,"t2",g2,i2,PLAN,"Point to the picture and give the start \"He's got…\". Wait three seconds.",4,"E solution：针对预计问题的办法。何静 Vol.10 把这类句子选成了 procedure，要分清：问题写「孩子可能怎样」，solution 写「老师打算怎么办」。","教案组成"),
  match("a10",10,"t2",g2,i2,PLAN,"Step 1: Show the lamp card. Step 2: Ask \"What's this?\" Step 3: The children answer \"It's a lamp.\"",7,"H procedure：具体步骤，老师做什么、说什么，孩子答什么。","教案组成"),
  match("a11",11,"t2",g2,i2,PLAN,"To revise the numbers 1 to 10 while the children count the apples.",1,"B subsidiary aim：附带的次要目标，要具体、能检查。","教案组成"),
  match("a12",12,"t2",g2,i2,PLAN,"I will count to three silently before I help a child who is stuck.",2,"C personal aim：老师自己这节课要改进的地方，写「我」要做的事。多出来的选项是 A main aim、F interaction pattern、G timing。","教案组成"),
  ...rows.map((r,i) => mc("a"+(13+i), 13+i, "t3", g3, r[0], r[1], r[2], P[i], r[3], r[4]))
 ];
})();

// 新题 30 题
const PART_B = (() => {
 const g = "Questions 21–50";
 const P = [0,2,1,0,2,1, 1,0,2,1,0, 2,1,0,2,1, 0,2,1,0,1, 2,0,1,2,0, 1,0,2,1,0];
 const rows = [
  ["A child is silent after \"What do you like?\" What should the teacher do first?","Smile, wait three seconds, then give the start \"I like…\" if the child is still stuck.",["Answer for the child: \"He likes rice.\"","Ask another child at once."],"先等 3 秒，给孩子想的时间；还是卡住，只给开头，不替他说完。替孩子说，孩子就学不会自己说。","等待和提示"],
  ["Which question is most likely to get a whole sentence from a six-year-old?","What have you got in your bag?",["Have you got a pen?","Is it a pen?"],"开放式问题 What have you got…? 能引出 I've got a… 整句。另外两个一个 Yes／No 就答完。","等待和提示"],
  ["Why does the teacher wait three seconds after asking a question?","The children need time to think and find the words before they speak.",["So the teacher can check her notes.","So the class stays quiet."],"等待时间是给孩子想和开口的时间，不是给老师看笔记。","等待和提示"],
  ["The teacher asks \"How many eyes has he got?\" and the whole class says \"Two!\" together. What is the problem?","She cannot hear whether each child can say the whole sentence.",["The answer is wrong.","The children are too loud."],"全班一起答，老师听不出哪个孩子会、哪个不会。要让一两个孩子单独答，或者两人一组同时答，老师走过去听。","等待和提示"],
  ["Which instruction is best for five-year-olds in a pair game?","\"Look. Listen. Say it.\" with a gesture for each word.",["\"I would like you all to listen carefully and then repeat after me.\"","\"Please can everybody make sure that you are paying attention?\""],"对低龄孩子，指令要短，配手势，用孩子听得懂的词。第二、三项句子太长。","老师语言"],
  ["The children do not understand the teacher's English. What is best?","Use shorter sentences with a gesture, and show with one child first.",["Translate everything into Chinese.","Speak louder."],"先用更短的句子加手势、找一个孩子示范。全部翻译成中文，孩子就不用听英语了；大声说没有用。","老师语言"],
  ["A child says only \"bed\". The aim is \"I've got a bed.\" What is the best next step?","Say \"I've got…\" and wait for the child to finish with \"a bed\".",["Say \"I've got a bed.\" and the child repeats.","Write the sentence on the board."],"只给开头，让孩子自己说完。老师把整句说完，孩子只是跟读，就没有自己说出整句。","等待和提示"],
  ["A child is stuck. Which order of help is best?","Wait → show a picture or gesture → give the first words → say the whole sentence.",["Say the whole sentence → wait → show a picture.","Give the first words → say the whole sentence → wait."],"从最少的帮助开始：先等，再给图或手势，再给开头，最后才整句。越晚给越好。","等待和提示"],
  ["In pair work, two children say only words and one says whole sentences. What is the best way to organise it?","The confident child asks and the others answer, then they swap, so every child hears and says the whole sentence.",["Put the two weaker children together.","Ask only the confident child."],"让会说整句的孩子带，弱的孩子听得到示范，再换角色自己说。两个弱的放一起，没有示范。","互动方式"],
  ["How can a shy child say a whole sentence without feeling afraid?","She whispers it to a partner first, then says it to the group.",["She stands up and says it alone first.","The teacher skips her."],"先小声说给同伴，再说给大家，是更安全的过程。让她单独先说，反而更怕。","互动方式"],
  ["A child says the whole sentence. Which response is best?","\"You said the whole sentence, Mia: I've got a bed!\"",["\"Good!\"","\"Clever girl!\""],"具体表扬：点名，说他做对了什么。「Good」「Clever girl」孩子不知道哪里好。","纠错反馈"],
  ["In a fluency game a child says \"I has a clock.\" What is best?","Note it, let the game go on, and practise \"I've got a clock\" after the game.",["Stop the game and explain the rule in Chinese.","Never correct it."],"流利度游戏不打断，记下来，活动结束后再一起练。不理会，错误会留下来；中文讲规则，低龄孩子听不懂。","纠错反馈"],
  ["The target answer is \"Yes, I have.\" A child says \"Yes, I have got.\" in controlled practice. What is best?","Say \"Yes, I have.\" naturally and let the child try again.",["Say nothing.","Tell the child in Chinese that he is wrong."],"受控练习要让孩子练准确的形式：自然地重说一遍，再让孩子试一次。","纠错反馈"],
  ["Which is self-correction?","The teacher holds up three fingers and the child changes \"three apple\" to \"three apples\".",["The teacher says the right sentence.","Another child corrects him."],"self-correction：老师只给提示，孩子自己发现、自己改。","纠错反馈"],
  ["Why is a recast better than interrupting a child who is speaking?","The child keeps talking and still hears the correct form.",["It is faster for the teacher.","Children never make mistakes if the teacher recasts."],"recast 不打断，孩子继续说，同时听到正确的说法。","纠错反馈"],
  ["The coursebook sentence is \"No, I haven't.\" The teacher writes it but says \"No, I have not.\" What should she do?","Use the form in the book and on the audio, so what the children hear matches.",["Use whichever she likes, they are the same.","Use \"have not\" and tell the children the book is wrong."],"孩子在课本、录音里听到的和老师教的要一致。两种在英语里都对，但同一个班里要统一，对着课本。","教的和课本一致"],
  ["At the end of the lesson, how can the teacher find out whether each child can say the target sentence?","Each child says it to her at the door and she ticks a class list.",["She asks \"OK?\" and the class says \"OK!\"","She looks at who is smiling."],"每个孩子说一遍，老师勾名单，才知道每个孩子会不会。","检查学习"],
  ["Which note in a lesson record is most useful for planning the next lesson?","\"Leo said 'Yes, I have.' Lucy said only 'bed'. Next: give Lucy the start 'I've got…'.\"",["\"The class was happy.\"","\"Next lesson: Unit 6.\""],"有用的记录：谁说了哪句，下节谁需要什么帮助。「很开心」「下节 Unit 6」看不出孩子的情况。","检查学习"],
  ["During pair work the teacher walks round. What should she do?","Listen, note children's names and sentences, and help only when a pair is stuck.",["Correct every mistake at once.","Stay at the front and watch the clock."],"走动，听，记名字和句子，只在孩子卡住时帮。","检查学习"],
  ["Homework: a 15-second speaking video. What is the best follow-up?","She replies to each child who sent one, naming the child and the sentence he said.",["She waits until the end of the month and says \"Good job\".","She sends one \"Good job\" to the whole group."],"点名，写他说的那句，孩子才知道做对了什么，下次才会继续交。","作业点评"],
  ["Which review is the most useful?","Two or three children's names, the whole sentence each said, and what to change next lesson.",["\"The children were active. More practice is needed.\"","The page numbers and the games we played."],"三样：名字、他说的整句、下节改什么。「孩子们很积极，还需加强」看不出任何孩子的情况。","复盘"],
  ["The class has five children and one bag of real fruit. How can the teacher give every child more turns?","Put the fruit in small bags so each pair can ask and answer at the same time.",["Keep the bag at the front and ask one child at a time.","Let the children watch her."],"每对一个小袋子，所有孩子同时开口。","互动方式"],
  ["Children play a picture game and say only single words. What is a quick way to move to sentences?","Give a sentence frame, for example \"I've got a ___.\", and let the children fill in the word.",["Forbid single words.","Ask them to write the words."],"给句子开头（sentence frame），孩子只补一个词，是从单词到整句的第一步。禁止说词，孩子会不敢说。","从单词到整句"],
  ["A four-year-old with no English says only \"lamp\". What is a realistic aim for this lesson?","He completes \"I've got a…\" with the word after the teacher gives the start.",["He says the whole sentence on his own.","He does not speak until he is five."],"零基础、4 岁：先达到「老师给开头，他补出词」，再慢慢到自己说整句。","从单词到整句"],
  ["In a ten-minute stage, who should speak most of the time?","The children, with short instructions from the teacher.",["The teacher, so the children hear a good model.","The best child, as an example."],"孩子说得多，老师的指令短。","老师语言"],
  ["After a game the children keep chatting in Chinese. What is best?","Play one more short round with a clear English sentence to use.",["Stop the lesson.","Tell them off in Chinese."],"用一个短的、有明确英语句子的回合把注意力拉回来。","从单词到整句"],
  ["The teacher records a listening audio for parents. Which instruction to parents is best?","The child listens and says it; the parent does not say it for the child.",["The parent reads and the child copies silently.","The child listens once only."],"让孩子自己听、自己说，家长不要替孩子说。","作业点评"],
  ["In a homework video the parent reads each sentence and the child repeats. What is the best comment?","Say honestly that the child echoed the parent, praise one word he said himself, and give one next step.",["Praise him as if he said the sentence alone.","Ignore the video."],"照实说孩子是跟读，具体表扬他自己说的那一个词，再给一个下一步。不能把家长读的算成孩子说的。","作业点评"],
  ["How big should a homework video be?","15–30 seconds, 720p, filmed upright, small enough to send quickly.",["As long as possible, in the biggest size.","Any size; the teacher will wait to download."],"15—30 秒，720p，竖拍，文件小，老师和家长都方便。何静 12月6日的一个作业有 2G。","作业点评"],
  ["Many videos arrive in the class group. How can the teacher keep track of who handed in?","Tick a class list as each one arrives and reply to each child by name.",["Remember them.","Ask the parents to make a spreadsheet."],"收一个勾一个，同时按名字回复，不靠记忆。","作业点评"]
 ];
 return rows.map((r,i) => mc("b"+(21+i), 21+i, "t4", g, r[0], r[1], r[2], P[i], r[3], r[4]));
})();

// ---------- ③ 周末课整句改造 ----------
const CLASSES = {
 zuo: [
  {k:"c", name:"Starter-C", now:"12月10日（周四）19:30、12月12日（周六）15:00"},
  {k:"a", name:"L1-A", now:"12月12日（周六）16:40、12月13日（周日）16:40"},
  {k:"b", name:"Starter-B", now:"12月12日（周六）19:30、12月13日（周日）15:00"}
 ],
 he: [
  {k:"f", name:"L1-F", now:"12月11日（周五）19:30、12月12日（周六）15:00"},
  {k:"e", name:"Starter-E", now:"12月12日（周六）10:40、12月13日（周日）10:40"}
 ]
};
const STANDARDS = ["先举图或实物，不说话，等孩子说词","孩子只说词时，老师只给开头","每次等3秒","孩子先小声说给同伴，再说给全班","每个孩子至少说2次整句","老师每句不超过8个词","有检查问题（CCQ）","点名表扬孩子说的整句","每一步写了几分钟"];
const RULES = "【要求】\n1. 写成10分钟的上课环节，按步骤写，每一步写清楚：几分钟、老师做什么/说什么（英文原话）、孩子说什么（英文原话）、用什么道具、哪个孩子先说。\n2. 不是「老师先说一串，孩子跟读」。流程是：举图或实物，老师不说话，等孩子自己说词 → 孩子只说了词，老师只给开头（例如 I've got…），再等3秒 → 孩子自己说完整句 → 先小声说给同伴，再说给全班 → 点名表扬他说的那句整句。\n3. 老师说的每一句不超过8个英文单词，只用孩子学过的词。\n4. 每个孩子至少说2次完整的句子；回答用课本里的规范短回答，例如 Yes, I have. / No, I haven't.，不要改成 have not。\n5. 至少一个活动不用PPT，用实物或卡片。\n6. 写出你预计的孩子的问题（anticipated problem）和对应的办法（solution），写进步骤里。\n7. 每换一个活动，写一句英文过渡语。\n8. 只用上面列出的单词和句型，不加新词。\n9. 不要写教学理论，不要写「待补」。不知道的先问我，不要自己编。";
const CK = ["核对过，做到了","没做到，已改定稿"];
const ai = t => ({
 title:"③ 周末课整句改造", minutes:60, rule:"这一段要用AI",
 intro:["从这周末（12月10日—13日）要上的班里挑一个，备这周目标句型那一段，10分钟。"+(t==="zuo"?"建议选孩子最容易只说单词的那个班（Starter-B 或 L1-A）。":"建议 L1-F：12月11日（周五）晚上就能用上；也可以选 Starter-E。"),"先填下面6项，页面会拼成一整段指令，整段发给你用的AI，作为第1轮。","至少改2轮：对照下面的标准，告诉AI哪一条没做到、要改成什么。","最后贴AI原稿，写自己改了什么：每一条写「哪一步、原来是什么、现在是什么」。再写定稿，逐条核对。","定稿和AI原稿不能一模一样，自己动手至少改3处。写「没有修改」算没做。","定稿一定要用上，上完课写进本班教案那一节。"],
 audio:[], listening:[], tkt:[], speaking:[],
 setupTitle:"先填这节课", setupHint:"写真实的，课本页码、单词、句型对着课本和教案抄。",
 setup:[
  {id:"b_class", label:"班级", type:"short", prompt:"哪个班、哪天的课", placeholder:CLASSES[t][0].name+"，"+CLASSES[t][0].now.split("、")[0]},
  {id:"b_kids", label:"孩子", type:"short", prompt:"班上孩子的真实情况：几个人、几岁、谁最敢说、谁最容易只说单词、谁零基础"},
  {id:"b_lesson", label:"页码词句", type:"long", rows:2, prompt:"这节课的课本页码、单词、目标句型（英文，对着课本和教案抄；回答用课本的形式，例如 No, I haven't.）"},
  {id:"b_problem", label:"上节问题", type:"long", rows:2, prompt:"这个班上一节课最想重来的那个问题（哪个孩子、只说了哪个词、本来应该说哪句）"},
  {id:"b_fix", label:"这次做法", type:"short", prompt:"这次一定要用上的做法", placeholder:"例如：举卡不说话，等3秒；只给开头 I've got…"},
  {id:"b_props", label:"道具", type:"short", prompt:"你手边能真用上的道具", placeholder:"例如：真实物、单词卡、图片卡、袋子"}
 ],
 compose:{title:"拼好的指令（整段发给AI，作为第1轮）", hint:"上面每改一个字，这里跟着变。还显示「还没填」的地方，回去补完。",
  template:"你是少儿英语老师的助手。请帮我设计这周一节课里「目标句型」这一段，10分钟。教材是剑桥 Power Up 第二版（Starter 即 Power Up 0）。我要让孩子自己把整句说出来，老师少说。\n\n【班级】{{b_class}}\n【学生】{{b_kids}}\n【这节课的页码、单词、目标句型】{{b_lesson}}\n【我手边的道具】{{b_props}}\n【上一节这个班出的问题，这次要解决】{{b_problem}}\n【这次一定要用上的做法】{{b_fix}}\n\n"+RULES},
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
  {id:"m_changes", label:"我改了什么", type:"long", rows:5, prompt:"我自己动手改了哪些地方（一条一行，至少3条，每条写：哪一步、原来是什么、现在是什么）", group:"fin"},
  {id:"m_final", label:"定稿", type:"long", rows:12, max:20000, prompt:"定稿：周末真要用的版本。每一步写：几分钟｜老师做什么说什么（英文）｜孩子说什么（英文）｜道具｜哪个孩子先说", group:"fin"}
 ],
 checksTitle:"按标准逐条核对定稿", checksHint:"别一口气全勾「做到了」。每一条勾了，要在后面写证据：定稿第几步、哪一句话。",
 checks:[
  ["不先说一串","定稿里不是老师先说一串、孩子跟读；第一步是举图或实物、老师不说话、等孩子说词"],
  ["只给开头","孩子只说词时，老师只给开头（如 I've got…），然后等"],
  ["等3秒","每处提问后写了等3秒"],
  ["同伴先说","有先小声说给同伴，再说给全班的一步，并写了哪个孩子先说"],
  ["孩子整句","每个孩子至少说2次完整的句子，回答和课本一致（Yes, I have. / No, I haven't.）"],
  ["老师的话短","老师每句不超过8个英文单词，我一句句数过"],
  ["点名表扬","有点名表扬孩子说出的整句，并写了原话"],
  ["预计问题","写了预计的孩子的问题和对应的办法"],
  ["自己改的","定稿和AI原稿不一样，我自己动手改了3处以上，并写在「我改了什么」里"]
 ].map(([label, prompt], i) => ({id:"c"+(i+1), label, prompt, options:CK, noteWhen:-1, notePrompt:"写证据：定稿第几步、哪一句话；选「没做到，已改定稿」时写：哪一步、原来什么、改成什么"})),
 sections:["setup","compose","writing","checks"]
});

// ---------- ④ 上周复盘写进教案 ----------
const LESSONS = {
 zuo: [
  ["Starter-C","12月3日（周四）"],["Starter-C","12月5日（周六）"],
  ["Starter-B","12月5日（周六）"],["Starter-B","12月6日（周日）"],
  ["L1-A","12月5日（周六）"],["L1-A","12月6日（周日）"]
 ],
 he: [
  ["L1-F","12月4日（周五）"],["L1-F","12月5日（周六）"],
  ["Starter-E","12月5日（周六）"],["Starter-E","12月6日（周日）"]
 ]
};
const reviewPacket = t => ({
 title:"④ 上周复盘写进教案", minutes:30, rule:"自己写，不用AI",
 intro:["先打开本班教案，把12月3日—6日上过的每一节，课后复盘写好（不是课前预设的话）。","每一节要有三样：① 孩子的名字（2—3个）；② 他自己说出的那句英文；③ 下节课要改什么。「孩子们参与积极」「后续需加强」不算。","你每节课后发给月神的那份孩子情况，可以当原料，但孩子说的话要对着你课上听到的改。","写好后，把每一节的复盘原文贴回下面（整段复制），再逐节确认。月神会同时对教案核对。"],
 audio:[], listening:[], tkt:[], speaking:[], setup:[],
 writingTitle:"每一节的复盘", writingHint:"贴教案里这一节课后复盘的原文，不要贴课前的计划。",
 writing:LESSONS[t].map(([cls, d], i) => ({id:"rp"+(i+1), label:cls+" "+d, type:"long", rows:6, max:3000, prompt:cls+" "+d+"：教案里这一节的课后复盘（整段贴）", group:"rp"+(i+1), groupTitle:cls+" "+d})),
 checksTitle:"逐节确认", checksHint:"月神会同时对教案核对，你贴的和教案里的放在一起看。",
 checks:LESSONS[t].map(([cls, d], i) => ({id:"rk"+(i+1), label:cls+" "+d, prompt:cls+" "+d+"的复盘我已写进教案：点了孩子名字，写了他说的那句英文，写了下节课要改什么", options:["三样都有","缺了一样或几样"], noteWhen:1, notePrompt:"缺了什么？写清楚，补好教案后再交卷"}))
 .concat([{id:"rk_why", label:"最难的一样", prompt:"这三样里，你最难写出来的是哪一样？", options:["孩子的名字（课上没记住）","他说的那句英文（没听清/没记）","下节课要改什么（不知道怎么改）","都不难"], noteWhen:-1, notePrompt:"说一句：需要刘老师或月神帮你什么？"}]),
 sections:["writing","checks"]
});

const BASE = t => ({
 tkta: {title:"① 回炉", minutes:15, limitSeconds:900, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["20道题，全部是英文：1—7题配对教学方法，8—12题配对教案组成，13—20题三选一。","这些题只考你们两位在 Vol.10 里错过的点：eliciting 和 CCQ、anticipated problem 和 solution、subsidiary aim、开放式问题、教的句子要和课本一致。","点「开始并计时」后限时900秒（每题45秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT practice: the points you missed in Vol.10", conceptRule:"Read each question carefully. Choose one answer for each question.", tkt:PART_A},
 tktb: {title:"② 新题", minutes:25, limitSeconds:1500, rule:"闭卷，不用AI、不用翻译，手机收起来",
  intro:["30道题，全部是英文三选一，情境来自你们自己的课。","考怎么让孩子说整句：提问和等待、给提示的顺序、纠错、检查孩子学没学会、作业怎么点评。","点「开始并计时」后限时1500秒（每题50秒），到点自动锁定，没做完的按未答。锁定后会显示答案和中文解析。"],
  audio:[], listening:[], setup:[], writing:[], speaking:[],
  conceptTitle:"TKT Module 3 style practice", conceptRule:"Read each question carefully. Choose one answer for each question. These questions are written in the style of TKT. They are not real TKT questions.", tkt:PART_B},
 ai: ai(t),
 check: reviewPacket(t)
});
export const PACKETS = {he: BASE("he"), zuo: BASE("zuo")};
