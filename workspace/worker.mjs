const json=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
const roles=['Founder','Chair','Vice Chair','Secretary','Treasurer','Team Leader','Team Member','Faculty Advisor','System Administrator']
const kinds='project task meeting announcement goal file event money idea decision course ticket partner post complaint pulse plan ack absence chat skill leave mentor vote checkin reply rsvp enroll score availability content application rule badge lead agenda request link campaign'.split(' ')
const restricted=['reminder','money','complaint','post','rule','score','badge','partner','link','campaign','decision','content']
const children=['checkin','reply','rsvp','vote','enroll','ack']
const plain=v=>typeof v==='string'?v.trim().slice(0,3000):''
const fields='title text date end place url to status parent level amount cost count target hours value tag audience deadline speaker priority'.split(' ')
function unpack(r){const u={id:r.id,email:r.email,...JSON.parse(r.profile)};if(u.expiry&&u.expiry<new Date(Date.now()+10800000).toISOString().slice(0,10))u.member=false;return u}
function rec(r){return {id:r.id,kind:r.kind,owner:r.owner,team:r.team,...JSON.parse(r.data),at:r.created,rev:r.updated}}
function permit(u,p){return u.id==='owner'||u.rights?.includes(p)}
const core=u=>u.id==='owner'||['Chair','Vice Chair','Secretary','Treasurer'].includes(u.role)
const volunteer=u=>roles.includes(u.role)
const lead=(u,t)=>u.role==='Team Leader'&&u.team===t
function allowed(u,r,all){
 if(r.kind==='reminder')return r.to===u.id
 if(r.kind==='course'&&u.noAcademy&&u.id!=='owner')return false
 if(children.includes(r.kind)){
 const parent=all.get(r.parent)
 return !!parent&&!children.includes(parent.kind)&&allowed(u,parent,all)&&(r.kind!=='checkin'||r.owner===u.id||core(u)||lead(u,r.team))
 }
 if(r.kind==='badge'&&r.tag==='certificate')return r.to===u.id||core(u)||permit(u,'badge')
 if(r.kind==='complaint')return r.to!==u.id&&permit(u,'complaint')
 if(r.kind==='pulse')return false
 if(r.kind==='money')return permit(u,'money')||permit(u,'moneyRead')
 if(r.kind==='rule')return u.id==='owner'
 if(r.kind==='availability')return u.id===r.owner||r.tag!=='private'&&(core(u)||lead(u,r.team))
 if(['ticket','leave','request','application'].includes(r.kind))return u.id===r.owner||core(u)||lead(u,r.team)&&r.kind!=='application'
 if(['event','course','announcement'].includes(r.kind)&&u.member&&r.audience==='members'&&r.status==='live')return true
 if(['post','event','course','announcement'].includes(r.kind)&&permit(u,'publish'))return true
 if(['event','post','course','announcement'].includes(r.kind)&&r.status==='draft')return r.owner===u.id||core(u)||lead(u,r.team)
 if(r.kind==='partner')return permit(u,'partner')||r.to===u.id
 if(r.kind==='chat'&&r.channel)return Array.isArray(r.participants)&&r.participants.includes(u.id)
 if(r.kind==='chat'&&r.to)return r.owner===u.id||r.to===u.id
 if(r.kind==='score'&&r.id.startsWith('assessment-'))return r.to===u.id||u.id==='owner'||lead(u,r.team)
 if(['score','badge'].includes(r.kind))return volunteer(u)
 if(r.kind==='skill')return r.owner===u.id||r.to===u.id||core(u)||lead(u,r.team)
 if(['course','event','announcement','post'].includes(r.kind)&&r.audience==='members'&&!manager(u,r.kind,r.team))return !!u.member&&['live','published'].includes(r.status)
 if(!volunteer(u))return false
 if(r.kind==='absence')return r.to===u.id||core(u)||lead(u,r.team)
 if(['post','content','campaign','link'].includes(r.kind))return permit(u,r.kind)||permit(u,'publish')
 if(r.team==='core')return core(u)
 return core(u)||r.team==='*'||u.team===r.team||r.to===u.id&&r.kind==='task'
}
function manager(u,k,t){
 if(u.id==='owner')return true
 if(!volunteer(u))return false
 if(restricted.includes(k))return permit(u,k)
 return core(u)||lead(u,t)||permit(u,k)&&t===u.team
}
async function api(req,env,path){
 const db=env.DB,sql=(q,...a)=>db.prepare(q).bind(...a),all=async(q,...a)=>(await sql(q,...a).all()).results
 if(path==='/api/site-design')return designPublic(sql,req)
 if(path==='/api/site-copy'){
 const code=new URL(req.url).searchParams.get('locale')==='en'?'en':'ar'
 return json(JSON.parse((await sql('SELECT data FROM flags WHERE name=?','live:'+code).first())?.data||'{}'))
 }
 if(path==='/api/public')return json((await all("SELECT * FROM entries WHERE kind IN ('event','post') ORDER BY created DESC")).map(rec).filter(r=>r.status==='published'&&r.audience==='public'&&(!r.end||r.end>=new Date().toISOString().slice(0,10))).slice(0,5).map(({title,text,url,date,place,tag,end})=>({title,text,url,date,place,tag,end})))
 const uid=req.headers.get('oai-authenticated-user-id'),email=req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()
 if(req.method==='POST'&&(req.headers.get('origin')!==new URL(req.url).origin||req.headers.get('content-type')!==(path==='/api/attachment'?'application/octet-stream':'application/json')))return json({error:'origin'},403)
 const now=Date.now(),bad=(e='غير مخوّل لهذا الإجراء')=>json({error:e},403)
 const input=req.method==='POST'&&path!=='/api/attachment'?await req.json():{}
 if(path==='/api/guest')return guest(req,sql,input,now)
 if(['login','activate','logout'].includes(input.action))return credentials(req,db,sql,input,now)
 const session=await sessionKey(req)
 let user=session?await sql('SELECT c.* FROM crew c JOIN local_sessions s ON c.id=s.person JOIN local_auth a ON a.person=c.id WHERE s.token=? AND s.expires>? AND s.revision=a.revision',session,now).first():null
 const local=!!user
 if(!user&&uid&&email){
  const ownerHash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email))),n=>n.toString(16).padStart(2,'0')).join('')
 if(ownerHash===env.OWNER_EMAIL_SHA256)await sql("INSERT OR IGNORE INTO crew VALUES('owner',?,?,?)",email,uid,JSON.stringify({name:'Ibraheem Awad',role:'Chair',team:'Core',active:true,rights:[],member:false})).run()

 user=await sql('SELECT * FROM crew WHERE uid=? AND email=?',uid,email).first()
 }
 if(!user)return json({error:'signin'},401)
  const me=unpack(user),admin=me.id==='owner'
 const requirements=JSON.parse((await sql("SELECT data FROM flags WHERE name='requirements'").first())?.data||'[]')
 const eligible=u=>requirements.every(r=>r.team!=='*'&&r.team!==u.team||r.role!=='*'&&r.role!==u.role||(!r.cs||u.member)&&(!r.ieee||u.ieee&&(!u.ieeeExpiry||u.ieeeExpiry>=new Date(now+10800000).toISOString().slice(0,10))))
 if(!admin&&!eligible(me))return json({error:'راجع الإدارة لتحديث عضوية IEEE أو CS المطلوبة لفريقك أو منصبك.'},403)
 if(!volunteer(me))return bad();if(!me.active)return json({error:'signin'},401)
 const cc=await configOf(sql)
 const grants=cc.delegates.filter(d=>d.id===me.id&&d.right&&temporaryRights.includes(d.right)&&d.from<=now&&now<d.until)
 if(grants.length)me.rights=[...new Set([...(me.rights||[]),...grants.map(d=>d.right)])]
 const channels=(cc.channels||[]).filter(c=>c.ids.includes(me.id))
 if(path==='/api/live')return liveRoom(sql,me,cc,channels,eligible,input,now)
 const crew=(await all('SELECT * FROM crew')).map(unpack)
 const raw=await all('SELECT * FROM entries ORDER BY created DESC'),records=raw.map(rec),map=new Map(records.map(r=>[r.id,r]))
 const locked=map.has('lock')
 if(locked&&!admin)return json({locked:true})
 const audit=(a,id)=>sql('INSERT INTO audit(actor,action,subject,at) VALUES(?,?,?,?)',me.id,grants.length?'delegated:'+a:a,id,now)
 if(path==='/api/chapter')return chapter(sql,db,input,me,crew,records,audit,now)
 if(path==='/api/functions')return customFunctions(sql,db,req,input,me,audit)
 if(path==='/api/builder')return designAdmin(sql,db,req,input,me,audit)
 if(path==='/api/hq'&&req.method==='POST'&&input.action==='workspaceCheck')return changeWorkspaceCheck(sql,me,input)
 const notificationDefaults={tasks:true,messages:true,announcements:true}
 const notificationPrefs=async person=>({...notificationDefaults,...JSON.parse((await sql('SELECT data FROM flags WHERE name=?','notify:'+person).first())?.data||'{}')})
 const notify=async(person,category)=>{
 if(!env.notify||!crew.some(u=>u.id===person&&u.active&&eligible(u))||!(await notificationPrefs(person))[category])return
 try{await env.notify(person)}catch{/* A push delivery failure must not undo a saved action. */}
 }
 if(input.action==='notificationPrefs'){
 const values=input.values
 if(!values||Object.keys(values).length!==3||Object.keys(notificationDefaults).some(k=>typeof values[k]!=='boolean'))return bad('Invalid notification preferences')
 await sql('INSERT OR REPLACE INTO flags VALUES(?,?)','notify:'+me.id,JSON.stringify(Object.fromEntries(Object.keys(notificationDefaults).map(k=>[k,values[k]])))).run()
 return json({ok:true})
 }

 if(path==='/api/attachment'){
 const params=new URL(req.url).searchParams
 const parent=map.get(params.get('parent'))
 if(!parent||!['file','task','project','meeting','partner','decision','money','ticket','course','event','chat','campaign'].includes(parent.kind)||!allowed(me,parent,map))return bad()
 const version=plain(params.get('v'))
 if(req.method==='GET'){
 const item=await sql('SELECT * FROM attachments WHERE id=? AND parent=?',version,parent.id).first()
 if(!item)return bad()
 const obj=await env.BUCKET.get('vault/'+item.id)
 if(!obj)return bad()
 const media=({webm:'audio/webm',m4a:'audio/mp4',ogg:'audio/ogg',mp4:'video/mp4'})[item.name.split('.').pop().toLowerCase()]
 if(parent.kind==='chat'&&params.get('play')==='1'&&typeof media==='string')return new Response(obj.body,{headers:{'Content-Type':media,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"}})
 return new Response(obj.body,{headers:{'Content-Type':'application/octet-stream','Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(item.name),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"}})
 }
 if(req.method!=='POST'||!(manager(me,parent.kind,parent.team)||parent.owner===me.id||parent.kind==='task'&&parent.to===me.id))return bad()
 const id=crypto.randomUUID()
 let name=plain(params.get('name')).slice(0,120),size=0
 if(version){
 const item=await sql('SELECT * FROM attachments WHERE id=? AND parent=?',version,parent.id).first()
 if(!item)return bad()
 name=item.name;size=item.size
 const obj=await env.BUCKET.get('vault/'+version)
 if(!obj)return bad()
 await env.BUCKET.put('vault/'+id,obj.body)
 }else{
 const limit=10*1024*1024
 if(/\.(webm|m4a|ogg|mp4)$/i.test(name)&&(parent.kind!=='chat'||me.noVoice||parent.owner!==me.id))return bad()
 if(!name||!Number(req.headers.get('Content-Length'))||Number(req.headers.get('Content-Length'))>limit||!/[.](pdf|png|jpe?g|webp|docx|pptx|xlsx|csv|txt|zip|webm|ogg|m4a|mp4)$/i.test(name))return bad('تحقق من صيغة الملف وحجمه حتى 10 MB')
 const bytes=await req.arrayBuffer()
 size=bytes.byteLength
 if(!size||size>limit)return bad()
 await env.BUCKET.put('vault/'+id,bytes)
 }
 await db.batch([sql('INSERT INTO attachments VALUES(?,?,?,?,?,?)',id,parent.id,name,size,me.id,now),audit(version?'restore':'upload',parent.id)])
 return json({ok:true})
 }
 if(input.action==='testPush'&&local&&env.notify){
 const device=env.hasDevice?env.hasDevice(me.id,session):await sql("SELECT 1 AS ok FROM devices WHERE person=? AND session=?",me.id,session).first()
 if(!device)return bad('فعّل التنبيهات على هذا الجهاز أولاً')
 await env.notify(me.id)
 return json({queued:true})
 }
 if(input.action==='previewAccess'&&admin){
 const target=crew.find(x=>x.id===input.id)
 if(!target)return bad()
 const active=!!(target.active&&(!locked||target.id==='owner')&&(target.id==='owner'||eligible(target))&&(target.role!=='Member'||target.member))
 const counts={}
 for(const k of ['plan','file','course','task','project','event','partner','money']){
 counts[k]=active?records.filter(r=>r.kind===k&&allowed(target,r,map)).length:0
 }
 return json({active,counts})
 }
 if(input.action==='subscribe'){
 if(!local||!env.subscribe)return bad()
 try{await env.subscribe(me.id,session,input.sub,input.remove);return json({ok:true})}catch{return bad('Unsupported push service')}
 }
 if(input.action==='verify'){
 if(!volunteer(me)||!core(me)&&!permit(me,'verify')&&!lead(me,me.team))return bad()
 const person=crew.find(u=>u.id===input.person&&u.active)
 const badge=map.get(input.badge)
 if(input.badge&&(!badge||badge.kind!=='badge'||badge.status!=='done'||!person||badge.to!==person.id))return bad('الإنجاز غير معتمد')
 if(!person||!input.badge&&!person.member)return bad('العضوية غير فعالة')
 return json({name:person.name,title:input.badge?badge.title:'IEEE CS IU',date:input.badge?badge.date:''})
 }
 const policy=map.get('policy')||{},exam=policy.end&&policy.end>=new Date().toISOString().slice(0,10)&&(!policy.team||policy.team==='*'||policy.team===me.team)
 const pref=async(key,def)=>JSON.parse((await sql('SELECT data FROM flags WHERE name=?',key).first())?.data||JSON.stringify(def))
 const flows={...flowDefaults,...await pref('flows',{})}
 const answers=['10','4','false','8','3','6','2','9','15','5','true','12']
 if(input.action==='requirement'&&admin){
 const team=plain(input.team),role=plain(input.role)
 if(!team||!['*',...roles].includes(role))return bad()
 const next=requirements.filter(r=>r.team!==team||r.role!==role)
 if(input.cs||input.ieee)next.push({team,role,cs:!!input.cs,ieee:!!input.ieee})
 await db.batch([sql("INSERT OR REPLACE INTO flags VALUES('requirements',?)",JSON.stringify(next)),audit('requirement',team)])
 return json({ok:true})
 }
 if(input.action==='portfolio'&&volunteer(me)){
 const scope=plain(input.scope)
 if(!['private','team','all'].includes(scope))return bad()
 await sql('INSERT OR REPLACE INTO flags VALUES(?,?)','portfolio:'+me.id,JSON.stringify({scope,bio:plain(input.bio).slice(0,350)})).run()
 return json({ok:true})
 }
 if(input.action==='solve'){
 const n=input.n
 if(!volunteer(me)||me.noAcademy||exam||!Number.isInteger(n)||n<0||n>=answers.length)return bad()
 if(plain(input.answer).toLowerCase()!==answers[n])return json({correct:false})
 await sql("INSERT OR IGNORE INTO flags VALUES(?,?)",'arena:'+me.id+':'+n,String(now)).run()
 return json({correct:true})
 }
 if(input.action==='flows'&&admin){
 const next={...flows};for(const k of Object.keys(flowDefaults)){if(input[k]!==undefined){if(!(k==='event'||k==='decision'?['manual','auto','review','off']:['off','auto','review']).includes(input[k]))return bad();next[k]=input[k]}}
 await db.batch([sql("INSERT OR REPLACE INTO flags VALUES('flows',?)",JSON.stringify(next)),audit('flows','policy')])
 return json({ok:true})
 }
 const campaignOp=(source)=>sql("INSERT OR IGNORE INTO entries VALUES(?,'campaign',?,?,?,?,?)",'campaign-'+source.id,'owner',source.team,JSON.stringify({...Object.fromEntries(fields.map(f=>[f,''])),title:source.title,text:source.text,date:source.date,url:source.url,tag:'event',parent:source.id,status:'review'}),now,now)
 if(input.action==='runCampaignFlow'&&admin){const src=map.get(plain(input.id));if(!src||flows.eventCampaign!=='review'||src.kind!=='event'||src.status!=='published'||src.audience!=='public')return bad();await db.batch([campaignOp(src),audit('runCampaignFlow',src.id)]);return json({ok:true})}
 if(input.action==='runReminders'&&admin){if(flows.taskReminder!=='review'&&flows.taskReminder!=='auto')return bad();return json(await dailyReminders(env,now,true))}
 if(input.action==='aiDraft'){
 const schema=input.purpose==='schema'
 if(schema&&(!admin||!cc.allowSchema))return bad('فعّل اقتراح الوظائف من الاستوديو')
 if(!admin&&!permit(me,'copilot')&&!cc.aiAll||!env.AI||!volunteer(me))return bad('راجع صلاحية المساعد وربط Workers AI')
 const guide=schema?'Return ONLY JSON with shape {"title":"short name","fields":[{"label":"name","type":"text","required":true}]}. Match the input language. Use 1 to 10 fields. Types: text, textarea, number, date, email, url, tel, time, checkbox. No code. No personal data.':('You assist a university computer society. Return only useful editable draft text in the requested language. Do not invent facts or claim any action was performed. '+(cc.guide||''))
 const prompt=plain(input.prompt);if(!prompt||prompt.length>1200||input.consent!==true)return bad('Provide a short non-confidential prompt and consent')
 const key='aiquota:'+new Date(now).toISOString().slice(0,10)
 const limit=(await configOf(sql)).ai; if(!limit)return bad('المساعد متوقف')
 const slot=await sql("INSERT INTO flags VALUES(?,'1') ON CONFLICT(name) DO UPDATE SET data=CAST(CAST(data AS INTEGER)+1 AS TEXT) WHERE CAST(data AS INTEGER)<? RETURNING data",key,limit).first()
 if(!slot)return json({error:'Daily free AI limit reached. Use local drafting.'},429)
 try{const result=await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast',{messages:[{role:'system',content:guide},{role:'user',content:prompt}],max_tokens:384,temperature:0.4});if(typeof result.response!=='string'||!result.response.trim())throw Error()
 await audit(schema?'schemaDraft':'aiDraft','assistant').run()
 if(schema){
 const doc=JSON.parse(result.response.slice(result.response.indexOf('{'),result.response.lastIndexOf('}')+1))
 if(!plain(doc.title)||!Array.isArray(doc.fields)||!doc.fields.length||doc.fields.length>10||doc.fields.some(f=>!plain(f?.label)||!fnTypes.includes(f.type)||['reference','choice'].includes(f.type)))throw Error()
 return json({schema:{title:plain(doc.title).slice(0,100),fields:doc.fields.map(f=>({type:f.type,label:plain(f.label).slice(0,80),required:f.required===true}))}})
 }
 return json({text:result.response.slice(0,6000)})}catch{return json({error:'Free AI is temporarily unavailable; use local drafting.'},503)}
 }
 const projectOp=(source)=>sql("INSERT OR IGNORE INTO entries VALUES(?,'project',?,?,?,?,?)",'project-'+source.id,me.id,source.team,JSON.stringify({...Object.fromEntries(fields.map(f=>[f,''])),title:source.title,date:source.date,end:source.end,deadline:source.deadline,status:'open'}),now,now)
 if(input.action==='runFlow'&&admin){
 const src=map.get(plain(input.id))
 if(!src||flows[src.kind]!=='review'||!((src.kind==='event'&&src.status==='published')||(src.kind==='decision'&&src.status==='done')))return bad()
 await db.batch([projectOp(src),audit('runFlow',src.id)])
 return json({ok:true})
 }
 if(req.method==='GET'){
 const portfolios=volunteer(me)?(await all("SELECT name,data FROM flags WHERE name LIKE 'portfolio:%'")).flatMap(row=>{
 const person=crew.find(u=>u.id===row.name.slice(10)&&u.active&&volunteer(u)),p=JSON.parse(row.data)
 if(!person||person.id!==me.id&&p.scope!=='all'&&!(p.scope==='team'&&person.team===me.team))return []
 return [{id:person.id,name:person.name,team:person.team,...p,skills:records.filter(x=>x.kind==='skill'&&x.status==='done'&&(x.to||x.owner)===person.id).map(x=>x.title)}]
 }):[]
 const arena=volunteer(me)?(await all("SELECT name FROM flags WHERE name LIKE 'arena:%'")).map(x=>x.name.split(':')).filter(x=>x[1]===me.id).map(x=>Number(x[2])):[]
 let pulse=records.filter(r=>r.kind==='pulse'&&r.date===new Date().toISOString().slice(0,7))
 const view=records.filter(r=>r.kind!=='rule'&&allowed(me,r,map)&&!(r.kind==='announcement'&&r.date&&r.date>new Date(now+10800000).toISOString().slice(0,16)&&!manager(me,r.kind,r.team))).map(r=>r.kind==='vote'&&map.get(r.parent)?.tag==='secret'?{...r,owner:'',id:'',at:0,rev:0}:r)
 const users=admin?crew:volunteer(me)?crew.filter(u=>u.active&&(volunteer(u)||core(me)||lead(me,u.team))).map(({id,name,team,role})=>({id,name,team,role})):[me]
 const sessions=await all('SELECT created,expires,agent FROM local_sessions WHERE person=? AND expires>?',me.id,now)
 const mfa=admin?JSON.parse((await sql("SELECT data FROM flags WHERE name='mfa'").first())?.data||'[]'):[]
 const visible=new Set(view.map(r=>r.id))
 const attachments=(await all('SELECT * FROM attachments ORDER BY created DESC')).filter(a=>visible.has(a.parent))
 const progress=await all('SELECT course,progress FROM courses WHERE person=?',me.id)
 const siteCopy=permit(me,'post')||permit(me,'publish')?Object.fromEntries((await all("SELECT name,data FROM flags WHERE name LIKE 'live:%' OR name LIKE 'draft:%' OR name LIKE 'prior:%'")).map(x=>[x.name,JSON.parse(x.data)])):{}
 const weights=JSON.parse((await sql("SELECT data FROM flags WHERE name='weights'").first())?.data||'[30,25,15,10,10,10]')
 const integrations=admin||permit(me,'copilot')?{freeAI:!!env.AI,ai:admin&&!!(env.OPENAI_API_KEY&&env.OPENAI_MODEL),mail:admin&&!!(env.RESEND_API_KEY&&env.MAIL_FROM)}:{}
 const workspaceDesign=await workspaceLive(sql,me),workspaceChecklist=await workspaceChecks(sql,me,workspaceDesign)
 return json({me,assistant:!!(cc.ai&&env.AI&&(admin||cc.aiAll||permit(me,'copilot'))),callsEnabled:cc.calls!==false,channels:channels.map(({id,name})=>({id,name})),workspaceDesign,workspaceChecklist,notificationPrefs:await notificationPrefs(me.id),pushKey:env.pushKey||null,portfolios,requirements:admin?requirements:[],arena,flows:admin?flows:null,automationStatus:admin?await pref('automation:last',null):null,users,weights,siteCopy,integrations,attachments,progress,sessions,mfa,local,records:view,locked,roles,exam:!!exam,policy:{end:policy.end,team:policy.team,limit:policy.value,bonus:policy.amount},community:me.member?(env.CS_COMMUNITY_URL||null):null,pulse:core(me)&&pulse.length>=5?{count:pulse.length,avg:(pulse.reduce((a,r)=>a+Number(r.value),0)/pulse.length).toFixed(1)}:null,audit:admin?await all('SELECT * FROM audit ORDER BY id DESC LIMIT 100'):[]})
 }
 if(req.method!=='POST')return bad()
 const id=plain(input.id),action=input.action
 if(action==='weights'&&admin){
 const w=input.weights
 if(!Array.isArray(w)||w.length!==6||w.some(x=>!Number.isInteger(x)||x<0)||w.reduce((a,b)=>a+b,0)!==100)return bad('مجموع الأوزان لازم يكون 100')
 await db.batch([sql("INSERT OR REPLACE INTO flags VALUES('weights',?)",JSON.stringify(w)),audit('weights','weights')])
 return json({ok:true})
 }
 if(action==='siteCopy'){
 const lang=input.lang==='en'?'en':'ar'
 if(input.publish){
 if(!permit(me,'publish'))return bad()
 const draft=await sql("SELECT data FROM flags WHERE name=?",'draft:'+lang).first()
 if(!draft||JSON.parse(draft.data).rev!==input.rev)return bad('تغيّرت المسودة، أعد فتح الصفحة')
 await db.batch([sql('INSERT OR REPLACE INTO flags SELECT ?,data FROM flags WHERE name=?','prior:'+lang,'live:'+lang),sql('INSERT OR REPLACE INTO flags VALUES(?,?)','live:'+lang,draft.data),audit('publish',lang)])
 }else{
 if(!permit(me,'post'))return bad()
 const clean={a:plain(input.a).slice(0,36),b:plain(input.b).slice(0,36),text:plain(input.text).slice(0,420),motion:input.motion==='off'?'off':'on',rev:now}
 await db.batch([sql('INSERT OR REPLACE INTO flags VALUES(?,?)','draft:'+lang,JSON.stringify(clean)),audit('draft',lang)])
 }
 return json({ok:true})
 }
 if(action==='reviewScore'&&permit(me,'score')){
 const candidate=crew.find(x=>x.id===id&&x.active&&volunteer(x))
 const w=JSON.parse((await sql("SELECT data FROM flags WHERE name='weights'").first())?.data||'[30,25,15,10,10,10]')
 if(!candidate||!admin&&!lead(me,candidate.team)||!Array.isArray(input.values)||input.values.length!==6||input.values.some(x=>!Number.isFinite(x)||x<0||x>100))return bad()
 const total=Math.round(input.values.reduce((s,v,i)=>s+v*w[i]/100,0))
 const month=new Date(now+10800000).toISOString().slice(0,7)
 const key='assessment-'+id+'-'+month
 const item=Object.fromEntries(fields.map(f=>[f,'']))
 Object.assign(item,{values:input.values,title:'تقييم · '+month,to:id,status:'done',value:String(total)})
 await db.batch([sql("INSERT INTO entries VALUES(?,'score',?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,updated=excluded.updated",key,me.id,candidate.team,JSON.stringify(item),now,now),audit('reviewScore',key)])
 return json({ok:true})
 }
 if(['invite','emailInvite'].includes(action)&&!crew.some(u=>u.id===id&&volunteer(u)))return bad()
 if(action==='emailInvite'&&admin&&id!=='owner'){
 const member=crew.find(u=>u.id===id&&u.active)
 const auth=await sql('SELECT invite,expires FROM local_auth WHERE person=?',id).first()
 if(!member||!auth||auth.invite!==await digest(plain(input.code))||auth.expires<now||!env.RESEND_API_KEY||!env.MAIL_FROM)return bad()
 const url=new URL(req.url).origin+'/hq/#activate='+input.code
 const resp=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':auth.invite},body:JSON.stringify({from:env.MAIL_FROM,to:[member.email],subject:'IEEE CS IU · تفعيل الحساب',text:'مرحباً '+member.name+'،\nاستخدم الرابط الشخصي لإنشاء كلمة المرور خلال 24 ساعة. لا تشارك الرابط.\n'+url})})
 if(!resp.ok)return bad('تعذّر إرسال الدعوة')
 await audit('emailInvite',id).run()
 return json({ok:true})
 }
 if(action==='copilot'&&admin){
 if(!env.OPENAI_API_KEY||!env.OPENAI_MODEL)return bad('لم يتم تفعيل خدمة الذكاء الاصطناعي')
 const msg=plain(input.prompt)
 if(!msg)return bad()
 const resp=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:env.OPENAI_MODEL,store:false,instructions:'Help IEEE CS IU chair draft realistic plans and meeting minutes. Match user language. Do not claim to perform actions. Mark assumptions.',input:msg,max_output_tokens:1400})})
 if(!resp.ok)return bad('تعذر إنشاء المسودة')
 const result=await resp.json()
 return json({text:result.output?.flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n')||''})
 }
 if(action==='invite'&&admin&&id!=='owner'&&crew.some(u=>u.id===id&&u.active)){
 const code=secret()
 await db.batch([sql('INSERT INTO local_auth(person,invite,expires) VALUES(?,?,?) ON CONFLICT(person) DO UPDATE SET invite=excluded.invite,expires=excluded.expires',id,await digest(code),now+86400000),audit('invite',id)])
 return json({code})
 }
 if(action==='mfa'&&admin&&Array.isArray(input.roles)){
 const names=input.roles.filter(k=>roles.includes(k))
 await db.batch([sql("INSERT OR REPLACE INTO flags VALUES('mfa',?)",JSON.stringify(names)),sql('DELETE FROM local_sessions'),audit('mfa','policy')])
 return json({ok:true})
 }
 if(action==='revoke'&&(admin||id===me.id)){
 await db.batch([sql('DELETE FROM local_sessions WHERE person=?',id),sql('UPDATE local_auth SET revision=revision+1,invite=NULL WHERE person=?',id),audit('revoke',id)])
 return json({ok:true})
 }
 if(action==='code'){
 const r=map.get(id)
 if(!r||!allowed(me,r,map)||!['meeting','event'].includes(r.kind)||r.status!=='live'||!manager(me,r.kind,r.team))return bad()
 const token=crypto.randomUUID()
 await sql("INSERT INTO entries VALUES(?,'rule','owner','core',?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,updated=excluded.updated",'qr-'+id,JSON.stringify({token}),now,now).run()
 return json({token})
 }
 if(action==='policy'&&admin){
 const opts={end:plain(input.end),value:Math.max(0,Number(input.limit)||0),amount:Math.max(0,Number(input.bonus)||0)}
 await db.batch([sql("INSERT INTO entries VALUES('policy','rule','owner',?,?,?,?) ON CONFLICT(id) DO UPDATE SET team=excluded.team,data=excluded.data,updated=excluded.updated",plain(input.team),JSON.stringify(opts),now,now),audit('policy','policy')])
 return json({ok:true})
 }
 if(action==='lock'&&admin){
 await db.batch([locked?sql("DELETE FROM entries WHERE id='lock'"):sql("INSERT INTO entries VALUES('lock','rule','owner','core','{}',?,?)",now,now),sql('DELETE FROM local_sessions'),audit('lock','lock')]);return json({ok:true})
 }
 if(action==='user'&&admin){
 const old=crew.find(u=>u.id===id),mail=plain(input.email).toLowerCase()
 if(!roles.includes(input.role)||!plain(input.name)||!plain(input.team)||!/^\S+@\S+\.\S+$/.test(mail)||old&&old.email!==mail||!old&&crew.some(u=>u.email===mail))return bad('تحقق من البيانات أو البريد المكرر')
 const key=old?.id||crypto.randomUUID()
 const profile={noVoice:key!=='owner'&&!!input.noVoice,noAcademy:key!=='owner'&&!!input.noAcademy,ieee:!!input.ieee,ieeeExpiry:plain(input.ieeeExpiry),expiry:plain(input.expiry),name:plain(input.name),role:key==='owner'?'Chair':input.role,team:plain(input.team),active:key==='owner'||!!input.active,member:!!input.member,rights:Array.isArray(input.rights)?input.rights.filter(x=>typeof x==='string'):[]}
 await db.batch([sql('INSERT INTO crew(id,email,profile) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET profile=excluded.profile',key,mail,JSON.stringify(profile)),sql('DELETE FROM local_sessions WHERE person=?',key),sql('UPDATE local_auth SET revision=revision+1,invite=NULL WHERE person=?',key),audit('user',key)]);return json({ok:true})
 }
 if(action==='create'){
 const k=input.kind,d=Object.fromEntries(fields.map(f=>[f,plain(input[f])]))
 let t=plain(input.team)||me.team,key=crypto.randomUUID()
 if(k==='event'&&d.count&&(!Number.isInteger(+d.count)||+d.count<0))return bad('أدخل عدداً صحيحاً للمقاعد')
 if(k==='reminder'||!kinds.includes(k)||['rule','application','content','agenda','mentor','lead'].includes(k)||!d.title||d.url&&!/^https:\/\//i.test(d.url))return bad('تحقق من العنوان والرابط')
 if(d.to&&!(k==='chat'&&d.to.startsWith('group:'))&&!crew.some(u=>u.id===d.to&&u.active&&volunteer(u)))return bad()
 if(children.includes(k)){
 const p=map.get(d.parent)
 if(!p||['rule','complaint','pulse'].includes(p.kind)||children.includes(p.kind)||!allowed(me,p,map)||k!=='reply'&&!( {ack:['announcement'],vote:['idea','decision'],checkin:['meeting','event'],rsvp:['event','meeting'],enroll:['course']}[k].includes(p.kind)))return bad()
 if(k==='vote'&&!['yes','no'].includes(d.value))return bad()
 if(k==='vote'&&(p.status!=='open'||p.deadline&&p.deadline<new Date().toISOString().slice(0,10)))return bad('التصويت مغلق')
 if(k==='rsvp'&&['closed','draft','rejected'].includes(p.status))return bad('التسجيل مغلق')
 if(k==='checkin'&&p.kind==='event'&&Number(p.count)>0){
 const accepted=records.filter(x=>x.kind==='rsvp'&&x.parent===p.id).sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id)).slice(0,Number(p.count))
 if(!accepted.some(x=>x.owner===me.id))return bad('الحضور متاح فقط للمسجلين ضمن المقاعد')
 }
 if(k==='checkin'&&input.token){
 const code=map.get('qr-'+p.id)
 if(!code||code.token!==input.token||now-code.rev>65000)return bad('انتهت صلاحية الرمز')
 }
 if(k==='checkin'&&p.status!=='live')return bad('الحضور غير مفتوح')
 if(k!=='reply')key=k+'-'+p.id+'-'+me.id
 t=p.team
 }else{
 if(!volunteer(me))return bad()
 if(!manager(me,k,t)&&!['idea','ticket','complaint','pulse','chat','leave','request','skill','availability'].includes(k))return bad()
 if(!core(me)&&!permit(me,k)&&t!==me.team)return bad()
 if(k==='course'&&me.noAcademy)return bad()
 if(k==='absence'&&!crew.some(u=>u.active&&u.id===d.to&&u.team===t))return bad('اختر عضواً من التيم نفسه')
 if(k==='task'&&(!d.to||!core(me)&&!crew.some(u=>u.id===d.to&&u.team===me.team)))return bad('اختار مسؤول من التيم')
 if(k==='chat'&&t==='core'&&!core(me))return bad()
 if(k==='chat'&&d.to.startsWith('group:')){
 const group=channels.find(g=>g.id===d.to.slice(6));if(!group)return bad()
 Object.assign(d,{channel:group.id,channelTitle:group.name,participants:group.ids,to:''})
 }
 if(k==='complaint'&&!crew.some(u=>u.active&&u.id!==d.to&&permit(u,'complaint')))return bad('لا يوجد مستلم مستقل مخوّل حالياً. تواصل مع المشرف الأكاديمي مباشرة.')
 if(k==='task'&&d.parent){
 const parent=map.get(d.parent)
 if(!parent||!['task','project'].includes(parent.kind)||!allowed(me,parent,map))return bad()
 }
 if(k==='pulse'){
 if(!/^[1-5]$/.test(d.value))return bad()
 d.date=new Date().toISOString().slice(0,7);key='pulse-'+d.date+'-'+me.id
 }
 }
 d.status=['event','post','course','announcement'].includes(k)?'draft':'open'
 if(k==='vote'){for(const f of fields)if(!['parent','value','status'].includes(f))d[f]='';d.title='Vote'}
 const silent=['complaint','pulse'].includes(k)
 const insert=sql('INSERT OR IGNORE INTO entries VALUES(?,?,?,?,?,?,?)',key,k,silent?'':me.id,k==='complaint'?'core':t,JSON.stringify(d),now,now)
 const res=await db.batch(silent||k==='vote'?[insert]:[insert,audit(k,key)])
 if(res[0].meta.changes&&['task','chat'].includes(k)&&d.to&&d.to!==me.id)await notify(d.to,k==='task'?'tasks':'messages')
 return res[0].meta.changes?json({ok:true}):bad('سبق تسجيل مشاركتك')
 }
 const r=map.get(id)
 if(!r||id.startsWith('assessment-')||r.kind==='rule'||r.kind==='reminder'||id==='lock'||id==='policy'||!allowed(me,r,map)||children.includes(r.kind))return bad()
 const full=manager(me,r.kind,r.team),mine=r.owner===me.id
 if(action==='editMessage'&&r.kind==='chat'&&mine){
 const title=plain(input.title)
 if(!title||r.rev!==input.rev)return bad('حدّث المحادثة قبل التعديل')
 const changed=await sql("UPDATE entries SET data=json_set(data,'$.title',?,'$.edited',1),updated=? WHERE id=? AND updated=? RETURNING id",title,now,id,r.rev).first()
 if(!changed)return bad()
 await audit('editMessage',id).run()
 return json({ok:true})
 }
 if(action==='receipt'&&r.kind==='campaign'&&full&&r.status==='done'){
 if(r.date&&r.date>new Date(now+10800000).toISOString().slice(0,16))return bad('Campaign scheduled for a future date')
 const link=plain(input.link)
 let u
 try{u=new URL(link)}catch{return bad('راجع الرابط')}
 if(u.protocol!=='https:'||u.username||u.password||!['www.linkedin.com','linkedin.com','instagram.com','www.instagram.com'].includes(u.hostname)||u.pathname.length<2)return bad('أدخل رابط منشور Instagram أو LinkedIn')
 const before=JSON.parse(raw.find(x=>x.id===id).data)
 before.receipt=u.href;before.sharedAt=now;before.sharedBy=me.id;before.status='closed'
 const result=await db.batch([sql('UPDATE entries SET data=?,updated=? WHERE id=? AND updated=?',JSON.stringify(before),now,id,Number(input.rev)),audit('receipt',id)])
 return result[0].meta.changes?json({ok:true}):bad('حدّث الصفحة')
 }
 if(action==='cancelSeat'&&['event','meeting'].includes(r.kind)&&!['closed','live'].includes(r.status)){
 await sql("DELETE FROM entries WHERE id=? AND owner=?",'rsvp-'+id+'-'+me.id,me.id).run()
 return json({ok:true})
 }
 if(action==='issue'&&permit(me,'badge')&&['meeting','event','course'].includes(r.kind)){
 const attendees=r.kind==='course'?(await all('SELECT person FROM courses WHERE course=? AND progress=100',id)).map(a=>a.person):records.filter(a=>a.kind==='checkin'&&a.parent===id).map(a=>a.owner)
 const recipients=attendees.filter(person=>crew.some(u=>u.id===person&&u.active)&&!map.has('cert-'+id+'-'+person)).slice(0,40)
 const issue=recipients.map(person=>{
 const item=Object.fromEntries(fields.map(f=>[f,'']))
 Object.assign(item,{title:r.title,tag:'certificate',to:person,status:'done',date:(r.date||new Date().toISOString()).slice(0,10),hours:r.hours,parent:id})
 return sql("INSERT OR IGNORE INTO entries VALUES(?,'badge',?,?,?,?,?)",'cert-'+id+'-'+person,me.id,r.team,JSON.stringify(item),now,now)
 })
 await db.batch([...issue,audit('certificates',id)])
 return json({issued:issue.length})
 }
 if(action==='progress'&&r.kind==='course'&&r.status==='published'&&records.some(x=>x.kind==='enroll'&&x.owner===me.id&&x.parent===id)){
 const n=Number(input.percent)
 if(!Number.isInteger(n)||n<0||n>100)return bad()
 await sql('INSERT OR REPLACE INTO courses VALUES(?,?,?)',me.id,id,n).run()
 return json({ok:true})
 }
 if(action==='history'&&full)return json({versions:await all('SELECT * FROM history WHERE parent=? ORDER BY created DESC',id)})
 if(action==='edit'){
 if(!full||['complaint','pulse','chat'].includes(r.kind)||id.startsWith('reward-'))return bad()
 const data=JSON.parse(raw.find(x=>x.id===id).data)
 for(const f of fields)if(!['status','parent','to','audience'].includes(f)&&typeof input[f]==='string')data[f]=plain(input[f])
 if(r.kind==='campaign'){data.status='review';delete data.receipt;delete data.sharedAt;delete data.sharedBy}
 if(r.kind==='decision'&&records.some(x=>x.kind==='vote'&&x.parent===id))return bad('بدأ التصويت. أنشئ قراراً جديداً للتعديل.')
 if(!data.title||data.url&&!/^https:\/\//i.test(data.url))return bad('راجع العنوان والرابط')
 if(['event','course','post','announcement'].includes(r.kind))data.status='draft'
 const result=await db.batch([sql('INSERT INTO history SELECT ?,id,?,?,data FROM entries WHERE id=? AND updated=?',crypto.randomUUID(),me.id,now,id,Number(input.rev)),sql('UPDATE entries SET data=?,updated=? WHERE id=? AND updated=?',JSON.stringify(data),now,id,Number(input.rev)),audit('edit',id)])
 return result[0].meta.changes?json({ok:true}):bad('تغيّر السجل. حدّث الصفحة قبل التعديل.')
 }
 if(action==='remove'&&(admin||mine&&['chat','availability'].includes(r.kind))){
 const files=await all('SELECT id FROM attachments WHERE parent=?',id)
 for(const f of files)await env.BUCKET.delete('vault/'+f.id)
 await db.batch([sql('DELETE FROM attachments WHERE parent=?',id),sql('DELETE FROM history WHERE parent=?',id)])
 await db.batch([sql('DELETE FROM entries WHERE id=? OR id=?',id,'reward-'+id),audit(action,id)]);return json({ok:true})
 }
 const state=plain(input.status)
 if(id.startsWith('reward-'))return bad()
 if(r.kind==='meeting'&&state==='closed'&&(cc.flows.meeting||[]).length&&r.status!=='live'&&!(await reviewQueue(sql,cc,[r],{id:'owner'},now)).some(v=>v.state==='approved'))return bad('راجع مسار اعتماد الاجتماع')
 if(r.kind==='task'&&state==='done'&&records.some(x=>x.kind==='task'&&x.parent===id&&x.status!=='done'))return bad('أكمل المهام الفرعية أولاً')
 if(r.kind==='task'&&r.to===me.id&&state==='done'&&!admin)return bad()
 if(r.kind==='campaign'&&r.receipt)return bad('عدّل الحملة لإنشاء نسخة جديدة')
 if(r.kind==='campaign'&&state==='done'&&!permit(me,'publish'))return bad()
 if(r.kind==='money'&&['done','rejected'].includes(state)&&!permit(me,'moneyApprove'))return bad()
 if(action!=='state'||!['open','progress','review','done','published','live','closed','rejected','draft'].includes(state))return bad()
 const content=['event','post','course','announcement'].includes(r.kind)
 if(content&&['published','live','closed','draft'].includes(state)){if(!permit(me,'publish'))return bad()}
 else if(!full&&!(r.kind==='campaign'&&state==='done'&&permit(me,'publish'))&&!(r.kind==='task'&&r.to===me.id&&['review','progress'].includes(state)&&r.status!=='done'))return bad()
 if(r.kind==='decision'&&state==='done'){
 const votes=records.filter(x=>x.kind==='vote'&&x.parent===r.id)
 if(votes.length<Number(r.count||0)||r.target&&(!votes.length||votes.filter(x=>x.value==='yes').length*100/votes.length<Number(r.target)))return bad('لم يتحقق النصاب أو نسبة الموافقة')
 if(r.priority==='chair'&&!admin&&me.role!=='Chair')return bad('يلزم اعتماد الرئيس')
 }
 if(!content&&state==='published'||state==='live'&&!['meeting','event'].includes(r.kind))return bad()
 if(['done','live','published'].includes(state)&&routes.includes(r.kind)){
 const cfg=await configOf(sql)
 if(cfg.flows[r.kind]?.length&&!(await reviewQueue(sql,cfg,[r],{id:'owner'},now)).some(v=>v.state==='approved'))return bad('يلزم اعتماد الطلب في مركز الموافقات أولاً')
 }
 const data=JSON.parse(raw.find(x=>x.id===id).data);data.status=state
 const ops=[sql('UPDATE entries SET data=?,updated=? WHERE id=?',JSON.stringify(data),now,id),audit(state,id)]
 if(((r.kind==='decision'&&state==='done')||(r.kind==='event'&&state==='published'))&&(flows[r.kind]==='auto'||flows[r.kind]==='manual'&&r.tag==='project'&&admin))ops.push(projectOp(r))
 if(r.kind==='event'&&state==='published'&&r.audience==='public'&&flows.eventCampaign==='auto')ops.push(campaignOp(r))
 if(r.kind==='task'){
 if(state==='done'&&policy.amount>0){
 const reward=Object.fromEntries(fields.map(f=>[f,'']))
 Object.assign(reward,{to:r.to,title:'Task XP',value:String(policy.amount),status:'done'})
 ops.push(sql("INSERT OR IGNORE INTO entries VALUES(?,'score',?,?,?,?,?)",'reward-'+id,me.id,r.team,JSON.stringify(reward),now,now))
 }else if(state!=='done')ops.push(sql('DELETE FROM entries WHERE id=?','reward-'+id))
 }
 const spawned=[]
 if(!id.startsWith('follow-')&&r.status!==state&&state===({event:'published',decision:'done',meeting:'closed',project:'done',task:'done'})[r.kind]&&(r.kind!=='event'||r.audience==='public')){
 for(const rule of cc.taskRules||[]){
 if(rule.kind!==r.kind||rule.match&&!r.title.toLowerCase().includes(rule.match.toLowerCase()))continue
 const person=crew.find(u=>u.id===rule.person&&u.active&&volunteer(u)&&eligible(u))
 if(!person)continue
 const key='follow-'+rule.uid+'-'+id
 const item={...Object.fromEntries(fields.map(f=>[f,''])),title:rule.title,to:person.id,deadline:new Date(now+10800000+rule.days*86400000).toISOString().slice(0,10),status:'open'}
 spawned.push({index:ops.length,person:person.id})
 ops.push(sql("INSERT OR IGNORE INTO entries VALUES(?,'task','owner',?,?,?,?)",key,person.team,JSON.stringify(item),now,now))
 }
 }
 const committed=await db.batch(ops)
 for(const s of spawned)if(committed[s.index].meta.changes)await notify(s.person,'tasks')
 if(r.kind==="task" &&r.to&&r.to!==me.id)await notify(r.to,'tasks')
 return json({ok:true})
}
const flowDefaults={event:'manual',decision:'manual',eventCampaign:'off',taskReminder:'off'}
async function dailyReminders(env,now=Date.now(),manual=false){
 const db=env.DB,sql=(q,...a)=>db.prepare(q).bind(...a)
 await sql("DELETE FROM flags WHERE name GLOB 'rtc:*' AND json_extract(data,'$.expires')<?",now).run()
 await sql("DELETE FROM flags WHERE name GLOB 'intake-limit:*' AND name<?",'intake-limit:'+Math.floor(now/86400000)+':').run()
 const cfg=JSON.parse((await sql("SELECT data FROM flags WHERE name='flows'").first())?.data||'{}')
 if(cfg.taskReminder!=='auto'&&!(manual&&cfg.taskReminder==='review'))return {created:0}
 if(await sql("SELECT id FROM entries WHERE id='lock'").first())return {created:0}
 const today=new Date(now+10800000).toISOString().slice(0,10)
 const tomorrow=new Date(now+10800000+86400000).toISOString().slice(0,10)
 const recipients=(await sql("SELECT json_extract(e.data,'$.to') AS person,COUNT(*) AS n FROM entries e JOIN crew c ON c.id=json_extract(e.data,'$.to') LEFT JOIN flags f ON f.name='notify:'||c.id WHERE e.kind='task' AND json_extract(e.data,'$.status') IN ('open','progress','review') AND length(json_extract(e.data,'$.deadline'))>=10 AND substr(json_extract(e.data,'$.deadline'),1,10)<=? AND json_extract(c.profile,'$.active')=1 AND json_extract(c.profile,'$.role') NOT IN ('Member','Partner') AND COALESCE(json_extract(f.data,'$.tasks'),1)<>0 GROUP BY person ORDER BY person LIMIT 40",tomorrow).all()).results
 await sql("DELETE FROM entries WHERE kind='reminder' AND created<?",now-14*86400000).run()
 const ops=recipients.map(({person,n})=>sql("INSERT OR IGNORE INTO entries VALUES(?,'reminder','owner','core',?,?,?)",'reminder-'+today+'-'+person,JSON.stringify({title:'Task deadline digest | تذكير بالمهام',text:n+' task(s) due by '+tomorrow+' · '+n+' مهمة موعدها حتى '+tomorrow,to:person,status:'open',date:today}),now,now))
 if(!ops.length)return {created:0}
 const result=await db.batch(ops)
 return {created:result.reduce((n,r)=>n+Number(r.meta.changes||0),0)}
}
export default {async scheduled(controller,env){const result=await dailyReminders(env,controller.scheduledTime);await env.DB.prepare('INSERT OR REPLACE INTO flags VALUES(?,?)').bind('automation:last',JSON.stringify({at:controller.scheduledTime,created:result.created})).run()},async fetch(req,env){
 try{
 let path=decodeURIComponent(new URL(req.url).pathname)
 if(path==='/builder.html'||path==='/workspace-studio.html'||path==='/function-studio.html'){
 const access=await api(new Request(new URL('/api/builder'+(path==='/function-studio.html'?'?path=functions':path==='/workspace-studio.html'?'?path=workspace':''),req.url),{headers:req.headers}),env,'/api/builder')
 const check=await access.json();if(!access.ok||!check.edit&&!check.publish)return new Response('Sign in to the workspace first',{status:403})
 }
 if(path==='/lab.html'){
 const account=await api(new Request(new URL('/api/hq',req.url),{headers:req.headers}),env,'/api/hq')
 const data=await account.json()
 if(!data.me||!volunteer(data.me)||data.exam||data.me.noAcademy)return json({},403)
 }
 if(path.startsWith('/api/'))return ['/api/hq','/api/live','/api/guest','/api/chapter','/api/public','/api/attachment','/api/site-copy','/api/site-design','/api/builder','/api/functions'].includes(path)?await api(req,env,path):json({},404)
 if(/^\/(ar|en)\//.test(path)){const designed=await serveDesignPage(req,env,path);if(designed)return designed}
 if(path==='/hq'||path==='/hq/')path='/hq.html'
 if(path.endsWith('/'))path+='index.html'
 if(!assets[path]&&assets[path+'/index.html'])return Response.redirect(new URL(path+'/',req.url),302)
 if(!assets[path])return new Response('Not found',{status:404})
 const type=({html:'text/html;charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',woff2:'font/woff2',svg:'image/svg+xml',webmanifest:'application/manifest+json',jpeg:'image/jpeg',jpg:'image/jpeg',webp:'image/webp',json:'application/json'})[path.split('.').pop()]||'text/plain;charset=utf-8'
 const bytes=Uint8Array.from(atob(assets[path]),c=>c.charCodeAt(0))
 const body=new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'))
 return new Response(body,{headers:{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':path.includes('/_next/')?'public,max-age=86400':'no-cache','Referrer-Policy':'no-referrer',...(path==='/lab.html'?{'Content-Security-Policy':"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; worker-src blob:; style-src 'unsafe-inline'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'",'Cache-Control':'private, no-store'}:{}),...((path==='/live.html'||path==='/chapter.html'||path==='/hq.html'||path==='/builder.html'||path==='/workspace-studio.html'||path==='/function-studio.html'||path==='/functions.html')?{'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'; frame-src 'self'; media-src 'self' blob:; img-src 'self' data:"}:{})}})
 }catch(e){return json({error:'تعذّر إتمام العملية. أعد المحاولة.'},500)}
}}
