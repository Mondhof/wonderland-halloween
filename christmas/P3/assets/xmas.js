/* 温德兰圣诞公开课 · 小学版 P3（8—10岁）· 90分钟 · 画面均为重绘的原创图形，不截取任何视频/图片 */
(function(){
"use strict";
var VERSION="2026-12-08.xmas-p3.v1";
var W=[
 {k:"reindeer",e:"🦌",w:"reindeer",cn:"驯鹿"},
 {k:"sleigh",e:"🛷",w:"sleigh",cn:"雪橇"},
 {k:"stocking",e:"🧦",w:"stocking",cn:"圣诞袜"},
 {k:"present",e:"🎁",w:"present",cn:"礼物"},
 {k:"bell",e:"🔔",w:"bell",cn:"铃铛"},
 {k:"star",e:"⭐",w:"star",cn:"星星"},
 {k:"snowman",e:"⛄",w:"snowman",cn:"雪人"},
 {k:"candy",e:"🍬",w:"candy cane",cn:"拐杖糖"}
];
var OBS="观察与反馈：先等3秒，孩子先说/写，屏幕后核对。记录一条真实回应（谁说了哪句话）；需要提示不等于不会，允许同题再试。";
var P=[];function add(o){P.push(o)}
var i;
add({kind:"cover",block:"S01",title:"Merry Christmas!",min:2,goal:"进入圣诞主题，激活已知词。",how:"2分钟看主题画面。问 What can you see?，接受单词或短句。点下一页进入目录，告诉孩子今天有4个部分，每个部分圣诞老人会用不同方式出现。"});
add({kind:"contents",block:"S01",title:"Contents",min:1,goal:"让孩子知道今天做哪4件事。",how:"1分钟读目录：Part 1 说词、Part 2 读和问、Part 3 访问和写信、Part 4 分享和游戏。请孩子猜：圣诞老人这次怎么出现？"});
add({kind:"part",block:"S02",part:1,variant:"chimney",title:"Santa's Words",cn:"今天的8个圣诞词",min:1,goal:"进入第1部分。",how:"圣诞老人从烟囱掉下来。问孩子 Where is Santa?（in the chimney）。"});
add({kind:"wordsA",block:"S02",title:"Meet the words (1)",set:[0,1,2,3],min:3,goal:"见到4个新词：看图、听、说、认读拼写。",how:"3分钟：点一张牌翻开，听读音，全班跟读一遍；再请一个孩子读出拼写。先让孩子自己猜英语，猜不出再点。"});
add({kind:"wordsA",block:"S02",title:"Meet the words (2)",set:[4,5,6,7],min:3,goal:"再见到4个词：其中 bell、star、snowman 孩子有可能听过。",how:"3分钟：同上。问孩子哪些词以前学过，学过的由孩子来读，教师只补 candy cane。"});
add({kind:"choose",block:"S02",title:"Listen and point.",min:3,quiz:1,goal:"听词找图。",how:"3分钟：点 Play 听词，孩子在8个图里找。第二轮点 Show words，把图下面加上词，让孩子对着词再找一遍。两人一组，一人听、一人点。"});
add({kind:"spell",block:"S02",title:"Spell it!",min:4,goal:"把打乱的字母拼成词。",how:"4分钟：屏幕出现图和打乱的字母，孩子按顺序点字母拼出词；全班一起说拼写 r-e-i-n-d-e-e-r。拼错的字母会弹回去，没有扣分。Next word 换词。"});
add({kind:"missing",block:"S02",title:"What's missing?",min:4,goal:"记住4样东西，找出缺的那一样，并说整句。",how:"4分钟：先看4张图，闭眼，教师点 Hide one；孩子睁眼，说 The star is missing.（用整句，不只说词）。New round 随机换。"});
add({kind:"part",block:"S03",part:2,variant:"sleigh",title:"Read and Ask",cn:"读一读，问一问",min:1,goal:"进入第2部分。",how:"圣诞老人坐雪橇飞过。问 What is Santa on?（a sleigh）"});
add({kind:"story",block:"S03",title:"Santa's Night",min:4,goal:"跟读短故事，理解圣诞夜的顺序。",how:"4分钟：先整段 Play，孩子只看和听；再逐幕 Next scene，每幕孩子读出屏幕上的句子，教师问 What's he doing?。",
 scenes:[
  {t:"It is Christmas Eve.",a:"s1",cn:"今天是平安夜",who:"🌙🏘️"},
  {t:"Nine reindeer pull the sleigh.",a:"s2",cn:"九只驯鹿拉着雪橇",who:"🦌🦌🦌🛷"},
  {t:"Santa flies over the town.",a:"s3",cn:"圣诞老人飞过小镇",who:"🎅🛷🌃"},
  {t:"He goes down the chimney.",a:"s4",cn:"他从烟囱下来",who:"🏠🎅"},
  {t:"He puts presents in the stockings.",a:"s5",cn:"他把礼物放进圣诞袜",who:"🧦🎁"},
  {t:"Merry Christmas, everyone!",a:"s6",cn:"大家圣诞快乐！",who:"🎄😊🎁"}]});
add({kind:"read",block:"S03",title:"Read and choose.",min:4,goal:"读一小段话，回答3个问题。",how:"4分钟：先让孩子默读30秒，再点 Listen 听一遍；3个问题请孩子先说，再点答案核对。答错的孩子回到原文找句子，不直接告诉答案。"});
var PR=[
 {t:"What do you want for Christmas?",a:"qwant",cn:"问圣诞愿望",e:"🎄",role:"A 问，B 答。先练问句，注意升降调。"},
 {t:"I want a present.",a:"iwant",cn:"回答：我想要……",e:"🎁",role:"B 用 I want a/an ... 回答，换不同的词：I want a sleigh. I want a reindeer."},
 {t:"Do you want a snowman?",a:"dowant",cn:"一般疑问句，回答 Yes, I do. / No, I don't.",e:"⛄",role:"A 问 Do you want a ...? B 回答 Yes, I do. 或 No, I don't.；A 用不同的词问4次。"},
 {t:"How many reindeer can you see?",a:"howmany",cn:"数一数，说整句",e:"🦌",role:"A 指图问 How many ... can you see? B 回答 I can see ... ...。（reindeer 单复数相同）"},
 {t:"Santa has got a big sleigh.",a:"hasgot",cn:"描述：Santa has got ...",e:"🛷",role:"每人说两句 Santa has got ...（a big sleigh / nine reindeer / a red hat），同伴听完说 Really?"},
 {t:"Ask three friends.",a:"interview",cn:"小调查：问3个同学",e:"📝",role:"站起来问3个同学 What do you want for Christmas?，把答案在纸上画图或写词，下一环节要用。"}];
for(i=0;i<PR.length;i++)add({kind:"practice",block:"S03",title:PR[i].t,min:2,pr:PR[i],goal:"练习本课句型，从跟读到自己说。",how:"每页2分钟：教师演30秒，两人一组练60秒，反馈和再试30秒。先孩子说，再点屏幕核对声音。要求整句。"+PR[i].role});
add({kind:"break",block:"S04",title:"Take a little break.",min:5,goal:"舒展和喝水。",how:"5分钟：舒展、喝水、整理桌面。同时把下一环节的采访纸和写信纸摆好。"});
add({kind:"part",block:"S05",part:3,variant:"door",title:"Visit and Write",cn:"访问同学，写给圣诞老人的信",min:1,goal:"进入第3部分。",how:"有人敲门！问 Who is it?（Santa!）。"});
add({kind:"roleplay",block:"S05",title:"Santa's helpers",min:12,goal:"在没有屏幕台词的情况下，用 What do you want for Christmas? 采访同学。",how:"12分钟：2分钟说明，7分钟自由走动采访（每人至少问3位同学，记在小调查纸上），3分钟回座位小结：我最喜欢的愿望是什么。屏幕只放场景，不叠加台词。教师巡回，只记录谁问了、谁答了整句。"});
add({kind:"tally",block:"S05",title:"Our wish chart",min:5,goal:"汇总全班愿望，用英语说结果。",how:"5分钟：请孩子上来报结果，教师点对应的词给加一格。全班一起说：Reindeer is the most popular. / Three children want a sleigh. 不会说的先说 Three, reindeer。"});
add({kind:"craft",block:"S05",title:"Write to Santa.",min:17,goal:"写一封给圣诞老人的信，做成卡片。",how:"17分钟：3分钟示范和发材料，7分钟写信（句型：Dear Santa, / I want a ... and a .... / Merry Christmas! 加自己的名字），5分钟画和装饰，2分钟检查并收拾。材料：卡纸或信纸、彩笔、星星贴纸、双面胶（待确认谁准备）。不会拼的词看屏幕上第6页。",
 steps:[["3","Show & hand out","示范、发材料"],["7","Write the letter","写信（3句）"],["5","Draw & decorate","画画装饰"],["2","Check & tidy","检查、收拾"]]});
add({kind:"part",block:"S06",part:4,variant:"peek",title:"Share and Play",cn:"读给同伴听，玩游戏",min:1,goal:"进入第4部分。",how:"圣诞老人躲在树后偷看。问 Where is Santa?（behind the tree）。"});
add({kind:"pair",block:"S06",title:"Read. Ask. Swap.",min:4,goal:"互读信件，同伴用 Do you want ...? 回应。",how:"4分钟：A 读自己的信，B 问一句 Do you want a ...? / How many ...?，A 回答，再换。按屏幕45秒一轮，Start 开始。确保两人都读和答。"});
add({kind:"says",block:"S06",title:"Santa says...",min:2,goal:"听指令游戏。",how:"2分钟：只有听到 Santa says 才做动作；没有 Santa says 不要动。点 Next 出题。"});
add({kind:"home",block:"S07",title:"Take the letter home.",min:1,goal:"带信回家，读给家人听。",how:"孩子拿着信，对家人读一遍，拍15—30秒视频发班级群（15—30秒，720p，竖拍）。教师说 Merry Christmas! See you!"});

var t=0;for(i=0;i<P.length;i++){P[i].n=i+1;P[i].t0=t;t+=P[i].min;P[i].t1=t;
 P[i].note="本页安排：第"+P[i].n+"页，"+P[i].t0+"—"+P[i].t1+"分钟（"+P[i].min+"分钟），"+VERSION+"。\n\n目标："+P[i].goal+"\n\n带课与点击："+P[i].how+"\n\n"+OBS+"\n\n注意：本课件的圣诞老人、场景、卡片都是重新绘制的原创图形；emoji 由设备自带字体显示。"}
var TOTAL=t;

var $=function(s,r){return (r||document).querySelector(s)};
var stage=$("#stage"),cur=0,timerSec=0,timerOn=false,audioEl=new Audio();
var TXT={};
function speak(k){try{var u=new SpeechSynthesisUtterance(TXT[k]||k);u.lang="en-GB";u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
function play(k){try{audioEl.pause();audioEl.src="audio/"+k+".mp3";audioEl.currentTime=0;var p=audioEl.play();if(p&&p.catch)p.catch(function(){speak(k)})}catch(e){speak(k)}}
function el(tag,cls,html){var d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;return d}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}
function snow(host){var s=el("div","snow");for(var i=0;i<26;i++){var f=el("i","","❄");f.style.left=Math.random()*100+"%";f.style.fontSize=(12+Math.random()*22)+"px";f.style.animationDuration=(5+Math.random()*7)+"s";f.style.animationDelay=(-Math.random()*10)+"s";s.appendChild(f)}host.appendChild(s)}
function panel(pg,cls){var p=el("div","panel"+(cls?" "+cls:""));pg.appendChild(p);return p}
function head(p,title,sub){p.appendChild(el("div","ttl",title));if(sub)p.appendChild(el("div","sub",sub))}
function tagp(pg,txt){pg.appendChild(el("div","tag",txt))}
/* 自己画的圣诞老人（SVG） */
function santa(sz){return '<svg class="santa" viewBox="0 0 200 200" style="width:'+sz+'px;height:'+sz+'px"><circle cx="100" cy="116" r="56" fill="#f9d7b5"/><path d="M44 118c0 50 36 66 56 66s56-16 56-66c-14 20-32 26-56 26s-42-6-56-26z" fill="#fff"/><path d="M50 98C50 52 78 22 104 22c26 0 48 30 48 76z" fill="#c4202e"/><rect x="40" y="86" width="120" height="24" rx="12" fill="#fff"/><circle cx="148" cy="30" r="13" fill="#fff"/><circle cx="80" cy="112" r="6" fill="#3a1a1a"/><circle cx="120" cy="112" r="6" fill="#3a1a1a"/><ellipse cx="100" cy="130" rx="9" ry="7" fill="#e9a58a"/><path d="M76 146q24 16 48 0" stroke="#c4202e" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'}

var R={};
R.cover=function(pg){var p=panel(pg,"red");snow(pg);
 pg.appendChild(el("div","rope","<b>"+santa(130)+"</b>"));
 p.appendChild(el("div","",'<div class="script" style="font-size:104px;margin-top:80px;text-align:center;text-shadow:0 4px 0 #6e1420">Merry Christmas!</div><div style="text-align:center;font-size:48px;font-weight:800;margin-top:6px;color:#fff;letter-spacing:6px">温德兰圣诞公开课</div><div style="text-align:center;font-size:26px;color:#f7d9a0;margin-top:10px">Wonderland Christmas · 8—10 岁</div><div style="text-align:center;font-size:90px;margin-top:20px">🦌 🛷 🎁 ⛄ ⭐</div>'));
 var b=el("div","hint","Let's open the door! →");b.style.color="#ffe3a0";b.style.fontSize="30px";p.appendChild(b)};
R.contents=function(pg){var p=panel(pg,"cream");head(p,"Contents","今天有4个部分。圣诞老人每次出现的方式都不一样，猜猜看！");
 var c=el("div","contents");
 [["01","Santa's Words","8 个圣诞词：认、听、拼"],["02","Read and Ask","读故事、答问题、练问答"],["03","Visit and Write","采访同学、画愿望图、写给圣诞老人的信"],["04","Share and Play","读信、互问、听指令游戏"]].forEach(function(x){c.appendChild(el("div","crow","<b>"+x[0]+"</b><span>"+x[1]+"<small>"+x[2]+"</small></span>"))});
 p.appendChild(c)};
R.part=function(pg,o){pg.classList.add("partpg");var p=panel(pg,"red");p.style.padding="0";snow(pg);
 var art=el("div","partart");
 if(o.variant==="chimney")art.innerHTML='<div class="roof"></div><div class="chim"></div><div class="sdrop">'+santa(150)+'</div>';
 else if(o.variant==="sleigh")art.innerHTML='<div class="sky"></div><div class="moon"></div><div class="fly"><span class="rd">🦌🦌🦌</span><span class="sl">🛷</span></div>';
 else if(o.variant==="door")art.innerHTML='<div class="doorart"></div><div class="knocks">Knock!<br>Knock!</div>';
 else art.innerHTML='<div class="treeart">🎄</div><div class="peek">'+santa(170)+'</div>';
 p.appendChild(art);
 p.appendChild(el("div","partnum",'<div class="p">PART</div><div class="n">'+o.part+'</div><div class="t">'+o.title+'</div><div class="c">'+o.cn+'</div>'))};
R.wordsA=function(pg,o){var p=panel(pg,"");head(p,o.title,"Click a card. Listen. Say it. 点牌，听，说");
 var row=el("div","words4");p.appendChild(row);
 o.set.forEach(function(ix){var x=W[ix],c=el("div","flip",'<div class="e">'+x.e+'</div><div class="w"></div><div class="c"></div>');
  c.onclick=function(){c.className="flip on";c.querySelector(".w").textContent=x.w;c.querySelector(".c").textContent=x.cn;TXT[x.k]=x.w;play(x.k)};row.appendChild(c)});
 p.appendChild(el("div","hint","先让孩子猜，再点。读完让一个孩子拼出来：r-e-i-n-d-e-e-r"))};
function quiz(pg,o){var p=panel(pg,"");head(p,o.title,"Listen and point.");
 var grid=el("div","row");grid.style.cssText+=";flex:1;gap:14px";p.appendChild(grid);var msg=el("div","hint","点 Play 听词，点出对应的图");p.appendChild(msg);
 var ctl=el("div","row");var bp=el("button","btn gold","▶ Play"),bn=el("button","btn small","Next ▶"),bm=el("button","btn small","Mix cards"),bw=el("button","btn small","Show words");ctl.appendChild(bp);ctl.appendChild(bn);ctl.appendChild(bm);ctl.appendChild(bw);p.appendChild(ctl);
 var target=null,showW=false;
 function build(){grid.innerHTML="";shuffle(W).forEach(function(x){var c=el("div","cardbox",'<div class="e" style="font-size:70px">'+x.e+"</div>"+(showW?'<div class="w">'+x.w+"</div>":""));c.style.minWidth="140px";c.style.padding="8px 10px";c.onclick=function(){if(!target)return;if(x===target){c.className="cardbox ok";msg.innerHTML="Yes! "+x.w+" "+x.cn;TXT[x.k]=x.w;play(x.k)}else{msg.innerHTML="再听一次，再找找 👂";play(target.k)}};grid.appendChild(c)})}
 function next(){var prev=target;do{target=W[Math.floor(Math.random()*W.length)]}while(target===prev);Array.prototype.forEach.call(grid.children,function(c){c.className="cardbox"});msg.innerHTML="Find the "+(showW?"word":"picture")+". 听一听";TXT[target.k]=target.w;play(target.k)}
 bp.onclick=function(){if(!target)next();else{TXT[target.k]=target.w;play(target.k)}};bn.onclick=next;bm.onclick=function(){target=null;build();msg.innerHTML="点 Play 听词"};bw.onclick=function(){showW=!showW;bw.textContent=showW?"Hide words":"Show words";build()};build()}
R.choose=function(pg,o){quiz(pg,o)};
R.spell=function(pg,o){var p=panel(pg,"");head(p,o.title,"Click the letters in order.");
 var pic=el("div","big bob","");pic.style.cssText+=";text-align:center;font-size:130px";p.appendChild(pic);
 var slots=el("div","tiles");p.appendChild(slots);var pool=el("div","tiles");p.appendChild(pool);var msg=el("div","hint","");p.appendChild(msg);
 var ctl=el("div","row");var bn=el("button","btn gold","Next word ▶"),bl=el("button","btn small","🔊 Listen");ctl.appendChild(bn);ctl.appendChild(bl);p.appendChild(ctl);
 var cur=null,pos=0,word="";
 function start(){var prev=cur;do{cur=W[Math.floor(Math.random()*W.length)]}while(cur===prev);word=cur.w.replace(/ /g,"");pos=0;pic.textContent=cur.e;slots.innerHTML="";pool.innerHTML="";msg.innerHTML=cur.cn+"　（"+word.length+" 个字母）";
  for(var i=0;i<word.length;i++)slots.appendChild(el("div","slot",""));
  shuffle(word.split("")).forEach(function(ch){var t=el("div","tile",ch);t.onclick=function(){if(t.classList.contains("used"))return;if(ch===word[pos]){slots.children[pos].textContent=ch;slots.children[pos].className="slot ok";t.classList.add("used");pos++;if(pos===word.length){msg.innerHTML="Yes! "+cur.w+" "+cur.cn;TXT[cur.k]=cur.w;play(cur.k)}}else{msg.innerHTML="再想想，下一个字母是？ 🤔"}};pool.appendChild(t)})}
 bn.onclick=start;bl.onclick=function(){if(cur){TXT[cur.k]=cur.w;play(cur.k)}};start()};
R.missing=function(pg,o){var p=panel(pg,"");head(p,o.title,"Look. Close your eyes. Open.");
 var row=el("div","row");row.style.cssText+=";flex:1;gap:20px";p.appendChild(row);var msg=el("div","hint","");p.appendChild(msg);var opt=el("div","row");p.appendChild(opt);
 var ctl=el("div","row");var bh=el("button","btn gold","Hide one"),bn=el("button","btn small","New round");ctl.appendChild(bh);ctl.appendChild(bn);p.appendChild(ctl);
 var set,hid=null;function round(){set=shuffle(W).slice(0,4);hid=null;draw();opt.innerHTML="";msg.innerHTML="看看有哪四样，然后闭上眼睛 👀"}
 function draw(){row.innerHTML="";set.forEach(function(x){var c=el("div","cardbox",'<div class="e" style="font-size:80px">'+(x===hid?"❔":x.e)+"</div>"+(x===hid?'<div class="w">?</div>':'<div class="w">'+x.w+"</div>"));row.appendChild(c)})}
 bh.onclick=function(){if(hid)return;hid=set[Math.floor(Math.random()*4)];draw();msg.innerHTML="What's missing? 请说整句：The ___ is missing.";opt.innerHTML="";shuffle(set).forEach(function(x){var b=el("button","btn small",x.w);b.onclick=function(){if(x===hid){hid=null;draw();msg.innerHTML="Yes! The "+x.w+" is missing. "+x.cn;TXT[x.k]=x.w;play(x.k)}else{b.style.opacity=.4;msg.innerHTML="再想想 🤔"}};opt.appendChild(b)})};
 bn.onclick=round;round()};
R.story=function(pg,o){var p=panel(pg,"dark");head(p,o.title,"Watch. Read. Say.");var S=o.scenes,idx=0,auto=null;
 var box=el("div","","");box.style.cssText="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center";p.appendChild(box);
 var pic=el("div","big","");pic.style.cssText+=";font-size:150px";box.appendChild(pic);var cap=el("div","say","");box.appendChild(cap);
 var ctl=el("div","row");var bp=el("button","btn gold","▶ Play"),bn=el("button","btn small","Next scene ▶"),br=el("button","btn small","↺");ctl.appendChild(bp);ctl.appendChild(bn);ctl.appendChild(br);p.appendChild(ctl);
 function show(i){var s=S[i];pic.className="big pop";pic.textContent=s.who;cap.innerHTML=s.t+"<small>"+s.cn+"　（"+(i+1)+"/"+S.length+"）</small>";TXT[s.a]=s.t;play(s.a)}
 bn.onclick=function(){idx=(idx+1)%S.length;show(idx)};br.onclick=function(){clearInterval(auto);idx=0;show(0)};
 bp.onclick=function(){clearInterval(auto);idx=0;show(0);auto=setInterval(function(){if(idx<S.length-1){idx++;show(idx)}else clearInterval(auto)},4300)};
 pg._stop=function(){clearInterval(auto)};
 pic.textContent="🎅";cap.innerHTML="点 Play 看故事<small>"+S.length+" 幕</small>"};
R.read=function(pg,o){var p=panel(pg,"");head(p,o.title,"Read the story. Answer the questions.");
 var txt="Tom is nine. On Christmas Eve he puts a stocking by the window. He wants a red sleigh and some candy. In the morning, the stocking is full! There is a star, a bell and a small present. Tom says, “Thank you, Santa!”";
 p.appendChild(el("div","passage",txt));
 var qs=el("div","qs");p.appendChild(qs);
 [["1. When does Tom put the stocking out?",["Christmas Eve","Christmas Day","New Year"],0],["2. What does Tom want?",["a red sleigh and candy","a reindeer","a snowman"],0],["3. What is in the stocking?",["a star, a bell and a present","candy and a sleigh","nothing"],0]].forEach(function(q){
  var d=el("div","","<div class='q'>"+q[0]+"</div>");q[1].forEach(function(o2,ix){var b=el("button","btn small opt",o2);b.onclick=function(){b.className=ix===q[2]?"btn small opt good":"btn small opt bad"};d.appendChild(b)});qs.appendChild(d)});
 var c=el("div","row");var x=el("button","btn gold small","🔊 Listen");x.onclick=function(){TXT.passage=txt;play("passage")};c.appendChild(x);p.appendChild(c)};
R.practice=function(pg,o){var p=panel(pg,"red");var x=o.pr;head(p,x.t,"Say it. Write it. Swap.");
 var box=el("div","row");box.style.cssText+=";flex:1;gap:50px";p.appendChild(box);
 box.appendChild(el("div","big bob",x.e));var s=el("div","say",x.t+"<small>"+x.cn+"</small>");box.appendChild(s);
 var ctl=el("div","row");var b=el("button","btn gold","🔊 Listen");b.onclick=function(){TXT[x.a]=x.t;play(x.a)};ctl.appendChild(b);
 if(x.a==="dowant"){var y=el("button","btn small","Yes, I do.");y.onclick=function(){TXT.yesido="Yes, I do.";play("yesido")};ctl.appendChild(y);var n=el("button","btn small","No, I don't.");n.onclick=function(){TXT.noidont="No, I don't.";play("noidont")};ctl.appendChild(n)}
 if(x.a==="howmany"){var z=el("button","btn small","I can see nine reindeer.");z.onclick=function(){TXT.isee="I can see nine reindeer.";play("isee")};ctl.appendChild(z)}
 var b2=el("button","btn small","Now you ▶");b2.onclick=function(){play("nowyou")};ctl.appendChild(b2);p.appendChild(ctl);
 p.appendChild(el("div","hint","教师演 → 孩子说 → 两人一组练 → 换角色"))};
R["break"]=function(pg,o){var p=panel(pg,"dark");snow(pg);head(p,o.title,"喝水、舒展、整理桌面");
 var b=el("div","row");b.style.flex=1;b.innerHTML='<div class="big bob">⛄</div><div class="say">Take a little break.<small>休息 5 分钟</small></div>';p.appendChild(b)};
R.roleplay=function(pg,o){var p=panel(pg,"red");head(p,o.title,"What do you want for Christmas? — I want a ...");
 var b=el("div","","");b.style.cssText="flex:1;display:flex;align-items:center;justify-content:center;gap:34px;flex-wrap:wrap;font-size:120px";
 b.innerHTML='<span class="bob">📝</span><span>🧒</span><span class="bob" style="animation-delay:.4s">🧒</span><span>🎄</span><span class="bob" style="animation-delay:.8s">🧒</span><span>📝</span>';p.appendChild(b);
 p.appendChild(el("div","hint","采访：屏幕不放台词。2 分钟说明 · 7 分钟采访至少 3 位同学 · 3 分钟回座位小结"))};
R.tally=function(pg,o){var p=panel(pg,"");head(p,o.title,"Click a word to add one. Then say the result.");
 var chart=el("div","tally");p.appendChild(chart);var msg=el("div","hint","");p.appendChild(msg);
 var cnt={};W.forEach(function(x){cnt[x.k]=0});
 var cols={};
 function draw(){var mx=Math.max.apply(null,Object.keys(cnt).map(function(k){return cnt[k]}).concat([1]));W.forEach(function(x){cols[x.k].bar.style.height=(cnt[x.k]/mx*210)+"px";cols[x.k].num.textContent=cnt[x.k]});
  var best=W.filter(function(x){return cnt[x.k]===mx&&mx>0});msg.innerHTML=best.length?"The most popular: "+best.map(function(x){return x.w}).join(", ")+"（"+mx+"）":"点词加一格"}
 W.forEach(function(x){var col=el("div","tcol");var num=el("div","say","0");num.style.cssText="font-size:30px;color:#a81f2b";var bar=el("div","bar");bar.style.height="6px";var e=el("div","e",x.e);var b=el("button","btn small",x.w);b.onclick=function(){cnt[x.k]++;TXT[x.k]=x.w;play(x.k);draw()};col.appendChild(num);col.appendChild(bar);col.appendChild(e);col.appendChild(b);chart.appendChild(col);cols[x.k]={bar:bar,num:num}});
 var ctl=el("div","row");var r=el("button","btn small","Reset");r.onclick=function(){W.forEach(function(x){cnt[x.k]=0});draw()};ctl.appendChild(r);p.appendChild(ctl);draw()};
R.craft=function(pg,o){var p=panel(pg,"");head(p,o.title,"17 minutes · 写给圣诞老人的信");var grid=el("div","row");grid.style.cssText+=";gap:16px;margin-top:6px";
 o.steps.forEach(function(s,i){var c=el("div","cardbox",'<div class="e" style="font-size:50px">'+["📋","✍️","🖍️","🧹"][i]+'</div><div class="w" style="font-size:24px">'+s[1]+'</div><div class="cn" style="font-size:20px">'+s[2]+"<br><b>"+s[0]+" 分钟</b></div>");c.style.minWidth="210px";c.style.cursor="default";grid.appendChild(c)});p.appendChild(grid);
 p.appendChild(el("div","frame3","Dear Santa,<br>I want a <u></u> and a <u></u>.<br>Merry Christmas! — <u></u>"));
 var c=el("div","row");var x=el("button","btn gold small","🔊 Listen");x.onclick=function(){TXT.dear="Dear Santa, I want a sleigh. Merry Christmas!";play("dear")};c.appendChild(x);p.appendChild(c);
 p.appendChild(el("div","hint","词：reindeer · sleigh · stocking · present · bell · star · snowman · candy cane"))};
R.pair=function(pg,o){var p=panel(pg,"dark");head(p,o.title,"A reads · B asks → swap");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:50px";var A=el("div","say","A<small>Dear Santa, I want a ...</small>"),B=el("div","say","B<small>Do you want a ...? / How many ...?</small>");b.appendChild(A);b.appendChild(el("span","say","⇄"));b.appendChild(B);p.appendChild(b);
 var tm=el("div","say","0:45");tm.style.fontSize="70px";p.appendChild(tm);var ctl=el("div","row");var s=el("button","btn gold","Start"),pz=el("button","btn small","Pause"),rs=el("button","btn small","Reset");ctl.appendChild(s);ctl.appendChild(pz);ctl.appendChild(rs);p.appendChild(ctl);
 var left=45,id=null;function draw(){tm.firstChild.textContent="0:"+(left<10?"0":"")+left}
 s.onclick=function(){if(id)return;id=setInterval(function(){left--;draw();if(left<=0){clearInterval(id);id=null;tm.firstChild.textContent="Swap! 换人";left=45}},1000)};
 pz.onclick=function(){clearInterval(id);id=null};rs.onclick=function(){clearInterval(id);id=null;left=45;draw()};
 pg._stop=function(){clearInterval(id);id=null}};
R.says=function(pg,o){var p=panel(pg,"red");head(p,o.title,"Only move when Santa says.");
 var C=["jump","clap your hands","touch your nose","turn around","ring the bell","say ho, ho, ho"];
 var box=el("div","","");box.style.cssText="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center";p.appendChild(box);
 var big=el("div","says","点 Next 开始");box.appendChild(big);var sub=el("div","hint","有 Santa says 才做，没有就不要动");box.appendChild(sub);
 var ctl=el("div","row");var b=el("button","btn gold","Next ▶");ctl.appendChild(b);p.appendChild(ctl);
 b.onclick=function(){var i=Math.floor(Math.random()*C.length),ss=Math.random()<.65;big.textContent=(ss?"Santa says, ":"")+C[i]+"!";sub.textContent=ss?"做！":"不要动！（没有 Santa says）";var k=(ss?"ss":"pl")+i;TXT[k]=big.textContent;play(k)}};
R.home=function(pg,o){var p=panel(pg,"red");snow(pg);head(p,o.title,"A gift for you. Merry Christmas!");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:50px";b.innerHTML='<div class="big bob">💌</div><div class="say">Read it to your family.<br>Merry Christmas!<small>回家把信读给家人听，拍 15—30 秒视频发班级群</small></div>';p.appendChild(b);
 var c=el("div","row");var x=el("button","btn gold","🔊 Listen");x.onclick=function(){TXT.agift="A gift for you. Merry Christmas!";play("agift")};c.appendChild(x);p.appendChild(c)};

var pages=[];
P.forEach(function(o){var pg=el("div","page");pg.appendChild(el("div","plaid"));R[o.kind](pg,o);if(["cover","break","roleplay","home","part"].indexOf(o.kind)<0)tagp(pg,"第 "+o.n+" 页 · "+o.min+" 分钟");stage.appendChild(pg);pages.push(pg)});
var door=el("div","doorlayer hide","<div class='d l'></div><div class='d r'></div>");stage.appendChild(door);

var notes=$("#notes"),info=$("#info"),timerEl=$("#timer"),mapI=$("#map i");
function fmt(s){var m=Math.floor(s/60),r=s%60;return m+":"+(r<10?"0":"")+r}
function go(n,instant){if(n<0||n>=P.length)return;if(pages[cur]&&pages[cur]._stop)pages[cur]._stop();audioEl.pause();cur=n;
 pages.forEach(function(pg,i){pg.classList.toggle("on",i===cur)});
 if(!instant){door.className="doorlayer";void door.offsetWidth;door.className="doorlayer open"}
 var o=P[cur];info.textContent="第 "+o.n+"/"+P.length+" 页 · "+o.title+" · "+o.t0+"—"+o.t1+" 分钟（共 "+TOTAL+" 分钟）";notes.textContent=o.note;mapI.style.width=((cur+1)/P.length*100)+"%";
 timerSec=o.min*60;timerOn=false;timerEl.textContent=fmt(timerSec);try{history.replaceState(null,"","#"+o.n)}catch(e){}}
function fit(){var s=Math.min(innerWidth/1280,(innerHeight-(document.body.classList.contains("student")?0:44))/720);stage.style.transform="scale("+s+")";}
addEventListener("resize",fit);
$("#prev").onclick=function(){go(cur-1)};$("#next").onclick=function(){go(cur+1)};
$("#tstart").onclick=function(){timerOn=!timerOn;this.textContent=timerOn?"暂停":"计时"};
$("#nbtn").onclick=function(){notes.classList.toggle("show")};
$("#sbtn").onclick=function(){document.body.classList.add("student");fit()};
setInterval(function(){if(timerOn&&timerSec>0){timerSec--;timerEl.textContent=fmt(timerSec)}},1000);
addEventListener("keydown",function(e){var k=e.key;if(k==="ArrowRight"||k==="PageDown")go(cur+1);else if(k==="ArrowLeft"||k==="PageUp")go(cur-1);else if(k==="n"||k==="N")notes.classList.toggle("show");else if(k==="s"||k==="S"){document.body.classList.toggle("student");fit()}else if(k==="Escape"){document.body.classList.remove("student");fit()}});
var h=parseInt((location.hash||"").slice(1),10);fit();go(h>0&&h<=P.length?h-1:0,true);
window.XMAS={pages:P,version:VERSION,total:TOTAL};
})();
