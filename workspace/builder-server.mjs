const designPages=()=>Object.keys(assets).filter(p=>/^\/(ar|en)\/(?:[a-z0-9-]+\/)*index\.html$/.test(p)).map(p=>p.slice(0,-10)).sort()
const designPath=p=>p==='global'||designPages().includes(p)
const safeDesignLink=x=>typeof x==='string'&&x.length<=1500&&(x===''||/^\/(?!\/)[a-zA-Z0-9/_?.#%&=+-]*$/.test(x)||/^#[\w-]+$/.test(x)||/^https:\/\/[^\s]+$/i.test(x)||/^mailto:[^\s@]+@[^\s@]+$/i.test(x))
const safeDesignImage=x=>typeof x==='string'&&x.length<=220000&&(x===''||/^\/(?!\/)[a-zA-Z0-9/_%.+-]+$/.test(x)||/^https:\/\/[^\s]+$/i.test(x)||/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(x))
const designString=(x,n)=>typeof x==='string'&&x.length<=n
const designKey=x=>typeof x==='string'&&/^[a-z]+:[0-9]{1,4}$/.test(x)
function normalizeDesign(raw,path){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid design')
 const config={theme:{},edits:{},sections:{},order:[],blocks:[],meta:{}}
 const theme=raw.theme||{}
 for(const k of ['accent','navy','surface','ink','sky'])if(theme[k]!==undefined){if(!/^#[0-9a-f]{6}$/i.test(theme[k]))throw Error('Invalid color');config.theme[k]=theme[k]}
 for(const [k,values] of Object.entries({font:['original','system','serif','mono'],motion:['original','subtle','off'],radius:['original','square','soft','round']}))if(theme[k]!==undefined){if(!values.includes(theme[k]))throw Error('Invalid theme');config.theme[k]=theme[k]}
 if(path==='global')return config
 const edits=raw.edits||{},sections=raw.sections||{}
 if(Object.keys(edits).length>350||Object.keys(sections).length>100)throw Error('Too many edits')
 for(const [key,e] of Object.entries(edits)){
 if(!designKey(key)||!e||typeof e!=='object')throw Error('Invalid element')
 const clean={}
 for(const k of ['text','alt'])if(e[k]!==undefined){if(!designString(e[k],k==='text'?3000:300))throw Error('Text too long');clean[k]=e[k]}
 if(e.href!==undefined){if(!safeDesignLink(e.href))throw Error('Invalid link');clean.href=e.href}
 if(e.src!==undefined){if(!safeDesignImage(e.src))throw Error('Invalid image');clean.src=e.src}
 if(e.hidden!==undefined){if(typeof e.hidden!=='boolean')throw Error('Invalid visibility');clean.hidden=e.hidden}
 for(const k of ['color','background'])if(e[k]!==undefined){if(!/^#[0-9a-f]{6}$/i.test(e[k]))throw Error('Invalid color');clean[k]=e[k]}
 if(e.size!==undefined){if(!['small','normal','large','xl'].includes(e.size))throw Error('Invalid size');clean.size=e.size}
 if(e.align!==undefined){if(!['start','center','end'].includes(e.align))throw Error('Invalid alignment');clean.align=e.align}
 config.edits[key]=clean
 }
 for(const [key,value] of Object.entries(sections)){if(!/^section:[0-9]{1,3}$/.test(key)||typeof value!=='boolean')throw Error('Invalid section');config.sections[key]=value}
 if(!Array.isArray(raw.order||[])||(raw.order||[]).length>100||(raw.order||[]).some(x=>!/^section:[0-9]{1,3}$/.test(x))||new Set(raw.order||[]).size!==(raw.order||[]).length)throw Error('Invalid section order')
 config.order=raw.order||[]
 if(!Array.isArray(raw.blocks||[])||(raw.blocks||[]).length>15)throw Error('Too many blocks')
 for(const b of raw.blocks||[]){
 if(!b||!['text','image','cta','banner'].includes(b.type)||!designString(b.title||'',200)||!designString(b.text||'',3000)||!designString(b.label||'',80)||!safeDesignLink(b.href||'')||!safeDesignImage(b.src||''))throw Error('Invalid block')
 config.blocks.push({type:b.type,title:b.title||'',text:b.text||'',label:b.label||'',href:b.href||'',src:b.src||''})
 }
 for(const k of ['title','description'])if(raw.meta?.[k]!==undefined){if(!designString(raw.meta[k],k==='title'?150:320))throw Error('Invalid metadata');config.meta[k]=raw.meta[k]}
 if(new TextEncoder().encode(JSON.stringify(config)).length>390000)throw Error('Page exceeds 390 KB. Compress images or use fewer uploads.')
 return config
}
async function designPublic(sql,req){
 const p=new URL(req.url).searchParams.get('path')||'/ar/'
 if(req.method!=='GET'||p==='global'||!designPath(p))return json({error:'Invalid page'},400)
 const get=async key=>JSON.parse((await sql('SELECT data FROM flags WHERE name=?','builder:'+key).first())?.data||'{}').live?.config||{}
 return json({page:await get(p),global:await get('global')})
}
async function designAdmin(sql,db,req,input,me,audit){
 const edit=permit(me,'post'),publish=permit(me,'publish')
 if(!volunteer(me)||!edit&&!publish)return json({error:'forbidden'},403)
 const p=new URL(req.url).searchParams.get('path')||input.path||'/ar/'
 if(!designPath(p))return json({error:'Invalid page'},400)
 const key='builder:'+p
 const row=await sql('SELECT data FROM flags WHERE name=?',key).first()
 const state=JSON.parse(row?.data||'{}')
 if(req.method==='GET')return json({pages:designPages(),path:p,edit,publish,...state})
 if(req.method!=='POST')return json({error:'method'},405)
 const conflict=()=>json({error:'Another editor changed this page. Reload before continuing.'},409)
 const current=state.draft?.rev||state.live?.rev||''
 if(input.rev!==current)return conflict()
 const next={...state}
 if(input.action==='save'&&edit){
 let config
 try{config=normalizeDesign(input.config,p)}catch(e){return json({error:e.message},400)}
 next.draft={config,rev:crypto.randomUUID(),at:Date.now()}
 }else if(input.action==='publish'&&publish&&state.draft){
 next.prior=state.live||null;next.live=state.draft;delete next.draft
 }else if(input.action==='restore'&&edit&&state.prior){
 next.draft={config:state.prior.config,rev:crypto.randomUUID(),at:Date.now()}
 }else if(input.action==='discard'&&edit&&state.draft){delete next.draft}
 else return json({error:'forbidden'},403)
 const data=JSON.stringify(next)
 if(new TextEncoder().encode(data).length>1600000)return json({error:'Page history exceeds storage limit'},400)
 const result=await (row?sql('UPDATE flags SET data=? WHERE name=? AND data=?',data,key,row.data):sql('INSERT OR IGNORE INTO flags VALUES(?,?)',key,data)).run()
 if(!result.meta.changes)return conflict()
 await audit('builder:'+input.action,p).run()
 return json({pages:designPages(),path:p,edit,publish,...next})
}
