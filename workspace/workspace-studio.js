(()=>{
const $=s=>document.querySelector(s),ar=new URLSearchParams(location.search).get('lang')!=='en',T=(a,b)=>ar?a:b,lang=ar?'ar':'en'
document.documentElement.lang=lang;document.documentElement.dir=ar?'rtl':'ltr'
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const button=(act,label,id='',cls='')=>'<button data-act="'+h(act)+'" data-id="'+h(id)+'" class="'+h(cls)+'">'+h(label)+'</button>'
const input=(field,label,value='',type='text')=>'<label>'+h(label)+'</label><input data-field="'+h(field)+'" type="'+type+'" value="'+h(value)+'" maxlength="250">'
const area=(field,label,value='')=>'<label>'+h(label)+'</label><textarea data-field="'+h(field)+'" maxlength="1600">'+h(value)+'</textarea>'
const select=(f,label,items,v='')=>'<label>'+h(label)+'</label><select data-field="'+h(f)+'">'+items.map(([x,y])=>'<option value="'+h(x)+'" '+(v===x?'selected':'')+'>'+h(y)+'</option>').join('')+'</select>'
const nav='inbox calendarHQ task project plan galaxy goal meeting event announcement chat idea decision file course arena org availability absence rank skill profile leave request ticket complaint pulse connectHQ score badge money sim partner campaign post link reports audit security settings people'.split(' ')
const nativeLabels={inbox:'Notifications',calendarHQ:'Calendar',task:'Tasks',project:'Projects',plan:'Roadmap',galaxy:'Project galaxy',goal:'Goals',meeting:'Meetings',event:'Events',announcement:'Announcements',chat:'Messages',idea:'Ideas',decision:'Decisions',file:'Library',course:'Academy',arena:'Code challenge',org:'Organization',availability:'Availability',absence:'Absences',rank:'Leaderboard',skill:'Skills',profile:'Portfolio',leave:'Leave',request:'Requests',ticket:'Support',complaint:'Confidential report',pulse:'Team pulse',connectHQ:'Integrations',score:'Points',badge:'Badges',money:'Finance',sim:'Budget simulator',partner:'Partners',campaign:'Social planner',post:'Website',link:'Tool links',reports:'Reports',audit:'Audit log',security:'Security',settings:'Preferences',people:'People & access'}
const kinds={note:T('محتوى وإعلان','Content / notice'),link:T('رابط مورد','Resource link'),tasks:T('مهامي المفتوحة','My task queue'),upcoming:T('الفعاليات والاجتماعات','Upcoming events'),progress:T('مؤشر تقدم','My progress'),action:T('اختصار إجراء','Action launcher'),checklist:T('قائمة تحقق شخصية','Personal checklist')}
const roles=['Founder','Chair','Vice Chair','Secretary','Treasurer','Team Leader','Team Member','Faculty Advisor','System Administrator']
const actions=['task','request','ticket','idea','leave','availability','event','meeting','project','announcement']
const blank=()=>({theme:{},heading:{},nav:{},order:[],modules:[]})
let state={},config=blank(),dirty=false,busy=false,ready=false,tab='appearance',selected='',native='task'
const clone=x=>JSON.parse(JSON.stringify(x||{}))
const module=()=>config.modules.find(m=>m.id===selected),title=m=>(ar?m.ar:m.en)||(ar?m.en:m.ar)||kinds[m.type]
const uuid=prefix=>prefix+crypto.randomUUID()
function toast(text){$('#status').textContent=text;$('#status').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#status').classList.remove('show'),6500)}
async function api(data){const r=await fetch('/api/builder?path=workspace',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});const j=await r.json();if(!r.ok||!j.edit||!j.publish)throw Error(j.error||'Access denied');return j}
function send(type,data={}){if(ready)$('#preview').contentWindow.postMessage({source:'iu-workspace-studio',type,...data},location.origin)}
function sync(){dirty=true;top();send('apply',{config})}
function top(){ $('#top').innerHTML='<div class="logo"><img src="/brand/cs-iu-icon-512.png" alt=""><div><strong>Workspace Studio</strong><small>IEEE CS IU · '+T('تصميم لوحة المتطوعين','Volunteer dashboard design')+'</small></div></div><span class="badge">'+(dirty?T('تغييرات غير محفوظة','Unsaved'):state.draft?T('مسودة محفوظة','Saved draft'):T('النسخة المنشورة','Live version'))+'</span><div class="spacer"></div><a class="button" href="/function-studio.html?lang='+lang+'">Function Studio</a><a class="button" href="/builder.html?lang='+lang+'">Visual Website Builder</a><a class="button" href="/hq/?lang='+lang+'">'+T('لوحة التحكم','Workspace')+'</a>'+button('save',T('حفظ المسودة','Save draft'),'','primary')+button('publish',T('نشر','Publish'))+(state.prior?button('restore',T('استعادة السابق','Restore previous')):'')+(state.draft?button('discard',T('حذف المسودة','Discard draft')):'')
 for(const [act,off] of [['save',!dirty||busy],['publish',dirty||!state.draft||busy],['restore',busy],['discard',busy]]){const b=$('#top [data-act='+act+']');if(b)b.disabled=off}
}
function left(){
 $('#left').innerHTML='<h2>'+T('أدوات الاستوديو','Studio tools')+'</h2><div class="tabs">'+[['appearance',T('الهوية البصرية','Appearance')],['nav',T('القائمة','Navigation')],['modules',T('الوظائف الجديدة','New modules')]].map(([id,l])=>button('tab',l,id,tab===id?'active':'')).join('')+'</div><h2>'+T('مكتبة الوظائف','Function library')+'</h2><div class="tabs">'+Object.entries(kinds).map(([id,l])=>button('add','+ '+l,id)).join('')+'</div><h2>'+T('الوحدات المضافة','Your modules')+' · '+config.modules.length+'/24</h2>'+config.modules.map((m,i)=>'<div class="sectionRow">'+button('module',title(m),m.id,selected===m.id?'active':'')+button('up','↑',m.id)+button('down','↓',m.id)+button('remove','×',m.id,'danger')+'</div>').join('')+'<p class="muted">'+T('المعاينة تعرض بيانات حسابك فقط وهي للقراءة. النشر يغيّر تصميم اللوحة الفعلي، ولا يغيّر صلاحيات المستخدمين.','Preview shows your own account and is read-only. Publish updates the actual dashboard, not access permissions.')+'</p>'
}
function right(){
 let html=''
 if(tab==='appearance'){
 html='<h2>'+T('ألوان لوحة التحكم','Dashboard palette')+'</h2>'+[['bg',T('الخلفية','Background'),'#07121f'],['nav',T('القائمة الجانبية','Sidebar'),'#091726'],['panel',T('البطاقات','Cards'),'#0d1f31'],['fg',T('النص','Text'),'#f6f8ff'],['gold',T('اللون الرئيسي','Accent'),'#ffc45a'],['cyan',T('اللون الثانوي','Secondary'),'#70e3eb']].map(([k,l,v])=>'<div class="fieldrow">'+input('theme-'+k,l,config.theme[k]||v,'color')+button('resetColor',T('إعادة','Reset'),k)+'</div>').join('')+select('theme-radius',T('انحناء البطاقات','Card corners'),[['default','Default'],['small','Small'],['large','Large']],config.theme.radius||'default')+select('theme-motion',T('الموشن','Motion'),[['default','Original'],['subtle','Subtle'],['off','Off']],config.theme.motion||'default')+'<h2>'+T('رسالة الترحيب','Welcome message')+'</h2>'+input('heading-ar','العنوان بالعربية',config.heading.ar)+input('heading-en','English heading',config.heading.en)+area('heading-introAr','النص بالعربية',config.heading.introAr)+area('heading-introEn','English intro',config.heading.introEn)+button('resetAppearance',T('استعادة التصميم الأصلي','Reset appearance'))
 }else if(tab==='nav'){
 const order=[...config.order,...nav].filter((k,i,a)=>a.indexOf(k)===i),v=config.nav[native]||{}
 html='<h2>'+T('إدارة القائمة حسب المجموعات','Manage menu within groups')+'</h2><p class="muted">'+T('الترتيب ضمن المجموعة الأصلية. الإخفاء من القائمة ليس منع صلاحية.','Order applies within the original group. Hiding a menu item does not revoke access.')+'</p><div class="list">'+order.map(k=>'<div class="sectionRow">'+button('native',nativeLabels[k],k,native===k?'active':'')+button('navUp','↑',k)+button('navDown','↓',k)+'</div>').join('')+'</div><h2>'+h(nativeLabels[native])+'</h2>'+input('nav-ar','الاسم بالعربية',v.ar)+input('nav-en','English name',v.en)+(['people','security','settings','audit'].includes(native)?'<p class="muted">'+T('قسم محمي من الإخفاء.','Protected from hiding.')+'</p>':'<label><input type="checkbox" data-field="nav-hidden" '+(v.hidden?'checked':'')+'> '+T('إخفاء من القائمة','Hide from menu')+'</label>')+button('previewNative',T('معاينة الشاشة','Preview screen'),native)+button('resetNav',T('استعادة القائمة الأصلية','Reset navigation'))
 }else{
 const m=module();if(!m){html='<h2>'+T('اختيار وظيفة','Select a module')+'</h2><p class="muted">'+T('أضف وظيفة من المكتبة على اليسار، ثم خصص محتواها ومكانها.','Add a module from the library to customize its content and placement.')+'</p>'}
 else{
 html='<h2>'+h(kinds[m.type])+'</h2>'+input('module-ar','الاسم بالعربية',m.ar)+input('module-en','English name',m.en)+area('module-textAr','المحتوى بالعربية',m.textAr)+area('module-textEn','English content',m.textEn)+select('module-placement',T('مكان الظهور','Placement'),[['home',T('الرئيسية','Home')],['page',T('صفحة في القائمة','Menu page')],['both',T('الاثنان','Both')]],m.placement)+select('module-role',T('الدور المستهدف','Role audience'),[['',T('كل المتطوعين','All volunteers')],...roles.map(r=>[r,r])],m.role)+input('module-team',T('التيم (فارغ = كل التيمات)','Exact team (empty = all)'),m.team)+'<label><input type="checkbox" data-field="module-enabled" '+(m.enabled!==false?'checked':'')+'> '+T('مفعلة','Enabled')+'</label>'
 if(m.type==='link')html+=input('module-href',T('رابط HTTPS','HTTPS URL'),m.href)
 if(m.type==='action')html+=select('module-action',T('العملية المدعومة','Supported action'),actions.map(a=>[a,nativeLabels[a]]),m.action||'request')+'<p class="muted">'+T('يستخدم نموذج النظام وصلاحياته الفعلية.','Uses the existing form and its permissions.')+'</p>'
 if(m.type==='checklist')html+='<h2>'+T('عناصر القائمة','Checklist items')+'</h2>'+(m.items||[]).map(i=>'<div class="group">'+input('item-ar-'+i.id,'العربية',i.ar)+input('item-en-'+i.id,'English',i.en)+button('removeItem',T('حذف العنصر','Remove item'),i.id,'danger')+'</div>').join('')+button('addItem',T('إضافة عنصر','Add item'))+'<p class="muted">'+T('تُحفظ علامات الإنجاز بشكل خاص لكل متطوع عبر الأجهزة.','Completion is saved privately per volunteer across devices.')+'</p>'
 html+=button('previewModule',T('معاينة الوظيفة','Preview module'),m.id)
 }}
 $('#right').innerHTML=html
}
function render(){top();left();right()}
function hydrate(s){state=s;config={...blank(),...clone(s.draft?.config||s.live?.config)};dirty=false;if(!module())selected=config.modules[0]?.id||''}
async function commit(action){
 if(busy)return;if(action!=='save'&&!confirm(action==='publish'?T('نشر التغييرات لكل المتطوعين؟','Publish changes to volunteers?'):T('متابعة؟','Continue?')))return
 busy=true;top();try{hydrate(await api({action,rev:state.draft?.rev||state.live?.rev||'',...(action==='save'?{config}:{})}));render();send('apply',{config});toast(T('تم حفظ التغيير','Change saved'))}catch(e){toast(e.message)}finally{busy=false;top()}}
document.addEventListener('input',e=>{
 const f=e.target.dataset.field;if(!f)return;const v=e.target.type==='checkbox'?e.target.checked:e.target.value
 if(f.startsWith('theme-'))config.theme[f.slice(6)]=v
 else if(f.startsWith('heading-'))config.heading[f.slice(8)]=v
 else if(f.startsWith('nav-'))(config.nav[native]||={})[f.slice(4)]=v
 else if(f.startsWith('module-')&&module())module()[f.slice(7)]=v
 else if(f.startsWith('item-')&&module()){const i=module().items?.find(x=>x.id===f.slice(8));if(i)i[f.slice(5,7)]=v}
 sync()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const {act,id}=b.dataset
 if(['save','publish','restore','discard'].includes(act))return commit(act)
 if(act==='device'){$('#preview').style.width=id==='phone'?'390px':id==='tablet'?'768px':'100%';$('#canvasbar button').forEach(x=>x.classList.toggle('active',x.dataset.id===id));return}
 if(act==='tab'){tab=id;render();return}
 if(act==='module'){selected=id;tab='modules';render();return}
 if(act==='native'){native=id;render();return}
 if(act==='previewNative')return send('page',{id})
 if(act==='previewModule')return send('page',{id:module()?.placement==='home'?'home':id})
 if(act==='add'){if(config.modules.length>=24)return toast(T('الحد 24 وحدة','24 module limit'));const m={id:uuid('mod-'),type:id,ar:'',en:kinds[id],textAr:'',textEn:'',role:'',team:'',placement:'both',enabled:true};if(ar){m.ar=kinds[id];m.en=''}if(id==='link')m.href='https://';if(id==='action')m.action='request';if(id==='checklist')m.items=[{id:uuid('i-'),ar:ar?'خطوة جديدة':'',en:ar?'':'New step'}];config.modules.push(m);selected=m.id;tab='modules'}
 else if(act==='remove'){if(!confirm(T('حذف هذه الوظيفة؟','Remove this module?')))return;config.modules=config.modules.filter(m=>m.id!==id);if(selected===id)selected=config.modules[0]?.id||''}
 else if(act==='up'||act==='down'){const i=config.modules.findIndex(m=>m.id===id),j=i+(act==='up'?-1:1);if(j>=0&&j<config.modules.length)[config.modules[i],config.modules[j]]=[config.modules[j],config.modules[i]]}
 else if(act==='navUp'||act==='navDown'){const o=[...config.order,...nav].filter((k,i,a)=>a.indexOf(k)===i),i=o.indexOf(id),j=i+(act==='navUp'?-1:1);if(j>=0&&j<o.length)[o[i],o[j]]=[o[j],o[i]];config.order=o}
 else if(act==='resetColor')delete config.theme[id]
 else if(act==='resetAppearance'){config.theme={};config.heading={}}
 else if(act==='resetNav'){config.nav={};config.order=[]}
 else if(act==='addItem'){if(module().items.length>=15)return toast('15 item limit');module().items.push({id:uuid('i-'),ar:'',en:ar?'':'New step'});if(ar)module().items.at(-1).ar='خطوة جديدة'}
 else if(act==='removeItem'){module().items=module().items.filter(i=>i.id!==id)}
 else return
 sync();render()
})
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==$('#preview').contentWindow||e.data?.source!=='iu-workspace-preview')return;if(e.data.type==='ready'){ready=true;send('apply',{config})}})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
;(async()=>{try{hydrate(await api());render();$('#canvasbar').innerHTML=button('device','Desktop','desktop','active')+button('device','Tablet','tablet')+button('device','Mobile','phone');$('#preview').src='/hq/?lang='+lang+'&studio-preview=1'}catch(e){toast(e.message);$('#left').textContent=T('يلزم حساب المالك.','Owner account required.')}})()
})()
