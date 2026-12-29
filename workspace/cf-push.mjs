export function configurePush(env,bindings,ctx){
 if(!bindings.VAPID_PRIVATE||!bindings.VAPID_PUBLIC)return
 env.pushKey=bindings.VAPID_PUBLIC
 const db=env.DB
 const encode=a=>btoa(String.fromCharCode(...a)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
 const json=x=>encode(new TextEncoder().encode(JSON.stringify(x)))
 const valid=u=>u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'].includes(u.hostname)
 env.subscribe=async(person,session,sub,remove)=>{
 const u=new URL(sub.endpoint)
 if(!session||!valid(u)||u.href.length>2048)throw Error()
 if(remove)return db.prepare('DELETE FROM devices WHERE endpoint=? AND person=?').bind(u.href,person).run()
 if(!sub.keys?.auth||!sub.keys?.p256dh)throw Error()
 await db.prepare('INSERT OR REPLACE INTO devices VALUES(?,?,?)').bind(u.href,person,session).run()
 }
 async function notify(person){
 await db.prepare('DELETE FROM devices WHERE session NOT IN (SELECT token FROM local_sessions WHERE expires>?)').bind(Date.now()).run()
 const rows=await db.prepare('SELECT endpoint FROM devices WHERE person=? LIMIT 8').bind(person).all()
 const key=await crypto.subtle.importKey('jwk',JSON.parse(bindings.VAPID_PRIVATE),{name:'ECDSA',namedCurve:'P-256'},false,['sign'])
 await Promise.allSettled(rows.results.map(async({endpoint})=>{
 const u=new URL(endpoint)
 if(!valid(u))return
 const data=json({typ:'JWT',alg:'ES256'})+'.'+json({aud:u.origin,exp:Math.floor(Date.now()/1000)+3600,sub:'https://ieee-cs-iu.ieee-cs-iu.workers.dev/'})
 const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(data))
 const res=await fetch(endpoint,{method:'POST',redirect:'manual',headers:{TTL:'300',Authorization:'vapid t='+data+'.'+encode(new Uint8Array(sig))+', k='+env.pushKey}})
 if([404,410].includes(res.status))await db.prepare('DELETE FROM devices WHERE endpoint=?').bind(endpoint).run()
 }))
 }
 env.notify=person=>ctx.waitUntil(notify(person))
}
