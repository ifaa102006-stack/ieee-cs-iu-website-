(()=>{
const $=s=>document.querySelector(s),ar=new URLSearchParams(location.search).get('lang')!=='en',T=(a,b)=>ar?a:b,lang=ar?'ar':'en'
document.documentElement.lang=lang;document.documentElement.dir=ar?'rtl':'ltr'
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(act,label,id='',cls='')=>'<button data-act="'+act+'" data-id="'+h(id)+'" class="'+cls+'">'+h(label)+'</button>'
const input=(key,label,value='',type='text')=>'<label>'+h(label)+'</label><input data-key="'+h(key)+'" type="'+type+'" value="'+h(value)+'">'
const choice=(key,label,opts,v='')=>'<label>'+h(label)+'</label><select data-key="'+h(key)+'">'+opts.map(([x,y])=>'<option value="'+h(x)+'" '+(x===v?'selected':'')+'>'+h(y)+'</option>').join('')+'</select>'
const check=(key,label,v)=>'<label><input type="checkbox" data-key="'+h(key)+'" '+(v?'checked':'')+'> '+h(label)+'</label>'
const types={email:T('بريد إلكتروني','Email'),tel:T('هاتف','Phone'),time:T('وقت','Time'),url:T('رابط آمن','HTTPS URL'),text:T('نص قصير','Short text'),textarea:T('نص طويل','Long text'),number:T('رقم','Number'),date:T('تاريخ','Date'),checkbox:T('صح / خطأ','Checkbox'),choice:T('خيارات','Choice'),reference:T('ربط سجل من وظيفة','Record reference')}
const rights={read:T('قراءة','Read'),create:T('إنشاء','Create'),update:T('تعديل','Update'),delete:T('حذف','Delete')}
let state={},config={apps:[]},appId='',fieldId='',ruleId='',person='',tab='fields',dirty=false,busy=false
const app=()=>config.apps.find(x=>x.id===appId),field=()=>app()?.fields.find(x=>x.id===fieldId),rule=()=>app()?.rules.find(x=>x.id===ruleId)
const uuid=p=>p+'-'+crypto.randomUUID()
const names=()=>config.apps.map(a=>[a.id,a.title])
function toast(msg){$('#status').textContent=msg;$('#status').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('#status').classList.remove('show'),7000)}
async function api(data){const r=await fetch('/api/builder?path=functions',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});const j=await r.json();if(!r.ok||!j.edit||!j.publish)throw Error(j.error||'Access denied');return j}
function hydrate(s){state=s;config=JSON.parse(JSON.stringify(s.draft?.config||s.live?.config||{apps:[]}));if(!app())appId=config.apps[0]?.id||'';if(!field())fieldId=app()?.fields[0]?.id||'';if(!rule())ruleId=app()?.rules[0]?.id||'';dirty=false}
function top(){$('#top').innerHTML='<div class="logo"><img src="/brand/cs-iu-icon-512.png"><div><strong>Function Studio</strong><small>IEEE CS IU · '+T('بناء الوظائف والبيانات','Build data & workflows')+'</small></div></div><span class="badge">'+(dirty?T('غير محفوظ','Unsaved'):state.draft?T('مسودة','Draft'):T('منشور','Live'))+'</span><div class="spacer"></div><a class="button" href="/workspace-studio.html?lang='+lang+'">Workspace Studio</a><a class="button" href="/functions.html?lang='+lang+'">'+T('فتح الوظائف','Open functions')+'</a>'+btn('save',T('حفظ المسودة','Save draft'),'','primary')+btn('publish',T('نشر','Publish'))+(state.prior?btn('restore',T('استعادة','Restore')):'')+(state.draft?btn('discard',T('حذف المسودة','Discard draft')):'');$('#top [data-act=save]').disabled=!dirty||busy;$('#top [data-act=publish]').disabled=dirty||!state.draft||busy}
async function suggest(){
 if(busy||config.apps.length>=12)return toast('12 function limit')
 const promptText=prompt(T('صف النموذج دون بيانات خاصة. سيتم إرسال الوصف فقط إلى Cloudflare بعد موافقتك.','Describe the form without private data. Only this description goes to Cloudflare on approval.'))
 if(!promptText?.trim()||!confirm(T('إرسال الوصف لإنشاء مقترح قابل للتعديل؟','Send the description for an editable draft?')))return
 busy=true
 try{
 const res=await fetch('/api/hq',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'aiDraft',purpose:'schema',consent:true,prompt:promptText})})
 const d=await res.json()
 if(!res.ok)throw Error(d.error)
 const s=d.schema
 if(config.apps.length>=12||!confirm(s.title+'\\n'+s.fields.map(f=>f.label+' · '+f.type).join('\\n')+'\\n'+T('إضافة للمحرر دون نشر؟','Add to the editor without publishing?')))return
 const fields=s.fields.map(f=>({...f,id:uuid('fld')}))
 appId=uuid('app');fieldId=fields[0].id;tab='fields';ruleId=''
 config.apps.push({id:appId,fields,title:s.title,description:'',enabled:true,rules:[],acl:[]})
 sync(true)
 }catch(e){toast(e.message)}finally{busy=false}
}
function left(){$('#left').innerHTML='<h2>'+T('وظائفك','Your functions')+' · '+config.apps.length+'/12</h2>'+btn('new',T('+ وظيفة من الصفر','+ New function'),'','primary')+btn('suggest',T('اقتراح وظيفة بالذكاء الاصطناعي','AI schema draft'))+'<div class="list">'+config.apps.map(a=>btn('app',a.title,a.id,a.id===appId?'active':'')).join('')+'</div><h2>'+T('البناء','Build')+'</h2><div class="tabs">'+[['fields',T('الحقول والبيانات','Schema & fields')],['access',T('صلاحيات الأشخاص','Access')],['rules',T('الأتمتة','Automation')]].map(([id,l])=>btn('tab',l,id,id===tab?'active':'')).join('')+'</div><p class="muted">'+T('كل وظيفة لها سجلات مستقلة في قاعدة البيانات. المسودات لا تعمل حتى النشر.','Each function stores its own records in D1. Drafts do not run until published.')+'</p>'}
function preview(){const a=app();if(!a){$('#content').innerHTML='<h2>'+T('أنشئ أول وظيفة','Create your first function')+'</h2>';return}
 $('#content').innerHTML='<div class="badge">'+T('معاينة نموذج فقط','Form preview only')+'</div><h1>'+h(a.title)+'</h1><p class="muted">'+h(a.description)+'</p><div class="group">'+a.fields.map(f=>'<label>'+h(f.label)+(f.required?' *':'')+'</label>'+ (f.type==='textarea'?'<textarea disabled></textarea>':f.type==='choice'?'<select disabled>'+ (f.options||[]).map(v=>'<option>'+h(v)+'</option>').join('')+'</select>':f.type==='reference'?'<select disabled><option>'+h(config.apps.find(x=>x.id===f.target)?.title||'Reference')+'</option></select>':'<input disabled type="'+(f.type==='checkbox'?'checkbox':['email','url','time','tel','number','date'].includes(f.type)?f.type:'text')+'">')).join('')+'<button disabled class="primary" style="margin-top:14px">'+T('حفظ سجل','Save record')+'</button></div><h2>'+T('العلاقات والأتمتة','Relations & automation')+'</h2>'+a.rules.map(r=>'<div class="group"><span class="badge">'+h(r.event)+'</span> → '+h(config.apps.find(x=>x.id===r.target)?.title||'Target')+' · '+h(r.condition)+'</div>').join('')
}
function right(){const a=app();if(!a){$('#right').innerHTML='';return}let s='<h2>'+T('إعداد الوظيفة','Function settings')+'</h2>'+input('title',T('اسم الوظيفة','Name'),a.title)+input('description',T('وصف','Description'),a.description)+check('enabled',T('مفعلة','Enabled'),a.enabled)
 if(tab==='fields'){s+='<h2>'+T('حقول النموذج','Form fields')+'</h2>'+btn('addField',T('+ حقل','+ Field'))+a.fields.map(f=>'<div class="sectionRow">'+btn('field',f.label,f.id,f.id===fieldId?'active':'')+btn('fieldUp','↑',f.id)+btn('fieldDown','↓',f.id)+btn('removeField','×',f.id,'danger')+'</div>').join('');const f=field();if(f){s+=input('fieldLabel',T('عنوان الحقل','Field label'),f.label)+choice('fieldType',T('نوع البيانات','Data type'),Object.entries(types),f.type)+check('fieldRequired',T('إلزامي','Required'),f.required);if(f.type==='choice')s+='<label>'+T('خيار في كل سطر','One option per line')+'</label><textarea data-key="options">'+h((f.options||[]).join('\n'))+'</textarea>';if(f.type==='reference')s+=choice('fieldTarget',T('الوظيفة المرتبطة','Referenced function'),[['','—'],...names()],f.target)}}
 if(tab==='access'){s+='<h2>'+T('صلاحية لكل حساب','Individual account permissions')+'</h2>'+choice('person',T('المتطوع','Volunteer'),[['','—'],...(state.people||[]).filter(p=>p.id!=='owner').map(p=>[p.id,p.name+' · '+p.team])],person);const q=a.acl.find(q=>q.person===person);if(person)s+=choice('scope',T('نطاق السجلات','Record scope'),[['own',T('سجلاته فقط','Own records')],['all',T('كل سجلات الوظيفة','All records')]],q?.scope||'own')+Object.entries(rights).map(([k,l])=>check('right-'+k,l,q?.rights.includes(k))).join('');s+='<div class="group">'+a.acl.map(q=>'<p>'+h((state.people||[]).find(p=>p.id===q.person)?.name||q.person)+' · '+h(q.scope)+' · '+h(q.rights.join(', '))+' '+btn('revoke','×',q.person,'danger')+'</p>').join('')+'</div><p class="muted">'+T('القراءة لازمة لأي إجراء. دون صلاحية لا تظهر الوظيفة.','Read is required for all actions. Without access, the function is hidden.')+'</p>'}
 if(tab==='rules'){s+='<h2>'+T('قواعد الأتمتة','Automation rules')+'</h2>'+btn('addRule',T('+ قاعدة','+ Rule'))+a.rules.map(r=>'<div class="sectionRow">'+btn('rule',r.event+' → '+(config.apps.find(x=>x.id===r.target)?.title||'?'),r.id,r.id===ruleId?'active':'')+btn('removeRule','×',r.id,'danger')+'</div>').join('');const r=rule();if(r){s+=check('ruleEnabled',T('تفعيل القاعدة','Enable rule'),r.enabled)+choice('event',T('عند','When'),[['create',T('إنشاء سجل','Record created')],['update',T('تعديل سجل','Record updated')]],r.event)+choice('condition',T('الشرط','Condition'),[['always',T('دائماً','Always')],['equals',T('قيمة تساوي','Field equals')],['contains',T('يحتوي','Contains')],['above',T('أكبر من','Greater than')],['below',T('أقل من','Less than')],['changed',T('تغيّر عند التعديل','Changed on update')],['becomes',T('أصبح يساوي','Became equal')],['empty',T('فارغ','Empty') ]],r.condition);if(r.condition!=='always')s+=choice('conditionField',T('الحقل','Field'),[['','—'],...a.fields.map(f=>[f.id,f.label])],r.field)+input('conditionValue',T('القيمة','Value'),r.value);s+=choice('ruleTarget',T('إنشاء سجل في','Create record in'),[['','—'],...names().filter(([id])=>id!==a.id)],r.target);const target=config.apps.find(x=>x.id===r.target);if(target){s+='<h3>'+T('ربط الحقول','Field mapping')+'</h3>'+target.fields.map(f=>{const m=r.map.find(x=>x.to===f.id);return '<div class="group">'+choice('maptype:'+f.id,f.label,[['','—'],['field',T('حقل المصدر','Source field')],['constant',T('قيمة ثابتة','Constant')],['record',T('معرّف السجل','Source record ID')]],m?.source||'')+(m?.source==='field'?choice('mapval:'+f.id,T('الحقل','Field'),[['','—'],...a.fields.map(x=>[x.id,x.label])],m.value):m?.source==='constant'?input('mapval:'+f.id,T('القيمة','Value'),m.value):'')+'</div>'}).join('')}}
 s+='<p class="muted">'+T('تعمل القاعدة مرة واحدة لكل عملية، دون سلسلة لا نهائية؛ يجب أن يملك المنفذ صلاحية إنشاء سجل في الهدف.','Rules run one hop per operation; the actor must have create access to the target.')+'</p>'}
 s+='<div class="group">'+btn('removeApp',T('إزالة الوظيفة من التصميم','Remove function from design'),'','danger')+'</div>';$('#right').innerHTML=s
}
function render(){top();left();preview();right()}
function sync(r=false){dirty=true;top();preview();if(r){left();right()}}
function acl(){const a=app();let q=a.acl.find(q=>q.person===person);if(!q){q={person,scope:'own',rights:[]};a.acl.push(q)}return q}
document.addEventListener('input',e=>{const k=e.target.dataset.key,a=app();if(!k||!a)return;const v=e.target.type==='checkbox'?e.target.checked:e.target.value,f=field(),r=rule();let refresh=false
 if(k==='person'){person=v;right();return}
 if(['title','description','enabled'].includes(k))a[k]=v
 else if(k==='fieldLabel')f.label=v
 else if(k==='fieldType'){f.type=v;delete f.options;delete f.target;if(v==='choice')f.options=['Option 1','Option 2'];if(v==='reference')f.target=config.apps[0]?.id;refresh=true}
 else if(k==='fieldRequired')f.required=v
 else if(k==='options')f.options=v.split('\n').filter(x=>x.trim())
 else if(k==='fieldTarget')f.target=v
 else if(k==='scope')acl().scope=v
 else if(k.startsWith('right-')){const q=acl(),key=k.slice(6);q.rights=v?[...new Set([...q.rights,'read',key])]:key==='read'?[]:q.rights.filter(x=>x!==key);refresh=true}
 else if(k==='ruleEnabled')r.enabled=v
 else if(['event','condition'].includes(k)){r[k]=v;refresh=true}
 else if(k==='conditionField')r.field=v
 else if(k==='conditionValue')r.value=v
 else if(k==='ruleTarget'){r.target=v;r.map=[];refresh=true}
 else if(k.startsWith('maptype:')){const id=k.slice(8);r.map=r.map.filter(m=>m.to!==id);if(v)r.map.push({to:id,source:v,value:v==='field'?a.fields[0]?.id:''});refresh=true}
 else if(k.startsWith('mapval:'))r.map.find(m=>m.to===k.slice(7)).value=v
 sync(refresh)
})
async function commit(action){if(busy)return;if(action!=='save'&&!confirm(T('متابعة؟','Continue?')))return;busy=true;top();try{hydrate(await api({action,rev:state.draft?.rev||state.live?.rev||'',...(action==='save'?{config}:{})}));render();toast(T('تم الحفظ','Saved'))}catch(e){toast(e.message)}finally{busy=false;top()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const {act,id}=b.dataset,a=app();if(['save','publish','restore','discard'].includes(act))return commit(act)
 if(act==='tab'){tab=id;render();return}if(act==='app'){appId=id;fieldId=app().fields[0]?.id;ruleId=app().rules[0]?.id;render();return}if(act==='field'){fieldId=id;right();return}if(act==='rule'){ruleId=id;right();return}
 if(act==='suggest')return suggest()
 if(act==='new'){if(config.apps.length>=12)return toast('12 function limit');const f={id:uuid('fld'),label:T('العنوان','Title'),type:'text',required:true},x={id:uuid('app'),title:T('وظيفة جديدة','New function'),description:'',enabled:true,fields:[f],acl:[],rules:[]};config.apps.push(x);appId=x.id;fieldId=f.id;tab='fields'}
 else if(!a)return
 else if(act==='addField'){if(a.fields.length>=16)return toast('16 field limit');const f={id:uuid('fld'),label:T('حقل جديد','New field'),type:'text',required:false};a.fields.push(f);fieldId=f.id}
 else if(act==='removeField'){if(a.fields.length===1)return toast('Keep at least one field');if(!confirm(T('إزالة الحقل؟','Remove field?')))return;a.fields=a.fields.filter(f=>f.id!==id);fieldId=a.fields[0].id}
 else if(act==='fieldUp'||act==='fieldDown'){const i=a.fields.findIndex(f=>f.id===id),j=i+(act==='fieldUp'?-1:1);if(j>=0&&j<a.fields.length)[a.fields[i],a.fields[j]]=[a.fields[j],a.fields[i]]}
 else if(act==='revoke')a.acl=a.acl.filter(q=>q.person!==id)
 else if(act==='addRule'){if(a.rules.length>=5)return toast('5 rule limit');const r={id:uuid('rule'),event:'create',condition:'always',field:'',value:'',target:config.apps.find(x=>x.id!==a.id)?.id||'',enabled:true,map:[]};a.rules.push(r);ruleId=r.id}
 else if(act==='removeRule'){a.rules=a.rules.filter(r=>r.id!==id);ruleId=a.rules[0]?.id||''}
 else if(act==='removeApp'){if(!confirm(T('إزالة التصميم دون حذف السجلات؟','Remove design without deleting stored records?')))return;config.apps=config.apps.filter(x=>x.id!==a.id);appId=config.apps[0]?.id||'';fieldId=app()?.fields[0]?.id||'';ruleId=app()?.rules[0]?.id||''}
 else return;sync(true)
})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
api().then(s=>{hydrate(s);render()}).catch(e=>toast(e.message))
})()
