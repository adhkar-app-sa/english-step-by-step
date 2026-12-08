(function(){
'use strict';
var C=window.C,AQ=window.AQ,LV=window.LV,C2Q=window.C2Q,SENT=window.SENT;
var LV7=['A0','A1','A2','B1','B2','C1','C2'];
var KEY='les.v2';
function h(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var app=document.getElementById('app');
/* ---------- state ---------- */
function def(){return{placed:null,passed:{},days:[],q:{},hist:[],pron:[],daily:{},ck:{},assess:null,path:{},known:{},c2:0,wr:{}}}
function obj(x){return x&&typeof x=='object'&&!Array.isArray(x)?x:null}
function load(){var S=def();try{var o=JSON.parse(localStorage.getItem(KEY));if(obj(o)){
if(LV7.indexOf(o.placed)>-1)S.placed=o.placed;
['passed','q','daily','ck','path','known','wr'].forEach(function(k){if(obj(o[k]))S[k]=o[k]});
['days','hist','pron'].forEach(function(k){if(Array.isArray(o[k]))S[k]=o[k].slice(-60)});
if(obj(o.assess)&&obj(o.assess.skills))S.assess=o.assess;
if(typeof o.c2=='number')S.c2=o.c2}
else{var old=JSON.parse(localStorage.getItem('eng-progress.v1'));if(obj(old)){if(LV7.indexOf(old.placed)>-1)S.placed=old.placed;if(obj(old.passed))Object.keys(old.passed).forEach(function(k){if(LV7.indexOf(k)>-1&&old.passed[k])S.passed[k]=typeof old.passed[k]=='number'?old.passed[k]:75})}}}catch(e){}return S}
var S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function today(){return new Date().toISOString().slice(0,10)}
function markDay(){var t=today();if(S.days.indexOf(t)<0){S.days.push(t);S.days=S.days.slice(-120);save()}}
function streak(){var n=0,d=new Date();for(;;){var s=d.toISOString().slice(0,10);if(S.days.indexOf(s)>-1){n++;d.setDate(d.getDate()-1)}else if(n==0){d.setDate(d.getDate()-1);if(S.days.indexOf(d.toISOString().slice(0,10))<0)break}else break}return n}
function logQ(text,ok){var k=String(text).slice(0,70),r=S.q[k]||[0,0];r[1]++;if(ok)r[0]++;S.q[k]=r;var ks=Object.keys(S.q);if(ks.length>400)delete S.q[ks[0]];markDay();save()}
/* ---------- speech ---------- */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function say(t,rate){if(!window.speechSynthesis){toast('جهازك لا يدعم النطق الصوتي.');return}var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate||.9;speechSynthesis.cancel();speechSynthesis.speak(u)}
function toast(m){var d=document.createElement('div');d.className='note';d.style.cssText='position:fixed;bottom:90px;left:12px;right:12px;z-index:20';d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
function norm(s){return s.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean)}
function align(t,r){var n=t.length,m=r.length,d=[],i,j;for(i=0;i<=n;i++){d[i]=[];for(j=0;j<=m;j++)d[i][j]=0}for(i=1;i<=n;i++)for(j=1;j<=m;j++)d[i][j]=t[i-1]==r[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);var ok=new Array(n).fill(false);i=n;j=m;while(i>0&&j>0){if(t[i-1]==r[j-1]){ok[i-1]=true;i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}return ok}
function listen(target,cb,errcb){if(!SR){errcb('unsupported');return}var r=new SR();r.lang='en-US';r.maxAlternatives=5;r.onerror=function(e){errcb(e.error||'error')};r.onresult=function(e){var tw=norm(target),best=null,bs=-1;for(var k=0;k<e.results[0].length;k++){var rw=norm(e.results[0][k].transcript),a=align(tw,rw),c=a.filter(Boolean).length;if(c>bs){bs=c;best={a:a,txt:e.results[0][k].transcript}}}cb({tw:tw,a:best.a,txt:best.txt,ok:bs,pct:Math.round(100*bs/Math.max(1,tw.length))})};try{r.start()}catch(e){errcb('error')}}
function perr(e){return e=='unsupported'?'متصفحك لا يدعم التعرف على الكلام. استخدم Chrome على أندرويد.':e=='not-allowed'||e=='service-not-allowed'?'لم يُسمح باستخدام الميكروفون. اسمح به من إعدادات المتصفح ثم أعد المحاولة.':e=='no-speech'?'لم يُسمع صوت. اقترب من الميكروفون وأعد المحاولة.':'تعذّر التسجيل ('+h(e)+').'}
/* ---------- navigation ---------- */
var cur={s:'home',a:null},stack=[];
var NAV=[['home','🏠','الرئيسية'],['explore','🧭','التدريب'],['levels','📊','المستويات'],['assess','🎯','تقييمي'],['stats','📈','إحصائيات']];
function go(s,a,noPush){if(!noPush)stack.push(cur);cur={s:s,a:a};if(!noPush)history.pushState({n:stack.length},'');render();window.scrollTo(0,0)}
function back(){if(stack.length){cur=stack.pop();render();window.scrollTo(0,0)}}
window.addEventListener('popstate',function(){if(stack.length){cur=stack.pop();render();history.pushState({n:stack.length},'')}});
history.replaceState({n:0},'');history.pushState({n:0},'');
function topbar(title,canBack){return '<div class="top">'+(canBack?'<button class="back" data-act="back">رجوع</button>':'<img class="logo" src="3-icon-192.png" alt="">')+'<b>'+title+'</b></div>'}
function navbar(){var tab={explore:'explore',levels:'levels',assess:'assess',stats:'stats',home:'home'}[cur.s];var top=['home','explore','levels','assess','stats'].indexOf(cur.s)>-1?cur.s:(cur.top||'explore');return '<nav id="nav">'+NAV.map(function(n){return '<button data-nav="'+n[0]+'" class="'+(n[0]==top?'on':'')+'"><span>'+n[1]+'</span>'+n[2]+'</button>'}).join('')+'</nav>'}
var VER='2.0.2';var R={};
function render(){var f=R[cur.s]||R.home;app.innerHTML=f(cur.a)+navbar();if(R['after_'+cur.s])R['after_'+cur.s](cur.a)}
app.addEventListener('click',function(e){var t=e.target.closest('[data-act],[data-nav]');if(!t||!app.contains(t))return;if(t.dataset.nav){stack=[];cur={s:t.dataset.nav,a:null};render();window.scrollTo(0,0);return}var a=t.dataset.act;if(a=='back'){history.back();return}if(a=='go'){go(t.dataset.s,t.dataset.a?JSON.parse(t.dataset.a):null);return}if(A[a])A[a](t,e)});
var A={};
function GO(s,a){return 'data-act="go" data-s="'+s+'"'+(a!==undefined?' data-a="'+h(JSON.stringify(a))+'"':'')}
function lvIndex(l){return LV7.indexOf(l)}
function lvInfo(l){return LV[lvIndex(l)]}
function myLevel(){var a=S.assess&&overall(S.assess);return a!=null?['A1','A2','B1','B2','C1'][a]:S.placed}
function overall(r){var v=Object.keys(r.skills).map(function(k){return r.skills[k]}).filter(function(x){return typeof x=='number'});return v.length?Math.round(v.reduce(function(a,b){return a+b},0)/v.length):null}
/* ---------- generic quiz ---------- */
var QZ=null;
function quiz(qs,opts){QZ={qs:qs,i:0,sc:0,opts:opts||{},done:false};return quizHtml()}
function quizHtml(){var z=QZ,q=z.qs[z.i];if(!q)return '';var ar=z.opts.arOpts;return '<div class="card" id="qz"><div class="bg"><div style="width:'+Math.round(100*z.i/z.qs.length)+'%;background:#3b82f6"></div></div><p class="sm">السؤال '+(z.i+1)+' من '+z.qs.length+'</p><p class="en"><b>'+h(q.q)+'</b></p>'+q.options.map(function(o,k){return '<button class="opt'+(/[\u0600-\u06FF]/.test(o)?' ar':'')+'" data-act="qa" data-k="'+k+'">'+h(o)+'</button>'}).join('')+'<div id="qfb"></div></div>'}
A.qa=function(t){var z=QZ;if(!z||z.locked)return;var q=z.qs[z.i],k=+t.dataset.k,ok=k==q.correct;z.locked=true;var bs=document.querySelectorAll('#qz .opt');bs.forEach(function(b){b.disabled=true});bs[q.correct].classList.add('good');if(!ok)bs[k].classList.add('bad');if(ok)z.sc++;if(q.lv){z.per=z.per||{};var pr=z.per[q.lv]||[0,0];pr[1]++;if(ok)pr[0]++;z.per[q.lv]=pr}logQ(q.q,ok);
document.getElementById('qfb').innerHTML='<p>'+(ok?'صحيح!':'إجابة خاطئة.')+(q.note?' '+h(q.note):'')+'</p><button class="btn" data-act="qn">'+(z.i+1<z.qs.length?'التالي':'عرض النتيجة')+'</button>'};
A.qn=function(){var z=QZ;z.locked=false;z.i++;var box=document.getElementById('qz');if(z.i>=z.qs.length){var pct=Math.round(100*z.sc/z.qs.length);box.outerHTML='<div class="card" id="qres"><h3>النتيجة: '+z.sc+' من '+z.qs.length+' ('+pct+' بالمئة)</h3><div id="qextra"></div></div>';if(z.opts.onDone)z.opts.onDone(pct,z.sc,z.qs.length,document.getElementById('qextra'))}else{box.outerHTML=quizHtml()}};
function mount(sel,html){var el=document.querySelector(sel);if(el)el.innerHTML=html}
function qbox(id,qs,opts){return '<div id="'+id+'"></div>'}
function startQuiz(id,qs,opts){var el=document.getElementById(id);el.innerHTML=quiz(qs,opts)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* ---------- home ---------- */
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;if(cur.s=='home')render()});
function bar(n,v,c,txt){return '<div class="bar"><div class="bt"><span>'+n+'</span><span>'+(txt||(v==null?'-':v+'%'))+'</span></div><div class="bg"><div style="width:'+(v||0)+'%;background:'+c+'"></div></div></div>'}
R.home=function(){var ml=myLevel(),info=ml?lvInfo(ml):null,passed=Object.keys(S.passed).filter(function(k){return LV7.indexOf(k)>-1}).length,pct=Math.round(100*passed/7);var Cc=2*Math.PI*42,off=Cc*(1-pct/100);
var src=S.assess&&overall(S.assess)!=null?'من تقييمي الذكي (تقدير تقريبي).':(S.placed?'من اختبار تحديد المستوى (تقدير أولي، وليس مستويات اجتزتها).':'');
var sk='';var cols={g:'#3b82f6',v:'#22c55e',r:'#f59e0b',l:'#a855f7',w:'#ec4899',p:'#14b8a6'},nm={g:'القواعد',v:'المفردات',r:'القراءة',l:'الاستماع',w:'الكتابة',p:'النطق'};
['g','v','r','l','w','p'].forEach(function(k){var v=S.assess&&S.assess.skills[k];sk+=bar(nm[k],typeof v=='number'?(v+1)*20:0,cols[k],typeof v=='number'?['A1','A2','B1','B2','C1'][v]:'لم يُقيَّم')});
var inst=(deferred&&!matchMedia('(display-mode: standalone)').matches)?'<div class="card"><b>ثبّت التطبيق على هاتفك</b><p class="sm">يعمل بعد التثبيت كأي تطبيق، حتى بدون إنترنت.</p><button class="btn" data-act="install">تثبيت</button></div>':'';
return topbar('تعلّم الإنجليزية | Learn English')+'<h2>مستواك | My Proficiency</h2><div class="card"><div style="font-weight:700;margin-bottom:6px">المستوى العام: '+(info?info[0]+' ('+info[1]+')':'لم يُحدد بعد')+'</div>'+(src?'<small>'+src+'</small>':'<button class="btn" '+GO('place')+'>ابدأ اختبار تحديد المستوى</button>')+'<div class="row" style="margin-top:8px"><svg class="ring" width="96" height="96" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="#334155" stroke-width="9" fill="none"/><circle cx="50" cy="50" r="42" stroke="#3b82f6" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="'+Cc+'" stroke-dashoffset="'+off+'" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" fill="#fff" font-size="20" font-weight="700">'+pct+'%</text></svg><div style="flex:1">'+sk+'</div></div><small>الحلقة: مستويات اجتزتها باختبار نهاية المستوى ('+passed+' من 7 مستويات). الأرقام من نشاطك على هاتفك فقط.</small></div>'+inst+
'<h2>التحضير للاختبارات | Test Preparation</h2><div class="g2"><button class="tc t1" '+GO('exam','ielts')+'><b class="en">IELTS Academic</b><small>استماع، قراءة، كتابة، محادثة</small><span class="go">ابدأ التدريب</span></button><button class="tc t2" '+GO('exam','toefl')+'><b class="en">TOEFL iBT</b><small>صيغة 2026، أقسام التدريب</small><span class="go">ابدأ التدريب</span></button></div>'+
'<h2>تدريب تفاعلي | Interactive Practice</h2>'+tiles()+'<p class="sm" style="text-align:center">الإصدار '+VER+'</p>'};
function tiles(){var T=[['daily','⏰','اختبار يومي','Daily Quiz'],['speaking','🎤','معمل النطق','Speaking Lab'],['grammar','📘','القواعد','Grammar'],['vocab','🗂','المفردات','Vocabulary'],['writing','✍️','الكتابة','Writing'],['listening','🎧','الاستماع','Listening'],['reading','📖','القراءة','Reading']];return '<div class="g2">'+T.map(function(t){return '<button class="tile" '+GO(t[0])+'><span class="ic">'+t[1]+'</span><b>'+t[2]+'</b><small class="en">'+t[3]+'</small></button>'}).join('')+'</div>'}
A.install=function(){if(deferred){deferred.prompt();deferred=null}};
R.explore=function(){return topbar('التدريب | Practice')+'<h2>الأقسام</h2>'+tiles()+'<h2>الاختبارات</h2><div class="g2"><button class="tc t1" '+GO('exam','ielts')+'><b class="en">IELTS</b><span class="go">ابدأ</span></button><button class="tc t2" '+GO('exam','toefl')+'><b class="en">TOEFL iBT</b><span class="go">ابدأ</span></button></div>'};
function nq(q){return Array.isArray(q)?{q:q[0],options:q[1],correct:q[2],note:q[3]}:q}
function qsOf(x){return (x.qs||x.questions||[]).map(nq)}
function tabs(list,sel,act){return '<div class="tabs">'+list.map(function(t){return '<button class="'+(t==sel?'on':'')+'" data-act="'+act+'" data-v="'+h(t)+'">'+h(t)+'</button>'}).join('')+'</div>'}
function ttsBtn(t,label){return '<button class="btn sm alt" data-act="say" data-t="'+h(t)+'">🔊 '+(label||'استمع')+'</button>'}
A.say=function(t){say(t.dataset.t)};
A.tab=function(t){cur.a=Object.assign({},cur.a||{},{tab:t.dataset.v});render()};
A.lvl=function(t){cur.a=Object.assign({},cur.a||{},{lv:t.dataset.v});render()};
function lvTabs(sel){return tabs(LV7,sel,'lvl')}
function items(arr,s,fn){return '<div class="list">'+arr.map(function(x,i){return '<button '+GO(s,fn(x,i))+'><span>'+h(x.title||x.name)+(x.level?'<span class="pill">'+h(x.level)+'</span>':'')+'</span><span>‹</span></button>'}).join('')+'</div>'}
function exs(a){return (a||[]).map(function(e){return '<div class="ex"><div class="en">'+h(e.en)+' '+ttsBtn(e.en,'')+'</div><div>'+h(e.ar)+'</div></div>'}).join('')}
/* levels */
R.levels=function(){return topbar('المستويات | Levels A0-C2')+'<div class="note">مستويات A0 إلى C2 على الإطار الأوروبي المرجعي (CEFR) لوصف المستويات. التطبيق لا يمنح شهادة، والنتائج تقدير تقريبي.</div><div class="list" style="padding:0 12px">'+LV.map(function(l){return '<button '+GO('level',l[0])+'><span><b>'+l[0]+'</b> '+h(l[1])+' <span class="en sm">'+h(l[2])+'</span></span><span class="'+(S.passed[l[0]]?'ok':'')+'">'+(S.passed[l[0]]?'✓ '+S.passed[l[0]]+'%':'‹')+'</span></button>'}).join('')+'</div>'};
R.level=function(id){var l=lvInfo(id),H=C.H[lvIndex(id)],o=topbar(id+' | '+h(l[1]),1)+'<div class="card"><h3>أهداف المستوى (Can-do)</h3><p>'+h(l[3])+'</p><p class="en sm">'+h(l[4])+'</p></div>';
if(H){o+='<h2>دروس القواعد</h2><div class="list" style="padding:0 12px">'+H.grammar.map(function(g,i){return '<button '+GO('lesson',[id,i])+'><span>'+h(g.title)+'</span><span>‹</span></button>'}).join('')+'</div><h2>مفردات المستوى</h2><div class="card">'+H.vocab.map(function(v){return '<div class="row" style="justify-content:space-between"><span class="en">'+h(v.en)+'</span><span>'+h(v.ar)+'</span>'+ttsBtn(v.en,'')+'</div>'}).join('')+'</div>'}
return o+'<h2>اختبار نهاية المستوى</h2><div class="card"><p class="sm">النجاح من 75 بالمئة فما فوق. '+(S.passed[id]?'اجتزته بنتيجة '+S.passed[id]+' بالمئة.':'')+'</p><div id="lt"><button class="btn" data-act="lt" data-l="'+id+'">ابدأ الاختبار</button></div></div>'};
A.lt=function(t){var id=t.dataset.l,qs=id=='C2'?C2Q.map(nq):C.H[lvIndex(id)].test.map(nq);document.getElementById('lt').innerHTML=quiz(shuffle(qs),{onDone:function(p,s,n,el){var ok=p>=75;if(ok){S.passed[id]=Math.max(p,S.passed[id]||0);save()}el.innerHTML='<p>'+(ok?'اجتزت المستوى '+id+'.':'لم تصل إلى 75 بالمئة بعد. راجع الدروس وأعد المحاولة.')+'</p>'}})};
R.lesson=function(a){var H=C.H[lvIndex(a[0])],g=H.grammar[a[1]];return topbar(h(g.title),1)+'<div class="card"><ul class="pts">'+g.points.map(function(p){return '<li>'+h(p)+'</li>'}).join('')+'</ul>'+exs(g.examples)+'</div>'};
/* placement */
R.place=function(){return topbar('اختبار تحديد المستوى',1)+'<div class="note">تقدير أولي من '+Object.keys(C.pd).reduce(function(n,k){return n+C.pd[k].length},0)+' سؤالًا. ليس اختبارًا رسميًا. للتقدير الأدق استخدم «تقييمي».</div><div id="pb"></div>'};
R.after_place=function(){var qs=[];LV7.forEach(function(l){(C.pd[l]||[]).forEach(function(q){var x=nq(q);x.lv=l;qs.push(x)})});startQuiz('pb',qs,{onDone:function(p,s,n,el){var z=QZ,placed='A0';var stop=false;LV7.forEach(function(l){var r=z.per&&z.per[l];if(stop||!r)return;if(r[0]/r[1]>=.6)placed=l;else stop=true});if(lvIndex(placed)<0)placed='A0';S.placed=placed;save();el.innerHTML='<p>مستواك الأولي التقديري: <b>'+placed+'</b></p><button class="btn" data-nav="home">الرئيسية</button>'}})};
/* grammar */
R.grammar=function(){var gs={};C.pt.forEach(function(t){(gs[t.group]=gs[t.group]||[]).push(t)});return topbar('القواعد | Grammar',1)+Object.keys(gs).map(function(g){return '<h2>'+h(g)+'</h2><div class="list" style="padding:0 12px">'+gs[g].map(function(t){return '<button '+GO('gtopic',t.id)+'><span>'+h(t.title)+'<span class="pill">'+h(t.level)+'</span></span><span>‹</span></button>'}).join('')+'</div>'}).join('')};
R.gtopic=function(id){var t=C.pt.filter(function(x){return x.id==id})[0];return topbar(h(t.title),1)+'<div class="card"><ul class="pts">'+t.points.map(function(p){return '<li>'+h(p)+'</li>'}).join('')+'</ul>'+exs(t.examples)+'</div><h2>أخطاء شائعة</h2>'+t.mistakes.map(function(m){return '<div class="mi"><span class="bad en">'+h(m.wrong)+'</span><br><span class="ok en">'+h(m.right)+'</span><br><small>'+h(m.note)+'</small></div>'}).join('')+'<h2>اختبر نفسك</h2><div id="gq"></div>'};
R.after_gtopic=function(id){var t=C.pt.filter(function(x){return x.id==id})[0];startQuiz('gq',t.quiz.map(nq),{})};
/* vocabulary */
R.vocab=function(){return topbar('المفردات | Vocabulary',1)+'<div class="list" style="padding:0 12px;margin-top:10px">'+C.je.map(function(t){var k=t.words.filter(function(w){return S.known[w.en]}).length;return '<button '+GO('vtopic',t.id)+'><span>'+h(t.icon)+' '+h(t.title)+'</span><span class="sm">'+k+' / '+t.words.length+'</span></button>'}).join('')+'</div>'};
R.vtopic=function(id){var t=C.je.filter(function(x){return x.id==id})[0];return topbar(h(t.icon+' '+t.title),1)+'<div class="card">'+t.words.map(function(w,i){return '<div style="padding:6px 0;border-bottom:1px solid #334155"><div class="row" style="justify-content:space-between"><b class="en">'+h(w.en)+'</b><span>'+h(w.ar)+'</span></div><div class="en sm">'+h(w.ex)+'</div>'+ttsBtn(w.en,'نطق')+'<button class="btn sm alt" data-act="known" data-w="'+h(w.en)+'">'+(S.known[w.en]?'✓ أعرفها':'أعرفها؟')+'</button></div>'}).join('')+'</div><h2>اختبار المفردات</h2><div id="vq"></div>'};
A.known=function(t){var w=t.dataset.w;if(S.known[w])delete S.known[w];else S.known[w]=1;markDay();save();t.textContent=S.known[w]?'✓ أعرفها':'أعرفها؟'};
R.after_vtopic=function(id){var t=C.je.filter(function(x){return x.id==id})[0],ws=shuffle(t.words).slice(0,8);var qs=ws.map(function(w){var o=shuffle(t.words.filter(function(x){return x.en!=w.en})).slice(0,3).map(function(x){return x.ar});o.push(w.ar);o=shuffle(o);return{q:'What is the meaning of "'+w.en+'"?',options:o,correct:o.indexOf(w.ar)}});startQuiz('vq',qs,{})};
/* reading */
var RD=(function(){var m={},a=[];(C.Ft||[]).concat(C.rf||[]).forEach(function(p){if(!m[p.id]){m[p.id]=1;a.push(p)}});return a})();
function passage(p){return '<div class="card"><p class="en" style="font-size:1.05rem">'+h(p.text)+'</p>'+(p.glossary?'<small>'+p.glossary.map(function(g){return '<span class="en">'+h(g[0])+'</span>: '+h(g[1])}).join(' | ')+'</small>':'')+'</div>'}
R.reading=function(a){a=a||{};var lv=a.lv||'A0';var L=RD.filter(function(p){return p.level==lv});return topbar('القراءة | Reading',1)+lvTabs(lv)+(L.length?'<div class="list" style="padding:0 12px">'+L.map(function(p){return '<button '+GO('rpass',p.id)+'><span class="en">'+h(p.title)+'</span><span>‹</span></button>'}).join('')+'</div>':'<div class="note">لا توجد نصوص لهذا المستوى.</div>')};
R.rpass=function(id){var p=RD.filter(function(x){return x.id==id})[0];return topbar(h(p.title),1)+passage(p)+'<div id="rq"></div>'};
R.after_rpass=function(id){var p=RD.filter(function(x){return x.id==id})[0];startQuiz('rq',qsOf(p),{})};
/* listening */
R.listening=function(a){a=a||{};var lv=a.lv||'A0',U=C.un[lv]||[],D=C.En.filter(function(d){return d.level==lv});return topbar('الاستماع | Listening',1)+lvTabs(lv)+'<h2>مقاطع</h2><div class="list" style="padding:0 12px">'+(U.length?U.map(function(u,i){return '<button '+GO('lpass',['u',lv,i])+'><span class="en">'+h(u.title)+'</span><span>‹</span></button>'}).join(''):'<div class="note">لا توجد مقاطع.</div>')+'</div><h2>حوارات</h2><div class="list" style="padding:0 12px">'+(D.length?D.map(function(d){return '<button '+GO('lpass',['d',d.id])+'><span class="en">'+h(d.title)+'</span><span>‹</span></button>'}).join(''):'<div class="note">لا توجد حوارات.</div>')+'</div>'};
function lItem(a){return a[0]=='u'?C.un[a[1]][a[2]]:C.En.filter(function(d){return d.id==a[1]})[0]}
function scriptText(it){return it.lines?it.lines.map(function(l){return l[0]+': '+l[1]}).join('\n'):it.text}
R.lpass=function(a){var it=lItem(a);return topbar(h(it.title),1)+'<div class="card"><button class="btn" data-act="playL">▶ استمع</button><button class="btn alt" data-act="showS">إظهار النص</button><div id="scr" class="en" style="display:none;white-space:pre-wrap">'+h(scriptText(it))+'</div></div><div id="lq"></div>'};
R.after_lpass=function(a){startQuiz('lq',qsOf(lItem(a)),{})};
A.playL=function(){var it=lItem(cur.a);if(!window.speechSynthesis){toast('جهازك لا يدعم النطق الصوتي.');return}speechSynthesis.cancel();var parts=it.lines?it.lines.map(function(l){return l[1]}):[it.text];parts.forEach(function(p,i){var u=new SpeechSynthesisUtterance(p);u.lang='en-US';u.rate=.85;if(it.lines)u.pitch=i%2?1.25:.9;speechSynthesis.speak(u)})};
A.showS=function(){var e=document.getElementById('scr');e.style.display=e.style.display=='none'?'block':'none'};
/* writing */
function wPrompts(lv){return C.Ze[lv]||[]}
function wItem(p,key){return '<div class="card"><p class="en"><b>'+h(p.prompt)+'</b></p><p>'+h(p.promptAr)+'</p><textarea id="wt" placeholder="Write here..." maxlength="4000"></textarea><div class="sm" id="wc">0 كلمة (الحد الأدنى '+(p.minWords||0)+')</div><button class="btn" data-act="wchk">تحقق من النص</button><button class="btn alt" data-act="wmod">النموذج</button><div id="wres"></div></div><div class="card"><b>قائمة المراجعة</b>'+(p.checklist||[]).map(function(c,i){return '<label class="ck"><input type="checkbox" data-ck="'+h(key+i)+'" '+(S.ck[key+i]?'checked':'')+'> '+h(c)+'</label>'}).join('')+'</div>'}
R.writing=function(a){a=a||{};var lv=a.lv||'A0';return topbar('الكتابة | Writing',1)+lvTabs(lv)+'<div class="list" style="padding:0 12px">'+wPrompts(lv).map(function(p,i){return '<button '+GO('wprompt',[lv,i])+'><span class="en sm">'+h(p.prompt.slice(0,70))+'...</span><span>‹</span></button>'}).join('')+'</div>'};
function curW(){var a=cur.a;return a[0]=='exam'?C.Cr[a[1]=='ielts'?0:1].writing[a[2]]:C.Ze[a[0]][a[1]]}
R.wprompt=function(a){return topbar('الكتابة | Writing',1)+wItem(wPrompts(a[0])[a[1]],'w'+a[0]+a[1])};
document.addEventListener('input',function(e){if(e.target.id=='wt'){var n=norm(e.target.value).length;document.getElementById('wc').textContent=n+' كلمة (الحد الأدنى '+(curW().minWords||0)+')'}});
document.addEventListener('change',function(e){var k=e.target.dataset&&e.target.dataset.ck;if(k&&/^[\w-]{1,30}$/.test(k)){S.ck[k]=e.target.checked;save()}});
A.wmod=function(){var p=curW();document.getElementById('wres').innerHTML='<div class="ex en">'+h(p.model)+'</div>'};
A.wchk=function(){var txt=document.getElementById('wt').value.slice(0,4000),out=document.getElementById('wres'),p=curW(),n=norm(txt).length;markDay();
var loc=[];if(n<(p.minWords||0))loc.push('النص أقصر من الحد الأدنى ('+n+' من '+p.minWords+' كلمة).');if(/\s{2,}/.test(txt))loc.push('توجد مسافات مكررة.');if(txt&&!/[.!?]\s*$/.test(txt.trim()))loc.push('انتهِ بنقطة.');if(/(^|[.!?]\s+)[a-z]/.test(txt))loc.push('ابدأ كل جملة بحرف كبير.');if(/\bi\b/.test(txt))loc.push('الضمير I يُكتب دائمًا بحرف كبير.');
function lo(extra){out.innerHTML='<div class="mi" style="background:#0f2a1f">'+(extra||'')+(loc.length?loc.map(function(x){return '<div>• '+h(x)+'</div>'}).join(''):'لا ملاحظات من الفحص المحلي.')+'</div>'}
if(!txt.trim()){out.textContent='اكتب نصًا أولًا.';return}
out.textContent='جارٍ الفحص...';
if(!navigator.onLine){lo('<small>لا يوجد إنترنت، هذا فحص محلي بسيط فقط.</small>');return}
var ctl=new AbortController();setTimeout(function(){ctl.abort()},8000);
fetch('https://api.languagetool.org/v2/check',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'language=en-US&text='+encodeURIComponent(txt),signal:ctl.signal}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var m=(j&&j.matches||[]).slice(0,15);var o='<div class="mi" style="background:#0f2a1f"><small>الفحص عبر خدمة LanguageTool المجانية، ويُرسل النص إليها. هو أداة مساعدة وليس تصحيحًا معتمدًا.</small>';if(!m.length)o+='<div>لم تجد الأداة أخطاء.</div>';m.forEach(function(x){var ctx=String(x.context&&x.context.text||''),off=x.context&&x.context.offset||0,len=x.context&&x.context.length||0;o+='<div class="ex en" style="margin:8px 0">'+h(ctx.slice(0,off))+'<span class="bad">'+h(ctx.slice(off,off+len))+'</span>'+h(ctx.slice(off+len))+'<br><small>'+h(String(x.message||''))+(x.replacements&&x.replacements.length?' → '+h(String(x.replacements[0].value)):'')+'</small></div>'});if(loc.length)o+=loc.map(function(x){return '<div>• '+h(x)+'</div>'}).join('');out.innerHTML=o+'</div>'}).catch(function(){lo('<small>تعذّر الوصول إلى خدمة الفحص، هذا فحص محلي بسيط.</small>')})};
/* speaking */
R.speaking=function(a){a=a||{};var lv=a.lv||'A1';var L=((C.it[lv]||[]).map(function(x){return x.en}).concat(SENT[lv]||[])).filter(function(v,i,r){return r.indexOf(v)==i});var tips=C.Ol.map(function(t){return '<div class="card"><b>'+h(t.title)+'</b><p class="sm">'+h(t.why)+'</p><ul class="pts">'+t.tips.map(function(x){return '<li>'+h(x)+'</li>'}).join('')+'</ul><div class="en">'+t.pairs.map(function(p){return '<span class="pill">'+h(p.a)+' / '+h(p.b)+'</span>'}).join('')+'</div></div>'}).join('');
return topbar('معمل النطق | Speaking Lab',1)+'<div class="note">يقارن الكلمات التي سمعها المتصفح بالجملة المطلوبة: الأخضر كلمة مطابقة والأحمر غير مطابقة. يقيس وضوح الكلام فقط وليس لهجتك أو نبرتك، ولا يغني عن مدرّس. يحتاج Chrome وإنترنت.</div>'+lvTabs(lv)+L.map(function(s,i){return '<div class="card"><div class="en" style="font-size:1.1rem">'+h(s)+'</div>'+ttsBtn(s)+'<button class="btn sm" data-act="rec" data-i="'+i+'">🎤 سجّل</button><div id="pf'+i+'" style="margin-top:6px"></div></div>'}).join('')+'<h2>نصائح النطق</h2>'+tips};
A.rec=function(t){var lv=(cur.a||{}).lv||'A1';var L=((C.it[lv]||[]).map(function(x){return x.en}).concat(SENT[lv]||[])).filter(function(v,i,r){return r.indexOf(v)==i}),s=L[+t.dataset.i],o=document.getElementById('pf'+t.dataset.i);o.textContent='يجري الاستماع... تحدّث الآن.';
listen(s,function(r){var words=s.replace(/[^A-Za-z' ]/g,' ').split(/\s+/).filter(Boolean);var html=words.map(function(w,i){return '<span class="'+(r.a[i]?'ok':'bad')+'">'+h(w)+'</span>'}).join(' ');S.pron.push(r.pct);S.pron=S.pron.slice(-60);markDay();save();o.innerHTML='<div class="en" style="font-size:1.1rem">'+html+'</div><div>مطابقة '+r.pct+' بالمئة</div><small class="en">'+h(r.txt)+'</small>'},function(e){o.innerHTML=perr(e)})};
/* daily */
R.daily=function(){return topbar('الاختبار اليومي | Daily Quiz',1)+'<div class="note">10 أسئلة مناسبة لمستواك ('+(myLevel()||'A1')+').'+(S.daily[today()]!=null?' نتيجتك اليوم: '+S.daily[today()]+' بالمئة.':'')+'</div><div id="dq"></div>'};
R.after_daily=function(){var l=lvIndex(myLevel()||'A1'),pool=[];[l,l-1,l+1].forEach(function(i){if(i>=0&&i<6)(C.pd[LV7[i]]||[]).forEach(function(q){pool.push(nq(q))});if(i>=0&&i<6)(C.H[i].test||[]).forEach(function(q){pool.push(nq(q))})});startQuiz('dq',shuffle(pool).slice(0,10),{onDone:function(p,s,n,el){S.daily[today()]=p;var ks=Object.keys(S.daily);if(ks.length>90)delete S.daily[ks[0]];save();el.innerHTML='<p>تم حفظ نتيجة اليوم.</p>'}})};
/* exams */
function scoreNote(id,p){var low='تحتاج إلى مزيد من التدريب، ابدأ بخطة الأسبوع الأول.';if(id=='ielts')return p>=90?'مستوى قوي، قريب من Band 7.5 أو أعلى.':p>=75?'تقدير تقريبي Band 6.5 إلى 7.':p>=55?'تقدير تقريبي Band 5.5 إلى 6.':low;return p>=90?'مستوى قوي، قريب من 5 أو أعلى على مقياس TOEFL الجديد (من 1 إلى 6).':p>=75?'تقدير تقريبي من 4 إلى 4.5 على مقياس TOEFL الجديد.':p>=55?'تقدير تقريبي من 3 إلى 3.5 على مقياس TOEFL الجديد.':low}
var ET=['نظرة عامة','قراءة','استماع','كتابة','محادثة','اختبار تجريبي','روابط'];
R.exam=function(a){var id=typeof a=='string'?a:a.id,tab=(a&&a.tab)||ET[0],E=C.Cr[id=='ielts'?0:1],o=topbar(h(E.name),1)+tabs(ET,tab,'tab');
if(tab==ET[0]){o+='<div class="note">'+h(E.tagline)+' الدرجات هنا تقدير تقريبي من تدريبات قصيرة وليست درجة رسمية.</div>'+E.format.map(function(f){return '<div class="card"><b class="en">'+h(f.section)+'</b> <span class="pill">'+h(f.time)+'</span><p>'+h(f.what)+'</p></div>'}).join('')+'<h2>خطة 4 أسابيع</h2><div class="card">'+E.plan.map(function(p){return '<p>'+h(p)+'</p>'}).join('')+'</div><h2>نصائح</h2>'+E.tips.map(function(t){return '<div class="card"><b class="en">'+h(t.section)+'</b><ul class="pts">'+t.points.map(function(p){return '<li>'+h(p)+'</li>'}).join('')+'</ul></div>'}).join('')}
else if(tab==ET[1]){o+='<div class="list" style="padding:0 12px">'+E.reading.map(function(p,i){return '<button '+GO('epass',[id,'reading',i])+'><span class="en">'+h(p.title)+'</span><span>‹</span></button>'}).join('')+'</div>'}
else if(tab==ET[2]){o+='<div class="list" style="padding:0 12px">'+E.listening.map(function(p,i){return '<button '+GO('epass',[id,'listening',i])+'><span class="en">'+h(p.title)+'</span><span>‹</span></button>'}).join('')+'</div>'}
else if(tab==ET[3]){o+='<div class="list" style="padding:0 12px">'+E.writing.map(function(p,i){return '<button '+GO('ewrite',[id,i])+'><span class="en sm">'+h(p.prompt.slice(0,70))+'...</span><span>‹</span></button>'}).join('')+'</div>'}
else if(tab==ET[4]){o+=E.speaking.map(function(p){return '<div class="card"><span class="pill">'+h(p.part)+'</span><p class="en"><b>'+h(p.prompt)+'</b></p><p>'+h(p.promptAr)+'</p><details><summary>نموذج إجابة ونصائح</summary><p class="en">'+h(p.model)+'</p><ul class="pts">'+(p.tips||[]).map(function(x){return '<li>'+h(x)+'</li>'}).join('')+'</ul></details></div>'}).join('')}
else if(tab==ET[5]){o+='<div class="note">'+E.mock.length+' سؤالًا في القراءة والكتابة. النتيجة تقدير تقريبي.</div><div id="mq"></div>'}
else{o+='<div class="note">روابط رسمية خارجية مجانية، تفتح في المتصفح وتحتاج إنترنت.</div>'+E.links.map(function(l){return '<a class="lnk" href="'+h(l.url)+'" target="_blank" rel="noopener noreferrer"><b>'+h(l.title)+'</b> <span class="pill">'+h(l.source)+'</span><br><small>'+h(l.desc)+'</small></a>'}).join('')}
return o};
R.after_exam=function(a){var id=typeof a=='string'?a:a.id;if(a&&a.tab==ET[5]){var E=C.Cr[id=='ielts'?0:1];startQuiz('mq',E.mock.map(nq),{onDone:function(p,s,n,el){el.innerHTML='<p>'+h(scoreNote(id,p))+'</p>'}})}};
R.epass=function(a){var E=C.Cr[a[0]=='ielts'?0:1],p=E[a[1]][a[2]];return topbar(h(p.title),1)+(a[1]=='listening'?'<div class="card"><button class="btn" data-act="playE">▶ استمع</button><button class="btn alt" data-act="showS">إظهار النص</button><div id="scr" class="en" style="display:none">'+h(p.text)+'</div></div>':passage(p))+'<div id="eq"></div>'};
R.after_epass=function(a){var E=C.Cr[a[0]=='ielts'?0:1];startQuiz('eq',qsOf(E[a[1]][a[2]]),{})};
A.playE=function(){var a=cur.a,E=C.Cr[a[0]=='ielts'?0:1];say(E[a[1]][a[2]].text,.85)};
R.ewrite=function(a){var E=C.Cr[a[0]=='ielts'?0:1];return topbar(h(E.name+' | الكتابة'),1)+wItem(E.writing[a[1]],'e'+a[0]+a[1])};
/* assessment */
var SK=['g','v','r','l','w','p'],ASN={g:'القواعد',v:'المفردات',r:'القراءة',l:'الاستماع',w:'الكتابة',p:'النطق'},LAB=['A1','A2','B1','B2','C1'],PS=['Good morning.','I live in a small house.','She has been studying English for two years.','Despite the weather, we decided to continue.','The committee deliberately upheld its ruling.'];
var AS=null;
R.assess=function(){var r=S.assess,o=topbar('تقييمي الذكي | Smart Assessment');
o+='<div class="note">اختبار متكيّف قصير (نحو 24 سؤالًا): الصعوبة ترتفع مع الإجابة الصحيحة وتنخفض مع الخاطئة. النتيجة تقدير تقريبي وليست شهادة CEFR رسمية، والنطق يقيس تطابق الكلمات فقط.</div><div id="asbox">';
if(r){var ov=overall(r),weak=SK.filter(function(k){return typeof r.skills[k]=='number'}).sort(function(a,b){return r.skills[a]-r.skills[b]});
o+='<div class="card"><h3>مستواك التقديري: '+(ov==null?'-':LAB[ov])+'</h3><small>آخر تقييم: '+h(r.date)+'</small>'+SK.map(function(k){var v=r.skills[k];return bar(ASN[k],typeof v=='number'?(v+1)*20:0,weak.length&&k==weak[0]?'#ef4444':'#22c55e',typeof v=='number'?LAB[v]:'لم يُقيَّم')}).join('')+'</div><div class="card"><h3>مسارك الدراسي (الأضعف أولًا)</h3>'+weak.slice(0,4).map(function(k,n){var tgt=LAB[Math.min(4,r.skills[k]+1)];var dst={g:'grammar',v:'vocab',r:'reading',l:'listening',w:'writing',p:'speaking'}[k];return '<div class="row" style="justify-content:space-between;padding:4px 0"><span>'+(n+1)+'. '+ASN[k]+': هدفك '+tgt+'</span><button class="btn sm" '+GO(dst,{lv:LV7[Math.min(6,lvIndex(tgt))]})+'>ابدأ</button></div>'}).join('')+'</div><button class="btn alt" data-act="asstart">أعد التقييم</button>'}
else o+='<div class="card"><button class="btn" data-act="asstart">ابدأ التقييم</button></div>';
return o+'</div>'};
A.asstart=function(){AS={st:{},si:0,N:4};SK.forEach(function(k){AS.st[k]={idx:2,n:0,used:[],hist:[],na:false}});asAsk()};
function asBox(){return document.getElementById('asbox')}
function asAsk(){var B=asBox();while(AS.si<SK.length&&AS.st[SK[AS.si]].n>=AS.N)AS.si++;if(AS.si>=SK.length){asFinish();return}
var k=SK[AS.si],T=AS.st[k],tot=SK.length*AS.N,dn=AS.si*AS.N+T.n,head='<div class="bg"><div style="width:'+Math.round(100*dn/tot)+'%;background:#3b82f6"></div></div><p class="sm">'+ASN[k]+' ('+(dn+1)+' من '+tot+')</p>';
if(k=='p'){if(!SR){T.na=true;T.n=AS.N;AS.si++;asAsk();return}var s=PS[Math.min(4,T.idx)];AS.ps=s;B.innerHTML='<div class="card">'+head+'<p>اقرأ الجملة بصوت واضح:</p><p class="en" style="font-size:1.1rem"><b>'+h(s)+'</b></p>'+ttsBtn(s)+'<button class="btn" data-act="asrec">🎤 سجّل</button><button class="btn alt" data-act="asskip">تخطَّ النطق</button><div id="asfb"></div></div>';return}
var pool=AQ[k].filter(function(q){return q[0]==T.idx&&T.used.indexOf(q)<0});if(!pool.length)pool=AQ[k].filter(function(q){return T.used.indexOf(q)<0&&Math.abs(q[0]-T.idx)<=1});if(!pool.length){T.n=AS.N;asAsk();return}
var q=pool[0];T.used.push(q);AS.q=q;
B.innerHTML='<div class="card">'+head+(k=='l'?'<button class="btn" data-act="asplay">▶ استمع</button>':'')+'<p class="en"><b>'+h(q[1])+'</b></p>'+q[2].map(function(o,i){return '<button class="opt" data-act="asa" data-k="'+i+'">'+h(o)+'</button>'}).join('')+'<button class="btn alt" data-act="asa" data-k="-1">لا أعرف</button><div id="asfb"></div></div>';
if(k=='l')setTimeout(A.asplay,300)}
A.asplay=function(){if(!AS||!AS.q||SK[AS.si]!='l')return;say(AS.q[4].replace('say:',''),.85)};
function asRecord(k,T,lvl,ok){T.n++;T.hist.push([lvl,ok?1:0]);if(ok)T.idx=Math.min(4,T.idx+1);else T.idx=Math.max(0,T.idx-1)}
A.asa=function(t){var q=AS.q,k=SK[AS.si],T=AS.st[k],i=+t.dataset.k,ok=i==q[3],bs=document.querySelectorAll('#asbox .opt');document.querySelectorAll('#asbox [data-act=asa]').forEach(function(b){b.disabled=true});if(T.lock)return;T.lock=1;bs.forEach(function(b){b.disabled=true});bs[q[3]].classList.add('good');if(i>=0&&!ok)bs[i].classList.add('bad');asRecord(k,T,q[0],ok);logQ(k+'|'+q[1],ok);document.getElementById('asfb').innerHTML='<p>'+(ok?'صحيح!':'خطأ.')+(k=='l'?'':' '+h(q[4]))+'</p><button class="btn" data-act="asn">التالي</button>'};
A.asn=function(){AS.st[SK[AS.si]].lock=0;asAsk()};
A.asskip=function(){var T=AS.st.p;T.na=true;T.n=AS.N;AS.si++;asAsk()};
A.asrec=function(){var T=AS.st.p,fb=document.getElementById('asfb');fb.textContent='يجري الاستماع...';listen(AS.ps,function(r){var ok=r.pct>=75;asRecord('p',T,T.idx,ok);S.pron.push(r.pct);fb.innerHTML='<p>مطابقة '+r.pct+' بالمئة</p><button class="btn" data-act="asn">التالي</button>'},function(e){T.na=true;T.n=AS.N;fb.innerHTML='<p>'+perr(e)+' سيُتخطّى النطق.</p><button class="btn" data-act="asn">التالي</button>'})};
function asFinish(){var res={date:today(),skills:{}};SK.forEach(function(k){var T=AS.st[k];if(T.na){res.skills[k]=null;return}var hit=T.hist.filter(function(x){return x[1]}).map(function(x){return x[0]}),top=hit.length?Math.max.apply(null,hit):-1;res.skills[k]=top<0?0:Math.max(0,Math.min(4,Math.round((top+T.idx)/2)))});S.assess=res;var ov=overall(res);S.hist.push({d:res.date,ov:ov});S.hist=S.hist.slice(-60);S.pron=S.pron.slice(-60);markDay();save();AS=null;render()}
/* stats */
var QC=['كل سؤال له إجابة صحيحة واحدة فقط','المموّهات (الخيارات الخاطئة) معقولة وليست مضحكة','لا تلميح لغوي يكشف الإجابة','الصعوبة تناسب مستوى CEFR المذكور','عدد كافٍ من الأسئلة لكل مستوى','الشرح بالعربية الفصحى واضح ومختصر','جميع الأمثلة الإنجليزية سليمة نحويًا','مراجعة المحتوى من معلم لغة إنجليزية','مراجعة أي سؤال تقل نسبة نجاحه عن 30 بالمئة أو تزيد على 95 بالمئة','تجربة الاختبار على 10 متعلمين قبل الاعتماد']
R.stats=function(){var ks=Object.keys(S.q),tot=0,cor=0;ks.forEach(function(k){tot+=S.q[k][1];cor+=S.q[k][0]});var rate=tot?Math.round(100*cor/tot):null;
var hv=S.hist.filter(function(x){return obj(x)&&typeof x.ov=='number'});var ch=hv.length>1?(function(){var d=hv[hv.length-1].ov-hv[0].ov;return (d>0?'+':'')+d})():'-';
var cov=S.assess?SK.filter(function(k){return typeof S.assess.skills[k]=='number'}).length+' من 6':'0 من 6';
var pv=S.pron.filter(function(x){return typeof x=='number'&&isFinite(x)});var pr=pv.length?Math.round(pv.reduce(function(a,b){return a+b},0)/pv.length)+'%':'-';
var flag=ks.filter(function(k){var r=S.q[k];if(r[1]<3)return false;var p=r[0]/r[1];return p<.3||p>.95});
function kp(v,l,n){return '<div class="kp"><div class="kv">'+v+'</div><div class="sm">'+l+'</div>'+(n?'<div class="sm" style="opacity:.6">'+n+'</div>':'')+'</div>'}
return topbar('إحصائياتي | Stats')+'<div class="note">كل الأرقام من نشاطك على هذا الهاتف فقط، ولا تُرسل إلى أي خادم.</div><div class="g2">'+kp(rate==null?'-':rate+'%','نسبة الإجابات الصحيحة ('+tot+' إجابة)')+kp(ch,'تغيّر المستوى (عدد المستويات)',hv.length>1?'':'يظهر بعد تقييمين')+kp(streak(),'أيام تدريب متتالية')+kp(cov.replace(' من 6',''),'مهارات مُقيَّمة من 6')+kp(pr,'مطابقة النطق (كلمات)',pv.length?'':'لا تسجيلات بعد')+kp(S.days.length,'أيام التدريب الكلية')+'</div><h2>تحليل الأسئلة</h2><div class="card">'+(flag.length?'<p>أسئلة تحتاج مراجعة (أقل من 30 أو أكثر من 95 بالمئة بعد 3 محاولات):</p>'+flag.slice(0,10).map(function(k){return '<div class="en sm">• '+h(k)+' ('+S.q[k][0]+'/'+S.q[k][1]+')</div>'}).join(''):'<p class="sm">لا أسئلة مُعلَّمة بعد. تظهر هنا عند تكرار الإجابة 3 مرات فأكثر.</p>')+'</div><h2>قائمة جودة المحتوى</h2><div class="card">'+QC.map(function(c,i){return '<label class="ck"><input type="checkbox" data-ck="qc'+i+'" '+(S.ck['qc'+i]?'checked':'')+'> '+h(c)+'</label>'}).join('')+'</div><div class="note">حدود التطبيق: تقدير تقريبي وليس CEFR رسميًا. النطق يقيس تطابق الكلمات لا اللهجة. لا حسابات ولا خادم ولا شريك مباشر ولا منتديات ولا مدرّس. المحتوى لم يراجعه خبير.</div><p class="sm" style="text-align:center">الإصدار '+VER+'</p>'};
render();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
