const secret=()=>crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','')
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),x=>x.toString(16).padStart(2,'0')).join('')
const b32='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
function makeSeed(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>b32[x&31]).join('')}
async function totp(seed,step){
 const bits=seed.split('').map(c=>b32.indexOf(c).toString(2).padStart(5,'0')).join('')
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(bits.match(/.{8}/g),s=>parseInt(s,2)),{name:'HMAC',hash:'SHA-1'},false,['sign'])
 const msg=new DataView(new ArrayBuffer(8));msg.setBigUint64(0,BigInt(step))
 const result=new DataView(await crypto.subtle.sign('HMAC',key,msg.buffer))
 return String((result.getUint32(result.getUint8(19)&15)&2147483647)%1000000).padStart(6,'0')
}
async function sessionKey(req){
 const value=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-iu=([a-f0-9]{64})(?:;|$)/)?.[1]
 return value?digest(value):''
}
function authResult(value,data={}){
 const res=json({ok:true,...data})
 res.headers.set('Set-Cookie','__Host-iu='+value+'; Path=/; Max-Age='+(value?28800:0)+'; Secure; HttpOnly; SameSite=Lax')
 return res
}
async function credentials(req,db,sql,x,now){
 const email=plain(x.email).toLowerCase(),password=x.password
 if(x.action==='logout'){
 await sql('DELETE FROM local_sessions WHERE token=?',await sessionKey(req)).run()
 return authResult('')
 }
 const fail=()=>json({error:'بيانات الدخول أو رابط التفعيل غير صالح. Check email, password and code.'},403)
 if(!email||email.length>254||typeof password!=='string'||new TextEncoder().encode(password).length>72||password.length<12||password.includes('\0'))return fail()
 const ip=req.headers.get('CF-Connecting-IP')
 for(const [scope,max] of [[email,8],...(ip?[[ip,80]]:[])]){
 let k=await digest('access/'+scope)
 const n=await sql('INSERT INTO attempts VALUES(?,?,1) ON CONFLICT(bucket) DO UPDATE SET n=CASE WHEN until_at<=? THEN 1 ELSE n+1 END,until_at=CASE WHEN until_at<=? THEN excluded.until_at ELSE until_at END RETURNING n',k,now+600000,now,now).first()
 if(n.n>max)return json({error:'محاولات كثيرة، حاول بعد عشر دقائق. Try again in 10 minutes.'},429)
 }
 const r=await sql('SELECT a.*,c.profile FROM local_auth a JOIN crew c ON c.id=a.person WHERE c.email=?',email).first()
 const profile=r&&JSON.parse(r.profile)
 const activate=x.action==='activate'
 if(activate){
 if(!r||!profile.active||!volunteer(profile)||r.expires<now||!r.invite||r.invite!==await digest(plain(x.code)))return fail()
 }else{
 const valid=bcrypt.compareSync(password,r?.hash||'$2a$10$C7Q7Rzlqf9H6c0a9QXpTCu8X3R8x1QycEUp5MQVAq1eUQQ/ULQJpG')
 if(!valid||!r?.hash||!profile.active||!volunteer(profile))return fail()
 }
 const required=JSON.parse((await sql("SELECT data FROM flags WHERE name='mfa'").first())?.data||'[]').includes(profile.role)
 let seed=r.otp,step=r.step
 if(!seed&&required&&!activate)return json({error:'اطلب رابط إعادة تفعيل من الإدارة لإعداد التحقق بخطوتين.'},403)
 if(activate&&!seed&&(required||x.enableOTP)){
 if(!x.seed){const init=makeSeed();await sql('INSERT OR REPLACE INTO flags VALUES(?,?)','setup:'+r.invite,init).run();return json({setup:init})}
 seed=(await sql('SELECT data FROM flags WHERE name=?','setup:'+r.invite).first())?.data
 if(!seed||seed!==x.seed)return fail()
 }
 if(seed){
 if(!x.otp)return json({needsOTP:true})
 step=0
 for(const d of [0,-1,1]){
 const s=Math.floor(now/30000)+d
 if(s>r.step&&await totp(seed,s)===x.otp){step=s;break}
 }
 if(!step)return fail()
 }
 if(activate){
 const hash=bcrypt.hashSync(password,10)
 const updated=await sql('UPDATE local_auth SET hash=?,invite=NULL,expires=NULL,otp=?,step=?,revision=revision+1 WHERE person=? AND invite=? AND revision=?',hash,seed||null,step,r.person,r.invite,r.revision).run()
 if(!updated.meta.changes)return fail()
 r.revision++
 await db.batch([sql('DELETE FROM flags WHERE name=?','setup:'+r.invite),sql('DELETE FROM local_sessions WHERE person=?',r.person)])
 }else if(seed){
 const used=await sql('UPDATE local_auth SET step=? WHERE person=? AND step<? AND revision=?',step,r.person,step,r.revision).run()
 if(!used.meta.changes)return fail()
 }
 const token=secret()
 await db.batch([sql('DELETE FROM attempts WHERE bucket=? OR until_at<?',await digest('access/'+email),now),sql('DELETE FROM local_sessions WHERE expires<=?',now),sql('INSERT INTO local_sessions VALUES(?,?,?,?,?,?)',await digest(token),r.person,now+28800000,now,(req.headers.get('user-agent')||'').slice(0,150),r.revision),sql('INSERT INTO audit(actor,action,subject,at) VALUES(?,?,?,?)',r.person,x.action,r.person,now)])
 return authResult(token)
}
