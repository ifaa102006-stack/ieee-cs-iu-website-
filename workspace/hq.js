const $=s=>document.querySelector(s),root=$('#root'),modal=$('#modal')
const lang=new URLSearchParams(location.search).get('lang')||localStorage.lang||'ar',ar=lang!=='en',T=(a,b)=>ar?a:b
document.documentElement.dir=ar?'rtl':'ltr';document.documentElement.lang=lang
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ico={home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',task:'M4 6L6 8 10 3M13 6H21M4 14L6 16 10 11M13 14H21M13 20H21',people:'M3 21V18Q3 13 9 13T15 18V21M9 3A4 4 0 1 0 9.1 3M16 4Q23 7 16 11M17 14Q22 15 21 21',date:'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7M8 14H10M14 14H16',chart:'M4 20V11H7V20ZM11 20V4H14V20ZM18 20V8H21V20Z',star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',file:'M3 6H10L12 9H21V20H3Z',chat:'M3 4H21V17H10L5 21V17H3ZM7 9H17M7 13H13',plus:'M4 12H20M12 4V20',search:'M10 3A7 7 0 1 0 10.1 3M15 15L21 21',shield:'M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 12L11 15 16 9',planet:'M12 4A8 8 0 1 0 12.1 4M4 13Q-5 25 14 15Q30 5 18 7',menu:'M3 6H21M3 12H21M3 18H21'}
function icon(k){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(ico[k]||ico.file)+'"/></svg>'}
let D,M,R=[],page='',portal='',admin=false,core=false,vol=false,view='list',timer,filter='',mode='',selected=''
const labels={
moneyRead:'عرض المالية|Read finance',moneyApprove:'اعتماد المالية|Approve finance',verify:'التحقق من البطاقات|Verify passes',ack:'تأكيد القراءة|Acknowledge',absence:'الغياب|Absences',calendarHQ:'التقويم|Calendar',connectHQ:'الربط والمساعد|Integrations',home:'لوحتي|Home',people:'الأعضاء والصلاحيات|People & access',task:'المهام|Tasks',project:'المشاريع|Projects',meeting:'الاجتماعات|Meetings',event:'الفعاليات|Events',announcement:'الإعلانات|Announcements',chat:'المحادثات|Messages',goal:'الأهداف|Goals',plan:'الخطط|Roadmap',file:'مكتبة التيم|Library',money:'المالية|Finance',partner:'الشراكات|Partners',post:'الموقع الرسمي|Website',campaign:'خطة النشر|Social planner',course:'الأكاديمية|Academy',ticket:'الدعم|Support',complaint:'شكوى سرية|Confidential report',pulse:'نبض الفريق|Team pulse',idea:'حاضنة الأفكار|Ideas',decision:'القرارات|Decisions',skill:'شجرة المهارات|Skills',leave:'الإجازات|Leave',score:'النقاط|Points',badge:'الإنجازات|Badges',availability:'التفرّغ|Availability',reports:'التقارير|Reports',audit:'سجل الإجراءات|Audit log',settings:'الإعدادات|Preferences',passport:'بطاقة العضوية|Member pass',rank:'ترتيب المتطوعين|Leaderboard',profile:'ملفي المهني|Portfolio',link:'روابط الأدوات|Tool links',request:'طلب إداري|Requests',inbox:'التنبيهات|Notifications',sim:'محاكاة الميزانية|Budget simulator',galaxy:'مجرة المشاريع|Project galaxy',arena:'تحدّي البرمجة|Code challenge',org:'هيكل الفرع|Organization',security:'مركز الأمان|Security',brief:'الملخص اليومي|Daily briefing',
title:'العنوان|Title',text:'التفاصيل|Details',date:'التاريخ|Date',deadline:'آخر موعد|Deadline',end:'النهاية|End date',place:'المكان|Location',url:'رابط HTTPS|HTTPS link',to:'الشخص|Person',team:'التيم|Team',parent:'المشروع|Project',hours:'عدد الساعات|Hours',value:'القيمة|Value',amount:'المبلغ بالدينار|Amount in JOD',target:'الهدف بالأرقام|Target',tag:'التصنيف|Category',audience:'الجمهور|Audience',priority:'الأولوية|Priority',speaker:'المتحدث|Speaker',open:'جديد|Open',progress:'قيد التنفيذ|In progress',review:'للمراجعة|In review',done:'معتمد|Approved',draft:'مسودة|Draft',published:'منشور|Published',live:'مباشر|Live',closed:'مغلق|Closed',rejected:'مرفوض|Rejected',reply:'تعليق|Reply',vote:'تصويت|Vote',checkin:'تسجيل حضور|Check in',rsvp:'تأكيد المشاركة|RSVP',enroll:'التحاق|Enroll',publish:'اعتماد النشر|Publish',add:'إضافة|Add',save:'حفظ|Save',search:'بحث|Search',name:'الاسم|Name',email:'البريد الإلكتروني|Email',role:'المنصب|Role',members:'أعضاء CS|CS members',public:'الموقع العام|Public website',internal:'داخلي|Internal',rights:'الصلاحيات الإضافية|Additional rights'}
const L=k=>labels[k]?.split('|')[ar?0:1]||k
const defs={absence:'to date',task:'to parent deadline priority hours url',project:'date end url',meeting:'date place url hours',event:'date end place url speaker audience tag count hours',announcement:'date deadline url audience',chat:'to url',goal:'target value deadline',plan:'date end url',file:'tag url',money:'amount tag date url',partner:'to date url tag',post:'url end audience',campaign:'date url tag',course:'url deadline audience',ticket:'priority url',complaint:'to',pulse:'value',idea:'url deadline',decision:'deadline url count target tag priority',skill:'tag url',leave:'date end',request:'url',score:'to value',badge:'to url date',availability:'date end hours',link:'tag url'}
const family={home:'home',people:'people',org:'people',task:'task',project:'file',goal:'star',galaxy:'planet',meeting:'date',plan:'date',event:'date',rank:'chart',reports:'chart',announcement:'chat',chat:'chat',inbox:'chat',idea:'star',badge:'star',skill:'star',security:'shield',complaint:'shield',money:'chart',audit:'shield',pulse:'chart',availability:'date',arena:'planet',course:'file',partner:'people'}
const groups=[
['الرئيسية|Workspace','home inbox calendarHQ task project plan galaxy goal meeting event'],
['التواصل|Community','announcement chat idea decision file course arena'],
['المتطوعون|Team','org availability absence rank skill profile leave request ticket complaint pulse'],
['الإدارة|Management','people connectHQ score badge money sim partner campaign post link reports audit security settings']]
const rights='copilot moneyRead moneyApprove verify publish money complaint partner post link campaign decision score badge task meeting event announcement course project goal file plan'.split(' ')
const access=k=>admin||M.rights.includes(k)
const lead=()=>M.role==='Team Leader'
function create(k){return vol&&!!defs[k]&&(['idea','ticket','complaint','pulse','chat','leave','request','skill','availability'].includes(k)||access(k)||!['money','partner','post','link','campaign','decision','score','badge'].includes(k)&&(core||lead()))}
function can(k){
 if(M.noAcademy&&['course','arena'].includes(k))return false
 if(k==='arena'&&D.exam)return false
 if(portal==='member')return ['passport','course','event','announcement','settings','profile'].includes(k)
 if(!vol)return ['partner','settings'].includes(k)
 if(typeof k==='string'&&k.startsWith('mod-'))return !!workspaceModule(k)
 if(k==='connectHQ')return admin||access('copilot')
 if(['people','security','audit'].includes(k))return admin
 if(['money','sim'].includes(k)&&access('moneyRead'))return true
 if(['money','sim','partner','link','campaign','post'].includes(k))return access(k==='sim'?'money':k)||(['post','campaign'].includes(k)&&access('publish'))
 if(['score','badge'].includes(k))return access(k)
 if(k==='reports')return core||access('reports')
 return !!labels[k]
}
const rows=k=>R.filter(r=>r.kind===k),kids=(r,k)=>rows(k).filter(x=>x.parent===r.id),name=id=>D.users.find(x=>x.id===id)?.name||'—',today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Amman'})
const btn=(act,txt,id='',cls='')=>'<button type="button" data-act="'+h(act)+'" data-id="'+h(id)+'" class="'+cls+'">'+txt+'</button>'
const go=(k,cls='')=>btn('go',icon(family[k])+h(workspaceLabel(k,L(k))),k,cls)
const empty=(msg=T('ما في سجلات حالياً','No records yet'))=>'<div class="empty">'+h(msg)+'</div>'
const card=(txt,cls='')=>'<div class="card '+cls+'">'+txt+'</div>'
const head=(title,tools='')=>'<div class="head"><h2>'+h(title)+'</h2><div class="tools">'+tools+'</div></div>'
const stat=(key,n,i)=>card('<div class="head">'+icon(i)+'<small>'+h(key)+'</small></div><strong>'+h(n)+'</strong>','stat')
const tag=x=>'<span class="tag">'+h(x)+'</span>'
const date=x=>h((x||'').replace('T',' · '))
const input=(key,type='text',val='',label=L(key),req=false)=>'<label>'+h(label)+'<input name="'+key+'" type="'+type+'" value="'+h(val)+'" '+(req?'required':'')+(type==='number'?' step="any"':'')+'></label>'
const select=(k,list,val='',title=L(k))=>'<label>'+h(title)+'<select name="'+k+'">'+list.map(a=>{let [v,label]=Array.isArray(a)?a:[a,L(a)];return '<option value="'+h(v)+'" '+(v===val?'selected':'')+'>'+h(label)+'</option>'}).join('')+'</select></label>'
function teams(){return [...new Set(['Core','Social Media','PR & Events','Geeks','Membership Development',...D.users.map(x=>x.team)])]}
function toast(s){const box=modal.open?$('#msg'):$('#toast');box.textContent=s;clearTimeout(timer);timer=setTimeout(()=>box.textContent='',4200)}
function dialog(title,html,submit){
 modal.innerHTML=head(title,btn('close','✕'))+'<form>'+html+'<p id="msg" role="alert" class="gold"></p>'+(submit?'<button class="primary" style="margin-top:16px;width:100%">'+L('save')+'</button>':'')+'</form>'
 modal.querySelector('form').onsubmit=async e=>{e.preventDefault();if(!submit)return;let b=e.submitter;if(b)b.disabled=true;try{await submit(Object.fromEntries(new FormData(e.target)),e.target)}catch(e){toast(e.message)}finally{if(b)b.disabled=false}}
 if(!modal.open)modal.showModal()
}
async function api(data){
 if(data&&workspacePreview)throw Error('Read-only preview')
 const res=await fetch('/api/hq',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'})
 const d=await res.json()
 if((res.status===401||!data&&res.status===403)&&M){loginScreen()}
 if(!res.ok)throw Error(d.error)
 return d
}
async function save(data){await api(data);modal.close();await load();toast(T('تم الحفظ','Saved'))}
async function load(){
 D=await api()
 if(!D.me){
 root.innerHTML='<div class="wait">'+(D.locked?T('الوصول معلّق مؤقتاً','Temporarily locked'):T('تحتاج اعتماد الإدارة للدخول','Approval required'))+'<a class="button" href="/'+lang+'/">IEEE CS IU</a></div>'
 if(D.pending)dialog(T('طلب انضمام','Request access'),input('name','text','','الاسم / Name',true)+input('team','text','','الفريق / Team',true),async x=>{await api({...x,action:'apply'});modal.close();toast(T('تم استلام الطلب أو أنه قيد المراجعة','Request pending'))})
 return
 }
 M=D.me;admin=M.id==='owner';core=admin||['Chair','Vice Chair','Treasurer','Secretary'].includes(M.role);vol=!['Member','Partner'].includes(M.role)
 workspacePreview=admin&&parent!==window&&new URLSearchParams(location.search).get('studio-preview')==='1';workspaceConfig=workspacePreviewOverride||D.workspaceDesign||{}
 if(!portal)portal=M.role==='Member'?'member':'team'
 if(!M.member&&portal==='member')portal='team';if(M.role==='Member'&&!M.member){root.innerHTML='<div class="wait">'+T('العضوية غير فعالة، راجع الإدارة','Membership inactive')+btn('logout',T('خروج','Logout'))+'</div>';return}
 R=portal==='member'?D.records.filter(r=>r.kind==='badge'&&r.to===M.id||r.kind==='rsvp'&&D.records.some(p=>p.id===r.parent&&p.audience==='members')||r.audience==='members'&&['published','live'].includes(r.status)||r.owner===M.id&&['rsvp','enroll'].includes(r.kind)):D.records
 if(!page||!can(page))page=portal==='member'?'passport':vol?'home':'partner'
 render()
}
function render(){
 document.body.className=localStorage.styleHQ||'';workspaceTheme()
 const options=portal==='member'?[['CS |CS','passport announcement course event profile settings']]:groups
 root.innerHTML='<aside><a class="logo" href="/'+lang+'/"><img src="/brand/cs-iu-icon-512.png"><div><strong>IEEE CS IU</strong><div class="eyebrow">'+(portal==='member'?'Member portal':'Workspace')+'</div></div></a>'+options.map(([t,keys])=>{let ks=workspaceNavKeys(keys.split(' ').filter(can));return ks.length?'<small>'+t.split('|')[ar?0:1]+'</small>'+ks.map(k=>go(k,k===page?'selected':'')).join(''):''}).join('')+workspaceCustomMenu()+(vol&&portal==='team'?'<a class="button" href="/functions.html?lang='+lang+'">Custom Functions</a>':'')+(admin&&portal==='team'?'<a class="button" href="/workspace-studio.html?lang='+lang+'">Workspace Studio</a>':'')+'<br><a class="button" href="/'+lang+'/">'+T('الموقع الرسمي','Website')+' ↗</a></aside><main><header><div class="row"><div id="menu">'+btn('menu',icon('menu'))+'</div><div class="avatar">'+h(M.name[0])+'</div><div class="hideSmall"><b>'+h(M.name)+'</b><br><small>'+h(M.role)+' · '+h(M.team)+'</small></div></div><div class="tools">'+(M.member&&vol?btn('switch',portal==='member'?T('التطوع','Volunteer'):L('members')):'')+(D.local?btn('logout',T('خروج','Sign out')):'')+btn('lang',ar?'EN':'عربي')+btn('search',icon('search')+'<span class="hideSmall">Ctrl K</span>')+btn('go',icon('home'),portal==='member'?'passport':vol?'home':'partner')+'</div></header><div id="screen">'+(D.locked?'<p class="gold">Emergency Lockdown</p>':'')+screenHTML()+'</div></main>'+(vol&&portal==='team'?btn('quick',icon('plus'),'','primary quick'):'')
 if(page==='home'&&portal==='team'){const title=$('.hero h1'),intro=$('.hero p');if(title)title.textContent=workspaceHeading(ar?'ar':'en',title.textContent);if(intro)intro.textContent=workspaceHeading(ar?'introAr':'introEn',intro.textContent)}
 if($('.quick'))$('.quick').id='fab'
 if($('.selected'))$('.selected').parentNode.scrollTop=Math.max(0,$('.selected').offsetTop-310)
 if($('canvas')&&workspaceConfig.theme?.motion!=='off')orbit($('canvas'))
 if(workspacePreview){root.querySelector('main header')?.insertAdjacentHTML('afterend','<div style="background:#ffc45a;color:#10202f;padding:8px;text-align:center;font-weight:700">READ-ONLY STUDIO PREVIEW</div>');workspaceReady()}
}
function orbit(c){
 const g=c.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function draw(ms){
 if(!c.isConnected)return
 const w=c.clientWidth,H=c.clientHeight,t=ms/6000
 if(c.width!==2*w||c.height!==2*H){c.width=w*2;c.height=H*2}
 g.setTransform(2,0,0,2,w,H);g.clearRect(-w/2,-H/2,w,H)
 for(let i=0;i<130;i++){g.fillStyle='rgba(145,225,250,'+(.42+.3*Math.sin(t*6+i))+')';g.fillRect(w*.5*Math.sin(i*23),H*.5*Math.cos(i*17),1.5,1.5)}
 let r=Math.min(H,w)*.34
 for(let i=0;i<17;i++){g.save();g.rotate(.45+t+i*.16);g.beginPath();g.ellipse(0,0,r+i*1.45,r*.38,0,0,Math.PI*2);g.strokeStyle=i%4?'#62ddee5a':'#ffc35aad';g.stroke();if(i%4===0){g.fillStyle='#ffcd6a';g.shadowBlur=16;g.shadowColor='orange';g.beginPath();g.arc((r+i*1.45)*Math.cos(t+i),r*.38*Math.sin(t+i),4,0,Math.PI*2);g.fill()}g.restore()}
 const glow=g.createRadialGradient(0,0,0,0,0,r*.52);glow.addColorStop(0,'#fff9d3');glow.addColorStop(.24,'#fcb342');glow.addColorStop(.55,'#ffb33145');glow.addColorStop(1,'#fdc95b00');g.fillStyle=glow;g.fillRect(-r,-r,r*2,r*2)
 if(!reduce)requestAnimationFrame(draw)
 }draw(0)
}
const done=r=>['done','closed','rejected'].includes(r.status)
function line(r){return '<div class="line">'+icon(family[r.kind])+'<div class="grow"><b>'+h(r.title)+'</b><br><small>'+h(L(r.kind))+' · '+date(r.deadline||r.date||r.team)+'</small></div>'+btn('detail',h(L(r.status)),r.id)+'</div>'}
function list(a){return a.map(line).join('')||empty()}
function metrics(a){let n=a.filter(r=>r.status==='done').length;return '<progress value="'+n+'" max="'+(a.length||1)+'"></progress><small>'+n+' / '+a.length+' '+T('مكتملة','completed')+'</small>'}
function report(){
 const tasks=rows('task'),late=tasks.filter(r=>!done(r)&&r.deadline&&r.deadline<today())
 return '<div class="stats">'+stat(L('task'),tasks.length,'task')+stat(L('review'),tasks.filter(r=>r.status==='review').length,'file')+stat(T('متأخرة','Overdue'),late.length,'date')+stat(L('project'),rows('project').length,'planet')+'</div>'+card(head(T('تقدّم التيمات','Team progress'))+teams().map(t=>'<div class="line"><b class="grow">'+h(t)+'</b><div style="width:48%">'+metrics(tasks.filter(r=>r.team===t))+'</div></div>').join(''))+card(head(T('تحتاج متابعة','Follow up'))+list(late))
}
function dashboard(){
 const tasks=rows('task').filter(r=>core||r.to===M.id||lead()&&r.team===M.team),todo=tasks.filter(r=>!done(r)),due=todo.filter(r=>r.deadline&&r.deadline<=today()),review=todo.filter(r=>r.status==='review'),up=R.filter(r=>['meeting','event'].includes(r.kind)&&r.date>=today()&&!done(r)).sort((a,b)=>a.date.localeCompare(b.date))
 return (D.exam?card(head(T('فترة امتحانات','Exam season'),tag(D.policy.end))+'<p>'+T('رتّب أولوياتك مع الليدر. تم إخفاء تحدّي البرمجة مؤقتاً.','Coordinate deadlines with your lead. Challenges are paused.')+'</p>'):'')+'<div class="hero"><canvas></canvas><div class="eyebrow">'+(core?'Executive HQ':'Personal HQ')+' &nbsp; / &nbsp; '+today()+'</div><h1>'+T('أهلاً، ','Welcome, ')+h(M.name.split(' ')[0])+'</h1><p>'+T('لديك '+due.length+' مهام مستحقّة اليوم أو متأخرة، و'+review.length+' بانتظار المراجعة.',due.length+' tasks due or overdue · '+review.length+' awaiting review.')+'</p><div class="tools">'+(create('task')?btn('add',icon('plus')+T('مهمة جديدة','New task'),'task','primary'):go('task','primary'))+go('galaxy')+btn('briefing',T('ملخص اليوم','Daily briefing'))+'</div></div><div class="stats">'+stat(T('مهام مفتوحة','Open tasks'),todo.length,'task')+stat(L('project'),rows('project').length,'file')+stat(T('مواعيد قادمة','Upcoming'),up.length,'date')+stat(core?T('متطوعون','Volunteers'):L('score'),core?D.users.filter(u=>u.active&&!['Partner','Member'].includes(u.role)).length:points(M.id),'people')+'</div><div class="split">'+card(head(T('أولويات العمل','Priorities'),go('task'))+metrics(tasks)+list(todo.sort((a,b)=>(a.deadline||'9999').localeCompare(b.deadline||'9999')).slice(0,5)))+card(head(T('على جدولك','Coming up'),go('meeting'))+list(up.slice(0,4)))+'</div><div class="split">'+card(head(L('announcement'),go('announcement'))+list(rows('announcement').filter(r=>r.status==='published').slice(0,4)))+card(head(T('وصول سريع','Shortcuts'))+'<div class="tools">'+['project','course','availability','profile','reports','people'].filter(can).map(k=>go(k)).join('')+'</div>')+'</div>'
}
function level(id){let x=points(id);return x>=1000?'Legend':x>=500?'Elite':x>=250?'Innovator':x>=100?'Explorer':'Rookie'}
function points(id){return rows('score').filter(r=>!r.id.startsWith('assessment-')&&r.to===id).reduce((n,r)=>n+(+r.value||0),0)}
function gridCard(r){
 const parts=[r.date,r.deadline,r.place,r.to&&name(r.to),r.team==='*'?T('عام','General'):r.team].filter(Boolean)
 return card('<div class="head">'+tag(L(r.status))+'<small>'+date(parts.shift())+'</small></div><h2 style="margin-top:14px">'+h(r.title)+'</h2><p class="muted">'+h(r.text.slice(0,125))+'</p><small>'+h(parts.join(' · '))+'</small>'+(r.kind==='project'?metrics(rows('task').filter(x=>x.parent===r.id)):'')+(r.kind==='goal'?'<progress max="'+(+r.target||1)+'" value="'+(+r.value||0)+'"></progress>':'')+(r.kind==='money'?'<h2>'+h(r.amount)+' JOD</h2>':'')+'<div class="tools">'+btn('detail',T('التفاصيل','Details'),r.id)+(r.url?'<a target="_blank" rel="noopener noreferrer" class="button" href="'+h(r.url)+'">↗</a>':'')+'</div>')
}
function collection(k){
 let a=rows(k)
 if(filter)a=a.filter(r=>r.team===filter)
 let extra=''
 if(k==='task')extra=btn('view',view==='board'?T('قائمة','List'):'Kanban','board')
 if(['meeting','event','task','campaign','plan'].includes(k))extra+=btn('view',T('خط زمني','Timeline'),'time')
 if(k==='money')extra+=go('sim')
 if(k==='campaign')a.sort((x,y)=>(x.date||'9999').localeCompare(y.date||'9999'))
 if(k==='post')extra+='<a class="button primary" href="/builder.html?lang='+lang+'">Visual Website Builder</a>'+btn('editor','العربية','ar')+btn('editor','English','en')
 if(k==='score')extra+=btn('rate',T('تقييم شهري','Monthly review'))+(admin?btn('weights',T('الأوزان','Weights')):'')
 if(k==='complaint')extra=''
 let html='<div class="head"><h1>'+L(k)+'</h1><div class="tools">'+extra+(create(k)?btn('add',icon('plus')+L('add'),k,'primary'):'')+'</div></div>'
 if(k==='complaint')html+='<p class="muted">'+T('لا نحفظ اسم المرسل في سجل الشكوى. قد تكشف التفاصيل هويتك. يُستبعد المشكو بحقه من الاطلاع.','Sender name is omitted. Details can reveal identity. The subject is excluded.')+'</p>'
 if(k==='absence'&&D.policy.limit)html+=card(head(T('وصلوا حدّ الغياب المسجّل','Reached absence threshold'))+D.users.filter(u=>a.filter(x=>x.to===u.id&&x.status==='done').length>=D.policy.limit).map(u=>tag(u.name)).join(''))
 if(k==='partner'&&a.length)html+=network(a)
 if(k==='availability'&&(lead()||core))html+=bestDays(a)
 if(k==='campaign'){
 const now=new Date(Date.now()+10800000).toISOString().slice(0,16)
 const ready=a.filter(r=>r.status==='done'&&(!r.date||r.date<=now))
 const later=a.filter(r=>r.status==='done'&&r.date>now)
 html+=card(head(T('جدول النشر بتوقيت عمّان','Publishing queue · Amman'))+tag(T('جاهز الآن ','Ready ')+ready.length)+tag(T('مجدول ','Scheduled ')+later.length)+tag(T('موثّق ','Recorded ')+a.filter(x=>x.receipt).length)+'<p>'+T('انشر من حساب الفرع ثم أرفق رابط المنشور. الجدولة هنا للتذكير.','Share from the chapter account and attach the post URL. Scheduling provides reminders.')+'</p>'+ready.map(x=>btn('detail',h(x.title),x.id)).join(''))
 }
 if(k==='skill')html+=skillTree()
 if(k==='availability')html+='<p>'+T('شارك فترات التفرغ فقط، بدون تفاصيل جدولك الشخصي.','Share free time only. Do not include personal commitments.')+'</p>'
 if(k==='pulse')return html+card(D.pulse?D.pulse.avg+' / 5 · '+D.pulse.count:T('النتائج الإجمالية تظهر للإدارة بعد 5 مشاركات بالشهر.','Aggregate visible to management after five monthly responses.'))
 if(k==='money')html+=card(head(T('صافي المبالغ المسجلة','Net recorded amounts'),'<b>'+a.reduce((s,r)=>s+(+r.amount||0),0).toFixed(2)+' JOD</b>'))
 if(k==='availability'&&(core||lead()))html+='<div class="grid">'+D.users.filter(u=>core||u.team===M.team).map(u=>{const hrs=rows('task').filter(r=>r.to===u.id&&!done(r)).reduce((s,r)=>s+(+r.hours||0),0),free=a.filter(r=>r.owner===u.id&&r.end>=today()).reduce((s,r)=>s+(+r.hours||0),0);return card(head(u.name,tag(hrs+' / '+free+' h'))+'<div style="height:7px;border-radius:8px;margin-top:14px;background:'+(!free?'#8795a1':hrs>free?'#ef6969':hrs>free*.7?'#ffbd38':'#34d6b6')+'"></div>')}).join('')+'</div>'
 if(k==='task'&&view==='board')return html+'<div class="board">'+['open','progress','review','done'].map(s=>card(head(L(s))+a.filter(x=>x.status===s).map(gridCard).join(''))).join('')+'</div>'
 if(view==='time')return html+card(list(a.sort((x,y)=>(x.date||x.deadline||'9999').localeCompare(y.date||y.deadline||'9999'))))
 return html+'<div class="grid">'+(a.map(gridCard).join('')||card(empty()))+'</div>'
}
function screenHTML(){
 const custom=workspaceModule(page);if(custom&&portal==='team'&&vol)return workspaceWidget(custom)
 const title='<h1>'+h(workspaceLabel(page,L(page)))+'</h1>'
 switch(page){
 case 'calendarHQ':return calendarHQ()
 case 'connectHQ':return connections()+(admin?flowStudio():'')
 case 'home':return btn('guide',T('جولة تعريفية','Quick tour'),'0')+(D.assistant?btn('freeAI',T('مساعد الكتابة','Writing assistant')):'')+'<div class="line"><a class="button" href="/live.html">'+T('محادثة واتصال','Chat & calls')+'</a><a class="button primary" href="/chapter.html">'+T('مركز الموافقات','Approvals')+'</a>'+(admin?'<a class="button" href="/chapter.html#studio">CS Studio</a>':'')+'</div>'+dashboard()+workspaceHome()
 case 'people':return head(L(page),btn('requirements',T('شروط العضوية','Membership rules'))+btn('import','Excel')+btn('user',icon('plus')+T('إضافة حساب','Add account'),'','primary'))+'<div class="grid">'+D.users.map(u=>card(head(u.name,tag(u.pending?T('طلب جديد','Pending'):u.active?u.role:T('مجمّد','Frozen')))+'<p>'+h(u.team)+'</p><small>'+h(u.email)+'</small><div class="tools">'+btn('user',L('people'),u.id)+btn('preview','Access Preview',u.id)+(u.id!=='owner'&&u.active?btn('invite',T('رابط التفعيل','Activation link'),u.id,'primary')+btn('revoke',T('إلغاء الجلسات','Revoke sessions'),u.id):'')+'</div>')).join('')+'</div>'
 case 'org':return title+(admin?btn('sandbox','Sandbox Mode'):'')+'<div class="grid">'+teams().map(t=>card(head(t)+D.users.filter(u=>u.team===t&&u.active!==false).map(u=>'<div class="line"><div class="grow">'+h(u.name)+'</div>'+tag(u.role)+(admin?btn('user','↗',u.id):'')+'</div>').join(''))).join('')+'</div>'
 case 'galaxy':return title+'<div class="space" dir="ltr"><canvas></canvas>'+teams().map((t,i,a)=>'<button class="planet" data-act="team" data-id="'+h(t)+'" style="left:'+(50+34*Math.cos(i*6.28/a.length))+'%;top:'+(50+34*Math.sin(i*6.28/a.length))+'%">'+h(t)+'</button>').join('')+'</div>'+head(filter||L('plan'),btn('team',T('الكل','All')))+card(list(R.filter(r=>['goal','plan','project'].includes(r.kind)&&(!filter||r.team===filter))))
 case 'reports':return head(L(page),btn('annual',T('التقرير السنوي','Annual report'))+btn('forecast','Digital Twin')+(admin?btn('handover','Legacy Mode'):'')+btn('print','PDF')+btn('export','CSV'))+report()
 case 'profile':return head(M.name,btn('print','PDF')+(vol&&portal==='team'?btn('portfolio',T('خصوصية الملف','Profile visibility')):''))+(vol&&portal==='team'?portfolioCards():'')+'<p>'+h(M.team)+' · '+h(M.role)+'</p><div class="grid">'+['badge','skill','task'].map(k=>card(head(L(k))+list(rows(k).filter(r=>(r.to||r.owner)===M.id&&r.status==='done')))).join('')+'</div>'
 case 'rank':return title+card(D.users.filter(u=>u.active!==false&&!['Member','Partner'].includes(u.role)).sort((a,b)=>points(b.id)-points(a.id)).map((u,i)=>'<div class="line">'+tag(i+1)+'<b class="grow">'+h(u.name)+'</b>'+tag(level(u.id))+h(points(u.id))+' XP</div>').join(''))
 case 'passport':return title+qrLink({person:M.id})+'<div class="pass"><div class="eyebrow">IEEE CS IU · MEMBER</div><h1>'+h(M.name)+'</h1><b>'+h(M.id.slice(0,8).toUpperCase())+' · '+T('عضوية معتمدة محلياً','Chapter approved')+'</b></div><div class="tools"><a class="button primary" href="'+h(D.community)+'" rel="noreferrer" target="_blank">WhatsApp ↗</a>'+go('course')+go('event')+'</div>'
 case 'audit':return title+card(D.audit.map(x=>'<div class="line">'+h(name(x.actor))+' · '+h(L(x.action))+'<small>'+h(new Date(x.at).toLocaleString())+'</small></div>').join('')||empty())
 case 'security':return title+btn('mfa',T('التحقق بخطوتين','Two-step verification'))+card(head('Emergency Lockdown',btn('lock',D.locked?T('إلغاء القفل','Unlock'):T('تجميد الوصول','Lock'),'','danger'))+'<p>'+T('يمنع وصول باقي الحسابات لبيانات المنصة لحين رفع القفل.','Blocks workspace access for all other accounts until unlocked.')+'</p>'+go('audit'))
 case 'chat':return '<a class="button primary" href="/live.html">'+T('محادثة واتصال مباشر','Chat & calls')+'</a>'+chatTools()+collection(page)
 case 'settings':return title+card(head(T('تفضيلات الإشعارات','Notification preferences'),btn('notificationPrefs',T('تخصيص','Customize')))+['tasks','messages','announcements'].map(k=>'<div class="line"><b class="grow">'+h(notificationLabel(k))+'</b>'+tag(D.notificationPrefs?.[k]===false?'OFF':'ON')+'</div>').join(''))+(D.pushKey&&D.local?card(head('Web Push',btn('testPush',T('اختبار','Test'))+btn('pushOn',T('تفعيل على الجهاز','Enable'))+btn('pushOff',T('إلغاء','Disable')))):'')+card(head(T('تنبيهات الجهاز أثناء فتح المنصة','Device alerts while workspace is open'),btn('alerts',localStorage.getItem(alertsKey())?'ON':'OFF')))+(admin?btn('policy',T('الغياب والامتحانات والنقاط','Attendance, exams & XP'),'','primary'):'')+card('<div class="tools">'+[['','Futuristic'],['light','Light'],['game','Gamified'],['pro','Professional']].map(([v,t])=>btn('theme',t,v)).join('')+'</div>'+input('intro','checkbox','yes',T('إيقاف الترحيب','Disable welcome')).replace('<input','<input '+(localStorage.skipHQ?'checked':''))+(D.local?btn('logout',T('خروج','Sign out'))+btn('revoke',T('تسجيل الخروج من جميع الأجهزة','Revoke all sessions'),M.id)+D.sessions.map(s=>'<p>'+h(s.agent)+' · '+h(new Date(s.created).toLocaleString())+'</p>').join(''):'<a class="button" href="/signout-with-chatgpt?return_to=/">Sign out</a>'))
 case 'inbox':return title+btn('refresh',T('تحديث','Refresh'))+card(list(R.filter(r=>r.to===M.id||r.kind==='announcement'&&r.status==='published'||r.kind==='reply'&&R.find(p=>p.id===r.parent)?.owner===M.id).slice(0,60)))
 case 'sim':return title+card('<form id="sim">'+input('fund','number',0,T('التمويل المتاح','Funding'))+input('fixed','number',0,T('التكاليف الثابتة','Fixed costs'))+input('cost','number',5,T('تكلفة المشارك','Per participant'))+input('count','number',100,T('عدد المشاركين','Participants'))+input('sponsor','number',100,T('قيمة باقة الرعاية','Sponsorship package'))+'</form><div id="result"></div>')
 case 'arena':return title+'<a class="button" rel="noopener noreferrer" target="_blank" href="/lab.html">JavaScript Lab ↗</a>'+arenaView()
 default:return collection(page)
 }
}
function add(k){
 const general=['plan','project','goal','meeting','announcement','file','event','course','chat','idea','decision'].includes(k)
 const choose=core&&k!=='complaint'&&k!=='pulse'
 let content=choose?select('team',teams().concat(general?[['*',T('عام للمتطوعين','All volunteers')],['core',T('الكور تيم فقط','Core only')]]:[]),M.team):''
 if(k==='availability')content+=select('tag',[['private',T('أنا فقط','Only me')],['shared',T('قائد فريقي والكور تيم','Team lead and core')]],'private',T('من يرى التفرّغ؟','Availability visibility'))
 if(k==='pulse')content+=select('value',[1,2,3,4,5].map(n=>[String(n),String(n)]),'3',T('رضاك عن تجربة التطوع هذا الشهر من 5','How satisfied are you this month out of 5?'))
 else{
 if(k==='absence')content+='<p>'+T('سجّل الغياب غير المبرر فقط. يُحتسب بعد الاعتماد.','Only approved unexcused absences count.')+'</p>'
 if(k==='complaint')content+='<p>'+T('لا تكتب بيانات تدل عليك. اختار الشخص المشكو بحقه لاستبعاده.','Omit identifying details. Choose the subject for exclusion.')+'</p>'
 content+=input('title','text','',L('title'),true)
 if(k!=='availability')content+='<label>'+L('text')+'<textarea name="text" maxlength="3000"></textarea></label>'
 for(const f of defs[k].split(' ')){
 if(k==='event'&&f==='count')content+=input('count','number',0,T('عدد المقاعد (صفر لغير المحدود)','Capacity (0 for unlimited)'))
 else if(f==='to')content+=select('to',[['',k==='chat'?T('قناة التيم','Team channel'):'—'],...(k==='chat'?(D.channels||[]).map(g=>['group:'+g.id,'# '+g.name]):[]),...D.users.filter(u=>u.active!==false&&(k!=='task'||core||u.team===M.team)).map(u=>[u.id,u.name+' · '+u.team])],'',k==='complaint'?T('المشكو بحقه','Exclude subject'):k==='task'?T('المسؤول','Assignee'):L(f))
 else if(f==='parent')content+=select(f,[['','—'],...rows('project').map(r=>[r.id,r.title])])
 else if(k==='decision'&&f==='tag')content+=select('tag',[['open',T('علني','Open')],['secret',T('مخفي عن المشاركين','Anonymous to voters')],['project',T('علني مع إنشاء مشروع باعتماد المالك','Open with project on owner approval')]],'open',L('vote'))
 else if(k==='decision'&&f==='priority')content+=select('priority',[['normal',T('المخوّلون','Approvers')],['chair',T('الرئيس فقط','Chair only')]],'normal',T('الاعتماد','Approval'))
 else if(k==='decision'&&['target','count'].includes(f))content+=input(f,'number',f==='target'?51:1,f==='target'?T('نسبة الموافقة المطلوبة %','Approval %'):T('النصاب','Quorum'))
 else if(k==='event'&&f==='tag')content+=select('tag',[['',T('عادي','Normal')],['project',T('أنشئ مشروعاً عند اعتماد المالك','Create project on owner approval')],['takeover',T('ثيم الفعالية حتى تاريخ النهاية','Event takeover until end date')]],'',T('إجراء النشر','Publication action'))
 else if(f==='priority')content+=select(f,ar?['عادية','متوسطة','عاجلة']:['Normal','Medium','Urgent'])
 else if(f==='audience')content+=select(f,['internal','members',...(['event','post'].includes(k)?['public']:[])])
 else content+=input(f,['date','end','deadline'].includes(f)?(f==='date'&&['meeting','event','campaign','announcement'].includes(k)?'datetime-local':'date'):['amount','hours','target','value'].includes(f)?'number':f==='url'?'url':'text','',f==='amount'?T('المبلغ بالدينار (المصروف بالسالب)','JOD (negative for expenses)'):L(f),['amount','value'].includes(f)||false)
 }
 }
 dialog(L(k),content,x=>save({...x,action:'create',kind:k,title:k==='pulse'?'Pulse':x.title}))
}
function user(id){
 const u=D.users.find(x=>x.id===id)||{name:'',email:'',team:'',role:'Team Member',active:true,rights:[]}
 const c=(key,label,on)=>'<label><input type="checkbox" name="'+key+'" '+(on?'checked':'')+'> '+h(label)+'</label>'
 dialog(L('people'),'<p class="muted">'+T('احفظ الحساب، ثم أنشئ رابط تفعيل شخصي من بطاقة العضو. تعديل الحساب يُلغي الجلسات والدعوات السابقة.','Save the account, then generate an activation link. Editing an account revokes sessions and invitations.')+'</p>'+input('name','text',u.name,L('name'),true)+input('email','email',u.email,L('email'),true).replace('<input','<input '+(id?'readonly':''))+select('role',D.roles,u.role)+input('team','text',u.team,L('team'),true).replace('<input','<input list="teamlist"')+'<datalist id="teamlist">'+teams().map(t=>'<option value="'+h(t)+'">').join('')+'</datalist>'+c('active',T('حساب مفعّل','Active'),u.active)+c('noVoice',T('تعطيل الأوامر الصوتية','Disable voice commands'),u.noVoice)+c('noAcademy',T('تعطيل الأكاديمية والتحديات','Disable academy and challenges'),u.noAcademy)+c('ieee','IEEE',u.ieee)+input('ieeeExpiry','date',u.ieeeExpiry||'',T('انتهاء عضوية IEEE','IEEE expiry'))+c('member',T('عضوية CS معتمدة','Approved CS member'),u.member)+input('expiry','date',u.expiry||'',T('انتهاء عضوية CS','CS expiry'))+'<h3>'+L('rights')+'</h3>'+[...rights,'reports'].map(p=>c('grant'+p,L(p),u.rights.includes(p))).join(''),x=>{if(x.role==='Member'&&!x.member)throw Error(T('اعتمد العضوية أولاً','Approve membership first'));return save({action:'user',id,email:x.email,name:x.name,role:x.role,team:x.team,expiry:x.expiry,noVoice:!!x.noVoice,noAcademy:!!x.noAcademy,ieee:!!x.ieee,ieeeExpiry:x.ieeeExpiry,member:!!x.member,active:!!x.active,rights:[...rights,'reports'].filter(p=>x['grant'+p])})})
}
function detail(id){
 const r=R.find(x=>x.id===id)
 if(!r)return
 let html='<div class="line">'+tag(L(r.status))+' '+h(r.team)+' · '+h(name(r.owner))+'</div><p style="white-space:pre-wrap;overflow-wrap:anywhere">'+h(r.text)+'</p>'
 for(const f of ['to','parent','priority','tag','date','end','deadline','hours','value','target','amount','place','speaker','audience'])if(r[f])html+='<div class="line">'+L(f)+' · '+h(f==='to'?name(r.to):f==='parent'?R.find(p=>p.id===r.parent)?.title||'—':L(r[f]))+'</div>'
 if(r.url)html+='<a class="button" target="_blank" rel="noreferrer" href="'+h(r.url)+'">↗ '+L('url')+'</a>'
 let states=[]
 const full=admin||access(r.kind)||core&&!['complaint','money','post','link','campaign','decision','score','badge','partner'].includes(r.kind)||lead()&&M.team===r.team&&create(r.kind)
 if(['post','announcement','course','event'].includes(r.kind)){if(access('publish'))states=['published','draft','closed',...(r.kind==='event'?['live']:[])]}
 else if(r.kind==='meeting'&&full)states=['live','closed','open']
 else if(full)states=['open','progress','review','done','rejected']
 else if(r.kind==='task'&&r.to===M.id&&!done(r))states=['progress','review']
 if(r.kind==='chat'&&(r.channel||r.to))html+='<a class="button primary" href="/live.html?to='+encodeURIComponent(r.channel?'group:'+r.channel:r.owner===M.id?r.to:r.owner)+'">'+T('فتح المحادثة والاتصال','Open chat & calls')+'</a>'
 if(r.kind==='chat')html+=(r.channelTitle?'<p># '+h(r.channelTitle)+'</p>':'')+chatMedia(r)
 if(r.kind==='campaign'&&r.date&&r.status==='done')html+=btn('calendar',T('أضف موعد النشر للتقويم','Add publishing date to calendar'),id)
 if(r.kind==='task'&&r.deadline||r.kind==='campaign'&&r.date)html+=btn('calendar',T('تذكير في تقويم الهاتف','Calendar reminder'),r.id)
 if(r.kind==='campaign'){
 states=states.filter(s=>s!=='done')
 if(access('publish'))states.push('done')
 if(r.receipt){states=[];html+='<a class="button" target="_blank" rel="noopener noreferrer" href="'+h(r.receipt)+'">'+T('رابط المنشور','Post link')+' ↗</a> '+h(name(r.sharedBy))}
 if(r.status==='done'&&access('campaign'))html+=btn('receipt',T('توثيق رابط النشر','Record post URL'),id)+btn('shareCampaign',T('مشاركة المنشور المعتمد','Share approved post'),id)
 }
 if(r.kind==='money'&&!access('moneyApprove'))states=states.filter(s=>!['done','rejected'].includes(s))
 html+='<div class="tools" style="margin-block:16px">'+states.filter(s=>s!==r.status).map(s=>btn('state',L(s),id+'|'+s,s==='done'||s==='published'?'primary':'')).join('')+'</div>'
 if(r.kind==='badge'&&r.status==='done'&&r.to)html+=qrLink({person:r.to,badge:r.id})+btn('certificate',T('عرض الشهادة','View certificate'),id)
 if(access('badge')&&['meeting','event','course'].includes(r.kind)&&portal==='team')html+=btn('issue',T('اعتماد الشهادات','Issue certificates'),id)
 if(['file','task','project','meeting','partner','decision','money','ticket','course','event','chat','campaign'].includes(r.kind))html+=vault(r,full||mineRecord(r))
 if(full&&defs[r.kind]&&!['complaint','pulse','chat'].includes(r.kind))html+=btn('versions',T('الإصدارات','Versions'),id)
 if(['decision','idea','meeting'].includes(r.kind)&&create('task'))html+=btn('convert',T('إنشاء مهمة من السجل','Create related task'),id)
 if(r.kind==='task')html+=head(T('المهام الفرعية','Subtasks'),create('task')?btn('subtask','+',id):'')+kids(r,'task').map(line).join('')
 if(r.kind==='project')html+=list(rows('task').filter(t=>t.parent===id))
 if(['meeting','event'].includes(r.kind)){
 html+=(r.date?btn('calendar',T('إضافة للتقويم','Add to calendar'),id):'')
 const seats=kids(r,'rsvp').sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id)),seat=seats.findIndex(x=>x.owner===M.id)
 html+=tag(seats.length+' / '+(Number(r.count)||'∞'))
 if(seat<0&&['open','published','live'].includes(r.status))html+=btn('child',r.count>0&&seats.length>=r.count?T('قائمة الانتظار','Waitlist'):L('rsvp'),id+'|rsvp')
 if(seat>=0)html+=tag(r.count>0&&seat>=r.count?T('انتظار رقم ','Waitlist #')+(seat+1-r.count):T('مقعد رقم ','Seat #')+(seat+1))+(!['closed','live'].includes(r.status)?btn('cancelSeat',T('إلغاء الحجز','Cancel seat'),id):'')
 if(full)html+=seats.map((s,i)=>'<div class="line">'+h(name(s.owner))+tag(r.count>0&&i>=r.count?'Waitlist':'#'+(i+1))+'</div>').join('')
 if(r.status==='live')html+=btn('child',L('checkin'),id+'|checkin','primary')
 if(full)html+=btn('live',r.kind==='meeting'?'Meeting Mode':'Event Live Mode',id)
 }
 if(['idea','decision'].includes(r.kind))html+=[['yes','✓'],['no','✕']].map(([v,x])=>btn('child',x+' '+kids(r,'vote').filter(a=>a.value===v).length,id+'|vote|'+v)).join(' ')
 if(r.kind==='announcement'&&r.status==='published')html+=btn('child',L('ack'),id+'|ack')+tag(kids(r,'ack').length)
 if(r.kind==='course'&&r.status==='published'){
 const v=D.progress.find(x=>x.course===id)?.progress||0
 html+=kids(r,'enroll').some(x=>x.owner===M.id)?'<div class="line"><progress max="100" value="'+v+'"></progress>'+v+'% '+btn('study',T('تحديث','Update'),id)+'</div>':btn('child',L('enroll'),id+'|enroll')
 }
 const replies=vol&&portal==='team'&&!['complaint','reply','vote','checkin','rsvp','enroll'].includes(r.kind)
 if(replies)html+=kids(r,'reply').reverse().map(x=>'<div class="line">'+h(name(x.owner))+' · '+h(x.title)+(x.url?'<a href="'+h(x.url)+'" target="_blank" rel="noreferrer">↗</a>':'')+'</div>').join('')+input('title','text','',L('reply'),true)+input('url','url')
 if(full&&!id.startsWith('reward-')&&defs[r.kind]&&!['complaint','pulse','chat'].includes(r.kind))html+=btn('edit',T('تعديل','Edit'),id)
 if(admin||r.owner===M.id&&['chat','availability'].includes(r.kind))html+=btn('remove',T('حذف','Delete'),id,'danger')
 dialog(r.title,html,replies?x=>save({...x,action:'create',kind:'reply',parent:id}):null)
}
function jump(k){
 if(!can(k))return
 modal.close();page=k;filter='';view='list';render();scrollTo(0,0)
 if(k==='sim')simulate()
}
function simulate(){
 const f=new FormData($('#sim')),n=k=>Math.max(0,Number(f.get(k))||0)
 $('#result').innerHTML=[.8,1,1.2].map(s=>{const total=(n('fixed')+n('cost')*n('count'))*s,gap=Math.max(0,total-n('fund'));return '<div class="line">'+tag(Math.round(s*100)+'%')+'<div>'+total.toFixed(2)+' JOD · '+T('العجز ','Gap ')+gap.toFixed(2)+'<br>'+T('عدد الرعاة ','Sponsors ')+(n('sponsor')?Math.ceil(gap/n('sponsor')):'—')+'</div></div>'}).join('')
}
function search(q=''){
 let a=Object.keys(labels).filter(k=>[...groups.flatMap(g=>g[1].split(' ')),'passport'].includes(k)&&can(k)&&k!=='passport'&&labels[k].toLowerCase().includes(q.toLowerCase()))
 $('#matches').innerHTML='<div class="tools">'+a.map(k=>go(k)).join('')+'</div>'+list(R.filter(r=>(r.title+' '+r.text).toLowerCase().includes(q.toLowerCase())).slice(0,15))
}
function csv(){
 const data=[['Team','Task','Status','Deadline','Hours'],...rows('task').map(r=>[r.team,r.title,r.status,r.deadline,r.hours])]
 const url=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(x=>'"'+String(x).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}))
 const a=document.createElement('a');a.href=url;a.download='CS-IU-tasks.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]')
 if(!b){if(!e.target.closest('aside'))$('aside')?.classList.remove('open');return}
 const {act,id}=b.dataset
 try{
 switch(act){
 case 'openGroup':{
 const g=D.channels.find(c=>c.id===id);if(!g)break
 dialog('# '+h(g.name),'<div style="overflow:auto;max-height:45vh">'+rows('chat').filter(r=>r.channel===id).map(r=>'<small>'+h(name(r.owner))+'</small>'+line(r)).join('')+'</div><textarea required maxlength="3000" name="body" placeholder="رسالة"></textarea>',async x=>{await api({action:'create',kind:'chat',title:x.body,to:'group:'+id});modal.close();await load();document.querySelector('[data-act="openGroup"][data-id="'+id+'"]')?.click()})
 break}
 case 'guide':guideStep(Number(id));break
 case 'recordNote':await recordNote(id);break
 case 'fromChat':{
 const message=R.find(r=>r.id===id&&r.kind==='chat')
 if(message&&create('task')){
 add('task');modal.querySelector('[name=title]').value=message.title
 const note=modal.querySelector('[name=text]');if(note)note.value=message.text||''
 }
 break}
 case 'saveChat':{
 const k='mark:'+M.id+':'+id
 if(localStorage.getItem(k))localStorage.removeItem(k);else localStorage.setItem(k,'1')
 modal.close();render();break}
 case 'chatSearch':{
 dialog(L('chat'),'<input id="chatTerm" type="search"><div id="chatHits"></div>')
 $('#chatTerm').oninput=e=>$('#chatHits').innerHTML=rows('chat').filter(r=>(r.title+' '+r.text+' '+name(r.owner)).toLowerCase().includes(e.target.value.toLowerCase())).slice(0,50).map(line).join('')
 break}
 case 'requirements':requirementsUI();break
 case 'portfolio':portfolioUI();break
 case 'shareCampaign':{
 const r=R.find(x=>x.id===id&&x.kind==='campaign'&&x.status==='done')
 if(!r||!access('campaign')||r.date&&r.date>new Date(Date.now()+10800000).toISOString().slice(0,16))break
 const text=[r.title,r.text,r.url].filter(Boolean).join('\n')
 if(navigator.share)await navigator.share({text})
 else{await navigator.clipboard.writeText(text);toast(T('تم نسخ المنشور','Post copied'))}
 break}
 case 'quiz':quiz(+id);break
 case 'flows':preferences();break
 case 'runFlow':await save({action:'runFlow',id});break
 case 'runCampaignFlow':await save({action:'runCampaignFlow',id});break
 case 'runReminders':{const r=await api({action:'runReminders'});await load();toast(T('تم إنشاء ','Created ')+r.created+T(' تذكير',' reminders'));break}
 case 'applyDraft':{
 const draft=$('#aiResult').value.trim()
 if(!draft||!create(id))break
 add(id)
 modal.querySelector('[name=title]').value=draft.split('\n')[0].slice(0,100)
 const text=modal.querySelector('[name=text]');if(text)text.value=draft.slice(0,3000)
 break}
 case 'freeAI':freeAIUI();break
 case 'copyAI':await navigator.clipboard.writeText($('#aiResult').value);toast(T('تم النسخ','Copied'));break
 case 'testPush':await api({action:'testPush'});toast(T('أُرسل طلب الاختبار','Test queued'));break
 case 'receipt':{
 const item=R.find(x=>x.id===id)
 dialog(T('توثيق النشر اليدوي','Record manual publication'),input('link','url','','Instagram / LinkedIn',true),x=>save({...x,action:'receipt',id,rev:item.rev}))
 break}
 case 'pushOn':case 'pushOff':await pushDevice(act==='pushOff');break
 case 'alerts':await toggleAlerts();break
 case 'notificationPrefs':notificationPrefsUI();break
 case 'bookDay':add('meeting');modal.querySelector('[name=date]').value=id+'T12:00';break
 case 'subtask':{const r=R.find(a=>a.id===id);add('task');const parent=modal.querySelector('[name=parent]');parent.add(new Option(r.title,id,true,true));if(modal.querySelector('[name=team]'))modal.querySelector('[name=team]').value=r.team;break}
 case 'month':offset+=Number(id);render();break
 case 'sendInvite':{if(confirm(T('إرسال الرابط الشخصي إلى بريد العضو؟','Send private link to member email?'))){await api({action:'emailInvite',id,code:$('#inviteURL').value.split('#activate=')[1]});toast(T('تم الإرسال','Sent'))}break}
 case 'ai':assistantDialog();break
 case 'versions':await versions(id);break
 case 'convert':{const r=R.find(x=>x.id===id);add('task');modal.querySelector('[name=title]').value=r.title;modal.querySelector('[name=text]').value=L(r.kind)+' · '+r.title+'\n'+r.text;break}
 case 'study':dialog(L('course'),input('percent','number',D.progress.find(x=>x.course===id)?.progress||0,T('نسبة الإنجاز الذاتية %','Self-reported completion %')),x=>save({...x,action:'progress',id}));break
 case 'upload':await transfer(id);break
 case 'restoreFile':await transfer(...id.split('|'));break
 case 'annual':annual();break
 case 'calendar':downloadCalendar(id);break
 case 'cancelSeat':if(confirm(T('إلغاء الحجز؟','Cancel seat?')))await save({action:'cancelSeat',id});break
 case 'certificate':certificate(id);break
 case 'issue':if(confirm(T('اعتماد شهادات الحضور أو إتمام الدورة حسب التقدم المسجّل؟ حتى 40 شهادة بالدفعة.','Approve certificates based on check-in or reported completion? Up to 40 at a time.'))){let d=await api({action:'issue',id});modal.close();await load();toast(T('شهادات جديدة ','Issued ')+d.issued)}break
 case 'editor':editor(id);break
 case 'publishWeb':if(confirm(T('نشر المسودة على الصفحة الرسمية؟','Publish this live?')))await save({action:'siteCopy',lang:id,publish:true,rev:D.siteCopy['draft:'+id]?.rev});break
 case 'oldWeb':editor(id,true);break
 case 'rate':rate();break
 case 'weights':rate(true);break
 case 'invite':await invitePerson(id);break
 case 'revoke':if(confirm(T('إلغاء الجلسات والدعوات؟','Revoke sessions and invites?')))await save({action:'revoke',id});break
 case 'copyInvite':$('#inviteURL').select();await navigator.clipboard.writeText($('#inviteURL').value);toast(T('تم النسخ','Copied'));break
 case 'mfa':mfaForm();break
 case 'offlineDraft':draftLocal();break
 case 'chairLocal':localChair();break
 case 'agenda':{
 if(!admin)break
 const draft=$('#agendaDraft').value
 modal.close();add('meeting')
 modal.querySelector('[name=title]').value=T('اجتماع متابعة الفرع','Chapter follow-up')
 modal.querySelector('[name=text]').value=draft
 break}
 case 'briefing':dailyReview();break
 case 'logout':await api({action:'logout'});location.replace('/hq/');break
 case 'close':modal.close();break
 case 'go':jump(id);break
 case 'refresh':await load();break
 case 'menu':$('aside').classList.toggle('open');break
 case 'lang':localStorage.lang=ar?'en':'ar';location.assign('/hq/?lang='+localStorage.lang+location.hash);break
 case 'switch':portal=portal==='member'?'team':'member';page='';await load();break
 case 'theme':localStorage.styleHQ=id;render();break
 case 'team':filter=id;render();break
 case 'view':view=view===id?'list':id;render();break
 case 'add':if(create(id))add(id);break
 case 'edit':edit(id);break
 case 'policy':policyForm();break
 case 'forecast':forecast();break
 case 'handover':handover();break
 case 'legacy':exportLegacy();break
 case 'sandbox':sandbox();break
 case 'import':importPeople();break
 case 'user':user(id);break
 case 'detail':detail(id);break
 case 'print':print();break
 case 'export':csv();break
 case 'preview':{let u=D.users.find(x=>x.id===id);const p=await api({action:'previewAccess',id});dialog('Access Preview',card(head(T('السجلات المتاحة','Visible records'),tag(p.active?T('نشط','Active'):T('مقيّد','Restricted')))+Object.entries(p.counts).map(([k,v])=>'<div class="line"><span class="grow">'+h(L(k))+'</span>'+tag(v)+'</div>').join(''))+card(head(u.name)+tag(u.role)+' · '+h(u.team)+'<p>'+T('صلاحيات إضافية','Additional rights')+'</p>'+u.rights.map(k=>tag(L(k))).join(' ')+'<p>'+T('عضوية CS','CS member')+' '+(u.member?'✓':'—')+'</p>'));break}
 case 'state':{const [key,status]=id.split('|');if(status==='published'&&!confirm(T('اعتماد النشر للجمهور المحدد؟','Publish to selected audience?')))return;await save({action:'state',id:key,status});break}
 case 'child':{let [parent,kind,value]=id.split('|');await save({action:'create',kind,parent,value,title:L(kind)});break}
 case 'remove':case 'lock':if(confirm(T('تأكيد الإجراء؟','Confirm action?')))await save({action:act,id});break
 case 'play':{
 const preview=$('#previewHTML')
 preview.srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src '+String.fromCharCode(39)+'none'+String.fromCharCode(39)+';style-src '+String.fromCharCode(39)+'unsafe-inline'+String.fromCharCode(39)+'"><body style="background:white">'+$('#htmlEditor').value
 break}
 case 'answer':toast(id==='10'?T('إجابة صحيحة!','Correct!'):T('جرّب مرة ثانية','Try again'));break
 case 'live':{let r=R.find(x=>x.id===id);dialog(r.title,'<div class="hero"><h1 id="clock">00:00</h1><h2>'+h(r.text)+'</h2></div><div id="liveqr"></div><div id="attendance"></div>');if(r.status==="live")liveQR(id);let t=Date.now(),last=0;clearInterval(window.liveTimer);window.liveTimer=setInterval(async()=>{if(!$('#clock')||!modal.open){clearInterval(window.liveTimer);return}$('#clock').textContent=new Date(Date.now()-t).toISOString().slice(11,19);if(Date.now()-last>8000){last=Date.now();try{let data=await api(),a=data.records.filter(x=>x.kind==='checkin'&&x.parent===id);if($('#attendance'))$('#attendance').innerHTML=head(L('checkin'),tag(a.length))+a.map(x=>'<div class="line">'+h(name(x.owner))+'</div>').join('')}catch{modal.close()}}},500);break}
 case 'quick':dialog(T('إجراء سريع','Quick actions'),'<div class="grid">'+Object.keys(defs).filter(create).map(k=>btn('add',icon(family[k])+L(k),k)).join('')+'</div>');break
 case 'search':dialog(L('search'),input('query','search')+(!M.noVoice&&(window.SpeechRecognition||window.webkitSpeechRecognition)?btn('voice',T('بحث صوتي','Voice search')):'')+'<div id="matches"></div>');search();$('input[name=query]').focus();break
 case 'voice':{if(M.noVoice)break;let s=new (window.SpeechRecognition||window.webkitSpeechRecognition)();s.lang=ar?'ar-JO':'en-US';s.onresult=e=>{let q=e.results[0][0].transcript;if($('#matches')){
 const dest=groups.flatMap(g=>g[1].split(' ')).find(k=>can(k)&&labels[k]?.split('|').some(n=>n&&q.toLowerCase().replace(/^(افتح|open) /i,'').trim()===n.toLowerCase()))
 if(dest){modal.close();jump(dest)}else{$('input[name=query]').value=q;search(q)}
 }};s.start();break}
 }
 }catch(err){toast(err.message)}
})
document.addEventListener('input',e=>{if(e.target.name==='query')search(e.target.value);if(e.target.closest('#sim'))simulate();if(e.target.name==='intro')localStorage.skipHQ=e.target.checked?'yes':''})
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&M&&!modal.open){e.preventDefault();$('[data-act=search]').click()}})
if(!new URLSearchParams(location.search).has('studio-preview')&&'serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js',{scope:'/hq/'}).catch(()=>{})
;(location.hash.startsWith('#activate=')?Promise.reject(Error('signin')):load()).then(()=>{
 if(workspacePreview)return; if(M&&qrAction())return;
 if(M&&new URLSearchParams(location.search).get('return')==='live'){location.replace('/live.html');return} if(!M||localStorage.skipHQ||localStorage.welcome===today()||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 localStorage.welcome=today()
 const welcome=document.createElement('div')
 welcome.style.cssText='position:fixed;inset:0;background:radial-gradient(circle,#123b52,#071426);color:white;z-index:12;display:grid;place-content:center;text-align:center;gap:18px;animation:enter .45s'
 welcome.innerHTML='<div class="eyebrow">IEEE CS IU · '+h(M.role)+'</div><h1>'+h(M.name)+'</h1><button>'+T('دخول','Enter')+' ↗</button>'
 welcome.onclick=()=>welcome.remove();document.body.append(welcome);setTimeout(()=>welcome.remove(),localStorage.hqVisited?1100:2100);localStorage.hqVisited='1'
}).catch(e=>{loginScreen();if(e.message!=='signin')document.querySelector('#loginMsg').textContent=e.message})
function edit(id){
 let r=R.find(x=>x.id===id)
 const keys=(defs[r.kind]||'').split(' ').filter(x=>x&&!['to','parent','audience'].includes(x))
 dialog(T('تعديل السجل','Edit record'),input('title','text',r.title,L('title'),true)+'<label>'+L('text')+'<textarea name="text">'+h(r.text)+'</textarea></label>'+keys.map(k=>input(k,k==='url'?'url':['amount','hours','target','value'].includes(k)?'number':'text',r[k])).join('')+(['event','course','post','announcement'].includes(r.kind)?'<p>'+T('بعد التعديل يرجع المحتوى لمسودة للمراجعة.','Changes reset publishing approval.')+'</p>':''),x=>save({...x,id,action:'edit',rev:r.rev}))
}
function forecast(){
 dialog(T('محاكاة ضغط العمل','Capacity forecast'),'<p class="muted">'+T('مقارنة الساعات الإضافية بالساعات المتاحة في الفترات المسجّلة. ما بتتغيّر المهام الفعلية.','Compares proposed hours to recorded availability. No changes are saved.')+'</p>'+select('group',teams(),M.team,L('team'))+input('extra','number',10,T('ساعات المشروع الإضافية','Additional project hours'))+'<div id="forecast"></div>')
 const f=modal.querySelector('form')
 f.oninput=()=>{
 let a=new FormData(f),t=a.get('group'),extra=Math.max(0,+a.get('extra')),load=rows('task').filter(x=>x.team===t&&!done(x)).reduce((n,x)=>n+(Number(x.hours)||0),0),free=rows('availability').filter(x=>x.team===t&&x.end>=today()).reduce((n,x)=>n+(Number(x.hours)||0),0)
 $('#forecast').innerHTML=card(head(t,tag((load+extra)+' / '+free+' h'))+metricsHours(load+extra,free)+'<p>'+(free?T('العجز بالساعات ','Shortfall in hours ')+Math.max(0,load+extra-free):T('ما في ساعات تفرّغ مسجّلة','No capacity data'))+'</p>')
 };f.oninput()
}
function metricsHours(x,y){return '<progress max="'+(y||1)+'" value="'+x+'"></progress>'}
function handover(){
 const keys=['project','plan','goal','event','decision','file','partner','meeting']
 dialog('Legacy Mode · Handover','<p>'+T('مسودة داخلية. راجعها قبل مشاركتها.','Internal draft. Review before sharing.')+'</p>'+btn('legacy',T('تنزيل ملف التسليم','Export handover'))+keys.map(k=>head(L(k),tag(rows(k).length))).join(''))
}
function exportLegacy(){
 const text=['IEEE CS IU · '+today(),...['project','plan','goal','event','decision','file','partner','meeting'].flatMap(k=>['\n## '+L(k),...rows(k).map(r=>[r.title,r.team,r.status,r.date,r.text,r.url].filter(Boolean).join(' · '))])].join('\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='IEEE-CS-IU-Handover.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function sandbox(){
 dialog('Sandbox · '+L('org'),select('who',D.users.map(u=>[u.id,u.name]),M.id,L('name'))+select('dest',teams(),M.team,L('team'))+'<div id="change"></div>')
 const f=modal.querySelector('form')
 f.oninput=()=>{let a=new FormData(f),u=D.users.find(x=>x.id===a.get('who')),to=a.get('dest')
 $('#change').innerHTML=card(head(T('معاينة فقط','Preview only'))+'<p>'+h(u.team)+' → '+h(to)+'</p>'+T('مهام مفتوحة تحتاج مراجعة','Open tasks to review')+list(rows('task').filter(r=>r.to===u.id&&!done(r)))+'<p>'+T('الملفات التي لن يراها كعضو عادي','Files unavailable as ordinary member')+' · '+rows('file').filter(r=>r.team===u.team&&r.team!==to).length+'</p>')}
 f.oninput()
}
function importPeople(){
 dialog(T('استيراد أعضاء من Excel','Import from Excel'),'<p>'+T('انسخ الأعمدة من Excel والصقها بالترتيب التالي، بدون صف العناوين. الحسابات الجديدة متطوعون بلا صلاحيات إضافية.','Paste columns without headers. New volunteers have no extra rights.')+'</p><p dir="ltr">Name · Email · Team</p><textarea name="people" required dir="ltr"></textarea><div id="count"></div>',async x=>{
 let batch=x.people.trim().split(/\r?\n/).map(line=>line.split('\t').map(x=>x.trim()))
 if(batch.length>100||batch.some(a=>a.length!==3||!a[0]||!a[2]||!/^\S+@\S+\.\S+$/.test(a[1])))throw Error(T('راجع الأعمدة. الحد 100 شخص.','Check columns. Limit 100.'))
 if(!confirm(T('تأكيد عدد الحسابات','Confirm accounts')+' · '+batch.length))return
 let count=0
 for(const [name,email,team] of batch){try{await api({action:'user',role:'Team Member',name,email,team,active:true});count++}catch{}$('#count').textContent=count+' / '+batch.length}
 await load();modal.close();toast(count+' / '+batch.length)
 })
}
function policyForm(){
 const p=D.policy
 dialog(T('إعدادات الفرع','Chapter policy'),input('limit','number',p.limit||0,T('حدّ الغياب بدون عذر (0 لتعطيله)','Absence limit (0 disables)'))+input('bonus','number',p.bonus||0,T('نقاط تلقائية لكل مهمة معتمدة','Automatic XP per approved task'))+select('team',[['*',T('كل التيمات','Every team')],...teams()],p.team||'*')+input('end','date',p.end||'',T('آخر يوم امتحانات (اتركه فارغاً لإيقاف الوضع)','Last exam day (clear to disable)')),x=>save({...x,action:'policy'}))
}
function qrLink(data){
 const url=new URL('/hq/',location.origin)
 url.search=new URLSearchParams(data)
 const qr=new QRCode(0,0)
 qr.addData(url.href);qr.make()
 let path=''
 for(let y=0;y<qr.moduleCount;y++)for(let x=0;x<qr.moduleCount;x++)if(qr.isDark(y,x))path+='M'+x+' '+y+'h1v1h-1z'
 return '<div style="text-align:center;margin:14px"><svg aria-label="QR" viewBox="-4 -4 '+(qr.moduleCount+8)+' '+(qr.moduleCount+8)+'" width="202" height="202" shape-rendering="crispEdges" style="background:white"><path fill="#07121f" d="'+path+'"/></svg></div>'
}
function qrAction(){
 const q=Object.fromEntries(new URLSearchParams(location.search))
 if(q.person){
 api({action:'verify',person:q.person,badge:q.badge}).then(x=>dialog('✓ '+x.name,card(head(x.title,tag(x.date||'CS IU'))))).catch(e=>dialog(L('verify'),h(e.message)))
 return true
 }
 if(q.session&&q.token){
 const r=D.records.find(x=>x.id===q.session)
 if(r)dialog(L('checkin'),head(r.title),()=>save({action:'create',kind:'checkin',title:'QR',parent:q.session,token:q.token}))
 else toast(T('الفعالية غير متاحة','Not available'))
 return true
 }
}
async function liveQR(id){
 const node=$('#liveqr')
 if(!node)return
 try{const x=await api({action:'code',id});node.innerHTML=qrLink({session:id,token:x.token});setTimeout(()=>{if(node.isConnected&&modal.open)liveQR(id)},50000)}catch{node.textContent=T('رمز الحضور غير متاح','Check-in code unavailable')}
}
function playground(){
 return card(head('HTML + CSS',btn('play',T('تشغيل','Run'),'','primary'))+'<div class="split"><textarea id="htmlEditor" dir="ltr" spellcheck="false" style="font:15px monospace;min-height:200px">&lt;style&gt;h1{color:#095379;font:700 32px system-ui}&lt;/style&gt;\n&lt;h1&gt;Hello, CS IU!&lt;/h1&gt;</textarea><iframe title="HTML preview" id="previewHTML" sandbox="" style="width:100%;height:200px;background:white;border:0;border-radius:14px"></iframe></div>')
}
function loginScreen(){
 const code=new URLSearchParams(location.hash.slice(1)).get('activate')||''
 document.body.className=''
 M=null;R=[];D=null;modal.close()
 root.innerHTML='<div class="login"><div class="card"><div class="logo"><img src="/brand/cs-iu-icon-512.png"><strong>IEEE CS IU</strong>'+btn('lang',ar?'EN':'عربي')+'</div><div class="eyebrow">Isra University · Workspace</div><h1>'+ (code?T('فعّل حسابك','Activate your account'):T('أهلاً بعودتك','Welcome back'))+'</h1><p class="muted">'+(code?T('استخدم الإيميل المسجّل لدى الفرع وأنشئ كلمة مرور خاصة بك.','Use your invited email and choose a new password.'):T('بوابة المتطوعين وأعضاء جمعية الحاسوب','Volunteer and CS member portal'))+'</p><form id="auth">'+input('email','email','',L('email'),true).replace('<input','<input autocomplete="username"')+input('password','password','',T('كلمة المرور','Password'),true).replace('<input','<input minlength="12" autocomplete="'+(code?'new-password':'current-password')+'"')+(code?'<small>'+T('12 حرف على الأقل، بحد أقصى 72 بايت.','At least 12 characters, up to 72 bytes.')+'</small>'+input('again','password','',T('تأكيد كلمة المرور','Repeat password'),true)+'<label><input type="checkbox" name="mfa"> '+T('تفعيل التحقق بخطوتين بتطبيق المصادقة','Use an authenticator app')+'</label>':'')+'<div id="second"></div><div id="loginMsg" role="alert"></div><button class="primary">'+(code?T('تفعيل الحساب','Activate'):T('تسجيل الدخول','Sign in'))+' ↗</button></form><p class="muted">'+T('أول مرة أو نسيت كلمة المرور؟ اطلب رابط تفعيل خاص من مسؤول الفرع.','First visit or forgotten password? Request a private activation link from your chapter administrator.')+'</p><div class="head" style="margin-top:20px"><a href="/'+lang+'/">'+T('الموقع الرسمي','Website')+'</a></div></div><div class="visual"><canvas></canvas></div></div>'
 orbit($('.visual canvas'))
 let seed=''
 $('#auth').onsubmit=async e=>{
 e.preventDefault()
 const f=e.currentTarget,b=f.querySelector('button'),x=Object.fromEntries(new FormData(f))
 const message=$('#loginMsg')
 message.textContent=''
 if(code&&x.again!==x.password){message.textContent=T('كلمتا المرور مختلفتان','Passwords do not match');return}
 b.disabled=true
 try{
 const ans=await api({action:code?'activate':'login',email:x.email,password:x.password,otp:x.otp,code,seed,enableOTP:!!x.mfa})
 if(ans.needsOTP||ans.setup){
 seed=ans.setup||''
 $('#second').innerHTML=(seed?'<p>'+T('أدخل هذا المفتاح في تطبيق المصادقة ثم اكتب الرمز المتغيّر.','Add this key to your authenticator app and enter its code.')+'</p><code dir="ltr" style="overflow-wrap:anywhere">'+h(seed)+'</code>':'')+input('otp','text','',T('رمز التحقق','Verification code'),true).replace('<input','<input inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}"')
 f.elements.otp.focus();return
 }
 const check=await api()
 if(!check.me)throw Error(T('الوصول موقوف مؤقتاً','Access on hold'))
 history.replaceState(null,'',location.pathname+location.search);location.reload()
 }catch(err){message.textContent=err.message==='signin'?T('تعذّر حفظ الجلسة في المتصفح.','Session could not be saved.'):err.message}finally{b.disabled=false}
 }
}
async function invitePerson(id){
 const u=D.users.find(u=>u.id===id)
 const ans=await api({action:'invite',id})
 const url=location.origin+'/hq/#activate='+ans.code
 dialog(T('رابط شخصي لمرة واحدة','Single-use link'),'<b>'+h(u.name)+'</b><p dir="ltr">'+h(u.email)+'</p><p>'+T('صالح لمدة 24 ساعة. شاركه مع صاحب البريد فقط. استخدامه يعيّن كلمة مرور جديدة ويلغي الجلسات السابقة.','Valid for 24 hours. Send privately to the intended account holder only. Activation resets the password and revokes prior sessions.')+'</p><input dir="ltr" readonly id="inviteURL" value="'+h(url)+'">'+btn('copyInvite',T('نسخ الرابط','Copy link'),'','primary')+'<a class="button" href="mailto:'+encodeURIComponent(u.email)+'?subject=IEEE%20CS%20IU&amp;body='+encodeURIComponent(T('رابط تفعيل حسابك صالح لمدة 24 ساعة. لا تشاركه مع أحد.','Your private activation link expires in 24 hours.')+'\n'+url)+'">'+T('مسودة بريد خاصة','Private email draft')+'</a>'+(D.integrations.mail?btn('sendInvite',T('إرسال بالبريد','Send email'),id):''))
}
function mfaForm(){
 dialog(T('التحقق بخطوتين','Two-step verification'),'<p>'+T('عند الحفظ تُلغى جلسات المنصة. الحسابات المشمولة بدون تطبيق مصادقة تحتاج رابط تفعيل جديد. دخول مالك الموقع يخضع لإعدادات مزوّد الهوية.','Saving revokes volunteer sessions. Accounts without an authenticator will need a fresh activation link. Site owner authentication is managed separately.')+'</p>'+D.roles.map((r,i)=>'<label><input name="r'+i+'" type="checkbox" '+(D.mfa.includes(r)?'checked':'')+'> '+h(r)+'</label>').join(''),x=>save({action:'mfa',roles:D.roles.filter((_,i)=>x['r'+i])}))
}
function mineRecord(r){return r.owner===M.id||r.kind==='task'&&r.to===M.id}
function vault(r,write){
 const files=D.attachments.filter(x=>x.parent===r.id)
 return '<div style="margin-block:16px">'+head(T('الملفات','Files'))+files.map((x,i)=>'<div class="line"><a class="grow" href="/api/attachment?parent='+encodeURIComponent(r.id)+'&v='+encodeURIComponent(x.id)+'" download>'+h(x.name)+' ↓<br><small>'+new Date(x.created).toLocaleString()+'</small></a>'+(write&&i?btn('restoreFile',T('استعادة','Restore'),r.id+'|'+x.id):'')+'</div>').join('')+(write?'<input type="file" id="attach" accept=".pdf,.png,.jpeg,.jpg,.webp,.docx,.pptx,.xlsx,.csv,.txt,.zip,.mp4,.webm,.m4a,.ogg">'+btn('upload',T('رفع ملف','Upload'),r.id)+' <small>10 MB</small>':'')+'</div>'
}
async function transfer(id,v='',clip){
 const file=clip||$('#attach')?.files[0]
 if(!v&&!file)throw Error(T('اختر ملف','Choose a file'))
 if(!v&&file.size>10485760)throw Error('10 MB')
 const res=await fetch('/api/attachment?'+new URLSearchParams({parent:id,name:file?.name||'',v}),{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:v?null:file})
 if(!res.ok)throw Error((await res.json()).error)
 await load();detail(id)
}
async function versions(id){
 const {versions}=await api({action:'history',id}),r=R.find(a=>a.id===id)
 dialog(T('سجل الإصدارات','History'),versions.map((a,i)=>{const v=JSON.parse(a.content);return card(head(v.title)+h(v.text)+'<p>'+h(new Date(a.created).toLocaleString())+'</p><button type="button" data-history="'+i+'">'+T('استعادة','Restore')+'</button>')}).join('')||empty())
 modal.querySelectorAll('[data-history]').forEach(b=>b.onclick=async()=>{if(confirm(T('استعادة النسخة؟','Restore version?')))try{await save({...JSON.parse(versions[+b.dataset.history].content),action:'edit',id,rev:r.rev})}catch(e){toast(e.message)}})
}
function annual(){
 const year=today().slice(0,4)
 dialog(T('التقرير السنوي','Annual report'),input('year','number',year,T('السنة','Year'))+'<label>'+T('رسالة الرئيس','Chair’s message')+'<textarea name="message"></textarea></label><label>'+T('التحديات والتوصيات','Challenges and recommendations')+'<textarea name="notes"></textarea></label>',x=>{
 modal.close()
 const a=R.filter(r=>(r.date||new Date(r.at).toISOString()).startsWith(x.year))
 $('#screen').innerHTML=head('IEEE CS IU · '+x.year,btn('print','PDF'))+card('<p>'+h(x.message)+'</p>')+'<div class="stats">'+['project','event','meeting','task'].map(k=>stat(L(k),a.filter(r=>r.kind===k).length,family[k])).join('')+'</div>'+['event','project','goal','partner','decision','plan'].map(k=>card(head(L(k))+a.filter(r=>r.kind===k).map(r=>'<p>'+h(r.title)+' · '+h(L(r.status))+'</p>').join(''))).join('')+card('<p>'+h(x.notes)+'</p>')
 })
}
function downloadCalendar(id){
 const r=R.find(x=>x.id===id)
 const date=s=>s.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const at=r.kind==='task'?r.deadline:r.date
 const begin=new Date((at.length===10?at+'T09:00':at)+'+03:00')
 if(isNaN(begin))return toast(T('راجع التاريخ','Check date'))
 const clean=s=>s.replace(/[\r\n]/g,' ').replace(/[,;\\]/g,'\\$&')
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CS IU//Workspace//EN','BEGIN:VEVENT','UID:'+r.id+'@cs-iu','DTSTAMP:'+date(new Date()),'DTSTART:'+date(begin),'DTEND:'+date(new Date(+begin+Math.max(1,+r.hours||1)*3600000)),'SUMMARY:'+clean(r.title),'LOCATION:'+clean(r.place),'DESCRIPTION:'+clean(r.text),'BEGIN:VALARM','TRIGGER:-PT30M','ACTION:DISPLAY','DESCRIPTION:IEEE CS IU','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar'}));a.download='CS-IU.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
let offset=0
function calendarHQ(){
 const d=new Date(today()+'T12:00:00')
 d.setDate(1);d.setMonth(d.getMonth()+offset)
 const dateKey=n=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(n).padStart(2,'0')].join('-')
 const block=new Date(d.getFullYear(),d.getMonth()+1,0).getDate()
 let html=head(d.toLocaleDateString(ar?'ar-JO':'en-GB',{month:'long',year:'numeric'}),btn('month','−','-1')+btn('month','+','1'))+'<div class="month">'
 for(const day of ar?['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'])html+='<b>'+day+'</b>'
 html+='<span></span>'.repeat(d.getDay())
 for(let i=1;i<=block;i++){
 const key=dateKey(i)
 html+='<div class="'+(key===today()?'current':'')+'">'+i+R.filter(r=>['task','event','meeting','project','campaign','plan','goal','course','announcement'].includes(r.kind)&&((r.deadline||r.date||'').slice(0,10)===key)).map(r=>btn('detail',h(r.title),r.id)).join('')+'</div>'
 }
 return html+'</div>'
}
function connections(){
 return head(L('connectHQ'))+'<div class="grid">'+card(head('Chair AI Copilot',tag(D.integrations.freeAI?T('حصة مجانية','Free quota'):T('محلي','Local')))+btn('offlineDraft',T('مسودة محلية','On-device draft'))+(D.integrations.freeAI?btn('freeAI',T('إنشاء مسودة بالذكاء الاصطناعي','Generate AI draft'),'','primary'):'')+(admin?btn('chairLocal',T('تحليل المهام وتجهيز الاجتماع','Analyse tasks and draft agenda')):'')+'<p class="muted">'+T('8 طلبات يومياً للفرع. لا تُرسل سجلات المتطوعين تلقائياً.','8 AI requests per day for the chapter. Volunteer records are never sent automatically.')+'</p>')+(admin?card(head(T('البريد والتقويم','Email & calendar'))+T('مسودات دعوة البريد من بطاقة العضو. نزّل ملف التقويم من تفاصيل المهام والاجتماعات.','Open an invitation email draft from a member card. Download calendar files from task and meeting details.')):'')+card(head(T('حسابات الفرع الرسمية','Official chapter accounts'))+'<div class="tools"><a class="button" rel="noopener noreferrer" target="_blank" href="https://www.instagram.com/ieee.cs.iu/">Instagram</a><a class="button" rel="noopener noreferrer" target="_blank" href="https://www.linkedin.com/company/ieee-computer-society-iu/">LinkedIn</a></div><p class="muted">'+T('النشر يدوي بحساب الفرع بعد اعتماد المسودة؛ لا تُحفظ كلمات مرور المنصات.','Publish manually from the chapter account after approval. Social passwords are not stored.')+'</p>')+'</div>'
}
function freeAIUI(){
 dialog('Chair AI Copilot','<p>'+T('أرسل نصاً غير سري فقط إلى نموذج Cloudflare. لا تضع كلمات مرور أو أسماء أو معلومات خاصة.','Send only non-confidential text to Cloudflare’s model. Do not include passwords, names or private information.')+'</p><textarea name="prompt" maxlength="1200" rows="5" required placeholder="'+h(T('مثال: اكتب إعلاناً لورشة برمجة للمبتدئين','Example: Draft a beginner coding workshop announcement'))+'"></textarea><label><input name="consent" type="checkbox" required> '+T('أوافق على إرسال النص إلى نموذج Cloudflare','I consent to sending this text to Cloudflare’s model')+'</label><textarea id="aiResult" rows="8" placeholder="'+h(T('المسودة القابلة للتعديل','Editable draft'))+'"></textarea>'+btn('copyAI',T('نسخ المسودة','Copy draft'))+['task','meeting','event','announcement'].filter(create).map(k=>btn('applyDraft',L(k),k)).join(''),async x=>{const r=await api({action:'aiDraft',prompt:x.prompt,consent:x.consent==='on'});$('#aiResult').value=r.text})
 modal.querySelector('form button.primary').textContent=T('إنشاء','Generate')
}
function assistantDialog(){
 dialog('Chair AI Copilot','<p>'+T('سيرسل النص المكتوب فقط لخدمة OpenAI. لا تدخل بيانات شخصية أو سرية.','Only your text is sent to OpenAI. Omit sensitive data.')+'</p><textarea name="prompt" required maxlength="3000"></textarea><p id="answer" style="white-space:pre-wrap"></p>',async x=>{const r=await api({action:'copilot',prompt:x.prompt});$('#answer').textContent=r.text})
 modal.querySelector('form button').textContent=T('إنشاء مسودة','Generate draft')
}
setInterval(async()=>{
 if(!M||!D?.me||document.hidden&&!localStorage.getItem(alertsKey()))return
 try{
 const fresh=await api()
 if(!fresh.me||JSON.stringify(fresh.me)!==JSON.stringify(M)){location.reload();return}
 if(localStorage.getItem(alertsKey())&&'Notification' in window&&Notification.permission==='granted'){
 const changed=fresh.records.find(x=>x.owner!==M.id&&(x.kind==='task'&&x.to===M.id&&fresh.notificationPrefs?.tasks!==false||x.kind==='chat'&&x.to===M.id&&fresh.notificationPrefs?.messages!==false||x.kind==='announcement'&&x.status==='published'&&fresh.notificationPrefs?.announcements!==false)&&!D.records.some(y=>y.id===x.id&&y.rev===x.rev))
 if(changed&&sessionStorage.getItem(alertsKey())!==changed.id+changed.rev){
 sessionStorage.setItem(alertsKey(),changed.id+changed.rev)
 navigator.serviceWorker.ready.then(reg=>reg.showNotification('IEEE CS IU',{body:T('تحديث جديد في صندوق الوارد','New inbox update'),tag:'cs-iu'})).catch(()=>{})
 }}
 if(document.hidden||modal.open||document.activeElement?.matches('input,textarea,select'))return
 if(fresh.records.some(x=>!D.records.some(y=>y.id===x.id&&y.rev===x.rev))){
 if(['chat','inbox','home'].includes(page))await load()
 else toast(T('في تحديثات جديدة. حدّث الصفحة لمشاهدتها.','Refresh to view new updates.'))
 }
 }catch{}
},45000)
function editor(lang,previous=false){
 const draft=D.siteCopy['draft:'+lang]
 const c=(previous?D.siteCopy['prior:'+lang]:draft||D.siteCopy['live:'+lang])||{}
 const editable=access('post')
 dialog(T('تعديل الصفحة الرئيسية','Homepage editor'),'<div class="hero" dir="'+(lang==='ar'?'rtl':'ltr')+'"><h2 id="copyA"></h2><h2 id="copyB" class="gold"></h2><div id="copyP"></div></div><fieldset style="border:none;padding:0" '+(editable?'':'disabled')+'>'+input('a','text',c.a,T('السطر الأول','First line'))+input('b','text',c.b,T('السطر الثاني','Second line'))+'<textarea name="text" maxlength="420">'+h(c.text)+'</textarea>'+select('motion',['on','off'],c.motion,T('حركة الواجهة','Hero motion'))+'</fieldset><div class="tools">'+(D.siteCopy['prior:'+lang]&&editable?btn('oldWeb',T('تحميل الإصدار السابق','Load previous'),lang):'')+(draft&&access('publish')&&!previous?btn('publishWeb',T('نشر المسودة المحفوظة','Publish saved draft'),lang):'')+'</div>',editable?x=>save({...x,action:'siteCopy',lang}):null)
 const f=modal.querySelector('form')
 f.oninput=()=>{const x=new FormData(f);$('#copyA').textContent=f.elements.a.value;$('#copyB').textContent=f.elements.b.value;$('#copyP').textContent=f.elements.text.value;const a=f.querySelector('[data-act=publishWeb]');if(a&&editable)a.disabled=['a','b','text','motion'].some(k=>x.get(k)!==draft[k])}
 f.oninput()
 if(editable)f.querySelector('button.primary').textContent=T('حفظ كمسودة','Save draft')
}
function rate(weights=false){
 const criteria=ar?['الإنجاز','الجودة','المواعيد','الحضور','المبادرة','التعاون']:['Delivery','Quality','Timeliness','Attendance','Initiative','Collaboration']
 const users=D.users.filter(u=>u.active!==false&&!['Member','Partner'].includes(u.role))
 dialog(weights?T('أوزان التقييم','Weights'):T('التقييم الشهري','Monthly evaluation'),(weights?'':select('person',users.map(u=>[u.id,u.name]),users[0]?.id,L('name')))+criteria.map((t,i)=>input('v'+i,'number',weights?D.weights[i]:'',t+' · '+D.weights[i]+'%',true)).join('')+'<p id="avg"></p>',x=>{const values=criteria.map((_,i)=>+x['v'+i]);return save(weights?{action:'weights',weights:values}:{action:'reviewScore',id:x.person,values})})
 const f=modal.querySelector('form')
 f.oninput=()=>{const x=new FormData(f);$('#avg').textContent=Math.round(criteria.reduce((a,_,i)=>a+(+x.get('v'+i)||0)*(weights?1:D.weights[i]/100),0))+' / 100'}
 f.oninput()
}
function certificate(id){
 const r=R.find(x=>x.id===id)
 if(!r||r.status!=='done'||!r.to)return
 modal.close()
 $('#screen').innerHTML='<section class="award"><div class="eyebrow">IEEE COMPUTER SOCIETY · ISRA UNIVERSITY</div><h1>'+T('شهادة إنجاز من الفرع','Chapter certificate')+'</h1><p>'+T('يمنح الفرع هذه الشهادة إلى','Presented to')+'</p><h1>'+h(name(r.to))+'</h1><p>'+h(r.title)+'</p><b>'+date(r.date)+'</b>'+qrLink({person:r.to,badge:r.id})+'<small>'+T('التحقق من خلال حساب مخوّل لدى الفرع','Verification by authorized chapter personnel')+'</small></section>'+btn('print','PDF')+go('profile')
 scrollTo(0,0)
}
function skillTree(){
 let skills=rows('skill').filter(x=>x.owner===M.id)
 const tags=[...new Set(skills.map(r=>r.tag||T('عام','General')))]
 if(!tags.length)return empty(T('أضف مهارة مع رابط عملك، وبعد الاعتماد بتظهر في ملفك.','Submit a skill with evidence to add it to your portfolio after approval.'))
 return '<div class="grid">'+tags.map(t=>card(head(t,icon('star'))+metrics(skills.filter(r=>(r.tag||T('عام','General'))===t))+skills.filter(r=>(r.tag||T('عام','General'))===t).map(r=>'<p class="branch">'+(r.status==='done'?'◉ ':'○ ')+h(r.title)+'</p>').join(''))).join('')+'</div>'
}

const challenges=[
 ['C++','int a[]={3,7,9}; cout << a[1]+a[0];','a[0] = 3'],
 ['Python','print(len(set([1,1,3,4,5])))','set → unique'],
 ['JS','console.log(3 === "3")','type + value'],
 ['C++','int x=1; for(int i=0;i<3;i++) x*=2; cout<<x;','1 → 2 → …'],
 ['SQL','SELECT COUNT(DISTINCT x) FROM (SELECT 2 x UNION ALL SELECT 2 UNION ALL SELECT 4 UNION ALL SELECT 7);','DISTINCT'],
 ['Python','print(sum(range(4)))','0 + 1 + …'],
 ['C++','cout << 17 % 5;','17 = 5 × 3 + ?'],
 ['JS','console.log([1,2,3].map(x=>x*x).pop())','pop → last'],
 ['Python','print(int("1111",2))','8 + 4 + …'],
 ['SQL','SELECT COALESCE(NULL, 5, 7);','first non-null'],
 ['JS','console.log([1,2,3].some(x=>x>2))','some → any'],
 ['C++','int a=3; cout << (a << 2);','a × 2²']
]
function arenaView(){
 return card(head('CS Arena',tag(D.arena.length+' / '+challenges.length))+metricsHours(D.arena.length,challenges.length)+'<p>'+T('توقّع ناتج الكود. إنجازك محفوظ بحسابك.','Predict each result. Progress syncs with your account.')+'</p><div class="tools">'+challenges.map(([lang],i)=>btn('quiz',(D.arena.includes(i)?'✓ ':'')+(i+1)+' · '+lang,i,D.arena.includes(i)?'primary':'')).join('')+'</div>')+playground()
}
function quiz(n){
 const [lang,code,hint]=challenges[n]
 dialog(lang+' · '+(n+1),'<pre style="white-space:pre-wrap" dir="ltr">'+h(code)+'</pre>'+input('answer','text','',T('الناتج','Output'),true)+'<details><summary>'+T('تلميح','Hint')+'</summary>'+h(hint)+'</details>',async x=>{
 const result=await api({action:'solve',n,answer:x.answer})
 if(!result.correct)return toast(T('راجع التلميح وجرب مرة ثانية','Read the hint and retry'))
 modal.close();await load();toast(T('إجابة صحيحة ✓','Correct ✓'))
 })
}
function flowStudio(){
 const pending=R.filter(r=>D.flows[r.kind]==='review'&&((r.kind==='event'&&r.status==='published')||(r.kind==='decision'&&r.status==='done'))&&!R.some(p=>p.id==='project-'+r.id))
 const campaigns=R.filter(r=>D.flows.eventCampaign==='review'&&r.kind==='event'&&r.status==='published'&&r.audience==='public'&&!R.some(p=>p.id==='campaign-'+r.id))
 const modes={off:T('متوقف','Off'),manual:T('حسب الاختيار','Manual'),auto:T('تلقائي','Automatic'),review:T('يتطلب موافقتك','Approval required')}
 return card(head('Automation Studio',btn('flows',T('تعديل','Configure')))+(D.automationStatus?'<p class="muted">'+T('آخر تشغيل مجدول: ','Last scheduled run: ')+h(new Date(D.automationStatus.at).toLocaleString())+' · '+h(D.automationStatus.created)+'</p>':'')+['event','decision','eventCampaign','taskReminder'].map(k=>'<div class="line"><b class="grow">'+h(({event:T('فعالية ← مشروع','Event → project'),decision:T('قرار ← مشروع','Decision → project'),eventCampaign:T('فعالية عامة ← مسودة نشر','Public event → campaign draft'),taskReminder:T('تذكير يومي بالمهام · 9 صباحاً','Daily task digest · 9 AM')})[k])+'</b>'+tag(modes[D.flows[k]])+'</div>').join('')+pending.map(r=>'<div class="line"><b class="grow">'+h(r.title)+'</b>'+btn('runFlow',T('اعتماد إنشاء المشروع','Approve project'),r.id)+'</div>').join('')+campaigns.map(r=>'<div class="line"><b class="grow">'+h(r.title)+'</b>'+btn('runCampaignFlow',T('إنشاء مسودة نشر','Create campaign draft'),r.id)+'</div>').join('')+(D.flows.taskReminder!=='off'?btn('runReminders',T('إنشاء تذكيرات اليوم الآن','Create today’s reminders now')):'')+'<p class="muted">'+T('المسودات لا تُنشر تلقائياً. التذكيرات داخل صندوق الوارد وتراعي تفضيلات المتطوع.','Drafts are never published automatically. Digests appear in the inbox and honor volunteer preferences.')+'</p>')
}
function preferences(){
 const simple=[['off',T('متوقف','Off')],['auto',T('تلقائياً','Automatic')],['review',T('بعد موافقتي','My approval')]]
 const opts=[['manual',T('عند اختيار تحويل لمشروع من المالك','Owner tagged only')],...simple]
 dialog('Automation Studio',select('event',opts,D.flows.event,T('نشر فعالية ← مشروع','Published event → project'))+select('decision',opts,D.flows.decision,T('اعتماد قرار ← مشروع','Approved decision → project'))+select('eventCampaign',simple,D.flows.eventCampaign,T('فعالية عامة ← مسودة نشر','Public event → campaign draft'))+select('taskReminder',simple,D.flows.taskReminder,T('تذكير يومي بالمهام','Daily task digest')),x=>save({...x,action:'flows'}))
}
function bestDays(a){
 const dates=Array.from({length:30},(_,i)=>new Date(Date.parse(today())+86400000*i).toISOString().slice(0,10))
 const best=dates.map(date=>({date,n:new Set(a.filter(r=>r.date<=date&&(r.end||r.date)>=date&&Number(r.hours)>0).map(r=>r.owner)).size})).filter(x=>x.n).sort((x,y)=>y.n-x.n).slice(0,3)
 return best.length?card(head(T('أفضل أيام الاجتماع حسب التفرّغ','Best meeting dates'))+best.map(x=>'<div class="line"><strong class="grow">'+x.date+'</strong>'+tag(x.n+' '+T('متاحين','available'))+(create('meeting')?btn('bookDay',L('meeting'),x.date):'')+'</div>').join('')):''
}
function network(a){
 return card(head('Interactive Network Map')+'<div class="tools">'+[...new Set(a.map(x=>x.tag||L('partner')))].map(t=>'<details open class="branch"><summary>'+h(t)+'</summary>'+a.filter(x=>(x.tag||L('partner'))===t).map(r=>btn('detail',h(r.title),r.id)).join('')+'</details>').join('')+'</div>')
}
function notificationLabel(k){return ({tasks:T('تحديثات المهام','Task updates'),messages:T('الرسائل المباشرة','Direct messages'),announcements:T('الإعلانات أثناء فتح المنصة','Announcements while workspace is open')})[k]}
function notificationPrefsUI(){
 const keys=['tasks','messages','announcements']
 dialog(T('تفضيلات الإشعارات','Notification preferences'),keys.map(k=>'<label><input type="checkbox" name="'+k+'" value="yes" '+(D.notificationPrefs?.[k]!==false?'checked':'')+'> '+h(notificationLabel(k))+'</label>').join(''),x=>save({action:'notificationPrefs',values:Object.fromEntries(keys.map(k=>[k,x[k]==='yes']))}))
}
function alertsKey(){return 'hq-notify-'+M.id}
async function toggleAlerts(){
 if(!('Notification' in window)||!navigator.serviceWorker)return toast(T('متصفحك لا يدعم التنبيهات','Notifications unavailable'))
 if(localStorage.getItem(alertsKey()))localStorage.removeItem(alertsKey())
 else if(await Notification.requestPermission()==='granted')localStorage.setItem(alertsKey(),'1')
 else return toast(T('لم يتم تفعيل الإذن','Permission missing'))
 render()
}
function requirementsUI(){
 const any=['*',T('الكل','All')]
 dialog(T('شروط الدخول','Entry requirements'),D.requirements.map(r=>'<p>'+h(r.team)+' / '+h(r.role)+' · '+(r.ieee?'IEEE ':'')+(r.cs?'CS':'')+'</p>').join('')+select('team',[any,...teams()],'*')+select('role',[any,...D.roles],'*')+'<label><input type="checkbox" name="ieee"> IEEE</label><label><input type="checkbox" name="cs"> CS</label><p>'+T('تتجمع الشروط المتطابقة. لإزالة شرط اختر نفس الفريق والمنصب واترك الخانتين فارغتين. حساب المالك مستثنى.','Matching rules combine. Clear both boxes to remove a rule. The site owner is exempt.')+'</p>',x=>{
 if(confirm(T('تطبيق التغيير على الحسابات الحالية؟ قد يتوقف دخول غير المستوفين.','Apply to existing accounts? Ineligible accounts will lose access.')))return save({...x,action:'requirement'})
 })
}
function portfolioUI(){
 const p=D.portfolios.find(x=>x.id===M.id)
 dialog('Living Portfolio',select('scope',[['private',T('أنا فقط','Only me')],['team',T('فريقي','Team')],['all',T('جميع المتطوعين','All volunteers')]],p?.scope||'private',T('عرض النبذة وعناوين المهارات المعتمدة','Share bio and approved skill titles'))+'<textarea name="bio" maxlength="350">'+h(p?.bio||'')+'</textarea>',x=>save({...x,action:'portfolio'}))
}
function portfolioCards(){
 return '<div class="grid">'+D.portfolios.map(p=>card(head(p.name,tag(p.team))+'<p>'+h(p.bio)+'</p>'+p.skills.map(x=>tag(x)).join(' '))).join('')+'</div>'
}

function dailyReview(){
 const period=today(),end=new Date(Date.parse(period)+604800000).toISOString().slice(0,10)
 const tasks=rows('task').filter(r=>!done(r)&&(core||r.to===M.id||lead()&&r.team===M.team))
 const upcoming=R.filter(x=>['meeting','event'].includes(x.kind)&&!done(x)&&x.status!=='draft'&&x.date>=period&&x.date.slice(0,10)<end).sort((a,b)=>a.date.localeCompare(b.date))
 const groups=[
 [T('متأخر','Overdue'),tasks.filter(x=>x.deadline&&x.deadline<period)],
 [T('مستحق اليوم','Due today'),tasks.filter(x=>x.deadline===period)],
 [T('بانتظار المراجعة','Needs review'),tasks.filter(x=>x.status==='review')],
 [T('الأيام السبعة القادمة','Next seven days'),upcoming]]
 if(core||lead())groups.push([T('مهام بدون موعد','Missing deadlines'),tasks.filter(x=>!x.deadline)])
 dialog((core?'Executive':'Daily')+' Briefing · '+period,groups.map(([title,items])=>'<details open>'+ '<summary>'+h(title)+' · '+items.length+'</summary>'+items.map(x=>'<div class="line">'+btn('detail',h(x.title),x.id)+'<small>'+h([x.deadline||x.date,x.to&&name(x.to)].filter(Boolean).join(' · '))+'</small></div>').join('')+'</details>').join(''))
}

function localChair(){
 if(!admin)return
 const pending=rows('task').filter(x=>!done(x))
 const late=pending.filter(x=>x.deadline&&x.deadline<today()).sort((a,b)=>a.deadline.localeCompare(b.deadline))
 const waiting=pending.filter(x=>x.status==='review')
 const unscheduled=pending.filter(x=>!x.deadline)
 const conflicts=D.users.filter(u=>u.active).map(u=>{
 const hours=pending.filter(x=>x.to===u.id).reduce((s,r)=>s+Math.max(0,+r.hours||0),0)
 const slots=rows('availability').filter(r=>r.owner===u.id&&r.end>=today())
 const free=slots.reduce((s,r)=>s+Math.max(0,+r.hours||0),0)
 return {u,hours,free,reported:slots.length}
 }).filter(x=>x.reported&&x.hours>x.free)
 const draft=[T('محاور اجتماع الفرع','Chapter agenda')+' · '+today()]
 let body='<p>'+T('تحليل محلي للمهام وفترات التفرغ المشتركة. كل التغييرات تحتاج قرارك.','Local analysis of tasks and shared availability. You decide what changes.')+'</p>'
 for(const [heading,a] of [[T('مراجعة التسليمات','Review submissions'),waiting],[T('تحديد موعد بديل للمتأخر','Reschedule overdue work'),late.filter(x=>x.status!=='review')],[T('تحديد موعد التسليم','Set deadlines'),unscheduled.filter(x=>x.status!=='review')]]){
 if(!a.length)continue
 draft.push(heading,...a.map(x=>'• '+x.title+' · '+name(x.to)))
 body+=head(heading,tag(a.length))+a.map(x=>btn('detail',h(x.title),x.id)).join(' ')
 }
 if(conflicts.length)body+=head(T('راجع توزيع الساعات المفتوحة مقابل التفرغ المسجل','Compare outstanding work with reported availability'))+conflicts.map(({u,hours,free})=>'<p>'+h(u.name)+' · '+hours+' / '+free+' h</p>').join('')
 draft.push(T('الاتفاق على المسؤول والموعد لكل قرار','Assign an owner and deadline to each decision'))
 dialog('Chair Copilot',body+'<textarea id="agendaDraft" rows="8">'+h(draft.join('\n'))+'</textarea>'+btn('agenda',T('تجهيز اجتماع من المسودة','Prepare meeting from draft')))
}
async function pushDevice(remove){
 if(!('PushManager' in window)||!navigator.serviceWorker||!window.isSecureContext)throw Error(T('يلزم متصفح يدعم التنبيهات واتصال آمن','Use a secure browser supporting push'))
 if(!remove&&await Notification.requestPermission()!=='granted')return toast(T('لم تمنح إذن التنبيهات','Permission required'))
 const reg=await navigator.serviceWorker.ready
 let sub=await reg.pushManager.getSubscription()
 if(!sub&&!remove){
 const key=D.pushKey.replaceAll('-','+').replaceAll('_','/')
 sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(key),x=>x.charCodeAt(0))})
 }
 if(sub){
 await api({action:'subscribe',sub:sub.toJSON(),remove})
 if(remove)await sub.unsubscribe()
 }
 toast(remove?T('توقفت التنبيهات','Disabled'):T('مفعلة حتى انتهاء الجلسة','Enabled for this session'))
}
function draftLocal(){
 dialog(T('مسودة داخل الجهاز','On-device draft'),select('format',[['event',L('event')],['meeting',L('meeting')],['task',L('task')]],'event',T('النوع','Type'))+input('subject','text','',L('title'),true)+input('when','text','',T('الموعد والمكان','When and where'))+'<textarea name="notes" placeholder="Details"></textarea><label><input type="checkbox" name="model"> '+T('استخدم نموذج المتصفح إن كان مثبتاً','Use installed browser model if available')+'</label><textarea id="outputDraft" rows="8"></textarea>',async x=>{
 const output=$('#outputDraft')
 const intro=x.format==='meeting'?T('فريقنا العزيز، موعد اجتماعنا القادم','Our next team meeting'):x.format==='task'?T('تذكير بالتسليم','Task reminder'):T('ندعوكم للمشاركة في','Join us for')
 output.value=[intro,x.subject,x.when,x.notes,'IEEE Computer Society · Isra University'].filter(Boolean).join('\n')
 if(!x.model)return
 let session
 try{
 if(!window.LanguageModel||await window.LanguageModel.availability()!=='available')throw Error()
 session=await window.LanguageModel.create()
 const answer=await session.prompt('Rewrite this announcement in the same language. Keep all facts unchanged. Return only the draft.\n'+output.value)
 if(answer&&output.isConnected)output.value=answer
 }catch{toast(T('النموذج المحلي غير متاح. جهزنا قالباً قابلاً للتعديل.','Local model unavailable. Editable template ready.'))}
 finally{session?.destroy()}
 })
 modal.querySelector('form button[type=submit],form button:not([type])').textContent=T('إنشاء مسودة','Draft')
}

