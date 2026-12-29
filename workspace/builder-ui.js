(()=>{
const $=s=>document.querySelector(s),ar=new URLSearchParams(location.search).get('lang')!=='en',T=(a,b)=>ar?a:b
document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr'
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const clone=x=>JSON.parse(JSON.stringify(x||{})),blank=()=>({theme:{},edits:{},sections:{},order:[],blocks:[],meta:{},features:{},navigation:{},social:{},navMode:'default'})
let state,config=blank(),path=ar?'/ar/':'/en/',items=[],sections=[],meta={},selected='',tab='elements',dirty=false,frameReady=false,search='',blockIndex=0,loading=false
const empty=()=>'<p class="muted">'+T('اختَر عنصراً من المعاينة أو القائمة.','Select an element in the preview or list.')+'</p>'
function toast(text){const el=$('#status');el.textContent=text;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),5000)}
const button=(act,text,id='',cls='')=>'<button data-act="'+h(act)+'" data-id="'+h(id)+'" class="'+h(cls)+'">'+h(text)+'</button>'
const input=(key,label,value='',type='text')=>'<label for="f-'+h(key)+'">'+h(label)+'</label><input id="f-'+h(key)+'" data-field="'+h(key)+'" type="'+type+'" value="'+h(value)+'" '+(type==='color'?'':'maxlength="3000"')+'>'
const area=(key,label,v='')=>'<label for="f-'+h(key)+'">'+h(label)+'</label><textarea id="f-'+h(key)+'" data-field="'+h(key)+'" maxlength="3000">'+h(v)+'</textarea>'
const select=(key,label,options,value)=>'<label>'+h(label)+'</label><select data-field="'+h(key)+'">'+options.map(([val,txt])=>'<option value="'+h(val)+'" '+(val===value?'selected':'')+'>'+h(txt)+'</option>').join('')+'</select>'
const pathLabel=p=>{if(p==='global')return T('إعدادات الموقع كاملة','Site-wide settings');const i=state?.pageInfo?.[p];return (i?.archived?'[Archived] ':i?.custom&&!i.live?'[Draft] ':'')+p+(i?.custom&&i.title?' — '+i.title:'')}
const draftRev=()=>state?.draft?.rev||state?.live?.rev||''
async function api(p,data){const r=await fetch('/api/builder?path='+encodeURIComponent(p),data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});const j=await r.json();if(!r.ok||!j.edit&&!j.publish)throw Error(j.error||'Access denied. Sign in to the workspace first.');return j}
function send(type,data={}){if(frameReady)$('#preview').contentWindow.postMessage({source:'iu-builder',type,...data},location.origin)}
function update(){dirty=true;send('apply',{config,globalMode:path==='global'});top()}
function setConfig(x){config={...blank(),...clone(x)};for(const k of ['theme','edits','sections','meta','features','navigation','social'])config[k]||={};config.order||=[];config.blocks||=[]}
function top(){const s=state||{};$('#top').innerHTML='<div class="logo"><img src="/brand/cs-iu-icon-512.png" alt=""><div><strong>Visual Website Builder</strong><small>IEEE CS IU · '+T('محرر الموقع','Website studio')+'</small></div></div><span class="badge">'+(dirty?T('تعديلات غير محفوظة','Unsaved changes'):s.draft?T('مسودة محفوظة','Saved draft'):T('النسخة المنشورة','Published version'))+'</span><div class="spacer"></div>'+(s.workspaceEditor?'<a class="button" href="/workspace-studio.html?lang='+(ar?'ar':'en')+'">Workspace Studio</a>':'')+'<a class="button" href="/hq/?lang='+(ar?'ar':'en')+'">'+T('لوحة التحكم','Workspace')+'</a>'+button('save',T('حفظ المسودة','Save draft'),'','primary')+button('publish',T('اعتماد ونشر','Publish'))+(s.prior?button('restore',T('استرجاع السابق','Restore previous')):'')+(path!=='global'&&!['/ar/','/en/'].includes(path)&&s.edit?button(config.archived?'restorePage':'archivePage',config.archived?T('استعادة الصفحة','Restore page'):T('إزالة الصفحة','Remove page')):'')+(path!=='global'&&s.pageInfo?.[path]?.live&&!s.pageInfo?.[path]?.archived?'<a class="button" target="_blank" rel="noopener" href="'+h(path)+'">'+T('عرض المنشور','View live')+'</a>':'')+(s.draft?button('discard',T('حذف المسودة','Discard draft')):'');for(const [act,off] of [['save',!s.edit||!dirty||loading],['publish',!s.publish||dirty||!s.draft||loading],['restore',!s.edit||loading],['discard',!s.edit||loading]]){const b=$('#top [data-act='+act+']');if(b)b.disabled=off}}
function left(){
 const list=items.filter(x=>!search||[x.label,x.area,x.tag].join(' ').toLowerCase().includes(search.toLowerCase()))
 $('#left').innerHTML='<h2>'+T('الصفحات','Pages')+'</h2><select id="pageSelect">'+['global',...(state?.pages||[])].map(p=>'<option value="'+h(p)+'" '+(p===path?'selected':'')+'>'+h(pathLabel(p))+'</option>').join('')+'</select>'+(state?.edit?'<details class="group"><summary>'+T('إنشاء صفحة جديدة','Create page')+'</summary><label>'+T('اللغة','Language')+'</label><select id="newLocale"><option value="ar" '+(ar?'selected':'')+'>العربية</option><option value="en" '+(!ar?'selected':'')+'>English</option></select><label>'+T('عنوان الصفحة','Page title')+'</label><input id="newTitle" maxlength="150"><label>'+T('مسار الصفحة بالإنجليزي','URL slug (English)')+'</label><input id="newSlug" placeholder="workshops-2027" maxlength="70">'+button('createPage',T('إنشاء مسودة صفحة','Create page draft'),'','primary')+'</details>':'')+'<h2>'+T('أدوات التصميم','Design tools')+'</h2><div class="tabs">'+[['elements',T('العناصر','Elements')],['sections',T('الأقسام','Sections')],['theme',T('الهوية','Appearance')],['blocks',T('إضافة محتوى','Blocks')],['meta',T('العنوان والوصف','Page metadata')],['functions',T('الوظائف','Features')],['navigation',T('القوائم والروابط','Navigation')]].filter(([id])=>path==='global'?['theme','functions','navigation'].includes(id):!['functions','navigation'].includes(id)).map(([id,label])=>button('tab',label,id,tab===id?'active':'')).join('')+'</div>'+
 (tab==='elements'&&path!=='global'?'<h2>'+T('عناصر الصفحة','Page elements')+' <span class="muted">'+items.length+'</span></h2><input id="filter" placeholder="'+T('ابحث عن عنصر...','Search elements...')+'" value="'+h(search)+'"><div class="list" id="elements">'+list.map(x=>'<button data-act="select" data-id="'+h(x.id)+'" class="'+(selected===x.id?'active':'')+'"><span>'+h(x.area)+' / '+h(x.tag)+'</span>'+h(x.label)+'</button>').join('')+'</div>':'')+
 (tab==='sections'?'<p class="muted">'+T('يمكنك إخفاء الأقسام أو تغيير ترتيبها، أو تحديدها مباشرة من المعاينة.','Hide, reorder or select sections directly in the preview.')+'</p>':'')+
 '<p class="muted">'+T('التعديل هنا خاص بالمسودة حتى يتم النشر.','Changes stay in your draft until published.')+'</p>'
}
function right(){
 let html=''
 const el=items.find(x=>x.id===selected),e=el?config.edits[el.id]||{}:{}
 if(tab==='elements'){html='<h2>'+T('مفتش العنصر','Element inspector')+'</h2>'+(!el?empty():'<div class="badge">'+h(el.area+' · '+el.tag)+'</div>'+ (el.text!==null?area('text',T('النص','Text'),e.text??el.text):'')+(el.href!==null?input('href',T('الرابط','Link'),e.href??el.href):'')+(el.src!==null?input('src',T('رابط الصورة','Image URL'),e.src?.startsWith('data:')?'':e.src??el.src)+input('alt',T('وصف الصورة','Alt text'),e.alt??el.alt)+'<label>'+T('رفع صورة','Upload image')+'</label><input type="file" accept="image/png,image/jpeg,image/webp" data-upload="element">':'')+
 '<div class="group"><div class="fieldrow">'+input('color',T('لون النص','Text color'),e.color||'#084463','color')+button('clearField',T('افتراضي','Reset'),'color')+'</div><div class="fieldrow">'+input('background',T('لون الخلفية','Background'),e.background||'#ffffff','color')+button('clearField',T('افتراضي','Reset'),'background')+'</div>'+select('size',T('حجم النص','Text size'),[['normal',T('افتراضي','Default')],['small',T('صغير','Small')],['large',T('كبير','Large')],['xl',T('أكبر','Extra large')]],e.size||'normal')+select('align',T('المحاذاة','Alignment'),[['',T('افتراضي','Default')],['start',T('البداية','Start')],['center',T('وسط','Center')],['end',T('النهاية','End')]],e.align||'')+'<label><input type="checkbox" data-field="hidden" '+(e.hidden?'checked':'')+'> '+T('إخفاء العنصر','Hide element')+'</label></div>'+button('resetElement',T('استرجاع العنصر الأصلي','Reset element')))}
 if(tab==='sections'){
 const order=[...config.order,...sections.map(s=>s.id)].filter((x,i,a)=>a.indexOf(x)===i&&sections.some(s=>s.id===x))
 html='<h2>'+T('ترتيب الأقسام','Section order')+'</h2>'+order.map((id,i)=>{const s=sections.find(x=>x.id===id);return '<div class="sectionRow">'+button('focus',s.label,id)+button('sectionUp','↑',id)+button('sectionDown','↓',id)+button('sectionHide',config.sections[id]?T('إظهار','Show'):T('إخفاء','Hide'),id)+'</div>'}).join('')+button('resetSections',T('استرجاع الترتيب الأصلي','Reset sections'))
 }
 if(tab==='theme'){
 const c=config.theme
 html='<h2>'+T('لوحة الألوان','Color palette')+'</h2>'+[['accent',T('اللون المميز','Accent'),'#ffc64f'],['navy',T('اللون الأساسي','Primary'),'#084463'],['surface',T('الخلفية','Surface'),'#ffffff'],['ink',T('النص','Text'),'#0f2937'],['sky',T('لون ثانوي','Secondary'),'#6bb9d4']].map(([k,label,v])=>'<div class="fieldrow">'+input(k,label,c[k]||v,'color')+button('clearField',T('افتراضي','Reset'),k)+'</div>').join('')+
 select('font',T('الخط','Font'),[['original',T('الخط الأصلي','Original')],['system','System Sans'],['serif','Serif'],['mono','Monospace']],c.font||'original')+select('radius',T('حواف البطاقات','Card corners'),[['original',T('الأصلية','Original')],['square',T('مربعة','Square')],['soft',T('ناعمة','Soft')],['round',T('دائرية','Rounded')]],c.radius||'original')+select('motion',T('الموشن','Motion'),[['original',T('الحركة الأصلية','Original')],['subtle',T('خفيفة','Subtle')],['off',T('بدون حركة','Off')]],c.motion||'original')+button('resetTheme',T('استرجاع الهوية','Reset appearance'))
 }
 if(tab==='blocks'){
 const b=config.blocks[blockIndex]
 html='<h2>'+T('الأقسام المخصصة','Custom sections')+'</h2><div class="tabs">'+[['text',T('نص','Text')],['image',T('صورة','Image')],['cta',T('زر دعوة','Call to action')],['banner',T('بانر','Banner')],['faq',T('أسئلة شائعة','FAQ')],['countdown',T('عداد تنازلي','Countdown')],['cards',T('بطاقات','Cards')]].map(([id,label])=>button('addBlock','+ '+label,id)).join('')+'</div><div class="group">'+config.blocks.map((x,i)=>'<div class="sectionRow">'+button('block',x.title||x.type,String(i),i===blockIndex?'active':'')+button('blockUp','↑',String(i))+button('blockDown','↓',String(i))+button('removeBlock','×',String(i),'danger')+'</div>').join('')+'</div>'+(b?input('title',T('العنوان','Title'),b.title)+area('text',['faq','cards'].includes(b.type)?T('كل سطر: عنوان | شرح','Each line: title | description'):T('النص','Text'),b.text)+(b.type==='countdown'?input('date',T('موعد العد بتوقيت الأردن','Countdown in Amman time'),b.date||'','datetime-local'):'')+select('action',T('وظيفة الزر','Button action'),[['link',T('فتح الرابط','Open link')],['newtab',T('تبويب جديد','New tab')],['copy',T('نسخ الرابط','Copy link')]],b.action||'link')+input('label',T('اسم الزر','Button label'),b.label)+input('href',T('رابط الزر','Button link'),b.href)+input('src',T('رابط الصورة','Image URL'),b.src?.startsWith('data:')?'':b.src)+'<label>'+T('رفع صورة','Upload image')+'</label><input type="file" accept="image/png,image/jpeg,image/webp" data-upload="block">':'<p class="muted">'+T('أضف أي قسم جديد في نهاية الصفحة.','Add a new section at the end of the page.')+'</p>')
 }
 if(tab==='functions'){
 const labels={workspaceLink:T('رابط بوابة المتطوعين','Workspace link'),publicBulletin:T('إعلانات وفعاليات الموقع','Public bulletin'),eventTakeover:T('وضع الفعاليات المباشر','Event takeover'),heroLab:T('مختبر البرمجة في الرئيسية','Homepage code lab'),customPagesMenu:T('إضافة الصفحات الجديدة تلقائياً للقائمة','Auto-list published custom pages'),footerSocial:T('روابط التواصل في التذييل','Footer social links')}
 html='<h2>'+T('وظائف الموقع العام','Public site features')+'</h2>'+Object.entries(labels).map(([k,v])=>'<label class="group"><input type="checkbox" data-field="'+k+'" '+(config.features[k]!==false?'checked':'')+'> '+h(v)+'</label>').join('')+'<p class="muted">'+T('هذه الإعدادات تغيّر الموقع العام فقط. تسجيل الدخول والصلاحيات والحماية تبقى بنفس القواعد.','These settings control the public site only; authentication, permissions and security remain enforced.')+'</p>'
 }
 if(tab==='navigation'){
 const lines=lang=>(config.navigation[lang]||[]).map(x=>x.label+' | '+x.href).join('\n')
 html='<h2>'+T('قائمة التنقل','Navigation')+'</h2>'+select('navMode',T('نوع القائمة','Menu mode'),[['default',T('القائمة الأصلية','Original menu')],['custom',T('قائمة مخصصة','Custom menu')]],config.navMode||'default')+'<p class="muted">'+T('كل سطر: اسم الرابط | المسار أو الرابط. مثال: ورشات | /ar/p/workshops/','Each line: label | URL. Example: Workshops | /en/p/workshops/')+'</p>'+area('nav-ar',T('القائمة العربية','Arabic menu'),lines('ar'))+area('nav-en',T('القائمة الإنجليزية','English menu'),lines('en'))+'<h2>'+T('روابط عامة مشتركة','Shared public links')+'</h2>'+input('social-instagram','Instagram',config.social.instagram||'')+input('social-linkedin','LinkedIn',config.social.linkedin||'')+input('social-registration',T('رابط التسجيل','Registration form'),config.social.registration||'')+'<p class="muted">'+T('الروابط الفارغة تُبقي الروابط الأصلية. لا تدخل روابط خاصة أو بيانات دخول.','Empty fields keep original links. Never enter private links or credentials.')+'</p>'
 }
 if(tab==='meta')html='<h2>'+T('عنوان الصفحة ووصفها','Page title & description')+'</h2>'+input('title',T('عنوان المتصفح','Browser title'),config.meta.title??meta.title)+area('description',T('وصف الصفحة','Description'),config.meta.description??meta.description)+button('resetMeta',T('استرجاع الأصل','Reset metadata'))
 $('#right').innerHTML=html
 if(!state?.edit)$('#right').querySelectorAll('input,textarea,select,button').forEach(x=>{if(!['focus','block'].includes(x.dataset.act))x.disabled=true})
}
function render(){top();left();right()}
function activeObject(){if(tab==='theme')return config.theme;if(tab==='functions')return config.features;if(tab==='meta')return config.meta;if(tab==='blocks')return config.blocks[blockIndex];if(tab==='elements'&&selected)return config.edits[selected]||=( {} )}
async function load(p){if(dirty&&!confirm(T('لديك تعديلات غير محفوظة. تجاهلها؟','Discard unsaved changes?')))return
 loading=true;top();try{const s=await api(p);state=s;path=p;setConfig(s.draft?.config||s.live?.config);dirty=false;items=[];sections=[];selected='';search='';frameReady=false;tab=p==='global'?'theme':'elements';blockIndex=0;$('#preview').src=(p==='global'?(ar?'/ar/':'/en/'):p)+'?visual-preview=1';render()}catch(e){toast(e.message)}finally{loading=false;top()}}
