const $=s=>document.querySelector(s), main=$('main'),nav=$('nav')
const guest=new URLSearchParams(location.search).get('guest'),en=guest==='en',T=(a,b)=>en?b:a
const h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const opts=(arr,v)=>arr.map(([id,name])=>'<option value="'+h(id)+'" '+(v===id?'selected':'')+'>'+h(name)+'</option>').join('')
const label=(name,el)=>'<label>'+h(name)+el+'</label>'
const pick=(name,arr,v)=>'<select required name="'+name+'">'+opts(arr,v)+'</select>'
const inp=(name,type='text',value='')=>'<input required name="'+name+'" type="'+type+'" value="'+h(value)+'">'
const btn=(name,v='')=>'<button value="'+h(v)+'">'+h(name)+'</button>'
const names={event:'فعالية',task:'مهمة',post:'منشور',leave:'إجازة',request:'طلب',money:'مصروف',campaign:'حملة',decision:'قرار',course:'دورة',announcement:'إعلان',project:'مشروع',meeting:'اجتماع'}
const statuses={pending:'قيد المراجعة',accepted:'مقبول',waiting:'انتظار',attended:'حضر',rejected:'مرفوض',approved:'معتمد',changes:'طلب تعديل'}
let data,timer
function notice(t){clearTimeout(timer);$('output').textContent=t;timer=setTimeout(()=>$('output').textContent='',5000)}
async function api(body){
 const r=await fetch(guest?'/api/guest':'/api/chapter',body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 const d=await r.json()
 if(!r.ok||d.locked)throw Error(d.error==='signin'?'سجّل دخولك من مساحة المتطوعين':d.error||'غير متاح')
 return d
}
function registration(){
 document.body.className='public';document.documentElement.dir=en?'ltr':'rtl';document.documentElement.lang=en?'en':'ar'
 $('header a').href=en?'/en/':'/ar/'
 nav.innerHTML='<a href="?guest='+T('en','ar')+'">'+T('English','عربي')+'</a>'
 main.innerHTML='<small>IEEE COMPUTER SOCIETY · ISRA UNIVERSITY</small><h1>'+T('التسجيل والتطوع','Register & volunteer')+'</h1>'
 if(!data.options.length){main.innerHTML+=T('التسجيل مغلق حالياً','Registration closed');return}
 main.innerHTML+='<form id="guest">'+label(T('اختر الطلب','Choose an option'),pick('target',data.options.map(o=>[o.id,o.id==='join'?T('طلب تطوع','Volunteer application'):o.title+' '+o.date])))+label(T('الاسم الكامل','Full name'),inp('name'))+label(T('البريد الإلكتروني','Email'),inp('email','email'))+'<div id="questions"></div><input hidden name="trap"><p>'+T('يستخدم الفريق بياناتك لمراجعة الطلب والتواصل معك. لا يتم إنشاء حساب أو تأكيد مقعد تلقائياً.','Your details are used to review your request and contact you. No account or seat is created automatically.')+'</p>'+btn(T('إرسال الطلب','Submit'))+'</form>'
 const target=$('[name=target]')
 target.onchange=()=>$('#questions').innerHTML=data.options.find(o=>o.id===target.value).questions.map(q=>label(q,inp('answer'))).join('')
 target.onchange()
}
function render(){
 if(guest)return registration()
 const {people,cfg,owner,votes,guests}=data
 const who=id=>people.find(p=>p.id===id)?.name||id
 nav.innerHTML='<a href="/hq/">مساحة العمل</a><a href="#reviews">الموافقات</a><a href="#rank">الإنجازات</a>'+(owner?'<a href="#studio">الاستوديو</a><a href="#guests">التسجيلات</a>':'')
 if(location.hash==='#rank')return ranking()
 if(owner&&location.hash==='#studio')return studio()
 if(owner&&location.hash==='#guests'){
 main.innerHTML='<h1>طلبات التسجيل والتطوع</h1><section>'+guests.map(g=>'<form id="g-'+g.key.split(':').pop()+'" data-key="'+h(g.key)+'"><small>'+h(g.title)+'</small><h2>'+h(g.name)+'</h2><p>'+h(g.email)+'</p>'+g.answers.map(([q,a])=>'<p>'+h(q)+' · '+h(a)+'</p>').join('')+pick('status',Object.entries(statuses).slice(0,5),g.status)+btn('حفظ الحالة')+'</form>').join('')+'</section>'+(!guests.length?'لا توجد طلبات بعد':'')
 return
 }
 main.innerHTML='<h1>صندوق الموافقات</h1><p>بعد اكتمال الموافقات، ينفّذ صاحب صلاحية النشر أو الإكمال العملية الأصلية من مساحة العمل.</p><section>'+votes.map((v,i)=>'<form data-i="'+i+'"><small>'+names[v.kind]+' · '+v.yes+' / '+v.need+'</small><h2>'+h(v.title)+'</h2><b>'+statuses[v.state]+'</b>'+v.log.map(l=>'<p>'+h(who(l.actor))+' · '+h(l.vote)+' '+h(l.note)+'</p>').join('')+(v.can?'<textarea name="note" placeholder="ملاحظة اختيارية"></textarea><div class="bar">'+btn('اعتماد','yes')+btn('تعديل','changes')+btn('رفض','no')+'</div>':'')+'</form>').join('')+'</section>'+(!votes.length?'لا توجد طلبات بانتظار المراجعة':'')
}
async function ranking(){
 const r=await fetch('/api/hq').then(r=>r.json())
 if(!r.records||location.hash!=='#rank')return
 const reviews=r.records.filter(x=>x.id.startsWith('assessment-')&&x.to===r.me.id)
 main.innerHTML='<h1>إنجازات الفريق</h1><div class="bar">'+pick('days',[[0,'كل الفترات'],[7,'آخر أسبوع'],[30,'آخر شهر'],[180,'آخر ستة أشهر']])+pick('team',[['','كل التيمات'],...Array.from(new Set(data.people.map(u=>u.team)),t=>[t,t])])+'</div><hr><section id="board"></section><h2>تقييمي الخاص</h2>'+reviews.map(v=>'<p>'+h(v.title)+' · '+h(v.value)+'% · '+h(v.values?.join(' / '))+'</p>').join('')
 function board(){
 const days=+$('[name=days]').value,team=$('[name=team]').value
 const rows=r.records.filter(x=>!x.id.startsWith('assessment-')&&(!days||x.at>=Date.now()-days*86400000))
 $('#board').innerHTML=data.people.filter(p=>!team||p.team===team).map(p=>{
 const a=rows.filter(x=>x.to===p.id)
 return {...p,xp:a.filter(x=>x.kind==='score').reduce((s,x)=>s+(Number(x.value)||0),0),badges:a.filter(x=>x.kind==='badge'&&x.tag!=='certificate').map(x=>x.title)}
 }).sort((a,b)=>b.xp-a.xp).map((p,i)=>'<article><small>#'+(i+1)+' · '+h(p.team)+'</small><h2>'+h(p.name)+'</h2><b>'+p.xp+' XP · Level '+(1+data.cfg.levels.filter(n=>n<=p.xp).length)+'</b><p>'+h(p.badges.join(' · '))+'</p></article>').join('')
 }
 $('[name=team]').onchange=$('[name=days]').onchange=board;board()
}
function studio(){
 const {people,cfg,events,routes}=data,types=routes.map(k=>[k,names[k]]),users=people.map(p=>[p.id,p.name])
 main.innerHTML='<small>CS STUDIO</small><h1>إعدادات الفرع</h1><nav><a href="/builder.html">الموقع</a><a href="/workspace-studio.html">مساحة العمل</a><a href="/function-studio.html">الوظائف</a></nav><section>'+
 '<form id="form"><h2>نماذج التسجيل</h2>'+pick('target',[['join','التطوع'],...events.map(e=>[e.id,e.title])])+'<p>سؤال إلزامي في كل سطر، حتى 12 سؤالاً. يظهر الحدث بعد نشره للعامة.</p><textarea rows="5" name="questions"></textarea><label><input type="checkbox" name="closed"> إغلاق التسجيل</label>'+btn('حفظ النموذج')+'</form>'+
 '<form id="route"><h2>مسارات الموافقة</h2>'+pick('kind',types)+pick('mode',[['sequence','بالتسلسل'],['all','الجميع بالتوازي'],['any','شخص واحد'],['majority','الأغلبية']])+'<p>أضف المراجعين بالترتيب. مسار فارغ يلغي المراجعة الإضافية.</p><div id="steps"></div><button type="button" class="secondary" id="add">أضف مراجعاً</button> '+btn('حفظ المسار')+'</form>'+
 '<form id="delegate"><h2>تفويض موافقة الرئيس</h2>'+pick('kind',types)+pick('id',users.filter(([id])=>id!=='owner'))+label('من · توقيت جهازك',inp('from','datetime-local'))+label('إلى',inp('until','datetime-local'))+btn('تفويض')+cfg.delegates.map(d=>'<hr>'+h(people.find(u=>u.id===d.id)?.name)+' · '+names[d.kind]+'<p>'+new Date(d.from).toLocaleString()+' — '+new Date(d.until).toLocaleString()+'</p><button type="button" data-revoke="'+h(d.uid)+'">إلغاء التفويض</button>').join('')+'</form>'+
 '<form id="limits"><h2>المستويات ومساعد الكتابة</h2>'+label('حدود المستويات بالترتيب',inp('levels','text',cfg.levels.join(', ')))+label('طلبات الذكاء الاصطناعي اليومية للفرع من 0 إلى 8، صفر للإيقاف',inp('ai','number',cfg.ai))+'<p>امنح صلاحية المساعد من إدارة الأشخاص داخل مساحة العمل.</p>'+btn('حفظ')+'</form></section>'
 const target=$('#form [name=target]'),kind=$('#route [name=kind]')
 target.onchange=()=>{const f=cfg.forms[target.value];$('[name=questions]').value=f?.questions.join('\n')||'';$('[name=closed]').checked=!!f?.closed}
 function add(id){const div=document.createElement('div');div.innerHTML=pick('person',users,id)+'<button type="button" class="secondary">إزالة</button>';div.lastChild.onclick=()=>div.remove();$('#steps').append(div)}
 kind.onchange=()=>{$('#steps').innerHTML='';(cfg.flows[kind.value]||[]).forEach(add);$('[name=mode]').value=cfg.modes?.[kind.value]||'sequence'}
 target.onchange();kind.onchange();$('#add').onclick=()=>add()
 for(const b of document.querySelectorAll('[data-revoke]'))b.onclick=()=>update({action:'config',section:'revoke',uid:b.dataset.revoke})
}
async function update(x){
 try{if(x)await api(x.action==="config"?{...x,rev:data.cfg.rev}:x);data=await api();await render();if(x)notice('تم الحفظ')}catch(e){notice(e.message);if(!data)main.innerHTML='<a href="/hq/">دخول المتطوعين</a>'}
}
document.onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,b=e.submitter,d=new FormData(f),x=Object.fromEntries(d)
 if(guest){b.disabled=true;try{await api({...x,answers:d.getAll('answer')});main.textContent=T('شكراً، تم استلام طلبك للمراجعة.','Thank you. Your request was received for review.')}catch(err){notice(err.message);b.disabled=false}return}
 if(f.dataset.key)return update({action:'guestState',key:f.dataset.key,status:x.status})
 if(f.dataset.i!=null){const v=data.votes[f.dataset.i];return update({action:'vote',id:v.id,prefix:v.prefix,rev:v.rev,note:x.note,vote:b.value})}
 if(f.id==='route')x.ids=d.getAll('person')
 if(f.id==='limits'){x.levels=x.levels.split(/[,،]/).map(Number);x.ai=+x.ai}
 if(f.id==='form')x.questions=x.questions.trim().split('\n')
 if(f.id==='delegate'){x.from=Date.parse(x.from);x.until=Date.parse(x.until)}
 return update({...x,action:'config',section:f.id})
}
window.onhashchange=()=>update()
update()
