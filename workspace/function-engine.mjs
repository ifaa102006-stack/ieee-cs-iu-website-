const fnId=(x,p)=>typeof x==='string'&&new RegExp('^'+p+'-[a-z0-9-]{8,60}$').test(x)
const fnTypes=['text','textarea','number','date','checkbox','choice','reference','email','tel','url','time']
const fnRights=['read','create','update','delete']
const fnText=(v,n)=>{if(typeof v!=='string'||v.length>n)throw Error('Invalid text');return v.trim()}
function normalizeFunctions(raw,crew){
 if(!raw||!Array.isArray(raw.apps)||raw.apps.length>12)throw Error('Up to 12 functions')
 const apps=[],ids=new Set(),people=new Set(crew.filter(u=>volunteer(u)).map(u=>u.id))
 for(const a of raw.apps){
 if(!a||!fnId(a.id,'app')||ids.has(a.id))throw Error('Invalid function ID')
 ids.add(a.id);const title=fnText(a.title,100);if(!title)throw Error('Function title required')
 const x={id:a.id,title,description:fnText(a.description||'',1200),enabled:a.enabled!==false,fields:[],acl:[],rules:[]}
 if(!Array.isArray(a.fields)||a.fields.length<1||a.fields.length>16)throw Error('1–16 fields required')
 const fields=new Set()
 for(const f of a.fields){
 if(!f||!fnId(f.id,'fld')||fields.has(f.id)||!fnTypes.includes(f.type))throw Error('Invalid field')
 fields.add(f.id);const label=fnText(f.label,80);if(!label)throw Error('Field name required')
 const y={id:f.id,label,type:f.type,required:f.required===true}
 if(f.type==='choice'){if(!Array.isArray(f.options)||!f.options.length||f.options.length>20)throw Error('1–20 options');y.options=f.options.map(v=>fnText(v,100));if(y.options.some(v=>!v)||new Set(y.options).size!==y.options.length)throw Error('Unique non-empty options')}
 if(f.type==='reference'){if(!fnId(f.target,'app'))throw Error('Reference target required');y.target=f.target}
 x.fields.push(y)
 }
 if(!Array.isArray(a.acl)||a.acl.length>200)throw Error('Invalid permissions')
 const seen=new Set()
 for(const q of a.acl){if(!q||typeof q.person!=='string'||!people.has(q.person)||seen.has(q.person)||!['own','all'].includes(q.scope)||!Array.isArray(q.rights)||q.rights.some(r=>!fnRights.includes(r)))throw Error('Invalid individual permission');seen.add(q.person);const rights=[...new Set(q.rights)];if(rights.length&&!rights.includes('read'))throw Error('Read permission required');x.acl.push({person:q.person,scope:q.scope,rights})}
 if(!Array.isArray(a.rules)||a.rules.length>5)throw Error('Up to 5 automations')
 x.rules=a.rules.map(r=>{
 if(!r||!fnId(r.id,'rule')||!['create','update'].includes(r.event)||!fnId(r.target,'app')||!['always','equals','contains','above','below','changed','becomes','empty'].includes(r.condition)||!Array.isArray(r.map)||r.map.length>16)throw Error('Invalid automation')
 if(r.condition!=='always'&&!fields.has(r.field))throw Error('Invalid condition field')
 const mapped=new Set();const rules=r.map.map(m=>{if(!m||!fnId(m.to,'fld')||mapped.has(m.to)||!['field','constant','record'].includes(m.source))throw Error('Invalid mapping');mapped.add(m.to);if(m.source==='field'&&!fields.has(m.value))throw Error('Invalid source field');return {to:m.to,source:m.source,value:fnText(String(m.value??''),1200)}})
 return {id:r.id,event:r.event,target:r.target,condition:r.condition,field:r.condition!=='always'?r.field:'',value:fnText(String(r.value??''),200),enabled:r.enabled!==false,map:rules}
 })
 if(new Set(x.rules.map(r=>r.id)).size!==x.rules.length)throw Error('Duplicate automation')
 apps.push(x)
 }
 for(const a of apps){
 for(const f of a.fields)if(f.type==='reference'&&!apps.some(t=>t.id===f.target))throw Error('Missing reference function')
 for(const r of a.rules){const target=apps.find(t=>t.id===r.target);if(!target||target.id===a.id)throw Error('Choose a different target function');if(r.map.some(m=>!target.fields.some(f=>f.id===m.to)))throw Error('Missing target field')}
 }
 if(new TextEncoder().encode(JSON.stringify({apps})).length>160000)throw Error('Function definitions too large')
 return {apps}
}
function fnPermission(a,me){if(!a?.enabled||!volunteer(me))return null;if(me.id==='owner')return {scope:'all',rights:fnRights};return a.acl.find(q=>q.person===me.id&&q.rights.includes('read'))||null}
const fnAllows=(p,right,row,me)=>!!p?.rights.includes(right)&&(!row||p.scope==='all'||row.owner===me.id)
const fnPrefix=a=>'fn-row:'+a+':'
const fnRowKey=(a,id)=>fnPrefix(a)+id
async function fnRecord(sql,a,id){if(!fnId(id,'rec'))return null;const r=await sql('SELECT data FROM flags WHERE name=?',fnRowKey(a,id)).first();return r?{raw:r.data,row:JSON.parse(r.data)}:null}
async function fnDefinitions(sql){return (await designState(sql,'functions')).live?.config?.apps||[]}
const fnView=a=>({id:a.id,title:a.title,description:a.description,fields:a.fields})
function fnProjected(a,r){return {id:r.id,owner:r.owner,rev:r.rev,created:r.created,updated:r.updated,values:Object.fromEntries(a.fields.filter(f=>Object.hasOwn(r.values,f.id)).map(f=>[f.id,r.values[f.id]]))}}
async function fnValues(sql,apps,a,me,raw,old={},pending=null){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).some(k=>!a.fields.some(f=>f.id===k)))throw Error('Unknown field')
 const v={...old}
 for(const f of a.fields){
 let n=Object.hasOwn(raw,f.id)?raw[f.id]:old[f.id]
 if(n===undefined||n===null||n===''){if(f.required)throw Error('Required: '+f.label);delete v[f.id];continue}
 if(f.type==='number'){if(typeof n==='string'&&n.trim()!=='')n=Number(n);if(typeof n!=='number'||!Number.isFinite(n)||Math.abs(n)>1e12)throw Error('Invalid number: '+f.label)}
 else if(f.type==='checkbox'){if(n==='true'||n==='false')n=n==='true';if(typeof n!=='boolean')throw Error('Invalid checkbox')}
 else if(f.type==='date'){if(typeof n!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(n)||!Number.isFinite(Date.parse(n))||new Date(n).toISOString().slice(0,10)!==n)throw Error('Invalid date')}
 else if(f.type==='choice'){if(!f.options.includes(n))throw Error('Invalid choice')}
 else if(f.type==='reference'){const t=apps.find(x=>x.id===f.target),r=pending?.app===f.target&&pending.row.id===n?{row:pending.row}:await fnRecord(sql,f.target,n);if(!r||!fnAllows(fnPermission(t,me),'read',r.row,me))throw Error('Reference not accessible')}
 else n=fnText(n,f.type==='textarea'?2000:250)
 if(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n))throw Error('Invalid email')
 if(f.type==='tel'&&!/^\+?[0-9 ()-]{6,25}$/.test(n))throw Error('Invalid phone')
 if(f.type==='url'&&(!URL.canParse(n)||new URL(n).protocol!=='https:'))throw Error('HTTPS URL required')
 if(f.type==='time'&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(n))throw Error('Invalid time')
 if(f.required&&n==='')throw Error('Required: '+f.label)
 v[f.id]=n
 }
 if(new TextEncoder().encode(JSON.stringify(v)).length>20000)throw Error('Record too large')
 return v
}
function matchesRule(r,values,prior){
 const val=String(values[r.field]??''),old=String(prior?.[r.field]??'')
 switch(r.condition){
 case 'always':return true
 case 'equals':return val===r.value
 case 'contains':return !!r.value&&val.toLowerCase().includes(r.value.toLowerCase())
 case 'above':case 'below':return !!val.trim()&&!!r.value.trim()&&Number.isFinite(+val)&&Number.isFinite(+r.value)&&(r.condition==='above'?+val>+r.value:+val<+r.value)
 case 'changed':return !!prior&&old!==val
 case 'becomes':return val===r.value&&old!==val
 case 'empty':return val===''
 default:return false
 }
}
async function customFunctions(sql,db,req,input,me,audit){
 if(!volunteer(me))return json({error:'forbidden'},403)
 const apps=await fnDefinitions(sql),available=apps.filter(a=>fnPermission(a,me)).map(a=>({...fnView(a),permission:fnPermission(a,me)}))
 const url=new URL(req.url),id=url.searchParams.get('app')||input.app
 if(req.method==='GET'&&!id)return json({apps:available})
 const a=apps.find(x=>x.id===id),permission=fnPermission(a,me)
 if(!permission)return json({error:'forbidden'},403)
 const prefix=fnPrefix(a.id)
 if(req.method==='GET'){
 const rows=(await sql("SELECT data FROM flags WHERE name LIKE ? ORDER BY json_extract(data,'$.created') DESC LIMIT 301",prefix+'%').all()).results.map(r=>JSON.parse(r.data)).filter(r=>fnAllows(permission,'read',r,me)).map(r=>fnProjected(a,r))
 return json({app:fnView(a),permission,rows,limit:300})
 }
 if(req.method!=='POST')return json({error:'method'},405)
 const action=input.action
 if(!['create','update','delete'].includes(action)||!fnAllows(permission,action,null,me))return json({error:'forbidden'},403)
 const existing=action==='create'?null:await fnRecord(sql,a.id,input.id)
 if(action!=='create'&&(!existing||!fnAllows(permission,action,existing.row,me)))return json({error:'forbidden'},403)
 if(existing&&input.rev!==existing.row.rev)return json({error:'Record changed; reload'},409)
 if(action==='delete'){const result=await sql('DELETE FROM flags WHERE name=? AND data=?',fnRowKey(a.id,input.id),existing.raw).run();if(!result.meta.changes)return json({error:'Record changed; reload'},409);await audit('function:delete',a.id+':'+input.id).run();return json({ok:true})}
 let values
 try{values=await fnValues(sql,apps,a,me,input.values,existing?.row.values||{})}catch(e){return json({error:e.message},400)}
 const now=Date.now(),record={id:existing?.row.id||'rec-'+crypto.randomUUID(),owner:existing?.row.owner||me.id,rev:crypto.randomUUID(),created:existing?.row.created||now,updated:now,values}
 const key=fnRowKey(a.id,record.id),data=JSON.stringify(record)
 const primary=existing?sql('UPDATE flags SET data=? WHERE name=? AND data=?',data,key,existing.raw):sql('INSERT INTO flags(name,data) SELECT ?,? WHERE (SELECT COUNT(*) FROM flags WHERE name LIKE ?)<300',key,data,prefix+'%')
 const ops=[primary],automations=[]
 for(const rule of a.rules.filter(r=>r.enabled&&r.event===action&&matchesRule(r,values,existing?.row.values))){
 const t=apps.find(x=>x.id===rule.target),p=fnPermission(t,me)
 if(!fnAllows(p,'create',null,me)){automations.push({rule:rule.id,status:'skipped: target permission'});continue}
 const mapped=Object.fromEntries(rule.map.map(m=>[m.to,m.source==='field'?values[m.value]:m.source==='record'?record.id:m.value]).filter(([k,v])=>v!==undefined))
 let result;try{result=await fnValues(sql,apps,t,me,mapped,{}, {app:a.id,row:record})}catch(e){automations.push({rule:rule.id,status:'skipped: invalid mapped data'});continue}
 const target={id:'rec-'+crypto.randomUUID(),owner:me.id,rev:crypto.randomUUID(),created:now,updated:now,values:result}
 // The source CAS must have succeeded; each rule is single-hop and only inserts when the target has capacity.
 ops.push(sql("INSERT INTO flags(name,data) SELECT ?,? WHERE (SELECT COUNT(*) FROM flags WHERE name LIKE ?)<300 AND EXISTS(SELECT 1 FROM flags WHERE name=? AND data=?)",fnRowKey(t.id,target.id),JSON.stringify(target),fnPrefix(t.id)+'%',key,data))
 automations.push({rule:rule.id,status:'pending',op:ops.length-1,target:t.id,id:target.id})
 }
 const results=await db.batch(ops)
 if(!results[0].meta.changes)return json({error:existing?'Record changed; reload':'Record limit reached'},existing?409:429)
 await audit('function:'+action,a.id+':'+record.id).run()
 for(const x of automations){if(x.status==='pending'){x.status=results[x.op].meta.changes?'created':'skipped: target limit';if(x.status==='created')await audit('function:automation',x.target+':'+x.id).run()}delete x.op;delete x.target;delete x.id}
 return json({ok:true,record:fnProjected(a,record),automations})
}