async function commit(action){
 if(loading)return
 if(['publish','restore','discard','archivePage','restorePage'].includes(action)&&!confirm(action==='publish'?T('نشر المسودة لجميع الزوار؟','Publish this draft to all visitors?'):T('هل أنت متأكد؟','Continue?')))return
 loading=true;top();try{state=await api(path,{action,rev:draftRev(),...(action==='save'?{config}:{})});setConfig(state.draft?.config||state.live?.config);dirty=false;if(!state.pages.includes(path)&&path!=='global'){await load(ar?'/ar/':'/en/');return}send('apply',{config,globalMode:path==='global'});render();toast(T('تمت العملية بنجاح','Change saved successfully'))}catch(e){toast(e.message)}finally{loading=false;top()}}
function choose(id){selected=id;tab='elements';left();right();send('focus',{id})}
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==$('#preview').contentWindow||e.data?.source!=='iu-visual-page')return
 const d=e.data;if(d.path!==(path==='global'?(ar?'/ar/':'/en/'):path))return
 if(d.type==='ready'){frameReady=true;items=d.items;sections=d.sections;meta=d.meta;send('apply',{config,globalMode:path==='global'});render()}
 if(d.type==='select'&&path!=='global')choose(d.id)
 if(d.type==='section'&&path!=='global'){tab='sections';left();right();send('focus',{id:d.id})}
})
document.addEventListener('input',e=>{const field=e.target.dataset.field;if(!field||!state?.edit)return
 if(tab==='navigation'){
 const val=e.target.value
 if(field==='navMode')config.navMode=val
 if(field.startsWith('nav-'))config.navigation[field.slice(4)]=val.split('\n').filter(x=>x.trim()).map(line=>{const [label,...url]=line.split('|');return {label:label.trim(),href:url.join('|').trim()}})
 if(field.startsWith('social-')){const k=field.slice(7);if(val)config.social[k]=val;else delete config.social[k]}
 update();return
 }
 const obj=activeObject();if(!obj)return;const val=e.target.type==='checkbox'?e.target.checked:e.target.value
 if((field==='href'||field==='src')&&typeof val==='string'&&/^(javascript|vbscript|data):/i.test(val))return toast(T('رابط غير صالح','Invalid URL'))
 if(field==='align'&&!val)delete obj[field];else obj[field]=val;update()})
