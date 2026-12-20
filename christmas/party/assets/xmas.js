/* 温德兰圣诞活动课件（一份，不分年龄）· 原创画面，不使用第三方模板素材 */
(function(){
"use strict";
var VERSION="2026-12-19.xmas-party.v1";
var W=[
 {k:"santa",e:"🎅",w:"Santa",cn:"圣诞老人"},
 {k:"bell",e:"🔔",w:"bell",cn:"铃铛"},
 {k:"candy",e:"🍬",w:"candy",cn:"糖果"},
 {k:"deer",e:"🦌",w:"deer",cn:"鹿"},
 {k:"snowman",e:"⛄",w:"snowman",cn:"雪人"}
];
var OBS="观察与反馈：先等3秒，孩子先做/说，屏幕后核对。记录一条真实回应（谁说了哪个词/哪句话）；需要提示不等于不会，允许同题再试。";
var P=[];
function add(o){P.push(o)}
add({kind:"cover",block:"A",title:"Merry Christmas!",min:2,
 goal:"进入圣诞氛围，看见今天要学的东西。",
 how:"2分钟：看主题画面（飘雪）。教师问 What can you see?，接受指图或单词。今天的词：bell、Santa、candy、deer、snowman；今天的句子：Merry Christmas!"});
add({kind:"song",block:"A",title:"Jingle Bells",min:4,
 goal:"用歌曲导入，让所有孩子先开口哼唱。",
 how:"4分钟：放原曲《Jingle Bells》（教师自备音频），孩子站起来摇铃/拍手跟唱。屏幕上的歌词可点 Listen 听第一句。唱到 bells 时请孩子指一指铃铛。"});
add({kind:"video",block:"A",title:"Why do we celebrate Christmas?",min:5,
 goal:"看视频了解圣诞节的由来，由视频引出今天的主题词。",
 how:"5分钟：播放教师准备的圣诞节由来视频（课前在本机装好，课件里放不了视频）。看完问 What did you see?，孩子说看到的东西，教师顺势引出 Santa、bell、candy、deer、snowman。"});
for(var i=0;i<W.length;i++)add({kind:"word",block:"B",title:"A little surprise.",min:2,item:W[i],
 goal:"在同一个词的图片、声音和指认之间建立联系："+W[i].w+"。",
 how:"每个词2分钟：教师先问 What's in the bag?，接受动作或猜测；点击 Open the bag，再口头说目标词，孩子跟说一遍。随后在三张图中指认。答错不扣分，教师再说一遍词让孩子重选。大一点的孩子可以请他们说出这个词的中文意思或拼一拼。"});
add({kind:"choose",block:"B",title:"Listen and point.",min:3,
 goal:"听词，找到对应的东西。",
 how:"3分钟：点 Play 听词（或教师自己说），孩子在五个圣诞物件里找出来并点击。点对亮绿，点错只提示再听一次。Next friend 换下一个词。"});
add({kind:"missing",block:"B",title:"What's missing?",min:3,
 goal:"记住图片，辨认随机缺少的对象。",
 how:"3分钟：先完整看三张图，请孩子闭眼，教师点 Hide one；孩子睁眼指认缺了什么。答对恢复图片。New round 随机换。"});
add({kind:"game",block:"C",title:"Game 1: Touch the box",min:6,
 goal:"摸一摸、猜一猜，说出圣诞词。",
 how:"6分钟：箱子里放和5个词相关的物品（找不到实物的用卡片代替）。孩子把手伸进去摸，猜出后说词，再拿出来给大家看。点 Pick a word 可随机抽下一个要放进/摸出的词。",
 g:"box",tip:"箱子里准备：铃铛、圣诞老人、糖果、鹿、雪人（实物或卡片）"});
add({kind:"game",block:"C",title:"Game 2: Cup game",min:5,
 goal:"玩纸杯游戏，边玩边听说圣诞词。（纯玩）",
 how:"5分钟，纯玩：孩子猜礼物在哪个纸杯下。点 Shuffle 洗杯，点杯子翻开。翻到什么就一起大声说这个词。具体玩法按现场定。",
 g:"cups",tip:"纯玩：不要求答题，玩得开心就好"});
add({kind:"game",block:"C",title:"Game 3: Ring toss",min:7,
 goal:"套圈，套中单词获得小礼品。",
 how:"7分钟：地上摆五个单词（卡片或实物）。点 Pick a word 抽一个词，孩子先大声说出这个词，再去套；套中的拿小礼品。每人至少说一次词再套。",
 g:"ring",tip:"套中单词获得小礼品；先说词，再套圈"});
add({kind:"game",block:"C",title:"Game 4: Catch the sticks",min:5,
 goal:"抓棍子游戏。（纯玩）",
 how:"5分钟，纯玩：按两位老师现场定的规则玩。可以每轮喊一个圣诞词当口令。",
 g:"sticks",tip:"纯玩：规则由老师现场定"});
add({kind:"game",block:"C",title:"Game 5: Call Santa!",min:4,
 goal:"大声喊 Merry Christmas! 三次，把圣诞老人叫出来。",
 how:"4分钟：全班一起大喊 Merry Christmas! 三次。点屏幕上的大按钮，每喊一次点一下，第三次圣诞老人出场。真实的圣诞老人（教师/工作人员）同时从门口进来。",
 g:"call",tip:"喊三次，第三次圣诞老人进场"});
add({kind:"song",block:"C",title:"Game 6: Sing with Santa",min:4,
 goal:"和圣诞老人一起唱 Jingle Bells。",
 how:"4分钟：圣诞老人带着大家再唱一遍《Jingle Bells》，孩子围成圈。屏幕上的歌词可点 Listen 听第一句。",
 withSanta:1});
add({kind:"gift",block:"D",title:"Here you are!",min:8,
 goal:"分发礼物，孩子说 Thank you!，然后合照。",
 how:"8分钟：圣诞老人一个个把礼物递给孩子（Here you are.），孩子回 Thank you! / Merry Christmas! 全部发完后全体合照（Say cheese! Merry Christmas!）。"});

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
 '<div style="text-align:center;font-size:48px;font-weight:800;margin-top:6px;color:#fff;letter-spacing:6px">温德兰圣诞活动</div>'+
 '<div style="text-align:center;font-size:26px;color:#f7d9a0;margin-top:10px">Wonderland Christmas · 所有孩子一起玩</div>'+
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


var LYR=["Jingle bells, jingle bells,","Jingle all the way!","Oh, what fun it is to ride","In a one-horse open sleigh, hey!"];
R.song=function(pg,o){var p=panel(pg,o.withSanta?"red":"dark");snow(pg);head(p,o.title,o.withSanta?"Sing with Santa!":"Sing and shake the bells!");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:50px";b.innerHTML='<div class="big bob">'+(o.withSanta?"🎅":"🔔")+'</div><div class="say" style="text-align:left;font-size:44px;line-height:1.5">'+LYR.join("<br>")+'<small>放原曲，大家一起唱（歌词仅供提示）</small></div>';p.appendChild(b);
 var c=el("div","row");var x=el("button","btn gold","🔊 Listen（第一句）");x.onclick=function(){TXT.jingle="Jingle bells, jingle bells!";play("jingle")};c.appendChild(x);p.appendChild(c)};
R.video=function(pg,o){var p=panel(pg,"dark");head(p,o.title,"Watch and say: What can you see?");
 var b=el("div","row");b.style.cssText+=";flex:1;flex-direction:column;gap:10px";b.innerHTML='<div style="width:760px;height:340px;border:6px dashed #f7d9a0;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f7d9a0;font-weight:800"><div style="font-size:48px">▶ 播放：圣诞节的由来视频</div><div style="font-size:26px;font-weight:600;margin-top:12px">老师课前准备好视频，单独播放</div></div><div class="say" style="font-size:40px">🎅　🔔　🍬　🦌　⛄<small>看完问：What can you see?</small></div>';p.appendChild(b)};
R.game=function(pg,o){var p=panel(pg,"");head(p,o.title,o.g==="cups"||o.g==="sticks"?"Just play! 纯玩":"Say it first!");
 var area=el("div","row");area.style.cssText+=";flex:1;gap:20px;flex-direction:column";p.appendChild(area);var msg=el("div","hint","");p.appendChild(msg);var ctl=el("div","row");p.appendChild(ctl);
 var rnd=function(){return W[Math.floor(Math.random()*W.length)]};
 if(o.g==="box"||o.g==="ring"){
  var big=el("div","big bob",o.g==="box"?"📦":"🎯");area.appendChild(big);var lab=el("div","say","?");lab.style.color="#a81f2b";area.appendChild(lab);
  var b=el("button","btn gold","Pick a word");b.onclick=function(){var w=rnd();big.textContent=w.e;lab.innerHTML=w.w+"<small>"+w.cn+"</small>";TXT[w.k]=w.w;play(w.k);msg.innerHTML=o.g==="box"?"What's in the box? 摸一摸，说出来":"先大声说 "+w.w+"，再套圈"};ctl.appendChild(b);
  msg.innerHTML=o.g==="box"?"点 Pick a word 抽一个词":"点 Pick a word 抽一个要套的词";
 }else if(o.g==="cups"){
  var row=el("div","row");row.style.gap="40px";area.appendChild(row);var gift,order;
  var draw=function(open){row.innerHTML="";order.forEach(function(w,i){var c=el("div","cardbox",'<div class="e" style="font-size:90px">'+(open===i?w.e:"🥤")+"</div>"+(open===i?'<div class="w">'+w.w+"</div>":""));c.onclick=function(){draw(i);TXT[w.k]=w.w;play(w.k)};row.appendChild(c)})};
  var shuf=function(){order=shuffle(W).slice(0,3);row.className="row shake";setTimeout(function(){row.className="row"},700);draw(-1);msg.innerHTML="猜猜哪个杯子下面有什么？点一个杯子翻开"};
  var b=el("button","btn gold","Shuffle");b.onclick=shuf;ctl.appendChild(b);shuf();
 }else if(o.g==="sticks"){
  area.innerHTML='<div class="big bob" style="font-size:120px">🥢🥢🥢🥢🥢</div><div class="say" style="color:#a81f2b">Ready? Steady? Go!<small style="color:#6b4a3a">抓棍子游戏｜规则由老师现场定</small></div>';
  var b=el("button","btn gold","🔊 Ready? Go!");b.onclick=function(){TXT.readygo="Ready? Steady? Go!";play("readygo")};ctl.appendChild(b);msg.innerHTML="纯玩：开心最重要";
 }else if(o.g==="call"){
  var n=0;var sc=el("div","big bob","🚪");area.appendChild(sc);var lab2=el("div","say","0 / 3");lab2.style.color="#a81f2b";area.appendChild(lab2);
  var b=el("button","btn gold","Merry Christmas!");b.style.fontSize="38px";b.onclick=function(){if(n>=3)return;n++;lab2.innerHTML=n+" / 3";TXT.merry="Merry Christmas!";play("merry");if(n===3){setTimeout(function(){sc.className="big pop";sc.textContent="🎅";lab2.innerHTML="Ho, ho, ho! Merry Christmas!<small>圣诞老人来啦！</small>";TXT.hoho="Ho, ho, ho! Merry Christmas!";play("hoho")},900)}};ctl.appendChild(b);
  var r=el("button","btn small","↺ 重来");r.onclick=function(){n=0;sc.className="big bob";sc.textContent="🚪";lab2.innerHTML="0 / 3"};ctl.appendChild(r);msg.innerHTML="大家一起喊，每喊一次点一下";
 }
 if(o.tip)p.appendChild(el("div","hint",o.tip))};
R.gift=function(pg,o){var p=panel(pg,"red");snow(pg);head(p,o.title,"Gifts and photo!");
 var b=el("div","row");b.style.cssText+=";flex:1;gap:50px";b.innerHTML='<div class="big bob">🎁</div><div class="say">Here you are.<br>Thank you!<small>圣诞老人发礼物 → 孩子说 Thank you! → 全体合照 📸</small></div>';p.appendChild(b);
 var c=el("div","row");var x=el("button","btn gold","🔊 Here you are.");x.onclick=function(){TXT.hereyouare="Here you are.";play("hereyouare")};c.appendChild(x);var y=el("button","btn small","Thank you!");y.onclick=function(){TXT.thankyou="Thank you!";play("thankyou")};c.appendChild(y);var z=el("button","btn small","📸 Say cheese!");z.onclick=function(){TXT.cheese="Say cheese! Merry Christmas!";play("cheese")};c.appendChild(z);p.appendChild(c)};

/* 构建页面 */
var pages=[];
P.forEach(function(o){var pg=el("div","page");pg.appendChild(el("div","plaid"));R[o.kind](pg,o);if(o.kind!=="cover"&&o.kind!=="break"&&o.kind!=="roleplay"&&o.kind!=="home"&&o.kind!=="gift")tagp(pg,"第 "+o.n+" 页 · "+o.min+" 分钟");stage.appendChild(pg);pages.push(pg)});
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
