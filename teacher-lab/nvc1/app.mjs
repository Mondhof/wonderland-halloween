import{META,VERSION,PROFILES,PACKETS,SESSION,SOURCES,REFLECT,MODES}from'./content.mjs?v=nvc1b';
import{clone,hasValue,freshTask,freeze,evaluate,missing,exportPackage,completion}from'./state.mjs?v=nvc1b';
const MAX_BYTES=8*1024*1024;
const PREFIX=META.prefix,app=document.querySelector('#app');
const FIRST=Object.keys(PROFILES)[0];let profile=FIRST;try{profile=localStorage.getItem(PREFIX+'profile')||FIRST;}catch{}if(!PROFILES[profile])profile=FIRST;
let route=new URLSearchParams(location.search).get('route')||'home',reviewer=new URLSearchParams(location.search).get('review')==='1',recording=null,dbPromise=null,toastTimer;
const urlCache=new Map(),srcCache=new Map(),loading=new Map();
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const blank=()=>({version:VERSION,tasks:{},reflect:{answers:{}},pastes:{}});
const read=()=>{try{const r=JSON.parse(localStorage.getItem(PREFIX+profile));return r?{...blank(),...r}:blank();}catch{return blank();}};
let record=read();record.version=VERSION;
const NAMES=Object.fromEntries(MODES),KEYS=MODES.map(m=>m[0]);
const PREV=Object.fromEntries(KEYS.slice(1).map((k,i)=>[k,KEYS[i]])),NEXT=Object.fromEntries(KEYS.map((k,i)=>[k,KEYS[i+1]||'records']));
const packet=mode=>PACKETS[profile][mode];
const win=()=>SESSION.windowBy?.[profile]||SESSION.window;

function toast(t){const x=document.querySelector('#toast');x.textContent=t;x.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>x.style.display='none',6000);}
function save(){try{localStorage.setItem(PREFIX+profile,JSON.stringify(record));document.querySelectorAll('.save-state').forEach(x=>x.textContent='本机草稿已保存');return true;}catch{toast('浏览器保存空间不足。先下载答卷，再继续。');return false;}}
function task(mode){if(!record.tasks[mode])record.tasks[mode]=freshTask();if(reviewer&&!record.tasks[mode].snapshot)record.tasks[mode].flags.reviewExposed=true;return record.tasks[mode];}
function database(){return dbPromise??=new Promise((resolve,reject)=>{const req=indexedDB.open(META.db,1);req.onupgradeneeded=()=>req.result.createObjectStore('clips',{keyPath:'key'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(Error('本机录音存储不可用，请换Chrome常规窗口重试。'));});}
async function putClip(x){const db=await database();return new Promise((res,rej)=>{const tx=db.transaction('clips','readwrite');tx.objectStore('clips').put(x);tx.oncomplete=()=>res();tx.onerror=()=>rej(Error('录音未保存成功，请下载已有答卷并检查浏览器空间。'));});}
async function getClip(key){const db=await database();return new Promise((res,rej)=>{const req=db.transaction('clips').objectStore('clips').get(key);req.onsuccess=()=>res(req.result);req.onerror=()=>rej(Error('无法读取本机录音。'));});}
function stopSound(){document.querySelectorAll('audio').forEach(a=>a.pause());}
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const sinceStart=start=>Math.max(0,Math.floor((Date.now()-Date.parse(start))/1000));
const baselineNeeded=(mode,t)=>{const b=packet(mode).baseline;if(!b)return false;if(b.text)return!t.flags.modelExposedAt;return!t.audio[b.id]&&!t.flags.baselineUnmeasured;};
const opened=mode=>reviewer||!PREV[mode]||!!record.tasks[PREV[mode]]?.snapshot;
const needsDevice=mode=>{const p=packet(mode);return p.audio.length>0||p.speaking.length>0||(!!p.baseline&&!p.baseline.text);};

// ---------- 音频预先下载（存进浏览器缓存，学校网络慢也不卡在半路） ----------
const within=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Error('timeout')),ms))]);
let cacheOK=typeof caches!=='undefined';
async function fetchAudio(url){
 let cache=null;if(cacheOK){try{cache=await within(caches.open(META.cache),3000);const hit=await within(cache.match(url),3000);if(hit)return await hit.blob();}catch{cache=null;cacheOK=false;}}
 let last;for(let i=0;i<4;i++){try{const r=await within(fetch(url,{cache:'reload'}),60000);if(!r.ok)throw Error('HTTP '+r.status);const blob=await within(r.blob(),90000);if(cache){try{await within(cache.put(url,new Response(blob,{headers:{'Content-Type':'audio/mpeg'}})),5000);}catch{}}return blob;}catch(e){last=e;await new Promise(z=>setTimeout(z,1500*(i+1)));}}
 throw last||Error('下载失败');
}
async function preload(mode,quiet=false){
 if(loading.has(mode))return loading.get(mode);
 const p=packet(mode),job=(async()=>{let done=0;const st=()=>document.querySelector(`[data-preload-status="${mode}"]`);
  for(const a of p.audio){if(!srcCache.has(a.id)){if(st())st().textContent=`正在下载第${done+1}/${p.audio.length}段…`;const blob=await fetchAudio(a.url);srcCache.set(a.id,URL.createObjectURL(blob));}done++;document.querySelectorAll(`audio[data-listen="${a.id}"]`).forEach(el=>{if(el.src!==srcCache.get(a.id))el.src=srcCache.get(a.id);});}
  const t=task(mode);t.flags.preloadedAt??=new Date().toISOString();save();if(st())st().textContent=`${p.audio.length}段音频已全部下载到这台电脑，可以开始。`;return true;})();
 loading.set(mode,job);
 try{return await job;}catch(e){loading.delete(mode);const s=document.querySelector(`[data-preload-status="${mode}"]`);if(s)s.textContent='有音频没下载下来。换个网络（比如手机热点）再点一次；还是不行就在教务群里@月神，别开始作答。';if(!quiet)throw Error('音频没下载完，请换网络重试。');return false;}
}
const preloaded=mode=>packet(mode).audio.every(a=>srcCache.has(a.id));

