import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {randomUUID} from 'node:crypto'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'iu-')),origin='http://localhost:43179',email='chair@example.invalid',password=randomUUID()
let proc,cookie=''
async function start(){
 proc=spawn(process.execPath,['standalone/server.mjs'],{env:{...process.env,PORT:'43179',OWNER_EMAIL:email,DATA_DIR:dir,PUSH_CONTACT:'mailto:chair@example.invalid'},stdio:['ignore','pipe','inherit']})
 await new Promise((res,rej)=>{proc.stdout.on('data',b=>{if(b.toString().includes('Ready'))res()});proc.on('exit',()=>rej(Error('startup')))})
}
async function call(body,status=200){
 const r=await fetch(origin+'/api/hq',{method:body?'POST':'GET',headers:{cookie,origin,'content-type':'application/json','oai-authenticated-user-id':'fake','oai-authenticated-user-email':email},body:body&&JSON.stringify(body)})
 assert.equal(r.status,status)
 if(r.headers.has('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0]
 return r.json()
}
async function stop(){const exited=once(proc,'exit');proc.kill();await exited}
try{
 await start()
 await call(null,401)
 const code=fs.readFileSync(dir+'/owner-link.txt','utf8').split('#activate=')[1]
 await call({action:'activate',email,password,code})
 const d=await call()
 assert.equal(d.me.id,'owner');assert.ok(d.pushKey)
 await call({action:'logout'});await stop()
 await start();await call({action:'login',email,password})
 assert.equal((await call()).me.id,'owner')
 for(const p of ['/ar/','/en/','/hq/'])assert.match(await (await fetch(origin+p)).text(),/iu-scenes.js/)
 await call({action:'logout'});await call(null,401)
 console.log('PASS independent login, restart, isolation, motion, push key and logout')
}finally{if(proc?.exitCode===null&&!proc.killed)await stop();fs.rmSync(dir,{recursive:true,force:true})}
