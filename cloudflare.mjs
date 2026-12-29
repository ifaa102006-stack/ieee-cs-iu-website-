import {configurePush} from './workspace/cf-push.mjs'
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import './build-hq.mjs'
const code=fs.readFileSync('dist/server/index.js','utf8')
const split=code.lastIndexOf('\nconst assets=')
const files=JSON.parse(code.slice(split+14))
const assets={}
for(const [path,b64] of Object.entries(files)){
 const target='dist/cf-static'+path
 fs.mkdirSync(target.slice(0,target.lastIndexOf('/')),{recursive:true})
 fs.writeFileSync(target,gunzipSync(Buffer.from(b64,'base64')))
 assets[path]=true
}
function storage(db){
 return {
 async get(key){
 const a=await db.prepare('SELECT bytes FROM file_parts WHERE name=? ORDER BY part').bind(key).all()
 if(!a.results.length)return null
 return {body:await new Blob(a.results.map(r=>new Uint8Array(r.bytes))).arrayBuffer()}
 },
 async put(key,bytes){
 const b=new Uint8Array(bytes),ops=[]
 for(let i=0;i<b.length;i+=512000)ops.push(db.prepare('INSERT INTO file_parts VALUES(?,?,?)').bind(key,i,b.slice(i,i+512000).buffer))
 await db.batch(ops)
 },
 async delete(key){await db.prepare('DELETE FROM file_parts WHERE name=?').bind(key).run()}
 }
}
const app=code.slice(0,split)
 .replace(/ const uid=req.headers.get\('oai-authenticated-user-id'\).*/, ' const uid=null,email=null')
 .replace('async fetch(req,env){','async fetch(req,bindings,ctx){ const env={DB:bindings.DB,BUCKET:storage(bindings.DB),CS_COMMUNITY_URL:bindings.CS_COMMUNITY_URL,AI:bindings.AI};configurePush(env,bindings,ctx);')
 .replace(/ const bytes=Uint8Array.from\(atob\(assets\[path\].*\r?\n const body=.*/, " const asset=await bindings.ASSETS.fetch(new URL(path,req.url));if(!asset.ok)return asset;const body=asset.body")
if(app.includes("req.headers.get('oai-")||app.includes('atob(assets['))throw Error('Unexpected build')
fs.writeFileSync('dist/cf.mjs',app+'\n'+storage.toString()+'\n'+configurePush.toString()+'\nconst assets='+JSON.stringify(assets))
const config={name:'ieee-cs-iu',main:'cf.mjs',compatibility_date:'2026-04-01',workers_dev:true,preview_urls:false,ai:{binding:'AI'},triggers:{crons:['0 6 * * *']},assets:{directory:'./cf-static',binding:'ASSETS',run_worker_first:true,html_handling:'none'},d1_databases:[{binding:'DB',database_name:'iu-chapter',database_id:process.env.D1_ID||'00000000-0000-0000-0000-000000000000'}]}
fs.writeFileSync('dist/wrangler.json',JSON.stringify(config))

const packed=code.slice(0,split)
 .replace(/ const uid=req.headers.get\('oai-authenticated-user-id'\).*/, ' const uid=null,email=null')
 .replace('async fetch(req,env){','async fetch(req,bindings,ctx){const env={DB:bindings.DB,BUCKET:storage(bindings.DB),CS_COMMUNITY_URL:bindings.CS_COMMUNITY_URL,AI:bindings.AI};configurePush(env,bindings,ctx);')
if(packed.includes("req.headers.get('oai-"))throw Error('Identity header present')
fs.writeFileSync('dist/packed.mjs',packed+'\n'+storage.toString()+'\n'+configurePush.toString()+'\nconst assets='+JSON.stringify(files))