function chatMedia(r){
 const clips=D.attachments.filter(a=>a.parent===r.id&&/\.(webm|m4a|mp4|ogg)$/i.test(a.name))
 const players=clips.map(a=>{
 const el=/\.mp4$/i.test(a.name)?'video':'audio'
 return '<'+el+' style="display:block;width:100%;max-height:320px" controls preload="none" src="/api/attachment?parent='+encodeURIComponent(r.id)+'&amp;v='+encodeURIComponent(a.id)+'&amp;play=1"></'+el+'>'
 }).join('')
 return '<div class="tools">'+(create('task')?btn('fromChat',T('تحويل إلى مهمة','Create task'),r.id):'')+(r.owner===M.id&&!M.noVoice&&window.MediaRecorder?btn('recordNote',T('تسجيل صوتي','Voice note'),r.id):'')+btn('saveChat',T('حفظ على الجهاز','Bookmark'),r.id)+'</div><div id="noteBox"></div>'+players
}
async function recordNote(id){
 const area=$('#noteBox')
 if(!area||area.childNodes.length||M.noVoice||workspacePreview)return
 const audioType=['audio/webm','audio/mp4','audio/ogg'].find(t=>MediaRecorder.isTypeSupported(t))
 if(!audioType)throw Error('Audio recording unavailable')
 area.textContent='…'
 const stream=await navigator.mediaDevices.getUserMedia({audio:true}).catch(e=>{area.textContent='';throw e})
 const release=()=>stream.getTracks().forEach(track=>track.stop())
 if(!modal.open||!area.isConnected){release();return}
 let recorder
 try{recorder=new MediaRecorder(stream,{mimeType:audioType,audioBitsPerSecond:48000})}catch(e){release();area.textContent='';throw e}
 const chunks=[]
 recorder.ondataavailable=e=>chunks.push(e.data)
 const stop=()=>{if(recorder.state==='recording')recorder.stop();release()}
 const timeout=setTimeout(stop,60000)
 modal.addEventListener('close',stop,{once:true})
 area.innerHTML='<button type="button" class="danger">'+T('إيقاف التسجيل · دقيقة كحد أقصى','Stop recording · max 60s')+'</button>'
 area.firstChild.onclick=stop
 recorder.onstop=()=>{
 clearTimeout(timeout);release()
 if(!area.isConnected||!modal.open)return
 const file=new File(chunks,'voice.'+(audioType==='audio/mp4'?'m4a':audioType.split('/')[1]),{type:audioType})
 const url=URL.createObjectURL(file)
 area.innerHTML='<audio style="max-width:100%" controls></audio><button type="button">'+T('إرسال التسجيل','Send recording')+'</button><button type="button">'+T('إلغاء','Cancel')+'</button>'
 area.firstChild.src=url
 const cancel=()=>{URL.revokeObjectURL(url);area.replaceChildren()}
 modal.addEventListener('close',cancel,{once:true})
 area.lastChild.onclick=cancel
 area.querySelector('button').onclick=async e=>{
 e.target.disabled=true
 try{await transfer(id,'',file);cancel()}catch(err){toast(err.message);e.target.disabled=false}
 }
 }
 try{recorder.start()}catch(e){clearTimeout(timeout);release();area.textContent='';throw e}
}
function chatTools(){
 const marked=rows('chat').filter(r=>localStorage.getItem('mark:'+M.id+':'+r.id))
 return '<div class="tools">'+(D.channels||[]).map(g=>btn('openGroup','# '+h(g.name),g.id)).join('')+btn('refresh',T('تحديث','Refresh'))+btn('chatSearch',T('بحث في الرسائل','Search chat'))+'</div>'+(marked.length?'<details><summary>'+T('الرسائل المحفوظة','Bookmarks')+'</summary>'+marked.map(line).join('')+'</details>':'')
}

