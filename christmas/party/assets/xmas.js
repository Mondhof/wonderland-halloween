/* 温德兰圣诞活动课件（一份，不分年龄）· 版式参考红毛毡+格纹+开门风格 · 画面全部原创 */
(function(){
"use strict";
var VERSION="2026-12-19.xmas-party.v2";
var W=[
 {k:"santa",e:"🎅",w:"Santa",cn:"圣诞老人"},
 {k:"bell",e:"🔔",w:"bell",cn:"铃铛"},
 {k:"candy",e:"🍬",w:"candy",cn:"糖果"},
 {k:"deer",e:"🦌",w:"deer",cn:"鹿"},
 {k:"snowman",e:"⛄",w:"snowman",cn:"雪人"}
];
var OBS="观察与反馈：先等3秒，孩子先做/说，屏幕后核对。记录一条真实回应（谁说了哪个词/哪句话）；需要提示不等于不会，允许同题再试。";
var LYR=["Jingle bells, jingle bells,","Jingle all the way!","Oh, what fun it is to ride","In a one-horse open sleigh, hey!"];

/* ---------- 原创矢量小件 ---------- */
function santa(w){return '<svg width="'+w+'" viewBox="0 0 220 260"><path d="M14 260Q24 168 110 164Q196 168 206 260Z" fill="#c4161f"/><rect x="92" y="164" width="36" height="96" fill="#fff" opacity=".0"/>'+
 '<path d="M36 112Q24 206 110 238Q196 206 184 112Q110 154 36 112Z" fill="#fffaf0"/><ellipse cx="110" cy="104" rx="52" ry="48" fill="#f7cfa8"/>'+
 '<circle cx="76" cy="112" r="12" fill="#f19a8c" opacity=".55"/><circle cx="144" cy="112" r="12" fill="#f19a8c" opacity=".55"/>'+
 '<ellipse cx="90" cy="94" rx="5" ry="6" fill="#3a2418"/><ellipse cx="130" cy="94" rx="5" ry="6" fill="#3a2418"/>'+
 '<path d="M76 82Q90 74 102 82M118 82Q130 74 144 82" stroke="#fffaf0" stroke-width="7" fill="none" stroke-linecap="round"/>'+
 '<path d="M60 122Q84 98 110 120Q136 98 160 122Q142 154 110 142Q78 154 60 122Z" fill="#fffaf0"/><ellipse cx="110" cy="114" rx="12" ry="10" fill="#e8937a"/>'+
 '<path d="M50 80Q58 10 128 12Q176 14 190 62Q152 42 120 50Q80 54 50 80Z" fill="#c4161f"/><rect x="44" y="70" width="132" height="28" rx="14" fill="#fffaf0"/><circle cx="190" cy="62" r="19" fill="#fffaf0"/></svg>'}
function tree(w){return '<svg width="'+w+'" viewBox="0 0 140 190"><rect x="62" y="150" width="16" height="36" fill="#6b3d1f"/><path d="M70 14L112 70H28Z" fill="#1f7a42"/><path d="M70 44L124 112H16Z" fill="#26904f"/><path d="M70 78L136 152H4Z" fill="#1f7a42"/>'+
 '<path d="M70 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f5c04b"/><circle cx="50" cy="72" r="6" fill="#d2202c"/><circle cx="88" cy="96" r="6" fill="#f5c04b"/><circle cx="46" cy="126" r="7" fill="#f5c04b"/><circle cx="98" cy="136" r="7" fill="#d2202c"/><circle cx="70" cy="110" r="6" fill="#fff"/></svg>'}
function gift(w,c1,c2){c1=c1||"#d2202c";c2=c2||"#f5c04b";return '<svg width="'+w+'" viewBox="0 0 120 120"><rect x="10" y="44" width="100" height="70" rx="5" fill="'+c1+'"/><rect x="5" y="30" width="110" height="24" rx="5" fill="'+c1+'" stroke="rgba(0,0,0,.18)" stroke-width="2"/><rect x="52" y="30" width="16" height="84" fill="'+c2+'"/><path d="M60 30Q36 0 28 20Q26 32 60 30ZM60 30Q84 0 92 20Q94 32 60 30Z" fill="'+c2+'"/></svg>'}
function bell(w){return '<svg width="'+w+'" viewBox="0 0 100 110"><path d="M50 6a8 8 0 0 1 8 8v4c18 6 28 22 28 46l10 16H4l10-16c0-24 10-40 28-46v-4a8 8 0 0 1 8-8z" fill="#e6b13c"/><path d="M30 40Q36 26 48 22" stroke="#fff3b8" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="92" r="10" fill="#b8841f"/><path d="M60 14l10-10" stroke="#c4161f" stroke-width="0"/></svg>'}
function stocking(w){return '<svg width="'+w+'" viewBox="0 0 80 110"><path d="M16 6h40v44l22 30a14 14 0 0 1-22 16L24 62Q16 52 16 40Z" fill="#c4161f"/><rect x="12" y="2" width="48" height="20" rx="7" fill="#fffaf0"/></svg>'}
function holly(w){return '<svg width="'+w+'" viewBox="0 0 100 60"><path d="M50 30Q28 0 8 14Q16 38 50 30ZM50 30Q72 0 92 14Q84 38 50 30Z" fill="#1f7a42"/><circle cx="46" cy="34" r="8" fill="#d2202c"/><circle cx="58" cy="36" r="8" fill="#d2202c"/><circle cx="52" cy="26" r="8" fill="#d2202c"/></svg>'}
function drift(){return '<svg class="drift" viewBox="0 0 1280 720" preserveAspectRatio="none"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e9e2da"/></linearGradient><filter id="ds"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#000" flood-opacity=".3"/></filter></defs><path d="M0 720V250Q90 190 250 230Q470 290 560 440Q640 590 900 640Q1120 680 1280 600V720Z" fill="url(#dg)" filter="url(#ds)"/></svg>'}
var $=function(s,r){return (r||document).querySelector(s)};
var stage=$("#stage"),cur=0,timerSec=0,timerOn=false,timerId=null,audioEl=new Audio();
var TXT={};
function speak(k){try{var u=new SpeechSynthesisUtterance(TXT[k]||k);u.lang="en-GB";u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
function play(k){try{audioEl.pause();audioEl.src="audio/"+k+".mp3";audioEl.currentTime=0;var p=audioEl.play();if(p&&p.catch)p.catch(function(){speak(k)})}catch(e){speak(k)}}
function el(tag,cls,html){var d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;return d}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}
function snow(host){var s=el("div","snow");for(var i=0;i<24;i++){var f=el("i","","❄");f.style.left=Math.random()*100+"%";f.style.fontSize=(12+Math.random()*20)+"px";f.style.animationDuration=(6+Math.random()*7)+"s";f.style.animationDelay=(-Math.random()*10)+"s";s.appendChild(f)}host.appendChild(s)}

/* ---------- 页面清单 ---------- */
var P=[];function add(o){P.push(o)}
add({kind:"cover",title:"Merry Christmas!",min:2,
 goal:"进入圣诞氛围，看见今天要学的东西。",
 how:"2分钟：看主题画面。教师问 What can you see?，接受指图或单词。今天的词：bell、Santa、candy、deer、snowman；今天的句子：Merry Christmas!"});
add({kind:"contents",title:"目录",min:0,goal:"让孩子和老师知道今天分四个部分。",how:"依次说：先唱歌看视频，再学词，然后玩六个游戏，最后分礼物合照。"});
add({kind:"divider",part:"One",en:"Winter Overture",cn:"冬日序曲",what:"歌曲 · 视频",look:"peek",title:"Part One",min:0,goal:"开门，进入第一部分。",how:"点翻页后门会自动打开，圣诞老人探出头。带孩子一起喊：Open the door!"});
add({kind:"song",title:"Jingle Bells",min:4,
 goal:"用歌曲导入，让所有孩子先开口哼唱。",
 how:"4分钟：点击播放歌曲视频《Jingle Bells》（老师提供，约2分27秒），孩子站起来摇铃/拍手跟唱。唱到 bells 时请孩子指一指铃铛。"});
add({kind:"video",title:"Why do we celebrate Christmas?",min:5,
 goal:"看视频了解圣诞节的由来，由视频引出今天的主题词。",
 how:"5分钟：点击播放圣诞节由来视频（老师提供，Dr. Binocs Show，约3分34秒，英文）。看完问 What did you see?，孩子说看到的东西，教师顺势引出 Santa、bell、candy、deer、snowman。"});
add({kind:"divider",part:"Two",en:"Christmas Words",cn:"圣诞词汇",what:"5 个词 · 听一听 · 找一找",look:"rope",title:"Part Two",min:0,goal:"进入第二部分。",how:"圣诞老人荡进来。问 What's in the bag?"});
for(var i=0;i<W.length;i++)add({kind:"word",title:"A little surprise.",min:2,item:W[i],
 goal:"在同一个词的图片、声音和指认之间建立联系："+W[i].w+"。",
 how:"每个词2分钟：教师先问 What's in the bag?，接受动作或猜测；点击礼物盒，再口头说目标词，孩子跟说一遍。随后在三张图中指认。答错不扣分，教师再说一遍词让孩子重选。"});
add({kind:"choose",title:"Listen and point.",min:3,
 goal:"听词，找到对应的东西。",
 how:"3分钟：点 Play 听词（或教师自己说），孩子在五个圣诞物件里找出来并点击。点对亮绿，点错只提示再听一次。Next friend 换下一个词。"});
add({kind:"missing",title:"What's missing?",min:3,
 goal:"记住图片，辨认随机缺少的对象。",
 how:"3分钟：先完整看三张图，请孩子闭眼，教师点 Hide one；孩子睁眼指认缺了什么。答对恢复图片。New round 随机换。"});
add({kind:"divider",part:"Three",en:"Game Time",cn:"游戏时间",what:"6 个游戏 · 边玩边说",look:"peek2",title:"Part Three",min:0,goal:"进入游戏部分。",how:"门开后圣诞老人坐在铃铛绳上。告诉孩子：下面是游戏时间！"});
add({kind:"game",title:"Game 1: Touch the box",min:6,
 goal:"摸一摸、猜一猜，说出圣诞词。",
 how:"6分钟：箱子里放和5个词相关的物品（找不到实物的用卡片代替）。孩子把手伸进去摸，猜出后说词，再拿出来给大家看。点 Pick a word 可随机抽下一个要放进/摸出的词。",
 g:"box",tip:"箱子里准备：铃铛、圣诞老人、糖果、鹿、雪人（实物或卡片）"});
add({kind:"game",title:"Game 2: Cup game",min:5,
 goal:"玩纸杯游戏，边玩边听说圣诞词。（纯玩）",
 how:"5分钟，纯玩：孩子猜礼物在哪个纸杯下。点 Shuffle 洗杯，点杯子翻开。翻到什么就一起大声说这个词。具体玩法按现场定。",
 g:"cups",tip:"纯玩：不要求答题，玩得开心就好"});
add({kind:"game",title:"Game 3: Ring toss",min:7,
 goal:"套圈，套中单词获得小礼品。",
 how:"7分钟：地上摆五个单词（卡片或实物）。点 Pick a word 抽一个词，孩子先大声说出这个词，再去套；套中的拿小礼品。每人至少说一次词再套。",
 g:"ring",tip:"套中单词获得小礼品；先说词，再套圈"});
add({kind:"game",title:"Game 4: Catch the sticks",min:5,
 goal:"抓棍子游戏。（纯玩）",
 how:"5分钟，纯玩：按两位老师现场定的规则玩。可以每轮喊一个圣诞词当口令。",
 g:"sticks",tip:"纯玩：规则由老师现场定"});
add({kind:"game",title:"Game 5: Call Santa!",min:4,
 goal:"大声喊 Merry Christmas! 三次，把圣诞老人叫出来。",
 how:"4分钟：全班一起大喊 Merry Christmas! 三次。点屏幕上的大按钮，每喊一次点一下，第三次圣诞老人出场。真实的圣诞老人（教师/工作人员）同时从门口进来。",
 g:"call",tip:"喊三次，第三次圣诞老人进场"});
add({kind:"song",title:"Game 6: Sing with Santa",min:4,
 goal:"和圣诞老人一起唱 Jingle Bells。",
 how:"4分钟：圣诞老人带着大家再唱一遍《Jingle Bells》，孩子围成圈；可再播同一个歌曲视频。",
 withSanta:1});
add({kind:"divider",part:"Four",en:"Gifts & Photos",cn:"礼物合照",what:"分发礼物 · 全体合照",look:"peek",title:"Part Four",min:0,goal:"进入最后部分。",how:"圣诞老人拿着礼物出场。"});
add({kind:"gift",title:"Here you are!",min:8,
 goal:"分发礼物，孩子说 Thank you!，然后合照。",
 how:"8分钟：圣诞老人一个个把礼物递给孩子（Here you are.），孩子回 Thank you! / Merry Christmas! 全部发完后全体合照（Say cheese! Merry Christmas!）。"});
add({kind:"end",title:"Merry Christmas!",min:0,goal:"结束。",how:"全体说 Merry Christmas! See you!"});

var t=0;for(i=0;i<P.length;i++){P[i].n=i+1;P[i].t0=t;t+=P[i].min;P[i].t1=t;
 P[i].note="本页安排：第"+P[i].n+"页，"+P[i].t0+"—"+P[i].t1+"分钟（"+P[i].min+"分钟），"+VERSION+"。\n\n目标："+P[i].goal+"\n\n带课与点击："+P[i].how+"\n\n"+OBS+"\n\n注意：本课件画面和声音均为原创（emoji由设备自带字体显示），视频由老师提供。"}
var TOTAL=t;

/* ---------- 版式 ---------- */
function paperPage(pg,o,sub,opts){opts=opts||{};pg.appendChild(el("div","plaid"));var pa=el("div","paper");pg.appendChild(pa);
 pa.appendChild(el("div","ttl",o.title));if(sub)pa.appendChild(el("div","sub",sub));
 pa.appendChild(el("div","mc","Merry Christmas"));pa.appendChild(el("div","",holly(120))).style.cssText="position:absolute;left:14px;bottom:6px;opacity:.9;z-index:1";pa.appendChild(el("div","",gift(70,"#1f7a42","#f5c04b"))).style.cssText="position:absolute;right:24px;bottom:4px;z-index:1;transform:rotate(6deg)";
 var body=el("div","body");pa.appendChild(body);return body}
var R={};
R.cover=function(pg,o){pg.classList.add("cover","wool");snow(pg);
 var k=el("div","knitcorner knit");pg.appendChild(k);
 pg.appendChild(el("div","glow",'<svg viewBox="0 0 140 190" width="260" height="300"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7d6"/><stop offset="1" stop-color="#ffc766"/></linearGradient></defs><path d="M70 6L112 70H28ZM70 40L124 112H16ZM70 74L136 152H4Z" fill="url(#gl)"/><rect x="62" y="150" width="16" height="34" fill="#ffc766"/></svg>'));
 pg.appendChild(el("div","hat",'<svg viewBox="0 0 150 110"><path d="M14 92Q24 14 92 10Q132 10 140 52Q108 36 82 46Q44 52 14 92Z" fill="#d2202c"/><rect x="8" y="80" width="124" height="28" rx="14" fill="#fffaf0"/><circle cx="140" cy="52" r="15" fill="#fffaf0"/></svg>'));
 pg.appendChild(el("div","t1","Merry<br>Christmas"));
 pg.appendChild(el("div","t3","Wonderland Christmas Party"));pg.appendChild(el("div","logo",'<img src="assets/logo-white.png" alt="Wonderland">'));
 var d=el("div","deco",'<span style="display:inline-block;margin-left:24px">'+santa(150)+'</span><span style="display:inline-block;margin-left:10px">'+gift(100)+'</span><span style="display:inline-block;margin-left:6px">'+gift(74,"#1f7a42","#fff")+'</span>');d.style.left="0";pg.appendChild(d);
 var d2=el("div","deco",tree(120));d2.style.right="30px";pg.appendChild(d2);
 pg.appendChild(el("div","hint","Let's open the door! →"))};
R.contents=function(pg,o){pg.classList.add("contents","wool");pg.insertAdjacentHTML("beforeend",drift());
 pg.appendChild(el("div","ct","Contents"));pg.appendChild(el("div","cs","今天的四个部分"));
 var items=[["01","Winter Overture","冬日序曲 · 歌曲和视频","r",430,170,bell(60)],["02","Christmas Words","圣诞词汇 · 听一听找一找","g",720,290,santa(60)],["03","Game Time","游戏时间 · 六个游戏","r",330,430,stocking(46)],["04","Gifts & Photos","礼物合照 · 分礼物拍照","g",760,520,holly(60)]];
 items.forEach(function(it,i){var p=el("div","pill "+it[3],'<span class="no">Part '+it[0]+'</span><span class="ic">'+it[6]+'</span>'+it[1]+'<small>'+it[2]+'</small>');p.style.left=it[4]+"px";p.style.top=it[5]+"px";p.style.animationDelay=(.6+i*.3)+"s";pg.appendChild(p)});
 pg.appendChild(el("div","deco",""));};
R.divider=function(pg,o){pg.classList.add("divider","wool");
 pg.appendChild(el("div","floor"));
 var door=el("div","door");door.innerHTML='<div class="glow"></div><div class="leaf l wool"></div><div class="leaf r wool"></div>';pg.appendChild(door);
 var peek=el("div","peek",santa(190));door.appendChild(peek);
 if(o.look==="peek2"||o.look==="rope"){peek.style.display="none";var h=el("div","hang swing",'<div style="width:4px;height:230px;background:#d8b25a;margin:0 auto"></div>'+santa(110));h.style.left=(o.look==="rope"?"640px":"400px");pg.appendChild(h)}
 pg.appendChild(el("div","bellrope swing",'<div style="width:4px;height:60px;background:#d8b25a;margin:0 auto"></div>'+bell(64)));
 pg.appendChild(el("div","ptxt","Part"));pg.appendChild(el("div","pmini","Deck the halls with boughs of holly"));
 pg.appendChild(el("div","num",o.part));pg.appendChild(el("div","en",o.en));pg.appendChild(el("div","zh",o.cn));pg.appendChild(el("div","what",o.what));
 var tl=el("div","dtree",tree(110)+gift(70));tl.style.left="30px";pg.appendChild(tl);var tr=el("div","dtree",gift(74,"#1f7a42","#fff")+tree(130));tr.style.right="30px";pg.appendChild(tr);
 snow(pg)};
function songpage(pg,o){var b=paperPage(pg,o,o.withSanta?"Sing with Santa!":"Sing and shake the bells!");
 var r=el("div","row");r.style.flexWrap="nowrap";r.style.gap="34px";
 r.innerHTML='<div class="polaroid" style="padding:14px 14px 40px"><video controls preload="metadata" src="video/jingle.mp4" style="width:560px;height:315px;display:block;border-radius:2px"></video></div><div class="say" style="text-align:left;font-size:36px;line-height:1.55;font-style:italic">'+LYR.join("<br>")+'<small class="tchr">跟着视频唱（歌词仅供提示）</small></div>';
 b.appendChild(r);pg.querySelector(".paper").appendChild(el("div","hohoho","HO HO HO!"));
 pg._stop=function(){var v=pg.querySelector("video");if(v)v.pause()}}
R.song=songpage;
R.video=function(pg,o){var b=paperPage(pg,o,"Watch and say: What can you see?");
 var r=el("div","row");r.style.gap="30px";r.innerHTML='<div class="polaroid" style="padding:14px 14px 40px;transform:rotate(1.5deg)"><video controls preload="metadata" src="video/origin.mp4" style="width:580px;height:326px;display:block"></video></div><div class="say" style="font-size:44px;text-align:center">🎅 🔔 🍬 🦌 ⛄<small class="tchr">看完问：What can you see?</small></div>';b.appendChild(r);
 pg._stop=function(){var v=pg.querySelector("video");if(v)v.pause()}};
R.word=function(pg,o){var it=o.item;var b=paperPage(pg,o,"What's in the bag?");
 var row=el("div","row");row.style.cssText+=";gap:50px;flex-wrap:nowrap";b.appendChild(row);
 var left=el("div","",'<div class="bob" style="cursor:pointer">'+gift(230)+'</div>');left.style.cursor="pointer";row.appendChild(left);
 var right=el("div","");right.style.cssText="text-align:center;min-width:440px";right.innerHTML='<div class="note">Open the gift!<span class="tchr">　点一下礼物盒</span></div>';row.appendChild(right);
 var opts=el("div","row");opts.style.display="none";b.appendChild(opts);
 left.onclick=function(){left.innerHTML='<div class="polaroid pop"><div class="e">'+it.e+'</div></div>';right.innerHTML='<div class="word">'+it.w+'</div><div class="cn">'+it.cn+'</div>';TXT[it.k]=it.w;play(it.k);
  var set=shuffle([it].concat(shuffle(W.filter(function(x){return x!==it})).slice(0,2)));opts.innerHTML="";opts.style.display="flex";
  set.forEach(function(x){var c=el("div","card",'<div class="e" style="font-size:64px">'+x.e+"</div>");c.onclick=function(){if(x===it){c.className="card ok";TXT[it.k]=it.w;play(it.k)}else{c.className="card no"}};opts.appendChild(c)})}};
R.choose=function(pg,o){var b=paperPage(pg,o,"Listen and point.");
 var grid=el("div","row");b.appendChild(grid);var msg=el("div","note tchr","点 Play 听词，点出对应的图");b.appendChild(msg);
 var ctl=el("div","row");var bp=el("button","btn gold","▶ Play"),bn=el("button","btn small","Next friend ▶"),bm=el("button","btn small","Mix cards");ctl.appendChild(bp);ctl.appendChild(bn);ctl.appendChild(bm);b.appendChild(ctl);
 var target=null;
 function build(){grid.innerHTML="";shuffle(W).forEach(function(x){var c=el("div","card",'<div class="e">'+x.e+"</div>");c.onclick=function(){if(!target)return;if(x===target){c.className="card ok";msg.innerHTML="Yes! "+x.w+" "+x.cn;TXT[x.k]=x.w;play(x.k)}else{msg.innerHTML="再听一次，再找找 👂";play(target.k)}};grid.appendChild(c)})}
 function next(){var prev=target;do{target=W[Math.floor(Math.random()*W.length)]}while(target===prev);Array.prototype.forEach.call(grid.children,function(c){c.className="card"});msg.innerHTML="Find the "+target.w+". 听一听";TXT[target.k]=target.w;play("find"+target.k)}
 bp.onclick=function(){if(!target)next();else play("find"+target.k)};bn.onclick=next;bm.onclick=function(){build();target=null;msg.innerHTML="点 Play 听词"};build()};
R.missing=function(pg,o){var b=paperPage(pg,o,"Look. Close your eyes. Open.");
 var row=el("div","row");row.style.gap="30px";b.appendChild(row);var msg=el("div","note tchr","");b.appendChild(msg);var opt=el("div","row");b.appendChild(opt);
 var ctl=el("div","row");var bh=el("button","btn gold","Hide one"),bn=el("button","btn small","New round");ctl.appendChild(bh);ctl.appendChild(bn);b.appendChild(ctl);
 var set,hid=null;function round(){set=shuffle(W).slice(0,3);hid=null;draw();opt.innerHTML="";msg.innerHTML="看看有哪三样，然后闭上眼睛 👀"}
 function draw(){row.innerHTML="";set.forEach(function(x){var c=el("div","card",'<div class="e">'+(x===hid?"❔":x.e)+"</div>"+(x===hid?'<div class="w">?</div>':'<div class="w">'+x.w+"</div>"));c.style.cursor="default";row.appendChild(c)})}
 bh.onclick=function(){if(hid)return;hid=set[Math.floor(Math.random()*3)];draw();msg.innerHTML="What's missing? 少了什么？";opt.innerHTML="";shuffle(set).forEach(function(x){var bb=el("button","btn small",x.w);bb.onclick=function(){if(x===hid){hid=null;draw();msg.innerHTML="Yes! "+x.w+" "+x.cn;TXT[x.k]=x.w;play(x.k)}else{bb.style.opacity=.4;msg.innerHTML="再想想 🤔"}};opt.appendChild(bb)})};
 bn.onclick=round;round()};
R.game=function(pg,o){var b=paperPage(pg,o,o.g==="cups"||o.g==="sticks"?"Just play!":"Say it first!");
 var area=el("div","row");area.style.cssText+=";flex-direction:column;gap:6px";b.appendChild(area);var msg=el("div","note tchr","");b.appendChild(msg);var ctl=el("div","row");b.appendChild(ctl);
 var rnd=function(){return W[Math.floor(Math.random()*W.length)]};
 if(o.g==="box"||o.g==="ring"){
  var big=el("div","big bob",o.g==="box"?"📦":"🎯");area.appendChild(big);var lab=el("div","say","?");area.appendChild(lab);
  var bt=el("button","btn gold","Pick a word");bt.onclick=function(){var w=rnd();big.textContent=w.e;lab.innerHTML=w.w+"<small>"+w.cn+"</small>";TXT[w.k]=w.w;play(w.k);msg.innerHTML=o.g==="box"?"What's in the box? 摸一摸，说出来":"先大声说 "+w.w+"，再套圈"};ctl.appendChild(bt);
  msg.innerHTML=o.g==="box"?"点 Pick a word 抽一个词":"点 Pick a word 抽一个要套的词";
 }else if(o.g==="cups"){
  var row=el("div","row");row.style.gap="40px";area.appendChild(row);var order;
  var draw=function(open){row.innerHTML="";order.forEach(function(w,i){var c=el("div","card",'<div class="e" style="font-size:90px">'+(open===i?w.e:"🥤")+"</div>"+(open===i?'<div class="w">'+w.w+"</div>":""));c.onclick=function(){draw(i);TXT[w.k]=w.w;play(w.k)};row.appendChild(c)})};
  var shuf=function(){order=shuffle(W).slice(0,3);row.classList.add("shake");setTimeout(function(){row.classList.remove("shake")},700);draw(-1);msg.innerHTML="猜猜哪个杯子下面有什么？点一个杯子翻开"};
  var bs=el("button","btn gold","Shuffle");bs.onclick=shuf;ctl.appendChild(bs);shuf();
 }else if(o.g==="sticks"){
  area.innerHTML='<div class="big bob" style="font-size:110px">🥢🥢🥢🥢🥢</div><div class="say">Ready? Steady? Go!</div>';
  var bg=el("button","btn gold","🔊 Ready? Go!");bg.onclick=function(){TXT.readygo="Ready? Steady? Go!";play("readygo")};ctl.appendChild(bg);msg.innerHTML="纯玩：开心最重要";
 }else if(o.g==="call"){
  var n=0;var sc=el("div","big bob","🚪");area.appendChild(sc);var lab2=el("div","say","0 / 3");area.appendChild(lab2);
  var bc=el("button","btn gold","Merry Christmas!");bc.style.fontSize="36px";bc.onclick=function(){if(n>=3)return;n++;lab2.innerHTML=n+" / 3";TXT.merry="Merry Christmas!";play("merry");if(n===3){setTimeout(function(){sc.className="big pop";sc.textContent="🎅";lab2.innerHTML="Ho, ho, ho! Merry Christmas!<small class=\"tchr\">圣诞老人来啦！</small>";TXT.hoho="Ho, ho, ho! Merry Christmas!";play("hoho")},900)}};ctl.appendChild(bc);
  var rr=el("button","btn small","↺ 重来");rr.onclick=function(){n=0;sc.className="big bob";sc.textContent="🚪";lab2.innerHTML="0 / 3"};ctl.appendChild(rr);msg.innerHTML="大家一起喊，每喊一次点一下";
 }
 if(o.tip)b.appendChild(el("div","note tchr",o.tip))};
R.gift=function(pg,o){var b=paperPage(pg,o,"Gifts and photo!");
 var r=el("div","row");r.style.gap="50px";r.innerHTML='<div class="bob">'+gift(210)+'</div><div class="say">Here you are.<br>Thank you!<small class="tchr">圣诞老人发礼物 → 孩子说 Thank you! → 全体合照 📸</small></div>';b.appendChild(r);
 var c=el("div","row");var x=el("button","btn gold","🔊 Here you are.");x.onclick=function(){TXT.hereyouare="Here you are.";play("hereyouare")};c.appendChild(x);var y=el("button","btn small","Thank you!");y.onclick=function(){TXT.thankyou="Thank you!";play("thankyou")};c.appendChild(y);var z=el("button","btn small","📸 Say cheese!");z.onclick=function(){TXT.cheese="Say cheese! Merry Christmas!";play("cheese")};c.appendChild(z);b.appendChild(c)};
R.end=function(pg,o){R.cover(pg,o);pg.querySelector(".hint").textContent="See you!";pg.querySelector(".t3").textContent="Merry Christmas & Happy New Year"};

/* ---------- 构建与翻页 ---------- */
var pages=[];
P.forEach(function(o){var pg=el("div","page");R[o.kind](pg,o);if(o.min>0&&o.kind!=="gift")pg.appendChild(el("div","tag tchr","第 "+o.n+" 页 · "+o.min+" 分钟"));stage.appendChild(pg);pages.push(pg)});
var notes=$("#notes"),info=$("#info"),timerEl=$("#timer"),mapI=$("#map i");
function fmt(s){var m=Math.floor(s/60),r=s%60;return m+":"+(r<10?"0":"")+r}
function go(n){if(n<0||n>=P.length)return;if(pages[cur]&&pages[cur]._stop)pages[cur]._stop();audioEl.pause();cur=n;
 pages.forEach(function(pg,i){pg.classList.toggle("on",i===cur)});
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
var h=parseInt((location.hash||"").slice(1),10);fit();go(h>0&&h<=P.length?h-1:0);
window.XMAS={pages:P,version:VERSION,total:TOTAL};
})();
