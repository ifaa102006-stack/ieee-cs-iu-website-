import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import http from 'node:http'
import {randomBytes,createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import worker from '../dist/server/index.js'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const port=Number(process.env.PORT||4174),origin=process.env.PUBLIC_ORIGIN||'http://localhost:'+port
if(origin!=='http://localhost:'+port&&(!origin.startsWith('https://')||new URL(origin).origin!==origin))throw Error('PUBLIC_ORIGIN must be an HTTPS origin')
const data=process.env.DATA_DIR||'standalone/private'
fs.mkdirSync(data,{recursive:true,mode:0o700})
const db=new DatabaseSync(data+'/chapter.sqlite')
db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS applied(name TEXT PRIMARY KEY); CREATE TABLE IF NOT EXISTS storage(key TEXT PRIMARY KEY,bytes BLOB); CREATE TABLE IF NOT EXISTS push(endpoint TEXT PRIMARY KEY,person TEXT,sub TEXT,session TEXT)')
function transaction(fn){db.exec('BEGIN IMMEDIATE');try{const v=fn();db.exec('COMMIT');return v}catch(e){db.exec('ROLLBACK');throw e}}
for(const f of fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort()){
 if(!db.prepare('SELECT name FROM applied WHERE name=?').get(f))transaction(()=>{db.exec(fs.readFileSync('drizzle/'+f,'utf8'));db.prepare('INSERT INTO applied VALUES(?)').run(f)})
}
const owner=db.prepare("SELECT email FROM crew WHERE id='owner'").get()
if(!owner){
 const email=process.env.OWNER_EMAIL?.trim().toLowerCase()
 if(!/^\S+@\S+\.\S+$/.test(email||''))throw Error('Set OWNER_EMAIL on first run')
 const code=randomBytes(32).toString('hex')
 transaction(()=>{
 db.prepare('INSERT INTO crew VALUES(?,?,NULL,?)').run('owner',email,JSON.stringify({name:'Chair',team:'Core',role:'Chair',active:true,member:false,rights:[]}))
 db.prepare('INSERT INTO local_auth(person,invite,expires) VALUES(?,?,?)').run('owner',createHash('sha256').update(code).digest('hex'),Date.now()+86400000)
 })
 fs.writeFileSync(data+'/owner-link.txt',origin+'/hq/#activate='+code,{mode:0o600})
 console.log('Private owner link valid for 24 hours in DATA_DIR/owner-link.txt')
}
const env={CS_COMMUNITY_URL:process.env.CS_COMMUNITY_URL,
 DB:{prepare:q=>({bind:(...a)=>{const s=db.prepare(q);return {first:()=>s.get(...a),all:()=>({results:s.all(...a)}),run:()=>({meta:s.run(...a)})}}}),batch:ops=>transaction(()=>ops.map(x=>x.run()))},
 BUCKET:{get:key=>{const r=db.prepare('SELECT bytes FROM storage WHERE key=?').get(key);return r?{body:r.bytes}:null},put:(key,b)=>db.prepare('INSERT OR REPLACE INTO storage VALUES(?,?)').run(key,new Uint8Array(b)),delete:key=>db.prepare('DELETE FROM storage WHERE key=?').run(key)}}
if(process.env.PUSH_CONTACT){
 const push=await import('web-push')
 const path=data+'/vapid.json'
 if(!fs.existsSync(path))fs.writeFileSync(path,JSON.stringify(push.generateVAPIDKeys()),{mode:0o600})
 const keys=JSON.parse(fs.readFileSync(path))
 push.setVapidDetails(process.env.PUSH_CONTACT,keys.publicKey,keys.privateKey)
 env.hasDevice=(id,session)=>db.prepare('SELECT 1 FROM push WHERE person=? AND session=?').get(id,session)
 env.pushKey=keys.publicKey
 env.subscribe=(person,session,sub,remove)=>{
 const u=new URL(sub.endpoint)
 if(!session||u.protocol!=='https:'||u.port||u.username||u.password||!['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'].includes(u.hostname)||!sub.keys?.auth||!sub.keys?.p256dh)throw Error('Invalid push device')
 if(remove)db.prepare('DELETE FROM push WHERE endpoint=? AND person=?').run(u.href,person)
 else db.prepare('INSERT OR REPLACE INTO push VALUES(?,?,?,?)').run(u.href,person,JSON.stringify(sub),session)
 }
 env.notify=async person=>{
 db.prepare('DELETE FROM push WHERE session NOT IN (SELECT token FROM local_sessions WHERE expires>?)').run(Date.now())
 for(const r of db.prepare('SELECT * FROM push WHERE person=? LIMIT 8').all(person)){
 try{await push.sendNotification(JSON.parse(r.sub),null,{TTL:300,timeout:5000})}catch(e){if([404,410].includes(e.statusCode))db.prepare('DELETE FROM push WHERE endpoint=?').run(r.endpoint)}
 }
 }
}
http.createServer(async(req,res)=>{
 try{
 if(!req.url.startsWith('/')||req.url.startsWith('//')||req.headers.host!==new URL(origin).host){res.writeHead(400);return res.end()}
 const headers=new Headers()
 for(const key of ['cookie','origin','user-agent','content-type','content-length'])if(req.headers[key])headers.set(key,req.headers[key])
 headers.set('CF-Connecting-IP',req.socket.remoteAddress)
 let size=0,parts=[]
 for await(const b of req){size+=b.length;if(size>10485760){res.writeHead(413);return res.end()}parts.push(b)}
 const request=new Request(origin+req.url,{headers,method:req.method,body:size?Buffer.concat(parts):undefined})
 const out=await worker.fetch(request,env)
 if(db.prepare("SELECT hash FROM local_auth WHERE person='owner'").get()?.hash&&fs.existsSync(data+'/owner-link.txt'))fs.unlinkSync(data+'/owner-link.txt')
 res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()))
 }catch{res.writeHead(500);res.end('Request failed')}
}).listen(port,'127.0.0.1',()=>console.log('Ready '+origin+'/hq/'))

