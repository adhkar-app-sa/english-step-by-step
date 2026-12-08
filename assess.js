(function(){
'use strict';
var LAB=['A1','A2','B1','B2','C1'],AR={g:'القواعد',v:'المفردات',r:'القراءة',l:'الاستماع',w:'الكتابة',p:'النطق'},EN={g:'Grammar',v:'Vocabulary',r:'Reading',l:'Listening',w:'Writing',p:'Pronunciation'};
// [level index, question, options, answer index, note(AR)]
var Q={
g:[[0,'She ___ a student.',['am','is','are','be'],1,'مع she نستخدم is.'],[0,'I ___ coffee every day.',['drinks','drink','drinking','drank'],1,'مع I نستخدم الفعل بدون s.'],
[1,'Yesterday we ___ to the park.',['go','goes','went','gone'],2,'الماضي من go هو went.'],[1,'There isn\'t ___ milk left.',['some','any','a','many'],1,'في النفي نستخدم any.'],
[2,'If it rains, we ___ at home.',['stay','will stay','stayed','would stay'],1,'شرط من النوع الأول: will.'],[2,'I have lived here ___ 2019.',['for','since','during','from'],1,'since مع نقطة بداية محددة.'],
[3,'If I ___ more time, I would travel more.',['have','had','will have','would have'],1,'شرط من النوع الثاني: had.'],[3,'The report ___ by the team last week.',['was finished','finished','has finish','is finishing'],0,'مبني للمجهول في الماضي.'],
[4,'Had I known, I ___ differently.',['will act','would have acted','would act','had acted'],1,'شرط معكوس من النوع الثالث.'],[4,'He insisted that she ___ present.',['is','was','be','being'],2,'بعد insist that يأتي الفعل بصيغة المصدر (subjunctive).']],
v:[[0,'What is the opposite of "big"?',['small','tall','long','fast'],0,'opposite of big = small.'],[0,'"Apple" is a kind of:',['animal','fruit','color','city'],1,'apple = تفاحة (فاكهة).'],
[1,'"Expensive" means:',['cheap','costs a lot','very old','free'],1,'expensive = غالٍ.'],[1,'A person who cooks in a restaurant is a:',['driver','chef','pilot','nurse'],1,'chef = طاهٍ.'],
[2,'"Reluctant" means:',['eager','unwilling','tired','lucky'],1,'reluctant = متردد وغير راغب.'],[2,'Choose the synonym of "improve":',['get better','break','forget','hide'],0,'improve = يتحسن.'],
[3,'"Inevitable" means:',['impossible','unavoidable','unlikely','harmful'],1,'inevitable = لا مفر منه.'],[3,'"To postpone" means to:',['cancel','delay','finish','repeat'],1,'postpone = يؤجل.'],
[4,'"Ephemeral" means:',['lasting forever','short-lived','very large','dangerous'],1,'ephemeral = زائل قصير الأمد.'],[4,'"Meticulous" means:',['careless','very careful','angry','quick'],1,'meticulous = دقيق جدًا.']],
r:[[0,'"Sara has a cat. The cat is black." What color is the cat?',['white','black','brown','grey'],1,'النص يقول black.'],[0,'"Tom gets up at 7 and goes to school." When does Tom get up?',['6','7','8','9'],1,'at 7.'],
[1,'"The shop opens at 9 and closes at 6 on weekdays, but it is closed on Sunday." When is it closed?',['Monday','Friday','Sunday','Saturday'],2,'closed on Sunday.'],[1,'"Ali missed the bus, so he walked to work." How did Ali get to work?',['by bus','by car','on foot','by train'],2,'walked = مشيًا.'],
[2,'"Although the film was long, most people enjoyed it." What does the sentence say?',['The film was short.','People liked it despite its length.','People left early.','It was boring.'],1,'Although = رغم أن.'],[2,'"Prices rose sharply last year, which worried many families." What worried families?',['lower prices','higher prices','new schools','less work'],1,'rose = ارتفعت.'],
[3,'"Far from being a setback, the delay gave the team time to refine its design." The delay was:',['a disaster','beneficial','unnoticed','avoidable'],1,'far from a setback = ليس عائقًا بل مفيد.'],[3,'"Critics argue the policy is well-meaning yet ineffective." Critics think the policy:',['works well','has good aims but fails','is harmful on purpose','is unknown'],1,'well-meaning yet ineffective.'],
[4,'"Her candour, while refreshing to some, struck others as tactless." Candour means:',['secrecy','honesty','shyness','humour'],1,'candour = صراحة.'],[4,'"The findings, though provisional, warrant further study." The findings are:',['final','not final','false','ignored'],1,'provisional = مؤقت غير نهائي.']],
l:[[0,'Listen and choose what you hear.',['Good morning','Good night','Good bye','Good luck'],0,'say:Good morning'],[0,'Listen: what number do you hear?',['13','30','15','50'],0,'say:thirteen'],
[1,'Listen: where is the man going?',['to the bank','to the beach','to the bakery','to the bus'],0,'say:I am going to the bank this afternoon.'],[1,'Listen: what time is the meeting?',['3:15','3:50','2:15','4:15'],0,'say:The meeting is at three fifteen.'],
[2,'Listen: why was she late?',['traffic','rain','illness','sleep'],0,'say:I am sorry I am late, there was terrible traffic on the highway.'],[2,'Listen: what will they do on Saturday?',['visit friends','go shopping','work','study'],0,'say:On Saturday we are going to visit some old friends.'],
[3,'Listen: what does the speaker suggest?',['postponing the launch','cancelling it','launching now','hiring more staff'],0,'say:Given the circumstances, I would suggest postponing the launch until next month.'],[3,'Listen: what is the problem?',['the budget is too low','the team is too big','the deadline is early','the office is far'],0,'say:The main problem is that the budget is simply too low for a project of this size.'],
[4,'Listen: what is the speaker\'s attitude?',['doubtful','enthusiastic','angry','bored'],0,'say:I must admit I remain somewhat doubtful that this approach will deliver the results we were promised.'],[4,'Listen: what does she imply?',['the plan is risky','the plan is cheap','the plan is finished','the plan is simple'],0,'say:It is a bold plan, certainly, but one that leaves very little room for error.']],
w:[[0,'Choose the correct sentence.',['He go to school.','He goes to school.','He going to school.','He gone school.'],1,'He goes.'],[0,'Choose the correct sentence.',['I am from Egypt.','I from Egypt am.','I is from Egypt.','Am I from Egypt.'],0,'ترتيب الجملة: I am from Egypt.'],
[1,'Choose the correct sentence.',['She don\'t like tea.','She doesn\'t likes tea.','She doesn\'t like tea.','She not like tea.'],2,'doesn\'t + مصدر.'],[1,'Choose the correct sentence.',['I have two brother.','I have two brothers.','I has two brothers.','I have twos brothers.'],1,'جمع brothers.'],
[2,'Choose the best sentence.',['I look forward to hear from you.','I look forward to hearing from you.','I look forward hear from you.','I looking forward to hear you.'],1,'look forward to + ing.'],[2,'Choose the correct sentence.',['Despite of the rain, we went out.','Despite the rain, we went out.','Despite raining of, we went out.','Despite the rain we goes out.'],1,'Despite بدون of.'],
[3,'Choose the most formal and correct sentence.',['I wanna ask about the job.','I am writing to enquire about the position.','Me ask job position.','I writing for ask the job.'],1,'أسلوب رسمي.'],[3,'Choose the correct sentence.',['Neither of the options are suitable.','Neither of the options is suitable.','Neither options is suitable.','Neither of option are suitable.'],1,'Neither of ... is.'],
[4,'Choose the correct sentence.',['Scarcely had we begun when it rained.','Scarcely we had begun when it rained.','Scarcely had we began when it rained.','Scarcely we begun when it rained.'],0,'Scarcely had + فاعل + التصريف الثالث.'],[4,'Choose the correct sentence.',['Not until the end he realised the mistake.','Not until the end did he realise the mistake.','Not until the end did he realised the mistake.','Not until the end realised he the mistake.'],1,'بعد Not until في بداية الجملة نقلب الفاعل والفعل المساعد: did he realise.']]
};
var PS=['Good morning.','I live in a small house.','She has been studying English for two years.','Despite the weather, we decided to continue.','The committee deliberately upheld its ruling.'];
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function ld(){try{var o=JSON.parse(localStorage.getItem('ex_assess'));if(!o||typeof o!='object'||!o.skills)return null;var c={date:String(o.date||'').replace(/[^0-9-]/g,'').slice(0,10),skills:{}};SK.forEach(function(k){var v=o.skills[k];c.skills[k]=(typeof v=='number'&&v>=0&&v<=4)?Math.floor(v):null});return c}catch(e){return null}}
function sv(o){localStorage.setItem('ex_assess',JSON.stringify(o));try{var H=JSON.parse(localStorage.getItem('ex_hist')||'[]');H.push({t:Date.now(),date:o.date,skills:o.skills});localStorage.setItem('ex_hist',JSON.stringify(H.slice(-30)))}catch(e){}}
function logQ(id,ok){try{var s=JSON.parse(localStorage.getItem('ex_qstats')||'{}');var r=s[id]||[0,0];r[1]++;if(ok)r[0]++;s[id]=r;localStorage.setItem('ex_qstats',JSON.stringify(s))}catch(e){}}
function h(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function norm(s){return s.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean)}
var SK=['g','v','r','l','w','p'];
function run(B,done){var cur=0,sidx=0,st={},idx=2,asked=0,N=4,seen={},sc;
function start(){st={};SK.forEach(function(k){st[k]={idx:2,right:0,n:0,used:[],hist:[]}});sidx=0;nextSkill()}
function nextSkill(){if(sidx>=SK.length){finish();return}asked=0;ask()}
function ask(){var k=SK[sidx],S=st[k];if(S.n>=N){sidx++;nextSkill();return}
if(k=='p'){askP();return}
var pool=Q[k].filter(function(q){return q[0]==S.idx&&S.used.indexOf(q)<0});if(!pool.length)pool=Q[k].filter(function(q){return S.used.indexOf(q)<0&&Math.abs(q[0]-S.idx)<=1});if(!pool.length){S.n=N;ask();return}
var q=pool[0];S.used.push(q);var tot=SK.length*N,dn=sidx*N+S.n;
B.innerHTML='<div class="ex-c"><div class="bg"><div style="width:'+Math.round(100*dn/tot)+'%;background:#3b82f6"></div></div><p>'+AR[k]+' | '+EN[k]+' ('+(dn+1)+' من '+tot+')</p>'+(k=='l'?'<button class="ex-b" id="pl">▶ استمع</button><p class="en"><b>'+h(q[1])+'</b></p>':'<p class="en"><b>'+h(q[1])+'</b></p>')+q[2].map(function(o,i){return '<button class="opt" data-k="'+i+'">'+h(o)+'</button>'}).join('')+'<button class="ex-b alt" id="dk">لا أعرف</button><div id="fb"></div></div>';
if(k=='l'){var say=q[4].replace('say:','');var pl=function(){var u=new SpeechSynthesisUtterance(say);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)};B.querySelector('#pl').onclick=pl;setTimeout(pl,300)}
function ans(i){B.querySelectorAll('.opt').forEach(function(o){o.disabled=true});var ok=i==q[3];B.querySelectorAll('.opt')[q[3]].classList.add('good');if(i>=0&&!ok)B.querySelectorAll('.opt')[i].classList.add('bad');
S.n++;S.hist.push([q[0],ok?1:0]);logQ(k+'|'+Q[k].indexOf(q),ok);if(ok){S.right++;S.idx=Math.min(4,S.idx+1)}else S.idx=Math.max(0,S.idx-1);
B.querySelector('#fb').innerHTML='<p>'+(ok?'صحيح!':'خطأ.')+(k=='l'?'':' '+h(q[4]))+'</p><button class="ex-b" id="nx">التالي</button>';B.querySelector('#nx').onclick=ask}
B.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){ans(+b.dataset.k)}});B.querySelector('#dk').onclick=function(){ans(-1)}}
function askP(){var S=st.p;if(!SR){S.n=N;S.na=true;sidx++;nextSkill();return}
var s=PS[Math.min(4,S.idx)];var dn=sidx*N+S.n,tot=SK.length*N;
B.innerHTML='<div class="ex-c"><p>'+AR.p+' | Pronunciation ('+(dn+1)+' من '+tot+')</p><p>اقرأ الجملة بصوت واضح:</p><p class="en" style="font-size:18px"><b>'+h(s)+'</b></p><button class="ex-b alt" id="sy">استمع</button><button class="ex-b" id="rc">سجّل</button><button class="ex-b alt" id="sk">تخطَّ النطق</button><div id="fb"></div></div>';
B.querySelector('#sy').onclick=function(){var u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)};
B.querySelector('#sk').onclick=function(){S.n=N;S.na=true;sidx++;nextSkill()};
B.querySelector('#rc').onclick=function(){var r=new SR();r.lang='en-US';r.maxAlternatives=5;B.querySelector('#fb').textContent='يجري الاستماع...';
r.onerror=function(){S.n=N;S.na=true;B.querySelector('#fb').innerHTML='<p>تعذّر التسجيل، سيُتخطّى النطق.</p><button class="ex-b" id="nx">التالي</button>';B.querySelector('#nx').onclick=function(){sidx++;nextSkill()}};
r.onresult=function(e){var tw=norm(s),best=0;for(var k=0;k<e.results[0].length;k++){var rw=norm(e.results[0][k].transcript),c=tw.filter(function(w){return rw.indexOf(w)>-1}).length;if(c>best)best=c}
var pct=Math.round(100*best/tw.length),ok=pct>=75;S.n++;S.hist.push([S.idx,ok?1:0]);if(ok){S.right++;S.idx=Math.min(4,S.idx+1)}else S.idx=Math.max(0,S.idx-1);
B.querySelector('#fb').innerHTML='<p>الدقة '+pct+' بالمئة</p><button class="ex-b" id="nx">التالي</button>';B.querySelector('#nx').onclick=ask};r.start()}}
function finish(){var res={date:new Date().toISOString().slice(0,10),skills:{}};
SK.forEach(function(k){var S=st[k];if(S.na){res.skills[k]=null;return}
var hit=S.hist.filter(function(x){return x[1]}).map(function(x){return x[0]});var top=hit.length?Math.max.apply(null,hit):-1;
var lv=Math.max(0,Math.min(4,Math.round((top+S.idx)/2)));if(top<0)lv=0;res.skills[k]=lv});
sv(res);done(res)}
start()}
function overall(res){var v=SK.map(function(k){return res.skills[k]}).filter(function(x){return x!=null});if(!v.length)return null;return Math.round(v.reduce(function(a,b){return a+b},0)/v.length)}
var CARD={g:'مرجع القواعد',v:'كلمات حسب الموضوع',r:'القراءة',l:'حوارات استماع',w:'الكتابة'};
window.__exAssess={Q:Q,AR:AR,EN:EN,LAB:LAB,
run:run,load:ld,
render:function(B,openCard,gotoPron,rerender){var r=ld();
function intro(){B.innerHTML='<div class="ex-c"><h3>تقييم المستوى الذكي</h3><p>اختبار متكيّف قصير (نحو 24 سؤالًا) يغطي القواعد والمفردات والقراءة والاستماع والكتابة والنطق. الصعوبة ترتفع إذا أجبت صح وتنخفض إذا أخطأت، ثم تحصل على مستوى لكل مهارة ومسار دراسة يناسب نقاط ضعفك.</p><div class="ex-note">هذا تقدير تقريبي مبني على أسئلة التطبيق فقط وليس شهادة CEFR رسمية. دقته محدودة بعدد الأسئلة (4 لكل مهارة).</div><button class="ex-b" id="go">'+(r?'أعد التقييم':'ابدأ التقييم')+'</button></div>';B.querySelector('#go').onclick=function(){run(B,function(x){r=x;show()})}}
function show(){var ov=overall(r),weak=SK.filter(function(k){return r.skills[k]!=null}).sort(function(a,b){return r.skills[a]-r.skills[b]});
var o='<div class="ex-c"><h3>مستواك التقديري: '+(ov==null?'-':LAB[ov])+'</h3><small>آخر تقييم: '+h(r.date)+'. تقدير تقريبي وليس شهادة رسمية.</small>';
SK.forEach(function(k){var v=r.skills[k];o+='<div class="bar"><div class="bt"><span>'+AR[k]+' | '+EN[k]+'</span><span>'+(v==null?'لم يُقيَّم':LAB[v])+'</span></div><div class="bg"><div style="width:'+(v==null?0:(v+1)*20)+'%;background:'+(v!=null&&v==r.skills[weak[0]]?'#ef4444':'#22c55e')+'"></div></div></div>'});
if(weak.length)o+='<p>نقطة القوة: <b>'+AR[weak[weak.length-1]]+'</b> | الأضعف: <b>'+AR[weak[0]]+'</b></p>';o+='</div>';
var done={};try{done=JSON.parse(localStorage.getItem('ex_path')||'{}')}catch(e){}
o+='<div class="ex-c"><h3>مسارك الدراسي</h3><p>مرتّب حسب الأضعف أولًا. ضع علامة على المهمة عند إنجازها، ويتحدّث المسار بعد كل إعادة تقييم.</p>';
var items=[];weak.slice(0,4).forEach(function(k){var tgt=Math.min(4,r.skills[k]+1);items.push([k,tgt])});
items.forEach(function(it,n){var k=it[0],key=r.date+k,tgt=LAB[it[1]];o+='<div class="pi"><label><input type="checkbox" data-d="'+h(key)+'" '+(done[key]?'checked':'')+'> '+(n+1)+'. '+AR[k]+': تدرّب على مستوى '+tgt+'</label><button class="ex-b" data-go="'+k+'">ابدأ</button></div>'});
o+='<p><small>ملاحظة: يكون التدريب في أقسام التطبيق الحالية، ويُتحقق من التقدم بإعادة التقييم.</small></p></div><button class="ex-b alt" id="again">أعد التقييم</button>';
B.innerHTML=o;B.querySelectorAll('[data-d]').forEach(function(c){c.onchange=function(){done[c.dataset.d]=c.checked;localStorage.setItem('ex_path',JSON.stringify(done))}});
B.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var k=b.dataset.go;if(k=='p')gotoPron();else openCard(CARD[k])}});B.querySelector('#again').onclick=intro}
if(r)show();else intro()}};
})();
