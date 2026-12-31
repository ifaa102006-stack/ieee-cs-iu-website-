const routes=['event','task','post','leave','request','money','campaign','decision','course','announcement','project','meeting']
const temporaryRights='copilot moneyRead moneyApprove verify publish money partner post link campaign decision badge task meeting event announcement course project goal file plan'.split(' ')
const initial={open:true,ai:8,levels:[100,300,600,1000,2000,5000],flows:{},delegates:[],forms:{}}
const setting=async(sql,name,def)=>JSON.parse((await sql('SELECT data FROM flags WHERE name=?',name).first())?.data||JSON.stringify(def))
const configOf=sql=>setting(sql,'chapter:v1',structuredClone(initial))
const openEvent=e=>e.kind==='event'&&e.status==='published'&&e.audience==='public'&&(!e.end||e.end>=new Date(Date.now()+10800000).toISOString().slice(0,10))
async function guest(req,sql,x,now){
 const cfg=await configOf(sql)
 const events=(await sql("SELECT * FROM entries WHERE kind='event'").all()).results.map(rec).filter(e=>openEvent(e)&&!cfg.forms[e.id]?.closed)
 const options=events.map(e=>({id:e.id,title:e.title,date:e.date,questions:cfg.forms[e.id]?.questions||[]}))
 if(cfg.open)options.unshift({id:'join',title:'طلب تطوع · Volunteer',questions:cfg.forms.join?.questions||[]})
 if(req.method==='GET')return json({options,cup:cupPublic(await setting(sql,'tournament:v1',null))})
 if(!x||typeof x!=='object')return json({},400)
 const opt=options.find(e=>e.id===x.target)
 const email=plain(x.email).toLowerCase(),name=plain(x.name)
 if(req.method!=='POST'||!opt||!name||name.length>90||email.length>200||!/^\S+@\S+\.\S+$/.test(email)||x.trap||!Array.isArray(x.answers)||opt.questions.some((q,i)=>!plain(x.answers[i])))return json({error:'تحقق من الحقول وموعد التسجيل'},400)
 const ip=req.headers.get('CF-Connecting-IP')
 if(ip){
 const day=Math.floor(now/86400000),key='intake-limit:'+day+':'+await digest(day+ip)
 if(!await sql("INSERT INTO flags VALUES(?,'1') ON CONFLICT(name) DO UPDATE SET data=CAST(data AS INTEGER)+1 WHERE CAST(data AS INTEGER)<30 RETURNING data",key).first())return json({error:'حاول لاحقاً'},429)
 }
 const key='guest:'+opt.id+':'+await digest(email)
 const data={target:opt.id,title:opt.title,email,name,at:now,status:'pending',answers:opt.questions.map((q,i)=>[q,plain(x.answers[i]).slice(0,300)])}
 const inserted=await sql("INSERT OR IGNORE INTO flags SELECT ?,? WHERE (SELECT count(*) FROM flags WHERE name LIKE 'guest:%')<3000",key,JSON.stringify(data)).run()
 if(!inserted.meta.changes&&!await sql('SELECT name FROM flags WHERE name=?',key).first())return json({error:'التسجيل ممتلئ'},409)
 return json({ok:true})
}
function voters(cfg,kind,now){
 const ids=cfg.flows[kind]||[]
 const proxy=cfg.delegates.filter(d=>d.kind===kind&&d.from<=now&&d.until>now).map(d=>d.id)
 return {ids,proxy}
}
async function chapter(sql,db,x,me,crew,records,audit,now){
 const cfg=await configOf(sql),owner=me.id==='owner',people=crew.filter(u=>u.active&&volunteer(u)).map(({id,name,team})=>({id,name,team}))
 const valid=id=>people.some(p=>p.id===id),fail=()=>json({error:'تحقق من الصلاحيات والبيانات وحدّث الصفحة'},403)
 const kind=x.kind,key='chapter:v1'
 if(x.action==='config'&&owner){
 if(cfg.rev!==x.rev)return fail()
 if(x.section==='taskRule'){
 if(!['event','decision','meeting','task','project'].includes(kind)||!valid(x.person)||!plain(x.title)||!Number.isInteger(x.days)||x.days<0||x.days>365||(cfg.taskRules||[]).length>=15)return fail()
 cfg.taskRules=[...(cfg.taskRules||[]),{uid:crypto.randomUUID(),kind,person:x.person,title:plain(x.title).slice(0,160),days:x.days,match:plain(x.match).slice(0,100)}]
 }else if(x.section==='removeRule'){
 cfg.taskRules=(cfg.taskRules||[]).filter(r=>r.uid!==x.uid)
 }else if(x.section==='calls'){
 if(![2,3,4].includes(x.size))return fail()
 cfg.calls=!!x.enabled;cfg.callSize=x.size
 }else if(x.section==='route'){
 if(!routes.includes(kind)||!['all','any','sequence','majority'].includes(x.mode)||!Array.isArray(x.ids)||!x.ids.every(valid)||new Set(x.ids).size!==x.ids.length)return fail()
 cfg.versions={...cfg.versions,[kind]:crypto.randomUUID()};cfg.flows[kind]=x.ids;cfg.modes={...cfg.modes,[kind]:x.mode}
 }else if(x.section==='grant'){
 if(!valid(x.id)||x.id==='owner'||!temporaryRights.includes(x.right)||!Number.isSafeInteger(x.from)||!Number.isSafeInteger(x.until)||x.until<=Math.max(now,x.from))return fail()
 cfg.delegates.push({uid:crypto.randomUUID(),id:x.id,right:x.right,from:x.from,until:x.until})
 }else if(x.section==='channel'){
 const ids=Array.isArray(x.ids)?[...new Set(x.ids)]:[]
 if(!plain(x.name)||!ids.length||!ids.every(valid))return fail()
 cfg.channels=[...(cfg.channels||[]),{id:crypto.randomUUID(),name:plain(x.name).slice(0,60),ids}]
 }else if(x.section==='archive'){
 cfg.channels=(cfg.channels||[]).filter(c=>c.id!==x.uid)
 }else if(x.section==='delegate'){
 if(!valid(x.id)||x.id==='owner'||!routes.includes(kind)||!Number.isSafeInteger(x.from)||!Number.isSafeInteger(x.until)||x.until<=Math.max(now,x.from))return fail()
 cfg.delegates.push({uid:crypto.randomUUID(),id:x.id,kind,from:x.from,until:x.until})
 }else if(x.section==='revoke')cfg.delegates=cfg.delegates.filter(d=>d.uid!==x.uid)
 else if(x.section==='form'){
 if(x.target!=='join'&&!records.some(e=>e.kind==='event'&&e.id===x.target)||!Array.isArray(x.questions)||x.questions.length>12)return fail()
 cfg.forms[x.target]={questions:x.questions.map(q=>plain(q).slice(0,120)).filter(Boolean),closed:!!x.closed}
 if(x.target==='join')cfg.open=!x.closed
 }else if(x.section==='limits'){
 if(!Number.isInteger(x.ai)||x.ai<0||x.ai>8||!Array.isArray(x.levels)||!x.levels.length||x.levels.length>20||x.levels.some((n,i)=>!Number.isInteger(n)||n<1||i&&n<=x.levels[i-1]))return fail()
 cfg.ai=x.ai;cfg.levels=x.levels;cfg.guide=plain(x.guide).slice(0,450);cfg.allowSchema=!!x.allowSchema;cfg.aiAll=!!x.aiAll
 }else return fail()
 cfg.rev=crypto.randomUUID()
 const ok=await sql("INSERT INTO flags VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data WHERE json_extract(data,'$.rev')=? RETURNING name",key,JSON.stringify(cfg),x.rev||'').first()
 if(!ok)return fail()
 await audit('chapter:'+x.section,key).run();return json({ok:true})
 }
 if(x.action==='guestState'&&owner&&/^guest:[\w-]+:[a-f0-9]{64}$/.test(x.key)&&['accepted','waiting','rejected','attended','pending'].includes(x.status)){
 const g=await setting(sql,x.key,null)
 if(!g)return fail()
 const event=records.find(e=>e.id===g.target&&e.kind==='event')
 const cap=Number(event?.count)||0
 const updated=await sql("UPDATE flags SET data=? WHERE name=? AND (?=0 OR (SELECT count(*) FROM flags WHERE name LIKE ? AND name<>? AND json_extract(data,'$.status') IN ('accepted','attended'))+(SELECT count(*) FROM entries WHERE kind='rsvp' AND json_extract(data,'$.parent')=?)<?) RETURNING name",JSON.stringify({...g,status:x.status}),x.key,['accepted','attended'].includes(x.status)?cap:0,'guest:'+g.target+':%',x.key,g.target,cap).first()
 if(!updated)return json({error:'اكتمل العدد، اختر قائمة الانتظار'},409)
 await audit('guest:'+x.status,x.key).run();return json({ok:true})
 }
 if(owner&&x.action==='cup')return tournament(sql,x,now,audit)
 const votes=await reviewQueue(sql,cfg,records,me,now)
 if(x.action==='vote'){
 const row=votes.find(r=>r.id===x.id&&r.prefix===x.prefix&&r.can&&r.rev===x.rev)
 if(!row||!['yes','no','changes'].includes(x.vote))return fail()
 const vote={actor:me.id,for:row.can,at:now,vote:x.vote,note:plain(x.note).slice(0,250)}
 const k=row.prefix+row.can
 if(!await sql('INSERT OR IGNORE INTO flags VALUES(?,?) RETURNING name',k,JSON.stringify(vote)).first())return fail()
 await audit('review:'+x.vote+':'+row.can,row.id).run();return json({ok:true})
 }
 if(x.action)return fail()
 const guests=owner?(await sql("SELECT * FROM flags WHERE name LIKE 'guest:%' ORDER BY json_extract(data,'$.at') DESC").all()).results.map(r=>({key:r.name,...JSON.parse(r.data)})):[]
 return json({owner,people,votes,guests,temporaryRights,cup:owner?await setting(sql,'tournament:v1',null):null,cfg:owner?cfg:{levels:cfg.levels},routes,events:owner?records.filter(r=>r.kind==='event').map(({id,title})=>({id,title})):[]})
}
async function reviewQueue(sql,cfg,records,me,now){
 const list=[],votes=(await sql("SELECT * FROM flags WHERE name LIKE 'review:%'").all()).results
 const table=new Map(votes.map(r=>[r.name,JSON.parse(r.data)]))
 for(const r of records){
 const {ids,proxy}=voters(cfg,r.kind,now)
 if(!ids.length||['done','published','closed','rejected'].includes(r.status))continue
 const prefix='review:'+cfg.versions[r.kind]+':'+r.id+':'+r.rev+':'
 const log=ids.map(id=>table.get(prefix+id)).filter(Boolean),mode=cfg.modes[r.kind]
 const yes=log.filter(v=>v.vote==='yes').length,need=mode==='any'?1:mode==='majority'?Math.floor(ids.length/2)+1:ids.length
 const state=yes>=need?'approved':log.some(v=>v.vote==='changes')?'changes':ids.length-log.length+yes<need?'rejected':'pending'
 const pending=ids.filter(id=>!table.has(prefix+id))
 const can=state==='pending'&&!log.some(v=>v.actor===me.id)&&(mode==='sequence'?pending.slice(0,1):pending).find(id=>id===me.id||id==='owner'&&proxy.includes(me.id))
 if(me.id==='owner'||ids.includes(me.id)||can||r.owner===me.id)list.push({id:r.id,title:r.title,kind:r.kind,rev:r.rev,prefix,state,log,can,need,yes})
 }
 return list
}

