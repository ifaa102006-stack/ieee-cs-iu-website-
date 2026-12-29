const workspaceNav='inbox calendarHQ task project plan galaxy goal meeting event announcement chat idea decision file course arena org availability absence rank skill profile leave request ticket complaint pulse connectHQ score badge money sim partner campaign post link reports audit security settings people'.split(' ')
const workspaceRoles=['Founder','Chair','Vice Chair','Secretary','Treasurer','Team Leader','Team Member','Faculty Advisor','System Administrator']
const workspaceTypes=['note','link','tasks','upcoming','progress','action','checklist']
const workspaceActions=['task','request','ticket','idea','leave','availability','event','meeting','project','announcement']
function normalizeWorkspace(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid workspace')
 const c={theme:{},heading:{},nav:{},order:[],modules:[]},str=(v,n)=>{if(typeof v!=='string'||v.length>n)throw Error('Invalid text');return v.trim()}
 for(const key of ['bg','nav','panel','fg','gold','cyan'])if(raw.theme?.[key]!==undefined){const v=raw.theme[key];if(!/^#[a-f0-9]{6}$/i.test(v))throw Error('Invalid color');c.theme[key]=v}
 for(const [key,allowed] of Object.entries({radius:['default','small','large'],motion:['default','subtle','off']}))if(raw.theme?.[key]!==undefined){if(!allowed.includes(raw.theme[key]))throw Error('Invalid appearance');c.theme[key]=raw.theme[key]}
 for(const key of ['ar','en','introAr','introEn'])if(raw.heading?.[key]!==undefined)c.heading[key]=str(raw.heading[key],250)
 for(const [key,v] of Object.entries(raw.nav||{})){
 if(!workspaceNav.includes(key)||!v||typeof v!=='object')throw Error('Invalid navigation')
 const item={};for(const k of ['ar','en'])if(v[k]!==undefined)item[k]=str(v[k],80)
 // Security, account settings and People must remain discoverable.
 if(v.hidden!==undefined){if(typeof v.hidden!=='boolean'||v.hidden&&['people','security','settings','audit'].includes(key))throw Error('Protected navigation');item.hidden=v.hidden}
 c.nav[key]=item
 }
 if(!Array.isArray(raw.order||[])||(raw.order||[]).some(k=>!workspaceNav.includes(k))||new Set(raw.order||[]).size!==(raw.order||[]).length)throw Error('Invalid order')
 c.order=raw.order||[]
 if(!Array.isArray(raw.modules||[])||(raw.modules||[]).length>24)throw Error('Up to 24 modules')
 const ids=new Set()
 for(const m of raw.modules||[]){
 if(!m||!/^mod-[a-z0-9-]{8,60}$/.test(m.id)||ids.has(m.id)||!workspaceTypes.includes(m.type)||!['home','page','both'].includes(m.placement))throw Error('Invalid module')
 ids.add(m.id)
 const x={id:m.id,type:m.type,placement:m.placement,ar:str(m.ar||'',100),en:str(m.en||'',100),textAr:str(m.textAr||'',1600),textEn:str(m.textEn||'',1600),team:str(m.team||'',80),role:str(m.role||'',80),enabled:m.enabled!==false}
 if(!x.ar&&!x.en)throw Error('Module title required')
 if(x.role&&!workspaceRoles.includes(x.role))throw Error('Invalid role')
 if(m.enabled!==undefined&&typeof m.enabled!=='boolean')throw Error('Invalid enabled')
 if(m.type==='link'){if(!safeDesignLink(m.href||'')||!m.href)throw Error('Invalid resource URL');x.href=m.href}
 if(m.type==='action'){if(!workspaceActions.includes(m.action))throw Error('Invalid quick action');x.action=m.action}
 if(m.type==='checklist'){
 if(!Array.isArray(m.items)||m.items.length<1||m.items.length>15)throw Error('Checklist: 1–15 items')
 const keys=new Set();x.items=m.items.map(item=>{if(!item||!/^i-[a-z0-9-]{8,60}$/.test(item.id)||keys.has(item.id))throw Error('Invalid item');keys.add(item.id);const ar=str(item.ar||'',180),en=str(item.en||'',180);if(!ar&&!en)throw Error('Checklist label required');return {id:item.id,ar,en}})
 }
 c.modules.push(x)
 }
 if(new TextEncoder().encode(JSON.stringify(c)).length>130000)throw Error('Workspace too large')
 return c
}
const visibleWorkspaceModule=(m,me)=>m.enabled&&volunteer(me)&&(me.id==='owner'||(!m.role||m.role===me.role)&&(!m.team||m.team===me.team))
async function workspaceLive(sql,me){
 if(!volunteer(me))return {}
 const c=(await designState(sql,'workspace')).live?.config||{}
 return {...c,modules:(c.modules||[]).filter(m=>visibleWorkspaceModule(m,me))}
}
async function workspaceChecks(sql,me,design){
 const c=JSON.parse((await sql('SELECT data FROM flags WHERE name=?','workspace-check:'+me.id).first())?.data||'{}')
 const allowed=new Set((design.modules||[]).filter(m=>m.type==='checklist').flatMap(m=>m.items.map(i=>m.id+':'+i.id)))
 return Object.fromEntries(Object.entries(c).filter(([k,v])=>allowed.has(k)&&v===true))
}
async function changeWorkspaceCheck(sql,me,input){
 if(!volunteer(me)||typeof input.checked!=='boolean')return json({error:'forbidden'},403)
 const config=await workspaceLive(sql,me),m=config.modules?.find(m=>m.id===input.module&&m.type==='checklist')
 if(!m?.items.some(i=>i.id===input.item))return json({error:'forbidden'},403)
 const key='workspace-check:'+me.id,item=m.id+':'+input.item
 // One atomic JSON-path update avoids concurrent checkbox loss. Item IDs are strictly validated.
 const path='$."'+item+'"'
 await sql("INSERT INTO flags VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=json_set(data,?,json(?))",key,JSON.stringify({[item]:input.checked}),path,JSON.stringify(input.checked)).run()
 return json({ok:true})
}
