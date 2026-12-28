import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import http from 'node:http'
import worker from './dist/server/index.js'
const db=new DatabaseSync(':memory:')
for(const file of fs.readdirSync('drizzle').filter(x=>x.endsWith('.sql')).sort())db.exec(fs.readFileSync('drizzle/'+file,'utf8'))
const env={DB:{prepare:q=>({bind:(...v)=>{let s=db.prepare(q);return {all:()=>({results:s.all(...v)}),first:()=>s.get(...v),run:()=>({meta:s.run(...v)})}}}),batch:a=>a.map(x=>x.run())}}
db.prepare('INSERT INTO crew VALUES(?,?,?,?)').run('owner','owner@example.test','preview',JSON.stringify({name:'Ibraheem Awad',role:'Chair',team:'Core',active:true,member:true,rights:[]}))
http.createServer(async(req,res)=>{
 let b=[];for await(const x of req)b.push(x)
 let request=new Request('http://'+req.headers.host+req.url,{method:req.method,headers:{...req.headers,'oai-authenticated-user-id':'preview','oai-authenticated-user-email':'owner@example.test'},body:b.length?Buffer.concat(b):undefined})
 const out=await worker.fetch(request,env)
 res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()))
}).listen(Number(process.argv.includes("--port")?process.argv[process.argv.indexOf("--port")+1]:process.env.PORT||4173),'127.0.0.1')
