// Only authenticated volunteers can join. Room keys are derived from the participants.
async function liveRoom(sql,me,cc,channels,eligible,x,now){
 const fail=(error,status=403)=>json({error},status)
 if(await sql("SELECT id FROM entries WHERE id='lock'").first())return fail('الوصول معلق')
 if(me.noVoice||cc.calls===false)return fail('المكالمات غير متاحة')
 const token=x.session
 if(!/^[a-f0-9-]{36}$/.test(token)||typeof x.target!=='string')return fail('طلب غير صالح')
 let ids
 if(x.target.startsWith('group:'))ids=channels.find(g=>g.id===x.target.slice(6))?.ids
 else if(x.target!==me.id){
 const row=await sql('SELECT * FROM crew WHERE id=?',x.target).first()
 if(row){
 const u=unpack(row)
 if(u.active&&volunteer(u)&&!u.noVoice&&(eligible(u)||u.id==='owner'))ids=[me.id,u.id].sort()
 }
 }
 if(!ids?.includes(me.id))return fail('المحادثة غير متاحة')
 const key='rtc:'+await digest(JSON.stringify(x.target.startsWith('group:')?x.target:ids))
 for(let attempt=0;attempt<5;attempt++){
 const old=await sql('SELECT data FROM flags WHERE name=?',key).first()
 const state=old?JSON.parse(old.data):{peers:[],signals:[]}
 let peers=state.peers.filter(p=>p.until>now&&ids.includes(p.id))
 let current=peers.find(p=>p.id===me.id)
 if(x.op==='join'){
 if(current&&current.session!==token)return fail('أغلق المكالمة على جهازك الآخر أو انتظر دقيقة',409)
 if(!current&&peers.length>=(cc.callSize||4))return fail('اكتمل عدد المشاركين',409)
 if(!current){current={id:me.id,session:token};peers.push(current)}
 }else if(!current||current.session!==token)return fail('انتهت الجلسة',410)
 if(x.op==='leave')peers=peers.filter(p=>p!==current)
 else if(!['poll','join','signal'].includes(x.op))return fail('طلب غير صالح')
 const sessions=new Set(peers.map(p=>p.session))
 let signals=state.signals.filter(s=>sessions.has(s.from)&&sessions.has(s.to)&&s.until>now)
 if(x.op==='signal'){
 if(!sessions.has(x.to)||x.to===token||!['offer','answer'].includes(x.type)||typeof x.sdp!=='string'||x.sdp.length>32000||!x.sdp.startsWith('v=0'))return fail('تعذر تبادل الاتصال',409)
 signals=signals.filter(s=>s.from!==token||s.to!==x.to)
 signals.push({from:token,to:x.to,sdp:x.sdp,type:x.type,until:now+60000})
 }
 const out=()=>json({peers:peers.filter(p=>p!==current).map(({id,session})=>({id,session})),signals:signals.filter(s=>s.to===token)})
 if(x.op==='poll'&&current.until>now+35000&&state.signals.length===signals.length&&peers.length===state.peers.length)return out()
 current.until=now+65000
 const data=JSON.stringify({peers,signals,expires:now+70000})
 const result=peers.length?await sql('INSERT INTO flags VALUES(?,?) ON CONFLICT(name) DO UPDATE SET data=excluded.data WHERE data=? RETURNING name',key,data,old?.data||'').first():await sql('DELETE FROM flags WHERE name=? AND data=? RETURNING name',key,old.data).first()
 if(result)return out()
 }
 return fail('حاول مرة أخرى',409)
}
