/* 温德兰圣诞公开课 · 幼儿版 PU0（5—7岁）· 90分钟 · 原创画面，不使用第三方模板素材 */
(function(){
"use strict";
var VERSION="2026-12-08.xmas-pu0.v1";
var W=[
 {k:"santa",e:"🎅",w:"Santa",cn:"圣诞老人"},
 {k:"tree",e:"🎄",w:"tree",cn:"圣诞树"},
 {k:"star",e:"⭐",w:"star",cn:"星星"},
 {k:"bell",e:"🔔",w:"bell",cn:"铃铛"},
 {k:"gift",e:"🎁",w:"gift",cn:"礼物"},
 {k:"snowman",e:"⛄",w:"snowman",cn:"雪人"}
];
var OBS="观察与反馈：先等3秒，孩子先做/说，屏幕后核对。记录一条真实回应（谁说了哪个词/哪句话）；需要提示不等于不会，允许同题再试。";
var P=[];
function add(o){P.push(o)}
add({kind:"cover",block:"X01",title:"Merry Christmas!",min:2,
 goal:"看见友好的节日情境，激活已知词。",
 how:"2分钟看主题画面（圣诞老人荡进来、飘雪）。教师问 What can you see?，接受指图或单词；请孩子各指一个看到的东西。转场：Let's open the door!（点击进入下一页，门会打开）。"});
add({kind:"story",block:"X01",title:"Hello, Christmas!",min:4,
 goal:"观察友好的节日行为：敲门、问候、送礼、说谢谢。",
 how:"本页是原创动画，约30秒，共6幕，每幕配英文。先整段放一遍（Play），孩子只看；再点 Next scene 逐幕放，每幕让孩子指一指、跟说一个词（Knock / Santa / gift / Thank you）。不要求孩子认读句子。",
 scenes:[
  {t:"Knock, knock!",a:"knock",cn:"咚咚咚，有人敲门",e:"🚪",door:0,shake:1},
  {t:"Who is it?",a:"whoisit",cn:"是谁呀？",e:"🚪",door:1,who:"❓"},
  {t:"It's Santa!",a:"itssanta",cn:"是圣诞老人！",e:"🚪",door:1,who:"🎅"},
  {t:"Ho, ho, ho! Merry Christmas!",a:"merry",cn:"圣诞快乐！",e:"🚪",door:1,who:"🎅🎄"},
  {t:"A gift for you. Here you are.",a:"agift",cn:"送你一份礼物",e:"🚪",door:1,who:"🎅🎁"},
  {t:"Thank you!",a:"thankyou",cn:"谢谢你！",e:"🚪",door:1,who:"😊🎁"}]});
for(var i=0;i<W.length;i++)add({kind:"word",block:"X02",title:"A little surprise.",min:1,item:W[i],
 goal:"在同一个词的图片、声音和指认之间建立联系："+W[i].w+"。",
 how:"教师先问 What's in the bag?，接受动作或猜测；点击 Open the bag，再口头说目标词，孩子跟说一遍。随后在三张图中指认，教师或孩子点击。答错不扣分，保留画面，教师再说一遍词让孩子重选。"});
add({kind:"choose",block:"X02",title:"Listen and point.",min:2,
 goal:"听词，找到对应的东西。",
 how:"点 Play 听词（或教师自己说），孩子在六个圣诞物件里找出来并点击。点对亮绿，点错只提示再听一次。Next friend 换下一个词。两人一组，一人听、一人点。"});
add({kind:"choose",block:"X03",title:"Find the star.",min:4,
 goal:"根据词找到对应对象，并开口说出来。",
 how:"4分钟：第一轮教师说词孩子点；第二轮孩子当小老师说词、同伴点。点对后全班一起说一遍词。词顺序打乱，不固定。",quiz:1});
add({kind:"missing",block:"X03",title:"What's missing?",min:4,
 goal:"记住图片，辨认随机缺少的对象。",
 how:"先完整看三张图，请孩子闭眼，教师点 Hide one；孩子睁眼指认缺了什么，再选词。答错保持空位，答对恢复图片并整句复述 The star is missing.（只要求说词即可）。New round 随机换位置和被藏对象，不固定。"});
add({kind:"story",block:"X04",title:"Christmas at the door",min:3,
 goal:"观察友好的节日行为，联系课堂来访。",
 how:"原创短动画，共3幕：唱圣诞歌、挂袜子、装饰圣诞树。每幕停下问孩子 What can you see?，接受单词或动作。联系本课：下一步孩子要用英语做「敲门—问候—送礼—说谢谢」。",
 scenes:[
  {t:"Jingle bells, jingle bells!",a:"jingle",cn:"唱圣诞歌",e:"🔔",who:"🎶🔔🎶"},
  {t:"A star for the tree.",a:"astar",cn:"给圣诞树放星星",e:"🎄",who:"🎄⭐"},
  {t:"Merry Christmas!",a:"merry",cn:"互相说圣诞快乐",e:"🎁",who:"🎁😊"}]});
var PR=[
 {t:"Knock, knock!",a:"knock",cn:"敲门：一人敲、一人开门",e:"🚪",role:"A 敲门，B 开门看。孩子说 Knock, knock!（可以敲桌子）"},
 {t:"Merry Christmas!",a:"merry",cn:"问候",e:"🎄",role:"A 说 Merry Christmas! B 也回 Merry Christmas!"},
 {t:"Here you are.",a:"hereyouare",cn:"递出礼物",e:"🎁",role:"A 把礼物卡递给 B，说 Here you are."},
 {t:"Thank you!",a:"thankyou",cn:"收到礼物说谢谢",e:"😊",role:"B 接过礼物卡，说 Thank you!"},
 {t:"Let's try!",a:"lettry",cn:"连起来：敲门—问候—送礼—谢谢",e:"🎅",role:"两人把四句连起来：Knock, knock! → Merry Christmas! → Here you are. → Thank you!"},
 {t:"Swap roles.",a:"swap",cn:"交换角色再来一次",e:"🔄",role:"交换：原来敲门的当开门的，再说一遍。"}];
for(i=0;i<PR.length;i++)add({kind:"practice",block:"X05",title:PR[i].t,min:2,pr:PR[i],
 goal:"练习本轮动作/礼貌回应，再迁移到真实纸门。",
 how:"每页2分钟：教师演30秒，四人两对练60秒，反馈和再试30秒。先孩子做/说，再点击屏幕核对声音。不要求认读句子。"+PR[i].role});
add({kind:"break",block:"X06",title:"Take a little break.",min:5,
 goal:"舒展和喝水。",how:"5分钟：舒展、喝水、整理桌面。可放轻音乐，不再输入新内容、不答题。同时把下一环节的纸门、礼物卡摆好。"});
add({kind:"roleplay",block:"X07",title:"Let's visit Santa!",min:11,
 goal:"在没有屏幕台词的情况下完成正式角色扮演。",
 how:"本页11分钟：2分钟说明站位，6分钟四人两对并行，2分钟交换角色，1分钟收卡。屏幕只放圣诞派对全景，不叠加台词。每对一扇纸门（或教室门），一人当圣诞老人（带礼物卡），一人当小客人。教师巡回，只记录，不插话打断。"});
add({kind:"rules",block:"X08",title:"Two cards, one turn.",min:2,
 goal:"实际示范规则。",
 how:"让孩子真的翻两张，核对相同/不同，再翻回换人；不是只读三条规则。教师先示范一次。"});
add({kind:"memory",block:"X08",title:"Find a pair.",min:6,
 goal:"在轮换中反复使用图词。",
 how:"每次重新开始真洗牌。每人翻两张，核对图和词是否配对；不配对翻回去换人，配对保留并读出词。默认三对；稳了再选四对或六对。Restart 重新洗牌。"});
add({kind:"craft",block:"X09",title:"Make my Christmas tree.",min:17,
 goal:"形成自己的作品：一张圣诞树小卡片。",
 how:"17分钟：3分钟示范发材料、9分钟制作、3分钟同伴试说、2分钟收纳。材料（每人）：绿色卡纸三角形1张、黄色星星1个、彩色圆点贴或彩笔、底卡1张、双面胶。待确认：材料由谁准备（见方案）。说 star 贴在树顶时让孩子说 A star for my tree.（只说 star 也算）。",
 steps:[["3","Show & hand out","示范、发材料"],["9","Make my tree","做圣诞树卡片"],["3","Say it to a friend","对同伴说一句"],["2","Tidy up","收拾整理"]]});
add({kind:"show",block:"X10",title:"Look at my tree.",min:3,
 goal:"展示自己的作品，听同伴回应。",
 how:"先请一位成人搭档示范 Look at my tree. / Hello, tree!，再让两人依次展示。屏幕只是提示，真实作品可能不同；时间不足缩短台前展示，保留两人开口。"});
add({kind:"pair",block:"X10",title:"Show. Listen. Swap.",min:4,
 goal:"在两人轮换中介绍作品并回应。",
 how:"按屏幕 A/B 角色练45秒一轮，Start 开始，Pause 暂停，Reset 重来。教师确保两人都展示和倾听；不要让同一人一直说。"});
add({kind:"choose",block:"X10",title:"Choose a friend.",min:4,
 goal:"根据词找到对应对象。",
 how:"小游戏收尾：教师说词，孩子在派对全景里找出来，轮流上台点。点对全班说一遍词。",quiz:1});
add({kind:"home",block:"X11",title:"Take the gift home.",min:1,
 goal:"知道用自己的作品完成一个短家庭任务。",
 how:"孩子拿着圣诞树卡片，对家人说 A gift for you. Merry Christmas! 约15—30秒，拍一段视频发班级群（15—30秒，720p，竖拍）。教师说 Merry Christmas! See you!"});

/* 计算时间段与备注 */
var t=0;for(i=0;i<P.length;i++){P[i].n=i+1;P[i].t0=t;t+=P[i].min;P[i].t1=t;
 P[i].note="本页安排：第"+P[i].n+"页，"+P[i].t0+"—"+P[i].t1+"分钟（"+P[i].min+"分钟），"+VERSION+"。\n\n目标："+P[i].goal+"\n\n带课与点击："+P[i].how+"\n\n"+OBS+"\n\n注意：本课件画面和声音均为原创（emoji由设备自带字体显示），未使用任何第三方模板素材。"}
var TOTAL=t;

var $=function(s,r){return (r||document).querySelector(s)};
var stage=$("#stage"),cur=0,timerSec=0,timerOn=false,timerId=null,audioEl=new Audio();
function play(k){try{audioEl.pause();audioEl.src="audio/"+k+".mp3";audioEl.currentTime=0;var p=audioEl.play();if(p&&p.catch)p.catch(function(){speak(k)})}catch(e){speak(k)}}
var TXT={};
function speak(k){try{var u=new SpeechSynthesisUtterance(TXT[k]||k);u.lang="en-GB";u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
function el(tag,cls,html){var d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;return d}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}
function snow(host){var s=el("div","snow");for(var i=0;i<26;i++){var f=el("i","","❄");f.style.left=Math.random()*100+"%";f.style.fontSize=(12+Math.random()*22)+"px";f.style.animationDuration=(5+Math.random()*7)+"s";f.style.animationDelay=(-Math.random()*10)+"s";s.appendChild(f)}host.appendChild(s)}
function panel(pg,cls){var p=el("div","panel"+(cls?" "+cls:""));pg.appendChild(p);return p}
function head(p,title,sub){p.appendChild(el("div","ttl",title));if(sub)p.appendChild(el("div","sub",sub))}
function tagp(pg,txt){pg.appendChild(el("div","tag",txt))}

var R={};
R.cover=function(pg){var p=panel(pg,"red");snow(pg);
 pg.appendChild(el("div","rope","<b>🎅</b>"));
 var c=el("div","",'<div class="script" style="font-size:104px;margin-top:80px;text-align:center;text-shadow:0 4px 0 #6e1420">Merry Christmas!</div>'+
 '<div style="text-align:center;font-size:48px;font-weight:800;margin-top:6px;color:#fff;letter-spacing:6px">温德兰圣诞公开课</div>'+
 '<div style="text-align:center;font-size:26px;color:#f7d9a0;margin-top:10px">Wonderland Christmas · 5—7 岁</div>'+
 '<div style="text-align:center;font-size:90px;margin-top:20px">🎄 🎁 🔔 ⛄ ⭐</div>');
 p.appendChild(c);
 var b=el("div","hint","Let's open the door! →");b.style.color="#ffe3a0";b.style.fontSize="30px";p.appendChild(b)};
function sceneView(pg,o){var p=panel(pg,"dark");head(p,o.title,"Watch. Notice. Try.");var S=o.scenes,idx=0,auto=null;
 var box=el("div","","");box.style.cssText="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center";p.appendChild(box);
 var ds=el("div","doorscene"),stg=el("div","");box.appendChild(ds);var cap=el("div","say","");box.appendChild(cap);
 var ctl=el("div","row");var bp=el("button","btn gold","▶ Play"),bn=el("button","btn small","Next scene ▶"),br=el("button","btn small","↺");ctl.appendChild(bp);ctl.appendChild(bn);ctl.appendChild(br);p.appendChild(ctl);
 function show(i){var s=S[i];ds.className="doorscene"+(s.door?" open":"");ds.innerHTML='<div class="frame"></div><div class="who">'+(s.who||"")+'</div><div class="leaf'+(s.shake?" shake":"")+'"></div>'+(s.door!==undefined?'<div class="wreath">🎄</div>':"");
  if(s.door===undefined){ds.className="doorscene open";ds.innerHTML='<div class="frame"></div><div class="who pop" style="font-size:110px">'+s.who+'</div>'}
  cap.innerHTML=s.t+"<small>"+s.cn+"</small>";TXT[s.a]=s.t;play(s.a)}
 bn.onclick=function(){idx=(idx+1)%S.length;show(idx)};
 br.onclick=function(){clearInterval(auto);idx=0;show(0)};
 bp.onclick=function(){clearInterval(auto);idx=0;show(0);auto=setInterval(function(){if(idx<S.length-1){idx++;show(idx)}else clearInterval(auto)},4300)};
 pg._stop=function(){clearInterval(auto)};
 ds.innerHTML='<div class="frame"></div><div class="leaf"></div><div class="wreath">🎄</div>';cap.innerHTML='点 Play 看动画<small>'+S.length+' 幕</small>'}
R.story=function(pg,o){sceneView(pg,o)};
R.word=function(pg,o){var p=panel(pg,"");var it=o.item;head(p,"A little surprise.","What's in the bag?");
 var box=el("div","row");box.style.cssText+=";flex:1;flex-direction:column";p.appendChild(box);
 var bag=el("div","big bob","🎒");bag.style.cursor="pointer";box.appendChild(bag);
 var lab=el("div","hint","Open the bag. 点一下书包");box.appendChild(lab);
 var opts=el("div","row");opts.style.display="none";box.appendChild(opts);
 bag.onclick=function(){bag.className="big pop";bag.textContent=it.e;lab.innerHTML='<span class="word">'+it.w+'</span> <span class="cn">'+it.cn+"</span>";TXT[it.k]=it.w;play(it.k);
  var set=shuffle([it].concat(shuffle(W.filter(function(x){return x!==it})).slice(0,2)));opts.innerHTML="";opts.style.display="flex";
  set.forEach(function(x){var c=el("div","cardbox",'<div class="e">'+x.e+"</div>");c.onclick=function(){if(x===it){c.className="cardbox ok";TXT[it.k]=it.w;play(it.k)}else{c.className="cardbox no"}};opts.appendChild(c)})}};
function quiz(pg,o,pgTitle){var p=panel(pg,"");head(p,pgTitle||o.title,"Listen and point.");
 var grid=el("div","row");grid.style.cssText+=";flex:1;gap:16px";p.appendChild(grid);var msg=el("div","hint","点 Play 听词，点出对应的图");p.appendChild(msg);
 var ctl=el("div","row");var bp=el("button","btn gold","▶ Play"),bn=el("button","btn small","Next friend ▶"),bm=el("button","btn small","Mix cards");ctl.appendChild(bp);ctl.appendChild(bn);ctl.appendChild(bm);p.appendChild(ctl);
 var order,target,locked=false;
 function build(){order=shuffle(W);grid.innerHTML="";order.forEach(function(x){var c=el("div","cardbox",'<div class="e">'+x.e+"</div>");c._w=x;c.onclick=function(){if(x===target){c.className="cardbox ok";msg.innerHTML="Yes! "+x.w+" "+x.cn;TXT[x.k]=x.w;play(x.k)}else{msg.innerHTML="再听一次，再找找 👂";play(target.k)}};grid.appendChild(c)})}
 function next(){var prev=target;do{target=W[Math.floor(Math.random()*W.length)]}while(target===prev);Array.prototype.forEach.call(grid.children,function(c){c.className="cardbox"});msg.innerHTML="Find the "+target.w+"."+" 听一听";TXT[target.k]=target.w;play(target.k)}
 bp.onclick=function(){if(!target)next();else{TXT[target.k]=target.w;play(target.k)}};bn.onclick=next;bm.onclick=function(){build();target=null;msg.innerHTML="点 Play 听词"};build()}
R.choose=function(pg,o){quiz(pg,o)};
R.missing=function(pg,o){var p=panel(pg,"");head(p,o.title,"Look. Close your eyes. Open.");
 var row=el("div","row");row.style.cssText+=";flex:1;gap:30px";p.appendChild(row);var msg=el("div","hint","");p.appendChild(msg);var opt=el("div","row");p.appendChild(opt);
 var ctl=el("div","row");var bh=el("button","btn gold","Hide one"),bn=el("button","btn small","New round");ctl.appendChild(bh);ctl.appendChild(bn);p.appendChild(ctl);
 var set,hid=null;function round(){set=shuffle(W).slice(0,3);hid=null;draw();opt.innerHTML="";msg.innerHTML="看看有哪三样，然后闭上眼睛 👀"}
 function draw(){row.innerHTML="";set.forEach(function(x){var c=el("div","cardbox",'<div class="e">'+(x===hid?"❔":x.e)+"</div>"+(x===hid?'<div class="w">?</div>':'<div class="w">'+x.w+"</div>"));row.appendChild(c)})}
 bh.onclick=function(){if(hid)return;hid=set[Math.floor(Math.random()*3)];draw();msg.innerHTML="What's missing? 少了什么？";opt.innerHTML="";shuffle(set).forEach(function(x){var b=el("button","btn small",x.w);b.onclick=function(){if(x===hid){hid=null;draw();msg.innerHTML="Yes! "+x.w+" "+x.cn;TXT[x.k]=x.w;play(x.k)}else{b.style.opacity=.4;msg.innerHTML="再想想 🤔"}};opt.appendChild(b)})};
 bn.onclick=round;round()};
R.practice=function(pg,o){var p=panel(pg,"red");var x=o.pr;head(p,x.t,"Say it. Do it. Swap.");
 var box=el("div","row");box.style.cssText+=";flex:1;gap:50px";p.appendChild(box);
 box.appendChild(el("div","big bob",x.e));var s=el("div","say",x.t+"<small>"+x.cn+"</small>");box.appendChild(s);
 var ctl=el("div","row");var b=el("button","btn gold","🔊 Listen");b.onclick=function(){TXT[x.a]=x.t;play(x.a)};ctl.appendChild(b);var b2=el("button","btn small","Now you ▶");b2.onclick=function(){play("nowyou")};ctl.appendChild(b2);p.appendChild(ctl);
 p.appendChild(el("div","hint","教师演 → 孩子说 → 两人一组练 → 换角色"))};
R["break"]=function(pg,o){var p=panel(pg,"dark");snow(pg);head(p,o.title,"喝水、舒展、整理桌面");
 var b=el("div","row");b.style.flex=1;b.innerHTML='<div class="big bob">⛄</div><div class="say">Take a little break.<small>休息 5 分钟</small></div>';p.appendChild(b)};
R.roleplay=function(pg,o){var p=panel(pg,"red");head(p,o.title,"Knock, knock! → Merry Christmas! → Here you are. → Thank you!");
 var b=el("div","","");b.style.cssText="flex:1;display:flex;align-items:center;justify-content:center;gap:34px;flex-wrap:wrap;font-size:120px";
 b.innerHTML='<span class="bob">🎅</span><span>🚪</span><span class="bob" style="animation-delay:.4s">🧒</span><span>🎄</span><span class="bob" style="animation-delay:.8s">🎁</span><span>⛄</span>';p.appendChild(b);
 p.appendChild(el("div","hint","正式角色扮演：屏幕不放台词。2 分钟站位 · 6 分钟练 · 2 分钟交换 · 1 分钟收卡"))};
R.rules=function(pg,o){var p=panel(pg,"");head(p,o.title,"How to play");
 p.appendChild(el("ol","steps","<li><b>Turn</b> two cards. 翻两张牌。</li><li><b>Same?</b> 图和词一样吗？一样就留下，说出词。</li><li><b>Different?</b> 不一样就翻回去，<b>Swap</b> 换人。</li>"));
 p.appendChild(el("div","row","<span class='big' style='font-size:90px'>🎄</span><span class='say' style='color:#a81f2b;font-size:46px'>tree</span><span class='big' style='font-size:90px'>=</span><span class='big' style='font-size:90px'>✅</span>"))};
R.memory=function(pg,o){var p=panel(pg,"");head(p,o.title,"Turn two cards. Same? Say it.");
 var grid=el("div","memo");p.appendChild(grid);var msg=el("div","hint","选对数：");p.appendChild(msg);
 var ctl=el("div","row");var pairs=3;[3,4,6].forEach(function(n){var b=el("button","btn small",n+" pairs");b.onclick=function(){pairs=n;deal()};ctl.appendChild(b)});var br=el("button","btn gold small","Restart");br.onclick=function(){deal()};ctl.appendChild(br);p.appendChild(ctl);
 var first=null,lock=false;
 function deal(){first=null;lock=false;var set=shuffle(W).slice(0,pairs),cards=[];set.forEach(function(x){cards.push({x:x,t:"e"});cards.push({x:x,t:"w"})});cards=shuffle(cards);
  grid.innerHTML="";var cols=pairs<=3?3:(pairs===4?4:4);grid.style.gridTemplateColumns="repeat("+cols+",150px)";var left=pairs;
  var sz=pairs===6?116:150;
  cards.forEach(function(cd){var c=el("div","mcard","?");c.style.width=sz+"px";c.style.height=sz+"px";c.onclick=function(){if(lock||c.classList.contains("face")||c.classList.contains("done"))return;c.classList.add("face");if(cd.t==="w")c.classList.add("w");c.textContent=cd.t==="e"?cd.x.e:cd.x.w;
   if(!first){first={c:c,cd:cd};return}
   if(first.cd.x===cd.x&&first.cd.t!==cd.t){var a=first.c;a.className="mcard done";c.className="mcard done";TXT[cd.x.k]=cd.x.w;play(cd.x.k);msg.innerHTML="Yes! "+cd.x.w;first=null;left--;if(left===0)msg.innerHTML="🎉 All pairs! Merry Christmas!"}
   else{lock=true;var a2=first.c;first=null;setTimeout(function(){a2.className="mcard";a2.textContent="?";c.className="mcard";c.textContent="?";lock=false;msg.innerHTML="Different. Swap! 换人"},1100)}};grid.appendChild(c)});
  msg.innerHTML="Turn two cards."}
 deal()};
R.craft=function(pg,o){var p=panel(pg,"");head(p,o.title,"17 minutes · 做自己的圣诞树卡片");var grid=el("div","row");grid.style.cssText+=";gap:16px;margin-top:14px";
 o.steps.forEach(function(s,i){var c=el("div","cardbox",'<div class="e" style="font-size:54px">'+["📋","✂️","💬","🧹"][i]+'</div><div class="w">'+s[1]+'</div><div class="cn">'+s[2]+"<br><b>"+s[0]+" 分钟</b></div>");c.style.minWidth="230px";c.style.cursor="default";grid.appendChild(c)});p.appendChild(grid);
 p.appendChild(el("div","hint","材料：绿色三角卡纸 · 黄色星星 · 彩色圆点贴/彩笔 · 底卡 · 双面胶　　说一句：A star for my tree."));
 var m=el("div","row","<span style='font-size:100px'>🎄</span><span style='font-size:100px'>⭐</span><span class='say' style='color:#a81f2b;font-size:40px'>My tree!</span>");p.appendChild(m)};
R.show=function(pg,o){var p=panel(pg,"red");head(p,o.title,"Show your tree. 展示作品");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:50px";b.innerHTML='<div class="big bob">🎄</div><div class="say">Look at my tree.<small>请一位成人搭档先示范：Hello, tree!</small></div>';p.appendChild(b);
 var c=el("div","row");var x=el("button","btn gold","🔊 Listen");x.onclick=function(){TXT.lookatmytree="Look at my tree.";play("lookatmytree")};c.appendChild(x);p.appendChild(c)};
R.pair=function(pg,o){var p=panel(pg,"dark");head(p,o.title,"A shows · B listens → swap");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:60px;font-size:100px";var A=el("div","say","A<small>Look at my tree.</small>"),B=el("div","say","B<small>Hello, tree!</small>");b.appendChild(A);b.appendChild(el("span","","⇄"));b.appendChild(B);p.appendChild(b);
 var tm=el("div","say","0:45");tm.style.fontSize="70px";p.appendChild(tm);var ctl=el("div","row");var s=el("button","btn gold","Start"),pz=el("button","btn small","Pause"),rs=el("button","btn small","Reset");ctl.appendChild(s);ctl.appendChild(pz);ctl.appendChild(rs);p.appendChild(ctl);
 var left=45,id=null;function draw(){tm.firstChild.textContent="0:"+(left<10?"0":"")+left}
 s.onclick=function(){if(id)return;id=setInterval(function(){left--;draw();if(left<=0){clearInterval(id);id=null;tm.firstChild.textContent="Swap! 换人";left=45}},1000)};
 pz.onclick=function(){clearInterval(id);id=null};rs.onclick=function(){clearInterval(id);id=null;left=45;draw()};
 pg._stop=function(){clearInterval(id);id=null}};
R.home=function(pg,o){var p=panel(pg,"red");snow(pg);head(p,o.title,"A gift for you. Merry Christmas!");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:50px";b.innerHTML='<div class="big bob">🎁</div><div class="say">A gift for you.<br>Merry Christmas!<small>回家把圣诞树卡片送给家人，拍 15—30 秒视频发班级群</small></div>';p.appendChild(b);
 var c=el("div","row");var x=el("button","btn gold","🔊 Listen");x.onclick=function(){TXT.agift="A gift for you.";play("agift")};c.appendChild(x);var y=el("button","btn small","Merry Christmas!");y.onclick=function(){TXT.merry="Merry Christmas!";play("merry")};c.appendChild(y);p.appendChild(c)};

/* 构建页面 */
var pages=[];
P.forEach(function(o){var pg=el("div","page");pg.appendChild(el("div","plaid"));R[o.kind](pg,o);if(o.kind!=="cover"&&o.kind!=="break"&&o.kind!=="roleplay"&&o.kind!=="home")tagp(pg,"第 "+o.n+" 页 · "+o.min+" 分钟");stage.appendChild(pg);pages.push(pg)});
var door=el("div","doorlayer hide","<div class='d l'></div><div class='d r'></div>");stage.appendChild(door);

var notes=$("#notes"),info=$("#info"),timerEl=$("#timer"),mapI=$("#map i");
function fmt(s){var m=Math.floor(s/60),r=s%60;return m+":"+(r<10?"0":"")+r}
function go(n,instant){if(n<0||n>=P.length)return;if(pages[cur]&&pages[cur]._stop)pages[cur]._stop();audioEl.pause();var prev=cur;cur=n;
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
timerId=setInterval(function(){if(timerOn&&timerSec>0){timerSec--;timerEl.textContent=fmt(timerSec)}},1000);
addEventListener("keydown",function(e){var k=e.key;if(k==="ArrowRight"||k==="PageDown")go(cur+1);else if(k==="ArrowLeft"||k==="PageUp")go(cur-1);else if(k==="n"||k==="N")notes.classList.toggle("show");else if(k==="s"||k==="S"){document.body.classList.toggle("student");fit()}else if(k==="Escape"){document.body.classList.remove("student");fit()}});
var h=parseInt((location.hash||"").slice(1),10);fit();go(h>0&&h<=P.length?h-1:0,true);
window.XMAS={pages:P,version:VERSION,total:TOTAL};
})();