function cupPublic(cup){
 if(!cup?.live)return null
 const {name,rounds,champion,question,end}=cup
 return {name,rounds,champion,question,end}
}
function pairTeams(teams){
 const games=[]
 for(let i=0;i<teams.length;i+=2)games.push({teams:teams.slice(i,i+2),score:null,winner:teams[i+1]?null:teams[i]})
 return games
}
async function tournament(sql,x,now,audit){
 const key='tournament:v1'
 let cup=await setting(sql,key,{})
 const prev=cup.rev||''
 const fail=()=>json({error:'تحقق من النتائج أو حدّث الصفحة قبل إعادة المحاولة'},409)
 if(x.rev!==cup.rev)return fail()
 if(x.op==='draw'){
 const teams=Array.isArray(x.teams)?x.teams.map(t=>plain(t).slice(0,70)).filter(Boolean):[]
 if(!plain(x.name)||teams.length<2||teams.length>64||new Set(teams).size!==teams.length||cup.live)return fail()
 for(let i=teams.length-1;i>0;i--){
 const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1)
 ;[teams[i],teams[j]]=[teams[j],teams[i]]
 }
 cup={name:plain(x.name).slice(0,90),rounds:[pairTeams(teams)],live:false,questions:plain(x.bank).split('\n').map(s=>s.trim()).filter(Boolean).slice(0,100)}
 }else if(!cup.name)return fail()
 else if(x.op==='toggle')cup.live=!cup.live
 else if(x.op==='timer'){
 if(!cup.questions[x.index]||!Number.isInteger(x.seconds)||x.seconds<5||x.seconds>600)return fail()
 cup.question=cup.questions[x.index];cup.end=now+x.seconds*1000
 }else if(x.op==='score'){
 const round=cup.rounds.at(-1),game=round[x.index]
 if(!game||game.teams.length!==2||game.winner||![x.a,x.b].every(n=>Number.isInteger(n)&&n>=0&&n<=999)||x.a===x.b)return fail()
 game.score=[x.a,x.b];game.winner=game.teams[x.a>x.b?0:1]
 if(round.every(g=>g.winner)){
 if(round.length===1)cup.champion=game.winner
 else cup.rounds.push(pairTeams(round.map(g=>g.winner)))
 }
 }else return fail()
 cup.rev=crypto.randomUUID()
 const updated=await sql("INSERT INTO flags VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data WHERE json_extract(data,'$.rev')=? RETURNING name",key,JSON.stringify(cup),prev).first()
 if(!updated)return fail()
 await audit('cup:'+x.op,cup.rev).run()
 return json({ok:true})
}
