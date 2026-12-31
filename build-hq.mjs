import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
const files={}
for(const f of fs.readdirSync('out',{recursive:true})){
 let path='out/'+f
 if(!fs.statSync(path).isFile()||!/[.](txt|css|js|html|png|woff2|webp|jpg|svg|json|webmanifest|ico|jpeg)$/i.test(f))continue
 let b=fs.readFileSync(path)
 if(f.endsWith('.html'))b=Buffer.from(b.toString().replace('</head>','<script src="/iu-scenes.js" defer></script><script src="/entry.js" defer></script><script src="/builder-public.js" defer></script></head>'))
 if(f==='motion.js'||f==='entry.js')b=Buffer.from(b.toString().replaceAll("addEventListener('load',","addEventListener('iu-ready',"))
 files['/'+f.replaceAll('\\','/')]=gzipSync(b).toString('base64')
}
for(const f of ['live.html','live.css','live.js','chapter.html','chapter.js','chapter.css','function-studio.html','function-studio.js','functions.html','functions.js','workspace-studio.html','workspace-studio.js','workspace-widgets.js','builder-page.css','builder.html','builder-ui.js','builder-ui.css','builder-public.js','lab.html','iu-scenes.js','hq.html','hq.js','hq.css','entry.js','hq.webmanifest','sw.js']) files['/'+f]=gzipSync(f==='entry.js'?fs.readFileSync('workspace/entry.js','utf8').replaceAll("addEventListener('load',","addEventListener('iu-ready',").replaceAll("document.readyState==='complete'","window.iuReady"):fs.readFileSync('workspace/'+f)).toString('base64')
const qr=fs.readdirSync('vendor/qr').filter(f=>f.endsWith('.js')).map(f=>JSON.stringify('./'+f.slice(0,-3))+':function(module,require){\n'+fs.readFileSync('vendor/qr/'+f,'utf8')+'\n}').join(',\n')
files['/qr.js']=gzipSync('/*! '+fs.readFileSync('vendor/qr/LICENSE','utf8')+' */\n(()=>{const modules={'+qr+'},cache={};function req(k){if(!cache[k]){cache[k]={exports:{}};modules[k](cache[k],req)}return cache[k].exports}window.QRCode=req("./index")})()').toString('base64')
fs.mkdirSync('dist/server',{recursive:true})
fs.mkdirSync('dist/.openai',{recursive:true})
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
const vendor='const bcrypt=(()=>{const self=globalThis;const ns={};(function(){'+fs.readFileSync('vendor/bcrypt.js','utf8').replace('require("crypto")','undefined')+'\n}).call(ns);return ns.dcodeIO.bcrypt})()\n'
fs.writeFileSync('dist/server/index.js',vendor+fs.readFileSync('workspace/access.mjs','utf8')+'\n'+fs.readFileSync('workspace/function-engine.mjs','utf8')+'\n'+fs.readFileSync('workspace/workspace-design.mjs','utf8')+'\n'+fs.readFileSync('workspace/builder-server.mjs','utf8')+'\n'+fs.readFileSync('workspace/live.mjs','utf8')+'\n'+fs.readFileSync('workspace/chapter.mjs','utf8')+'\n'+fs.readFileSync('workspace/worker.mjs','utf8')+'\nconst assets='+JSON.stringify(files))
console.log(Object.keys(files).length,'assets',fs.statSync('dist/server/index.js').size)