function guideStep(index=0){
 const steps=[
 [T('يومك في الفرع','Your day'),T('ابدأ من الرئيسية. افتح مهامك وراجع الموعد، ثم غيّر الحالة إلى قيد التنفيذ. بعد رفع الملف اختر المراجعة.','Start at Home. Check your task deadlines, switch to in progress, upload your work and request review.'),'task'],
 [T('تواصل مع فريقك','Talk to your team'),T('ادخل محادثة واتصال، اختر الشخص أو القناة ثم أرسل رسالة. للمكالمة، افتحوا نفس المحادثة واضغطوا اتصال. الكاميرا والميكروفون يحتاجان إذنك.','Open Chat & calls, choose a contact or channel and send a message. Both parties join the same chat for a call. Camera and microphone require your permission.'),'/live.html'],
 [T('راجع النسخة المطلوبة','Review the current version'),T('في مركز الموافقات اقرأ الطلب قبل اعتماده. إذا احتاج لتعديل، اكتب ملاحظة واضحة. الاعتماد لا ينشر المحتوى تلقائياً.','Check each request before approval. Leave a clear note when requesting changes. Approval alone does not publish content.'),'/chapter.html'],
 [T('الإنجازات والخصوصية','Recognition and privacy'),T('النقاط والأوسمة ظاهرة للفريق. التقييم التفصيلي منفصل. لا تشارك رابط تفعيلك أو تنقل المحادثات الخاصة.','Points and badges are shared with volunteers. Detailed reviews stay separate. Keep activation links and private messages private.'),'/chapter.html#rank'],
 [T('جرّب الآن','Try it now'),T('افتح الإعدادات واضبط التنبيهات، ثم أرسل رسالة إلى ليدر التيم. يمكنك إعادة الجولة من الرئيسية بأي وقت.','Set your notification preferences and message your lead. Replay this tour anytime from Home.'),'settings']
 ]
 const [title,text,dest]=steps[index]
 dialog(title,'<progress max="5" value="'+(index+1)+'"></progress><p>'+h(text)+'</p><div class="tools">'+(index?btn('guide',T('السابق','Back'),String(index-1)):'')+(dest.startsWith('/')?'<a class="button" href="'+dest+'">'+T('افتح الصفحة','Open page')+'</a>':btn('go',T('افتح الصفحة','Open page'),dest))+(index===4?btn('close',T('إنهاء','Finish'),'','primary'):btn('guide',T('التالي','Next'),String(index+1),'primary'))+'</div>')
}
