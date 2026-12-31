const el=id=>document.getElementById(id), target=el('target'),feed=el('feed'),form=el('compose')
const statusText=s=>el('state').textContent=s
let data,stream,session,room,timer,refresh,epoch=0,busy=false,lastInvite=0
const links=new Map()
async function request(path,body,keepalive=false){
 const r=await fetch('/api/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive}:{cache:'no-store'})
 const value=await r.json()
 if(!r.ok||value.locked)throw Object.assign(Error(r.status===401?'سجّل الدخول من مساحة العمل':value.error||'الوصول موقوف'),{status:r.status})
 return value
}
const nameOf=id=>data.users.find(u=>u.id===id)?.name||'عضو'
function display(){
 if(!target.value){feed.textContent='اختر محادثة متاحة';return}
 const list=data.records.filter(r=>r.kind==='chat'&&(r.channel?'group:'+r.channel===target.value:r.to&&(r.owner===data.me.id?r.to:r.owner)===target.value)).slice(0,100).reverse()
 const bottom=feed.scrollHeight-feed.clientHeight-feed.scrollTop<65
 feed.replaceChildren()
 if(!list.length)feed.textContent='ابدأ المحادثة برسالة'
 for(const r of list){
 const row=document.createElement('div'),meta=document.createElement('small')
 if(r.owner===data.me.id)row.className='mine'
 meta.textContent=nameOf(r.owner)+(r.edited?' · معدّلة':'')+' · '+new Date(r.at).toLocaleString('ar-JO',{hour:'numeric',minute:'2-digit',month:'numeric',day:'numeric'})
 row.append(meta,document.createTextNode(r.title+(r.text?'\n'+r.text:'')))
 const tools=document.createElement('div')
 tools.className='message-tools'
 function action(text,fn){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=async()=>{
 b.disabled=true
 try{await fn();for(const {channel} of links.values())if(channel?.readyState==='open')channel.send('refresh');await sync()}catch(e){statusText(e.message)}finally{b.disabled=false}
 };tools.append(b)
 }
 const replies=data.records.filter(a=>a.kind==='reply'&&a.parent===r.id).reverse()
 for(const reply of replies){
 const line=document.createElement('small');line.textContent='↳ '+nameOf(reply.owner)+' · '+reply.title;row.append(line)
 }
 action('رد',async()=>{const text=prompt('رد على '+nameOf(r.owner));if(text?.trim())await request('hq',{action:'create',kind:'reply',parent:r.id,title:text})})
 for(const emoji of ['👍','❤️'])if(!replies.some(a=>a.owner===data.me.id&&a.title===emoji))action(emoji,()=>request('hq',{action:'create',kind:'reply',parent:r.id,title:emoji}))
 if(r.owner===data.me.id){
 action('تعديل',async()=>{const title=prompt('تعديل الرسالة',r.title);if(title?.trim()&&title!==r.title)await request('hq',{action:'editMessage',id:r.id,title,rev:r.rev})})
 action('حذف',async()=>{if(confirm('حذف الرسالة؟'))await request('hq',{action:'remove',id:r.id})})
 }
 if(r.tag==='live-invite'&&r.owner!==data.me.id&&!session&&Date.now()-r.at<600000)action('خيارات الانضمام',async()=>{el('hint').scrollIntoView();el('audio').focus()})
 row.append(tools);feed.append(row)
 }
 if(bottom)feed.scrollTop=feed.scrollHeight
}
async function sync(){
 if(busy)return
 busy=true
 try{
 const next=await request('hq')
 const choices=[...next.channels.map(g=>['group:'+g.id,'# '+g.name]),...next.users.filter(u=>u.id!==next.me.id&&u.active!==false&&next.roles.includes(u.role)).map(u=>[u.id,u.name])]
 const old=target.value||new URLSearchParams(location.search).get('to')
 data=next
 target.replaceChildren(...choices.map(([id,name])=>new Option(name,id)))
 if(choices.some(([id])=>old===id))target.value=old
 else if(old){target.selectedIndex=-1;form.reset()}
 if(room&&target.value!==room)hangup()
 el('app').hidden=!choices.length;
 el('direct').hidden=el('video').hidden=el('audio').hidden=!data.callsEnabled||data.me.noVoice
 if(!session)statusText(choices.length?'المحادثات الخاصة وقنواتك · آخر 100 رسالة':'لا توجد محادثات متاحة بعد')
 display()
 }catch(e){
 if([401,403].includes(e.status)||e.status===200){
 hangup();el('app').hidden=true;clearInterval(refresh);feed.replaceChildren();target.replaceChildren();form.reset();data=null
 if(e.status===401){const link=document.querySelector('header a:last-child');link.textContent='تسجيل دخول المتطوعين ←';link.href='/hq/?return=live'}
 }
 statusText(e.message)
 }finally{busy=false}
}
target.onchange=()=>{display();feed.scrollTop=feed.scrollHeight;form.reset()}
el('sync').onclick=sync
form.onsubmit=async e=>{
 e.preventDefault()
 const box=form.querySelector('textarea'),title=box.value.trim(),dest=target.value
 if(!dest)return statusText('اختر محادثة متاحة أولاً')
 if(!title)return
 form.querySelector('button').disabled=true
 try{
 await request('hq',{action:'create',kind:'chat',title,to:dest})
 if(dest===target.value&&box.value.trim()===title)box.value=''
 for(const {channel} of links.values())if(channel?.readyState==='open')channel.send('refresh')
 await sync();feed.scrollTop=feed.scrollHeight
 }catch(e){statusText(e.message)}finally{form.querySelector('button').disabled=false}
}
function tile(id,label,media,self=false){
 const figure=document.createElement('figure'),video=document.createElement('video'),caption=document.createElement('figcaption')
 video.autoplay=true;video.playsInline=true;video.muted=self;video.srcObject=media;video.hidden=!media.getVideoTracks().length
 caption.textContent=label;figure.append(video,caption);el('tiles').append(figure)
 if(!self)video.onloadedmetadata=()=>video.play().catch(()=>{
 if(figure.querySelector('button'))return
 const play=document.createElement('button');play.textContent='تشغيل الصوت';play.onclick=()=>video.play().then(()=>play.remove());figure.append(play)
 })
 return {figure,caption,video}
}
function drop(id){
 const link=links.get(id)
 if(link){links.delete(id);link.pc.close();link.tile.figure.remove()}
}
function hangup(){
 epoch++;clearTimeout(timer)
 const previous=session
 if(previous)request('live',{op:'leave',target:room,session:previous},true).catch(()=>{})
 session=room=null;el('invite').disabled=true;lastInvite=0
 for(const id of links.keys())drop(id)
 stream?.getTracks().forEach(t=>t.stop());stream=null
 el('tiles').replaceChildren();el('call').hidden=true;el('hint').hidden=false
 target.disabled=el('direct').disabled=el('audio').disabled=el('video').disabled=false
 el('mute').textContent='كتم الميكروفون';el('cam').textContent='إيقاف الكاميرا'
 statusText('انتهى الاتصال')
}
const signal=(op,rest={})=>request('live',{op,target:room,session,...rest})
async function sendSDP(link,description){
 const pc=link.pc
 await pc.setLocalDescription(description)
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
 const t=setTimeout(resolve,4500)
 pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);resolve()}}
 })
 if(links.get(link.id)!==link)return
 const {type,sdp}=pc.localDescription
 await signal('signal',{type,sdp,to:link.id})
}
function peer(p){
 const id=p.session,media=new MediaStream(),label=nameOf(p.id)
 const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]})
 const link={id,pc,tile:tile(id,label,media)}
 links.set(id,link)
 pc.ontrack=e=>{media.addTrack(e.track);if(e.track.kind==='video')link.tile.video.hidden=false;link.tile.video.play().catch(()=>{})}
 pc.onconnectionstatechange=()=>{link.tile.caption.textContent=label+' · '+({connected:'متصل',failed:'تعذّر الاتصال المباشر، جرّب شبكة أخرى',disconnected:'انقطع الاتصال'}[pc.connectionState]||'جارِ الربط')}
 for(const t of stream.getTracks())pc.addTrack(t,stream)
 if(!stream.getAudioTracks().length)pc.addTransceiver('audio',{direction:'recvonly'})
 if(!stream.getVideoTracks().length)pc.addTransceiver('video',{direction:'recvonly'})
 const wire=channel=>{link.channel=channel;channel.onmessage=e=>{if(e.data==='refresh')sync()}}
 if(session<id)wire(pc.createDataChannel('messages'))
 else pc.ondatachannel=e=>wire(e.channel)
 return link
}
async function poll(gen,first=false){
 if(gen!==epoch)return
 try{
 const state=await signal(first?'join':'poll')
 if(gen!==epoch)return
 el('invite').disabled=Date.now()-lastInvite<60000
 for(const id of links.keys())if(!state.peers.some(p=>p.session===id))drop(id)
 for(const p of state.peers){
 const link=links.get(p.session)||peer(p),pc=link.pc
 if(session<p.session&&!pc.localDescription)await sendSDP(link,await pc.createOffer())
 if(gen!==epoch)return
 const s=state.signals.find(s=>s.from===p.session)
 if(s&&!pc.remoteDescription&&s.type===(session<p.session?'answer':'offer')){
 await pc.setRemoteDescription({type:s.type,sdp:s.sdp})
 if(s.type==='offer')await sendSDP(link,await pc.createAnswer())
 }
 if(gen!==epoch)return
 }
 if([...links.values()].some(l=>l.pc.connectionState==='failed'))throw Error('تعذر الاتصال المباشر. ما زال بإمكانك إرسال رسائل أو تجربة شبكة أخرى.')
 const ready=[...links.values()].filter(l=>l.pc.connectionState==='connected').length
 statusText(!links.size?'بانتظار انضمام الطرف الآخر لنفس المحادثة…':'المتصلون معك · '+ready+' / '+links.size)
 timer=setTimeout(()=>poll(gen),ready&&ready===links.size?12000:!links.size?6000:3000)
 }catch(e){if(gen===epoch){if(!first&&e.status===409){timer=setTimeout(()=>poll(gen),3000);return}hangup();statusText(e.message)}}
}
async function start(video){
 if(session||target.disabled)return
 if(!target.value)return statusText('اختر محادثة متاحة أولاً')
 const gen=++epoch
 target.disabled=el('direct').disabled=el('audio').disabled=el('video').disabled=true
 try{
 const media=video===null?new MediaStream():await navigator.mediaDevices.getUserMedia({audio:true,video:video?{width:{ideal:640},height:{ideal:360}}:false})
 if(gen!==epoch){media.getTracks().forEach(t=>t.stop());return}
 stream=media;room=target.value;session=crypto.randomUUID();statusText('جارِ الاتصال…')
 el('call').hidden=false;el('hint').hidden=true;el('cam').hidden=!video;el('mute').hidden=video===null
 tile(session,'أنت',stream,true)
 await poll(gen,true)
 }catch{hangup();statusText('تأكد من السماح للمتصفح باستخدام الميكروفون والكاميرا')}
}
el('direct').onclick=()=>start(null);el('video').onclick=()=>start(true);el('audio').onclick=()=>start(false)
el('invite').onclick=async()=>{
 if(!session||!room||Date.now()-lastInvite<60000)return
 const mode=stream.getVideoTracks().length?'فيديو':stream.getAudioTracks().length?'صوتي':'دردشة مباشرة'
 const conversation=target.selectedOptions[0].textContent
 if(!confirm('إرسال دعوة '+mode+' إلى '+conversation+'؟'))return
 lastInvite=Date.now();el('invite').disabled=true
 try{await request('hq',{action:'create',kind:'chat',tag:'live-invite',title:'دعوة اتصال · '+mode+' · افتح نفس المحادثة للانضمام',to:room});statusText('أُرسلت الدعوة');await sync()}
 catch(e){statusText(e.message);lastInvite=0;el('invite').disabled=false}
}
el('leave').onclick=hangup
el('mute').onclick=()=>{const t=stream.getAudioTracks()[0];t.enabled=!t.enabled;el('mute').textContent=t.enabled?'كتم الميكروفون':'تشغيل الميكروفون'}
el('cam').onclick=()=>{const t=stream.getVideoTracks()[0];t.enabled=!t.enabled;el('cam').textContent=t.enabled?'إيقاف الكاميرا':'تشغيل الكاميرا'}
window.addEventListener('pagehide',hangup)
refresh=setInterval(()=>{if(!document.hidden&&(!session||!links.size||[...links.values()].some(l=>l.channel?.readyState!=='open')))sync()},15000)
sync()