const NAV=[['home',META.vol+'安排'],...MODES.map(([k,n])=>[k,n+' · '+PACKETS[FIRST][k].minutes+'分钟']),['records','交卷'],['guide','使用说明']];
function layout(content){app.innerHTML=`<div class="layout"><aside class="sidebar"><div class="profile"><label for="profile">选择自己的姓名</label><select id="profile">${Object.entries(PROFILES).map(([k,p])=>`<option value="${k}" ${k===profile?'selected':''}>${p.name}</option>`).join('')}</select></div>${NAV.map(([k,t])=>`<button data-route="${k}" class="${route===k?'active':''}">${t}</button>`).join('')}<small>${META.flow}</small><div class="review-tools"><button data-action="review" class="secondary">${reviewer?'返回正常作答视图':'负责人查看解析与评分'}</button></div></aside><main id="main"><div class="row spread"><span class="badge">${esc(PROFILES[profile].name)} · ${META.vol}</span><span class="save-state">本机保存 · 不自动发送</span></div><p class="notice">${META.vol} · ${esc(win())}</p>${reviewer?'<div class="notice warn">负责人审阅：可以提前看答案。本次新作答会标记为审阅练习，不算老师本人表现。</div>':''}${content}</main></div>`;hydrate();}

function home(){
 const h=META.home;
 return`<section class="hero"><div><p class="eyebrow">${esc(h.eyebrow)}</p><h1>${h.title}</h1><p>${esc(PROFILES[profile].focus)}</p><button class="gold" data-route="${KEYS[0]}">进入${esc(NAMES[KEYS[0]])}</button></div><img src="./assets/wendy-lion.webp" alt="温迪小狮陪你练习"></section>
<section class="paper"><h2>${esc(h.planTitle)}</h2><p>前一段结束并锁定，后一段才会打开。中途不要换电脑或浏览器${KEYS.some(needsDevice)?'，录音只存在这台电脑上':''}。</p><table><thead><tr><th>阶段</th><th>做什么</th><th>留下什么</th></tr></thead><tbody>${SESSION.phases.map(p=>`<tr><td>${esc(p.title)} · ${p.minutes}分钟</td><td>${esc(p.detail)}</td><td>${esc(p.evidence)}</td></tr>`).join('')}</tbody></table></section>
<div class="grid">${[...(PROFILES[profile].cards||[]),...h.cards].map(c=>`<section class="paper"><h2>${esc(c.h)}</h2>${c.ps.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`).join('')}</div>`;
}

function question(q,mode,locked){
 const t=task(mode),src=t.snapshot?.answers||t.answers,v=src[q.id],dis=locked?'disabled':'';
 let field;
 if(q.type==='match')field=`<select id="${q.id}" data-answer="${q.id}" data-mode="${mode}" ${dis}><option value="">选择</option>${q.options.map((o,i)=>`<option value="${i}" ${v===i?'selected':''}>${esc(o.split('｜')[0])}</option>`).join('')}</select>`;
 else if(q.type==='picture')field=`<div class="pics">${q.images.map((s,i)=>`<label class="pic"><input type="radio" data-answer="${q.id}" data-mode="${mode}" name="${q.id}" value="${i}" ${v===i?'checked':''} ${dis}><img src="${s}" alt="选项${'ABC'[i]}"><b>${'ABC'[i]}</b></label>`).join('')}</div>`;
 else if(q.type==='choice')field=`<div class="options">${q.options.map((o,i)=>`<label><input type="radio" data-answer="${q.id}" data-mode="${mode}" name="${q.id}" value="${i}" ${v===i?'checked':''} ${dis}>${q.letters?'<b>'+'ABCD'[i]+'</b> ':''}${esc(o)}</label>`).join('')}</div>`;
 else if(q.type==='multi')field=`<div class="options multi">${q.options.map((o,i)=>`<label><input type="checkbox" data-multi="${q.id}" data-mode="${mode}" value="${i}" ${Array.isArray(v)&&v.includes(i)?'checked':''} ${dis}>${esc(o)}</label>`).join('')}</div>`;
 else if(q.type==='short'||q.type==='gap')field=`<input type="text" id="${q.id}" maxlength="${q.max||300}" data-answer="${q.id}" data-mode="${mode}" value="${esc(v||'')}" placeholder="${esc(q.placeholder||'')}" autocomplete="off" spellcheck="false" ${dis}>`;
 else field=`<textarea id="${q.id}" maxlength="${q.max||6000}" data-answer="${q.id}" data-mode="${mode}" placeholder="${esc(q.placeholder||'')}" style="min-height:${q.rows?q.rows*28:96}px" ${dis}>${esc(v||'')}</textarea>`;
 const fix=q.fix?`<div class="fixline"><label for="${q.id}_fix">${esc(q.fixPrompt||'有错就写改好的整句；没问题写「不用改」')}</label>${q.fixRows?`<textarea id="${q.id}_fix" maxlength="800" data-answer="${q.id}_fix" data-mode="${mode}" style="min-height:${q.fixRows*28}px" spellcheck="false" ${dis}>${esc(src[q.id+'_fix']||'')}</textarea>`:`<input type="text" id="${q.id}_fix" maxlength="300" data-answer="${q.id}_fix" data-mode="${mode}" value="${esc(src[q.id+'_fix']||'')}" autocomplete="off" spellcheck="false" ${dis}>`}</div>`:'';
 return`<div class="question" role="group" aria-labelledby="prompt-${q.id}"><label id="prompt-${q.id}" for="${q.id}"><span class="label">${esc(q.label)}</span>${esc(q.context||q.prompt)}</label>${q.context?`<p class="material quote">${esc(q.prompt)}</p>`:''}${q.hint?`<p class="hint">${esc(q.hint)}</p>`:''}${field}${fix}</div>`;
}
function evidence(q,mode,locked){if(!q.evidencePrompt)return'';const t=task(mode),v=(t.snapshot?.answers||t.answers)[q.id+'_ev'];return`<div class="question"><label for="${q.id}_ev"><span class="label">${esc(q.label)}依据</span>${esc(q.evidencePrompt)}</label><textarea id="${q.id}_ev" maxlength="400" data-answer="${q.id}_ev" data-mode="${mode}" style="min-height:64px" spellcheck="false" ${locked?'disabled':''}>${esc(v||'')}</textarea></div>`;}

function recorder(group,q,locked=false){
 const owner=task(group),data=owner.snapshot?.audio||owner.audio||{},clip=data[q.id],max=q.maxSec||120;
 return`<div class="record" data-record="${group}:${q.id}"><div class="row"><button data-action="record" data-group="${group}" data-id="${q.id}" ${locked?'disabled':''}>开始录音</button><button class="secondary" data-action="stop-record" disabled>停止并保存录音</button><span data-record-status>${clip?'录音已保存，请试听确认有声音':'尚未录音 · 最长'+mmss(max)}</span></div>${clip?`<audio controls preload="metadata" data-clip="${esc(clip.key)}"></audio><p class="hint">${clip.duration.toFixed(1)}秒 · 已存本机。${q.minSec&&clip.duration<q.minSec?'<b class="danger">不到'+q.minSec+'秒，算没完成，请重录。</b>':''}</p>`:''}<label class="upload">备用：上传已有音频（最长${mmss(max)}）<input type="file" accept="audio/*,.m4a" data-upload="${group}:${q.id}" ${locked?'disabled':''}></label></div>`;
}
function textBase(b,mode,t,locked){const v=(t.snapshot?.answers||t.answers)[b.id]||'',done=!!t.flags.modelExposedAt,dis=locked||done;return`<section class="paper"><h2>${esc(b.section)}</h2><p>${esc(b.rule)}</p><div class="taskline"><h3>${esc(b.title)}</h3><p class="material">${esc(b.prompt)}</p><p class="hint">${esc(b.hint||'')}</p><textarea id="${b.id}" maxlength="${b.max||1500}" data-answer="${b.id}" data-mode="${mode}" style="min-height:${(b.rows||8)*28}px" spellcheck="false" ${dis?'disabled':''}>${esc(v)}</textarea>${!locked&&!done?`<p><button data-action="baseline-done" data-mode="${mode}">写完了，开始做选择题</button></p><p class="hint">点了以后，这段就不能再改。</p>`:done?'<p class="hint">这段已写完锁定。</p>':''}</div></section>`;}
const speakBlock=(q,group,locked)=>`<div class="taskline"><h3>${esc(q.title)}</h3><p class="material">${esc(q.prompt)}</p><p class="hint">${esc(q.hint||'')}</p>${recorder(group,q,locked)}</div>`;

function audioCard(a,mode){
 const t=task(mode),blocked=!t.startedAt,src=srcCache.get(a.id)||'';
 return`<div class="audio-card"><b>${esc(a.title)}</b><audio preload="auto" ${src?`src="${src}"`:''} data-listen="${a.id}" data-mode="${mode}" data-begin="0" data-end="${a.end}"></audio><div class="row"><button data-action="original-play" data-audio="${a.id}" ${blocked?'disabled':''}>播放 / 暂停</button><button class="secondary" data-action="original-reset" data-audio="${a.id}" ${blocked?'disabled':''}>回到开头</button><span data-source-time="${a.id}">0:00 / ${fixed(a.end)}</span></div><p class="hint">剑桥真人原音 · 固定1.0倍 · 自带两遍 · 已播放 <span data-plays="${a.id}">${t.flags.plays[a.id]||0}</span> 次</p><p data-audio-error="${a.id}" class="hint"></p></div>`;
}
function fixed(s){s=Math.round(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}

function groupHead(q){return(q.groupTitle||q.instruction||q.material)?`<div class="group-head">${q.groupTitle?`<h3>${esc(q.groupTitle)}</h3>`:''}${q.instruction?`<p>${esc(q.instruction)}</p>`:''}${q.material?`<p class="material">${esc(q.material)}</p>`:''}${q.type==='match'?`<div class="source-options">${q.options.map(o=>`<p>${esc(o)}</p>`).join('')}</div>`:''}</div>`:'';}
function block(items,mode,locked){return items.map((q,i)=>{const first=i===0||items[i-1].group!==q.group;return(first?groupHead(q):'')+question(q,mode,locked);}).join('');}

function composeText(mode){
 const p=packet(mode),t=task(mode),a=t.snapshot?.answers||t.answers;if(!p.compose)return'';
 const all=[...(p.setup||[]),...p.writing,...p.tkt];
 return p.compose.template.replace(/\{\{(\w+)\}\}/g,(_,id)=>{const q=all.find(x=>x.id===id),v=a[id];if(!hasValue(v))return'【'+(q?.label||id)+'：还没填】';if(Array.isArray(v))return v.map(i=>q.options[i].split('｜')[0]).join('、');return String(v).trim();});
}

function checksBlock(p,mode,locked){
 const t=task(mode),a=t.snapshot?.answers||t.answers;
 return p.checks.map(q=>`<div class="question checkrow"><label><span class="label">${esc(q.label)}</span>${esc(q.prompt)}</label>${q.hint?`<p class="hint">${esc(q.hint)}</p>`:''}<div class="options inline">${q.options.map((o,i)=>`<label><input type="radio" data-answer="${q.id}" data-mode="${mode}" name="${q.id}" value="${i}" ${a[q.id]===i?'checked':''} ${locked?'disabled':''}>${esc(o)}</label>`).join('')}</div>${q.noteWhen!==undefined?`<input type="text" maxlength="300" data-answer="${q.id}_note" data-mode="${mode}" value="${esc(a[q.id+'_note']||'')}" placeholder="${esc(q.notePrompt||'选「'+q.options[q.noteWhen]+'」时写清楚：哪里、怎么改的')}" ${locked?'disabled':''}>`:''}</div>`).join('');
}

function exam(mode){
 const name=NAMES[mode];
 if(!opened(mode))return`<h1>${name}</h1><section class="paper"><p>先在「${NAMES[PREV[mode]]}」里点「结束本段，锁定原答」，这一段才会打开。</p><button data-route="${PREV[mode]}">回到${NAMES[PREV[mode]]}</button></section>`;
 const t=task(mode),p=packet(mode),locked=!!t.snapshot||!t.startedAt,needBase=baselineNeeded(mode,t),dev=needsDevice(mode);
 const intro=`<section class="paper"><h2>这${p.minutes}分钟做什么</h2>${p.intro.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`;
 const pre=p.audio.length?`<p><button class="secondary" data-action="preload" data-mode="${mode}">先把本段音频下载到这台电脑</button> <span class="hint" data-preload-status="${mode}">${preloaded(mode)?p.audio.length+'段音频已全部下载到这台电脑，可以开始。':'还没下载。学校网络慢，一定先下载完再开始。'}</span></p>`:'';
 const startBox=!t.startedAt?(dev?`<section class="paper"><h2>先准备，再开始</h2>${pre}<audio controls src="./audio/device-check.mp3" data-begin="0" data-end="5"></audio><p class="hint">只是试音，不含答案。${p.speaking.length?'录音需要允许麦克风。':''}</p><label><input type="checkbox" id="device-check" ${t.flags.deviceConfirmed?'checked':''}> 我听到了试音${p.speaking.length?'，也准备好录音了':''}。</label><p><button data-action="start" data-mode="${mode}">开始并计时</button></p></section>`:`<section class="paper"><h2>准备好了就开始</h2>${p.limitSeconds?`<p class="notice warn">这一段限时${mmss(p.limitSeconds)}，到点自动锁定，没做完的按未答。</p>`:''}<p><button data-action="start" data-mode="${mode}">开始并计时</button></p></section>`)
 :`<div class="timerbar"><span>${t.snapshot?'本段原答已锁定':p.limitSeconds?'限时作答 · 到点自动锁定':'作答中 · 建议'+p.minutes+'分钟内完成'}</span><b class="timer" ${t.snapshot?'':p.limitSeconds?`data-limit="${p.limitSeconds}" data-limit-start="${t.startedAt}" data-limit-mode="${mode}"`:`data-start="${t.startedAt}"`}>${t.snapshot?mmss(t.snapshot.elapsedSeconds):p.limitSeconds?mmss(Math.max(0,p.limitSeconds-sinceStart(t.startedAt))):mmss(sinceStart(t.startedAt))}</b></div>`;
 const S={};
 S.baseline=p.baseline?.text?textBase(p.baseline,mode,t,locked):p.baseline?`<section class="paper"><h2>${esc(p.baseline.section)}</h2><p>${esc(p.baseline.rule)}</p>${t.flags.baselineUnmeasured?'<p class="notice warn">这段录音已标为未测。</p>':''}${speakBlock(p.baseline,mode,locked||!!t.flags.modelExposedAt)}${needBase&&t.startedAt&&!t.snapshot?'<p class="hint">麦克风实在用不了：<button class="secondary" data-action="baseline-skip" data-mode="'+mode+'">标为未测，继续往下</button></p>':''}</section>`:'';
 S.listen=p.listening.length?p.listenParts.map(part=>{const qs=p.listening.filter(q=>q.part===part.id),shared=part.audio?p.audio.find(x=>x.id===part.audio):null;return`<section class="paper"><h2>${esc(part.title)}</h2>${part.rules.map(x=>`<p class="hint">${esc(x)}</p>`).join('')}${shared?`<div class="taskline">${audioCard(shared,mode)}</div>`:''}${shared&&part.notesTitle?`<h3>${esc(part.notesTitle)}</h3>`:''}${qs.map(q=>{const a=!shared&&q.audio?p.audio.find(x=>x.id===q.audio):null;return`<div class="taskline">${a?audioCard(a,mode):''}<fieldset ${locked?'disabled':''}>${question(q,mode,locked)}${evidence(q,mode,locked)}</fieldset></div>`;}).join('')}</section>`;}).join('')+`<section class="paper"><label><input type="checkbox" id="audio-failure" data-mode="${mode}" ${t.flags.audioFailure?'checked':''} ${t.snapshot?'disabled':''}> 播放故障，听力标为未测（同时在教务群里说一声，不要猜着选）</label></section>`:'';
 S.setup=p.setup?.length?`<section class="paper"><h2>${esc(p.setupTitle||'先填我的周六课')}</h2>${p.setupHint?`<p class="hint">${esc(p.setupHint)}</p>`:''}<fieldset ${locked?'disabled':''}>${p.setup.map(q=>question(q,mode,locked)).join('')}</fieldset></section>`:'';
 const lockChoices=locked||needBase;
 S.concept=p.tkt.length?`<section class="paper"><h2>${esc(p.conceptTitle)} · ${p.tkt.length}题</h2>${needBase&&!locked?(p.baseline?.text?'<p class="notice warn">先写完上面的回忆，点「写完了」，这里才能作答。</p>':'<p class="notice warn">先录完上面的录音，这里才能作答。开始作答后，录音就不能再改。</p>'):''}<p class="hint">${esc(p.conceptRule)}</p><fieldset ${lockChoices?'disabled':''}>${block(p.tkt,mode,lockChoices)}</fieldset></section>`:'';
 S.writing=p.writing.length?`<section class="paper"><h2>${esc(p.writingTitle||'写下来')}</h2>${p.writingHint?`<p class="hint">${esc(p.writingHint)}</p>`:''}<fieldset ${locked?'disabled':''}>${block(p.writing,mode,locked)}</fieldset></section>`:'';
 S.compose=p.compose?`<section class="paper"><h2>${esc(p.compose.title)}</h2><p class="hint">${esc(p.compose.hint)}</p><textarea class="compose" readonly data-compose="${mode}">${esc(composeText(mode))}</textarea><p><button class="secondary" data-action="copy-compose" data-mode="${mode}">复制这段指令</button></p></section>`:'';
 S.speak=p.speaking.length?`<section class="paper"><h2>${esc(p.speakTitle||'录音')}</h2><p class="hint">${esc(p.speakHint||'直接对孩子说，不讲教学理论，不用写稿。录音时会显示用时。')}</p>${p.speaking.map(q=>speakBlock(q,mode,locked)).join('')}</section>`:'';
 S.checks=p.checks?.length?`<section class="paper"><h2>${esc(p.checksTitle)}</h2><p class="hint">${esc(p.checksHint||'')}</p>${checksBlock(p,mode,locked)}</section>`:'';
 const order=p.sections||['baseline','listen','setup','concept','writing','compose','speak','checks'];
 const end=!t.snapshot?`<section class="paper sticky-end"><div id="missing-notice"></div><button data-action="finish" data-mode="${mode}" ${!t.startedAt?'disabled':''}>结束本段，锁定原答</button><p class="hint">${p.tkt.length||p.listening.length?'结束后会显示答案和解析，再进入下一段。':'结束后进入下一段。'}</p></section>`:feedback(mode);
 const preview=reviewer&&!t.snapshot?`<section class="paper"><h2>负责人参考答案</h2>${feedbackBody(mode,{answers:t.answers,flags:t.flags,audio:t.audio},true)}</section>`:'';
 return`<h1>${esc(p.title)}</h1><p class="muted">${p.minutes}分钟 · ${esc(p.rule)}</p>${intro}${startBox}${order.map(k=>S[k]||'').join('')}${end}${preview}`;
}

function answerText(q,v){if(v===undefined||v===null||v==='')return'未答';return q.type==='picture'?'图'+'ABC'[v]:['choice','match'].includes(q.type)?(q.options[v]??'未答'):String(v);}
function rightText(q){return q.type==='picture'?'图'+'ABC'[q.answer]:q.type==='gap'?q.accept[0]:q.options[q.answer];}
function feedbackBody(mode,snap,preview=false){
 const p=packet(mode),r=evaluate(profile,mode,snap),scoredItems=[...p.listening.map((q,i)=>[q,r.listening.items[i]]),...p.tkt.map((q,i)=>[q,r.concept.items[i]])].filter(([q])=>q.answer!==undefined||q.type==='gap');
 const clips=[...(p.baseline&&!p.baseline.text?[p.baseline]:[]),...p.speaking],tb=p.baseline?.text?p.baseline:null;
 const skills=Object.entries(r.concept.bySkill).map(([k,s])=>`${k} ${s.points}/${s.max}`).join('；'),parts=Object.entries(r.listening.byPart||{}).map(([k,s])=>`${k} ${s.points}/${s.max}`).join('；');
 const summary=scoredItems.length?`<p class="notice">${p.listening.length?`听力：${r.listening.points}/${r.listening.measuredMax}${parts?`（${parts}）`:''}${r.listening.unmeasured?'，未测'+r.listening.unmeasured:''}；`:''}${p.tkt.some(q=>q.answer!==undefined)?`选择判断：${r.concept.points}/${r.concept.measuredMax}${skills?`（${skills}）`:''}。`:''}分项记录，不换算等级，不做两人排名。${p.tkt.some(q=>q.fix)?'改写的句子由'+(META.reviewer||'月神')+'人工看。':''}</p>`:`<p class="notice">这一段没有选择题，写的内容由${META.reviewer||'月神'}人工看。</p>`;
 return`${preview?'<p class="notice warn">审阅示例，不产生老师成绩。</p>':''}${summary}
${scoredItems.map(([q,x])=>`<details><summary>${esc(q.label)} · ${x.correct===true?'正确':x.correct===false?'需核对':'未测/未答'}</summary>${q.context?`<p class="hint">${esc(q.context)}</p>`:''}<p>${esc(q.prompt)}</p><p>你的答案：${esc(answerText(q,x.value))}</p>${x.evidence!==undefined?`<p>你写的依据：${esc(x.evidence||'未写')}</p>`:''}${x.fix!==undefined?`<p>${esc(q.fixLabel||'你改写的')}：${esc(x.fix||'未写')}</p>`:''}<p>答案：${esc(rightText(q))}</p><p>${esc(x.reason&&x.reason!=='未答，不作能力判断'?x.reason:q.explanation)}</p></details>`).join('')}
${clips.length?`<details><summary>录音 · 人工复核看这几点</summary>${clips.map(q=>`<h3>${esc(q.title)}</h3><p>${q.criteria.map(esc).join('；')}</p>${snap.audio?.[q.id]?`<audio controls data-clip="${esc(snap.audio[q.id].key)}"></audio>`:'<p>没有录音，记未测。</p>'}`).join('')}</details>`:''}
${tb?`<details><summary>回忆 · 人工复核看这几点</summary><h3>${esc(tb.title)}</h3><p>${tb.criteria.map(esc).join('；')}</p><p>你写的：${esc(snap.answers?.[tb.id]||'未写')}</p></details>`:''}`;
}
function feedback(mode){const p=packet(mode),n=NEXT[mode];return`<section class="paper" id="feedback"><h2>${p.tkt.length||p.listening.length?'看答案和解析，再进下一段':'本段已锁定'}</h2>${feedbackBody(mode,task(mode).snapshot)}<div class="row"><button class="secondary" data-route="${n}">进入${n==='records'?'交卷':NAMES[n]}</button></div></section>`;}

function records(){
 const c=completion(profile,record),r=record.reflect;
 return`<h1>交卷</h1>
<section class="paper"><h2>${REFLECT.length}个问题，按真实感受写，一两句就行</h2><p class="hint">和答卷一起交，月神不会再私聊追问这几个问题。</p>${REFLECT.map(q=>`<div class="question"><label for="reflect-${q.id}"><span class="label">${esc(q.label)}</span>${esc(q.prompt)}</label><textarea id="reflect-${q.id}" data-reflect="${q.id}" maxlength="1000" style="min-height:64px">${esc(r.answers[q.id]||'')}</textarea></div>`).join('')}</section>
<section class="paper"><h2>自查缺项</h2>${c.complete?`<p class="notice">${MODES.length}段都已完成。${KEYS.some(k=>packet(k).speaking.length)?'下载前请把录音试听一遍，确认有声音。':''}</p>`:`<div class="notice warn"><p><b>还缺${c.missing.length}项：</b></p><p>${c.missing.map(esc).join('、')}</p><p>能补的请先补完。确实做不了的，也下载草稿交上来，并在上面第1题说明原因。</p></div>`}
${MODES.map(([m,n])=>`<p>${n}：${record.tasks[m]?.snapshot?'已锁定':record.tasks[m]?.startedAt?'未结束':'未开始'} <button class="secondary" data-route="${m}">查看</button></p>`).join('')}</section>
<section class="paper"><h2>下载答卷</h2><p>下载的文件里有你的全部答案${KEYS.some(k=>packet(k).speaking.length)?'、录音':''}和计时。</p><button data-action="download">${c.complete?'下载完整答卷':`下载草稿（还缺${c.missing.length}项）`}</button> <button data-action="copy" class="secondary">复制文字答案</button><p class="hint">${esc(META.submitHint)}</p></section>`;
}

function guide(){return`<h1>老师先看这里</h1><section class="paper"><h2>什么时候、在哪做</h2><p>${esc(win())}</p>${META.guide.map(([h,ps])=>`<h2>${esc(h)}</h2>${ps.map(x=>`<p>${esc(x)}</p>`).join('')}`).join('')}<h2>题源</h2>${Object.values(SOURCES).filter(x=>!/^https?:/.test(x)).map(x=>`<p>${esc(x)}</p>`).join('')}<p class="hint">计时是电脑时钟，包括离开页面的时间。</p></section>`;}

function render(){stopSound();const content=route==='home'?home():NAMES[route]?exam(route):route==='records'?records():guide();layout(content);}
function showError(e){toast(e.message||'操作没有完成，请重试。');}

async function hydrate(){
 if(NAMES[route]&&packet(route).audio.length&&task(route).flags.preloadedAt&&!preloaded(route))preload(route,true);
 for(const el of document.querySelectorAll('audio[data-clip]')){try{const key=el.dataset.clip;let url=urlCache.get(key);if(!url){const c=await getClip(key);if(!c){el.after(document.createTextNode('本机找不到这段录音，请保留答卷并补录。'));continue;}url=URL.createObjectURL(c.blob);urlCache.set(key,url);}el.src=url;}catch(e){showError(e);}}
 document.querySelectorAll('audio[data-end]').forEach(a=>{const begin=Number(a.dataset.begin),end=Number(a.dataset.end);
  a.addEventListener('timeupdate',()=>{if(a.currentTime>=end){a.pause();a.currentTime=begin;}if(!a.dataset.listen)return;const n=document.querySelector(`[data-source-time="${a.dataset.listen}"]`);if(n)n.textContent=fixed(Math.max(0,a.currentTime-begin))+' / '+fixed(end-begin);});
  a.addEventListener('ratechange',()=>{if(a.playbackRate!==1)a.playbackRate=1;});
  a.addEventListener('error',()=>{if(!a.getAttribute('src'))return;const n=document.querySelector(`[data-audio-error="${a.dataset.listen}"]`);if(n)n.textContent='原音没加载出来：先点上面的「下载音频」；仍然不行就勾选播放故障，并在群里说一声，不要猜答案。';});});
 document.querySelectorAll('audio').forEach(a=>a.addEventListener('play',()=>{
  if(recording){a.pause();toast('请先停止并保存录音，再播放音频。');return;}
  document.querySelectorAll('audio').forEach(o=>{if(o!==a)o.pause();});
  if(!a.dataset.listen)return;
  const t=task(a.dataset.mode);if(!t.startedAt){a.pause();return;}
  if(!t.snapshot){t.flags.plays[a.dataset.listen]=(t.flags.plays[a.dataset.listen]||0)+1;(t.flags.playLog??=[]).push({id:a.dataset.listen,at:new Date().toISOString()});save();const c=document.querySelector(`[data-plays="${a.dataset.listen}"]`);if(c)c.textContent=t.flags.plays[a.dataset.listen];}
 }));
}

async function attachClip(group,id,blob){
 const originProfile=profile,originRecord=record,p=packet(group),q=[...p.speaking,...(p.baseline?[p.baseline]:[])].find(x=>x.id===id),max=q?.maxSec||120;
 const t=task(group),b=p.baseline;if(t.snapshot)throw Error('原答已锁定，不能再改录音。');if(b&&id===b.id&&(t.flags.modelExposedAt||t.flags.baselineUnmeasured))throw Error('已经开始做选择题或标了未测，这段录音不能再改。');
 if(blob.size>MAX_BYTES)throw Error('音频超过8MB，请录短一些或压缩后再上传。');
 const ab=await blob.arrayBuffer(),ctx=new AudioContext();let duration;try{duration=(await ctx.decodeAudioData(ab.slice(0))).duration;}finally{await ctx.close();}
 if(!(duration>=.4&&duration<=max+.6))throw Error(`音频要有声音，最长${mmss(max)}。请重新录或上传。`);
 if(profile!==originProfile||record!==originRecord)throw Error('姓名已切换，录音没有关联上，请在原来的姓名下重试。');
 const key=profile+':'+group+':'+id+':'+crypto.randomUUID(),type=blob.type||'audio/webm';
 await putClip({key,blob,type,duration,bytes:blob.size,createdAt:new Date().toISOString()});
 t.audio[id]={key,type,duration,bytes:blob.size};
 if(!save())throw Error('录音已存，但答卷没保存上；请先下载并检查浏览器空间。');
}
async function startRecord(group,id){
 if(recording)throw Error('请先停止当前录音。');
 if(!task(group).startedAt||task(group).snapshot)throw Error('请先开始作答；锁定后的原答不能覆盖。');
 const p=packet(group),q=[...p.speaking,...(p.baseline?[p.baseline]:[])].find(x=>x.id===id),max=q?.maxSec||120;
 stopSound();recording={pending:true,group,id};let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){recording=null;throw Error(e.name==='NotAllowedError'?'麦克风没有授权。请在地址栏允许麦克风后重试，也可以上传已有音频。':'麦克风暂时用不了，请检查是否连接或被占用，也可以上传已有音频。');}
 try{
  const type=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t)),rec=new MediaRecorder(stream,type?{mimeType:type,audioBitsPerSecond:48000}:{}),chunks=[];
  recording={group,id,stream,rec,chunks,max,startedAt:new Date().toISOString()};
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  rec.onstop=async()=>{const r=recording;try{await attachClip(group,id,new Blob(chunks,{type:rec.mimeType}));toast(r?.autoStopped?`已到${mmss(max)}，录音已自动保存。请试听。`:'录音已保存，请试听确认有声音。');}catch(e){showError(e);}finally{stream.getTracks().forEach(t=>t.stop());clearTimeout(r?.timeout);recording=null;render();}};
  rec.start(1000);
  recording.timeout=setTimeout(()=>{if(rec.state==='recording'){recording.autoStopped=true;rec.stop();}},max*1000);
  const box=document.querySelector(`[data-record="${group}:${id}"]`),st=box.querySelector('[data-record-status]');
  st.textContent='正在录音 00:00 · 还剩 '+mmss(max);st.className='recording';box.querySelector('[data-action="record"]').disabled=true;box.querySelector('[data-action="stop-record"]').disabled=false;
 }catch(e){stream.getTracks().forEach(t=>t.stop());recording=null;throw e;}
}
function finish(mode,force=false,auto=false){
 const t=task(mode);if(t.snapshot)return;if(recording)throw Error('请先停止并保存录音。');
 const list=missing(profile,mode,t);
 if(list.length&&!force){document.querySelector('#missing-notice').innerHTML=`<div class="notice warn">还缺：${list.map(esc).join('、')}。能补的请先补上。<p><button class="secondary" data-action="finish-partial" data-mode="${mode}">做不了，按未完成锁定</button></p></div>`;return;}
 if(auto)t.flags.autoLocked=true;
 record.tasks[mode]=freeze(t,new Date().toISOString(),mode);
 if(PREV[mode])record.tasks[mode].snapshot.previousAttemptId=record.tasks[PREV[mode]]?.snapshot?.attemptId||null;
 save();render();document.querySelector('#feedback')?.scrollIntoView({behavior:'instant'});
}
function blob64(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(',')[1]);r.onerror=()=>rej(Error('录音导出失败，请保留页面重试。'));r.readAsDataURL(blob);});}
function download(name,data,type='application/json'){const blob=new Blob([typeof data==='string'?data:JSON.stringify(data,null,2)],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function packageAll(){
 const copy=clone(record),clips={},keys=new Set();
 for(const[mode,t]of Object.entries(copy.tasks)){for(const a of Object.values(t.snapshot?.audio||t.audio||{}))keys.add(a.key);if(t.snapshot)t.feedback=evaluate(profile,mode,t.snapshot);}
 for(const key of keys){const c=await getClip(key);if(!c)throw Error('本机找不到已关联的录音，下载中止。请保留页面，检查浏览器存储。');clips[key]={type:c.type,data:await blob64(c.blob),bytes:c.bytes,duration:c.duration};}
 return exportPackage(profile,copy,clips);
}
function lockBaselineOnAnswer(mode){const t=task(mode),b=packet(mode).baseline;if(!b||t.flags.modelExposedAt)return;t.flags.modelExposedAt=new Date().toISOString();document.querySelectorAll(`[data-record="${mode}:${b.id}"] button,[data-upload="${mode}:${b.id}"]`).forEach(el=>el.disabled=true);}
function refreshCompose(mode){const box=document.querySelector(`[data-compose="${mode}"]`);if(box)box.value=composeText(mode);}

app.addEventListener('paste',e=>{const el=e.target,id=el.dataset?.answer||(el.dataset?.reflect&&'reflect_'+el.dataset.reflect);if(!id)return;const n=(e.clipboardData?.getData('text')||'').length,p=(record.pastes[id]??={count:0,chars:0,at:[]});p.count++;p.chars+=n;p.at.push(new Date().toISOString());save();});
app.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.answer){const mode=el.dataset.mode,t=task(mode);if(t.snapshot||!t.startedAt)return;const bb=packet(mode).baseline,isBase=!!bb&&el.dataset.answer===bb.id;if(isBase&&t.flags.modelExposedAt)return;if(!isBase&&baselineNeeded(mode,t)&&!packet(mode).setup?.some(q=>q.id===el.dataset.answer)){render();toast(bb?.text?'请先写完上面的回忆，点「写完了」。':'请先录完本段的录音。');return;}t.answers[el.dataset.answer]=el.type==='radio'||el.tagName==='SELECT'?(el.value===''?'':Number(el.value)):el.value;if(bb&&!isBase)lockBaselineOnAnswer(mode);save();refreshCompose(mode);}
 else if(el.dataset.multi){const mode=el.dataset.mode,t=task(mode);if(t.snapshot||!t.startedAt)return;t.answers[el.dataset.multi]=[...document.querySelectorAll(`[data-multi="${el.dataset.multi}"]:checked`)].map(x=>Number(x.value));save();refreshCompose(mode);}
 else if(el.dataset.reflect){record.reflect.answers[el.dataset.reflect]=el.value;record.reflect.updatedAt=new Date().toISOString();save();}
});
app.addEventListener('change',async e=>{const el=e.target;try{
 if(el.id==='profile'){if(recording){el.value=profile;throw Error('先停止并保存录音，再切换姓名。');}stopSound();profile=el.value;try{localStorage.setItem(PREFIX+'profile',profile);}catch{}record=read();record.version=VERSION;render();}
 else if(el.id==='device-check'){task(route).flags.deviceConfirmed=el.checked;save();}
 else if(el.id==='audio-failure'){task(el.dataset.mode).flags.audioFailure=el.checked;save();}
 else if(el.dataset.upload&&el.files[0]){if(recording)throw Error('请先停止当前录音。');const[group,id]=el.dataset.upload.split(':');await attachClip(group,id,el.files[0]);toast('音频已保存，请试听。');render();}
}catch(err){showError(err);}});
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;try{
 const act=b.dataset.action;
 if(b.dataset.route){if(recording)throw Error('请先停止并保存录音，再切换页面。');stopSound();route=b.dataset.route;render();window.scrollTo(0,0);}
 else if(act==='baseline-skip'){const t=task(b.dataset.mode);if(!t.startedAt||t.snapshot)throw Error('请先开始本段。');t.flags.baselineUnmeasured=true;save();render();}
 else if(act==='baseline-done'){const mode=b.dataset.mode,t=task(mode),bb=packet(mode).baseline;if(!t.startedAt||t.snapshot)throw Error('请先开始本段。');if(((t.answers[bb.id]||'').trim().length)<(bb.minChars||1))throw Error('先写上面的回忆。想不起来就照实写「想不起来」。');t.flags.modelExposedAt=new Date().toISOString();save();render();}
 else if(act==='preload'){b.disabled=true;try{await preload(b.dataset.mode);toast('音频已全部下载到这台电脑。');}finally{b.disabled=false;}}
 else if(act==='original-play'){const a=document.querySelector(`audio[data-listen="${b.dataset.audio}"]`);if(!a.getAttribute('src')){await preload(a.dataset.mode);}if(a.paused){if(a.currentTime>=Number(a.dataset.end))a.currentTime=Number(a.dataset.begin);a.playbackRate=1;await a.play();}else a.pause();}
 else if(act==='original-reset'){const a=document.querySelector(`audio[data-listen="${b.dataset.audio}"]`);a.currentTime=Number(a.dataset.begin);}
 else if(act==='review'){if(recording)throw Error('先停止录音。');reviewer=!reviewer;if(reviewer){for(const t of Object.values(record.tasks))if(!t.snapshot)t.flags.reviewExposed=true;}save();render();}
 else if(act==='start'){const mode=b.dataset.mode,t=task(mode),p=packet(mode);if(needsDevice(mode)&&!t.flags.deviceConfirmed)throw Error('请先听试音，并勾选「我听到了试音」。');if(p.audio.length&&!preloaded(mode)&&!t.flags.audioFailure)throw Error('先点「先把本段音频下载到这台电脑」，下载完再开始。');t.startedAt??=new Date().toISOString();save();render();}
 else if(act==='record')await startRecord(b.dataset.group,b.dataset.id);
 else if(act==='stop-record'){if(recording?.rec?.state==='recording'){b.disabled=true;const s=document.querySelector('.recording');if(s)s.textContent='正在保存录音…';recording.rec.stop();}}
 else if(act==='finish')finish(b.dataset.mode);
 else if(act==='finish-partial')finish(b.dataset.mode,true);
 else if(act==='copy-compose'){const text=composeText(b.dataset.mode);try{await navigator.clipboard.writeText(text);toast('指令已复制，粘贴到你用的AI里。');}catch{const box=document.querySelector(`[data-compose="${b.dataset.mode}"]`);box.select();toast('没能自动复制：已选中，请按 Ctrl+C（苹果电脑 ⌘+C）。');}}
 else if(act==='download'){if(recording)throw Error('先停止并保存录音，再下载。');const p=await packageAll();download(`${META.fileTag}_${p.completion.complete?'完整答卷':'草稿'}_${PROFILES[profile].name}_${new Date().toISOString().slice(0,10)}.json`,p);toast(p.completion.complete?'完整答卷已下载。'+META.submitHint:'草稿已下载，缺项会如实标出。能补的请补完再交。');}
 else if(act==='copy'){const p=clone(record);for(const t of Object.values(p.tasks)){delete t.audio;if(t.snapshot)delete t.snapshot.audio;}const text=META.fileTag+' · '+PROFILES[profile].name+'\n文字不含录音，不是完整答卷。\n'+JSON.stringify(p,null,2);try{await navigator.clipboard.writeText(text);toast('文字已复制，不含录音。');}catch{download(META.vol+'文字答案.txt',text,'text/plain;charset=utf-8');}}
}catch(err){showError(err);}});

setInterval(()=>{
 document.querySelectorAll('[data-start]').forEach(e=>{if(e.dataset.start)e.textContent=mmss(sinceStart(e.dataset.start));});
 document.querySelectorAll('[data-limit]').forEach(e=>{const left=Number(e.dataset.limit)-sinceStart(e.dataset.limitStart);e.textContent=mmss(Math.max(0,left));if(left<=60)e.classList.add('danger');if(left<=0){const m=e.dataset.limitMode;e.removeAttribute('data-limit');try{finish(m,true,true);toast('时间到，本段已自动锁定。');}catch(err){showError(err);}}});
 if(recording?.startedAt&&recording.rec?.state==='recording'){const s=sinceStart(recording.startedAt),el=document.querySelector('.recording');if(el)el.textContent='正在录音 '+mmss(s)+' · 还剩 '+mmss(Math.max(0,recording.max-s));}
},1000);
window.addEventListener('beforeunload',e=>{if(recording){e.preventDefault();e.returnValue='录音还没保存';}});
window.WORKBENCH={getRecord:()=>clone(record),profile:()=>profile,packageAll,evaluate,missing,setProfile:k=>{profile=k;record=read();render();},go:r=>{route=r;render();}};
render();
