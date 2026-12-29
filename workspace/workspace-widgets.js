/* Safe, declarative Workspace Studio widgets. No custom script execution. */
let workspaceConfig={},workspacePreview=false,workspacePreviewOverride=null,workspaceReadySent=false
const workspaceModule=id=>workspaceConfig.modules?.find(m=>m.id===id&&m.enabled!==false)
function workspaceTitle(m){return (ar?m.ar:m.en)||(ar?m.en:m.ar)||''}
function workspaceText(m){return (ar?m.textAr:m.textEn)||(ar?m.textEn:m.textAr)||''}
function workspaceLabel(k,original){if(!vol||portal!=='team')return original;const m=workspaceModule(k);if(m)return workspaceTitle(m);const v=workspaceConfig.nav?.[k];return (ar?v?.ar:v?.en)||original}
function workspaceNavKeys(keys){if(!vol||portal!=='team')return keys;const order=workspaceConfig.order||[],position=k=>order.indexOf(k)<0?10000+keys.indexOf(k):order.indexOf(k);return keys.filter(k=>workspaceConfig.nav?.[k]?.hidden!==true||['people','security','settings','audit','home'].includes(k)).sort((a,b)=>position(a)-position(b))}
function workspaceCustomMenu(){if(!vol||portal!=='team')return '';const mods=(workspaceConfig.modules||[]).filter(m=>m.enabled!==false&&m.placement!=='home');return mods.length?'<small>'+T('وحدات مخصصة','Custom modules')+'</small>'+mods.map(m=>go(m.id,m.id===page?'selected':'')).join(''):''}
function workspaceTheme(){
 let css=document.querySelector('#workspace-theme');if(!css){css=document.createElement('style');css.id='workspace-theme';document.head.append(css)}
 if(!vol||portal!=='team'){css.textContent='';return}
 const t=workspaceConfig.theme||{},v=Object.entries(t).filter(([k,x])=>['bg','nav','panel','fg','gold','cyan'].includes(k)&&/^#[a-f0-9]{6}$/i.test(x)).map(([k,x])=>'--'+k+':'+x).join(';')
 css.textContent='body{'+v+(t.radius==='small'?';--rad:8px':t.radius==='large'?';--rad:30px':'')+'}'+(t.motion==='off'?'*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}':t.motion==='subtle'?'*,*::before,*::after{animation-duration:.3s!important;transition-duration:.2s!important}':'')
}
function workspaceHeading(key,original){const v=workspaceConfig.heading?.[key];return typeof v==='string'&&v.trim()?v:original}
function workspaceWidget(m){
 const title=workspaceTitle(m),text=workspaceText(m),intro=text?'<p style="white-space:pre-wrap">'+h(text)+'</p>':'',prefix=head(title)+intro
 let body=''
 if(m.type==='link'&&/^(https:\/\/|mailto:|#|\/(?!\/))/i.test(m.href||''))body='<a class="button primary" href="'+h(m.href)+'" target="_blank" rel="noopener noreferrer">'+T('فتح الرابط','Open resource')+'</a>'
 if(m.type==='tasks'){const tasks=rows('task').filter(r=>r.to===M.id&&!done(r)).sort((a,b)=>(a.deadline||'9999').localeCompare(b.deadline||'9999'));body=list(tasks.slice(0,10))+go('task')}
 if(m.type==='upcoming'){const events=R.filter(r=>['meeting','event'].includes(r.kind)&&r.date>=today()&&!done(r)).sort((a,b)=>a.date.localeCompare(b.date));body=list(events.slice(0,10))+go('calendarHQ')}
 if(m.type==='progress'){const my=rows('task').filter(r=>r.to===M.id);body=metrics(my)+go('task')}
 if(m.type==='action'){body=can(m.action)&&create(m.action)?btn('add',icon('plus')+h(L(m.action)),m.action,'primary'):'<p class="muted">'+T('لا تملك صلاحية تنفيذ هذا الإجراء.','This action is not available to your role.')+'</p>'}
 if(m.type==='checklist'){const checked=D.workspaceChecklist||{},items=m.items||[],count=items.filter(i=>checked[m.id+':'+i.id]).length;body='<progress max="'+(items.length||1)+'" value="'+count+'"></progress><small>'+count+' / '+items.length+'</small>'+items.map(i=>'<label class="line" style="cursor:pointer"><input type="checkbox" data-workspace-check="'+h(m.id)+':'+h(i.id)+'" '+(checked[m.id+':'+i.id]?'checked':'')+'><span>'+h((ar?i.ar:i.en)||(ar?i.en:i.ar))+'</span></label>').join('')}
 return '<section class="card workspace-widget" data-workspace-module="'+h(m.id)+'">'+prefix+body+'</section>'
}
function workspaceHome(){if(!vol||portal!=='team')return '';const mods=(workspaceConfig.modules||[]).filter(m=>m.enabled!==false&&m.placement!=='page');return mods.length?'<div class="workspace-module-grid grid">'+mods.map(workspaceWidget).join('')+'</div>':''}
function workspaceReady(){if(!workspacePreview||workspaceReadySent)return;workspaceReadySent=true;parent.postMessage({source:'iu-workspace-preview',type:'ready'},location.origin)}
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.source!=='iu-workspace-studio'||!workspacePreview||!M||M.id!=='owner')return
 if(e.data.type==='apply'){workspacePreviewOverride=e.data.config||{};workspaceConfig=workspacePreviewOverride;if(!can(page))page='home';render()}
 if(e.data.type==='page'&&can(e.data.id))jump(e.data.id)
})
// Preview intentionally cannot change production data, follow links or submit forms.
document.addEventListener('click',e=>{if(!workspacePreview)return;const b=e.target.closest('[data-act]');if(e.target.closest('a,input,select,textarea')||b&&!['go','menu'].includes(b.dataset.act)){e.preventDefault();e.stopImmediatePropagation()}},true)
document.addEventListener('submit',e=>{if(workspacePreview){e.preventDefault();e.stopImmediatePropagation()}},true)
document.addEventListener('change',async e=>{const key=e.target.dataset.workspaceCheck;if(!key||workspacePreview)return;const [module,item]=key.split(':');e.target.disabled=true;try{await api({action:'workspaceCheck',module,item,checked:e.target.checked});await load()}catch(err){e.target.checked=!e.target.checked;toast(err.message)}finally{e.target.disabled=false}})