document.addEventListener('change',async e=>{
 if(e.target.id==='pageSelect'){const p=e.target.value;await load(p);e.target.value=path}
 if(!e.target.dataset.upload||!e.target.files?.length||!state?.edit)return
 const f=e.target.files[0];if(!['image/png','image/jpeg','image/webp'].includes(f.type)){toast(T('صيغة غير مدعومة','Unsupported image'));return}
 try{const img=await createImageBitmap(f),can=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(img.width,img.height));can.width=Math.max(1,Math.round(img.width*scale));can.height=Math.max(1,Math.round(img.height*scale));can.getContext('2d').drawImage(img,0,0,can.width,can.height);img.close();let data=can.toDataURL('image/webp',.82);if(data.length>160000)data=can.toDataURL('image/webp',.55);if(data.length>200000)throw Error(T('الصورة كبيرة، استخدم صورة أصغر','Image too large; choose a smaller one'));const obj=activeObject();if(!obj)return;obj.src=data;update();right();toast(T('تم تحميل الصورة في المسودة','Image added to draft'))}catch(e){toast(e.message)}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const {act,id}=b.dataset
 if(['save','publish','restore','discard','archivePage','restorePage'].includes(act))return commit(act)
 if(act==='createPage'){
 if(!state?.edit)return
 const title=$('#newTitle').value.trim(),slug=$('#newSlug').value.trim().toLowerCase(),locale=$('#newLocale').value
 if(!title||!/^[-a-z0-9]+$/.test(slug)||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return toast(T('أدخل عنوان ومسار إنجليزي صالح','Enter a title and valid English slug'))
 if(dirty&&!confirm(T('تجاهل التعديلات الحالية؟','Discard current unsaved changes?')))return
 const p='/'+locale+'/p/'+slug+'/'
 try{await api(p,{action:'createPage',rev:'',title});dirty=false;await load(p);tab='blocks';left();right();toast(T('تم إنشاء مسودة الصفحة','Page draft created'))}catch(e){toast(e.message)}return
 }

 if(act==='tab'){tab=id;left();right();return}
 if(act==='select'){choose(id);return}
 if(act==='focus'){send('focus',{id});return}
 if(act==='device'){$('#preview').style.width=id==='phone'?'390px':id==='tablet'?'768px':'100%';$('#canvasbar').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x.dataset.id===id));return}
 if(!state?.edit)return
 if(act==='clearField'){const obj=activeObject();if(obj)delete obj[id]}
 else if(act==='resetElement')delete config.edits[selected]
 else if(act==='resetTheme')config.theme={}
 else if(act==='resetMeta')config.meta={}
 else if(act==='resetSections'){config.sections={};config.order=[]}
 else if(act==='sectionHide')config.sections[id]=!config.sections[id]
 else if(act==='sectionUp'||act==='sectionDown'){const order=[...config.order,...sections.map(s=>s.id)].filter((x,i,a)=>a.indexOf(x)===i);const i=order.indexOf(id),j=i+(act==='sectionUp'?-1:1);if(j>=0&&j<order.length)[order[i],order[j]]=[order[j],order[i]];config.order=order}
 else if(act==='addBlock'){if(config.blocks.length>=15)return toast(T('الحد الأقصى 15 قسماً','Up to 15 blocks'));config.blocks.push({type:id,title:'',text:'',src:'',href:'',label:'',date:'',action:'link'});blockIndex=config.blocks.length-1}
 else if(act==='block'){blockIndex=Number(id);right();return}
 else if(act==='removeBlock'){config.blocks.splice(Number(id),1);blockIndex=Math.max(0,Math.min(blockIndex,config.blocks.length-1))}
 else if(act==='blockUp'||act==='blockDown'){const i=Number(id),j=i+(act==='blockUp'?-1:1);if(j>=0&&j<config.blocks.length){[config.blocks[i],config.blocks[j]]=[config.blocks[j],config.blocks[i]];blockIndex=j}}
 else return
 update();right()
})
document.addEventListener('input',e=>{if(e.target.id!=='filter')return;search=e.target.value;const list=$('#elements');list.innerHTML=items.filter(x=>[x.label,x.area,x.tag].join(' ').toLowerCase().includes(search.toLowerCase())).map(x=>'<button data-act="select" data-id="'+h(x.id)+'"><span>'+h(x.area)+' / '+h(x.tag)+'</span>'+h(x.label)+'</button>').join('')})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
$('#canvasbar').innerHTML=button('device',T('كمبيوتر','Desktop'),'desktop','active')+button('device',T('تابلت','Tablet'),'tablet')+button('device',T('هاتف','Mobile'),'phone')
load(path)
})()
