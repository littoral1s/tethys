'use strict';
function sunrise(){let seed=913;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let s='';for(let n=0;n<475;n++){let t=rand(),y=407+t*310,x=rand()*648-10,w=rand()*48+5;let lit=Math.abs(x-380)<50+80*t;
s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+w/2+'" ry="'+(.38+rand()*.68)+'" fill="'+(lit?'#fffce2':n%3?'#d8fff8':'#137777')+'" opacity="'+(rand()*.3+(lit?.16:.03))+'"/>'}
document.getElementById('sparkles').innerHTML=s;
function forest(id,points,col,h){let shape='<path d="M'+points.map(p=>p.join(' ')).join('L')+'Z"/>';for(let j=1;j<points.length;j++){
let [x1,y1]=points[j-1],[x2,y2]=points[j];for(let x=x1;x<x2;x+=rand()*Math.max(3,h*.06)+1.6){
let y=y1+(x-x1)/(x2-x1)*(y2-y1)+1,ht=(.19+rand()*.99)*h*(.2+.8*Math.pow(Math.abs(x-315)/315,1.55)),d='M'+x+' '+(y-ht);
for(let k=1;k<9;k++){let dx=(.05+k*.019)*ht;d+='L'+(x+dx)+' '+(y-ht+k*ht/8)+'l-'+dx*.65+' -'+ht*.046}
d+='L'+(x-ht*.2)+' '+y;for(let k=7;k>=1;k--){let dx=(.05+k*.019)*ht;d+='L'+(x-dx*.38)+' '+(y-ht+k*ht/8-ht*.04)+'l-'+dx*.62+' '+ht*.04}
shape+='<path d="'+d+'Z"/>'}}
document.getElementById(id).innerHTML+='<g fill="'+col+'">'+shape+'</g>'}
forest('trees',[[0,337],[87,370],[103,371],[162,398],[211,404],[250,417],[286,423],[0,426]],'#247e70',48)
forest('trees',[[356,408],[431,398],[499,375],[545,369],[622,323],[622,413]],'#208776',41)
forest('trees',[[436,442],[480,429],[516,408],[545,409],[575,381],[622,376],[622,445]],'#146c65',61)
forest('trees',[[0,381],[45,394],[100,434],[137,438],[166,451],[203,457],[0,458]],'#12635f',82)
forest('front',[[0,601],[42,618],[93,660],[136,668],[201,709],[262,725],[0,725]],'#216d61',115)
forest('front',[[340,725],[434,701],[480,682],[521,675],[622,608],[622,725]],'#226e65',89)
forest('front',[[0,663],[57,681],[118,717],[156,728],[0,728]],'#124f4c',177)
forest('front',[[464,726],[534,698],[573,694],[622,668],[622,726]],'#114d4d',150)
}
sunrise();

const paths={chat:'M20 11a8.5 8.5 0 0 1-9 8 10 10 0 0 1-4-.8L3 20l1-4a7 7 0 0 1-1.5-5 8.75 8.75 0 0 1 17.5 0M8 11h.1m3.4 0h.1m3.4 0h.1',people:'M15 21v-2a6 5 0 0 0-12 0v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M16 4a3 3 0 0 1 0 6m1 4q5 0 5 6',folder:'M2 7q0-3 2-3h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',menu:'M3 6h18M3 12h18M3 18h18',plus:'M12 4v16M4 12h16',search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0m-2 5 6 6',more:'M4 12h.4m7.4 0h.4m7.4 0h.4',panel:'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M15 3v18',face:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14q4 5 8 0M8 9h.2m7.6 0h.2',pic:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 17l5-5 4 4 4-5 5 6M9 8a1 1 0 1 0-2 0 1 1 0 1 0 2 0',at:'M21 17a10 10 0 1 1 1-5q0 6-6 3V8m0 4a4 4 0 1 0-8 0 4 4 0 1 0 8 0',send:'M3 3l19 9-19 9 3-9zM6 12h9',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',doc:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5',code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',bot:'M12 3v4M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2M8 12v2m8-2v2',lock:'M7 10V7a5 5 0 1 1 10 0v3M5 10h14v11H5zM12 14v3',pin:'M15 3l6 6-3 1-4 6-1 4-9-9 4-1 6-4zM8 16l-5 5',clip:'M20 11l-9 9a6 6 0 0 1-8-8l9-9a4 4 0 0 1 6 6l-9 9a2.2 2.2 0 0 1-3-3l8-8'};
function i(k,s=21){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='more'?3.6:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
function art(x){return '<svg width="100%" height="100%" viewBox="0 0 48 48">'+x+'</svg>'}
const land=art('<path fill="#f5bb80" d="M0 0h48v48H0z"/><circle cx="30" cy="16" r="9" fill="#fff5bc"/><path fill="#bc795c" d="M0 20l8-6 15 13 11-5 14 7v19H0z"/><path fill="#495971" d="M0 35l12-6 9 4 20-15 7 1v29H0z"/><path fill="#1d384b" d="M0 25l21 13 13-3 14-6v19H0z"/>');
const wave=art('<rect width="48" height="48" rx="13" fill="#11b77e"/><path d="M8 21Q16 11 26 18T41 15Q35 29 23 23T8 21M8 31Q16 21 26 28T41 25Q35 39 23 33T8 31" fill="white"/>');
const gfx={mine:land,team:wave,c:art('<rect width="48" height="48" fill="#232c37"/><path d="M14 12h20l8 12-8 12H14L6 24z" fill="none" stroke="#e8f7ff" stroke-width="2.6"/><path d="M16 20l5 4-5 4m9 0h7" fill="none" stroke="white" stroke-width="2.8" stroke-linecap="round"/>'),a:art('<rect width="48" height="48" fill="#e8ebff"/><path d="M8 34Q15 32 21 15Q24 7 27 15Q33 32 40 34" fill="none" stroke="#635be3" stroke-width="6" stroke-linecap="round"/><path d="M8 34Q15 32 21 15" stroke="#368dfa" fill="none" stroke-width="6" stroke-linecap="round"/><path d="M31 24Q35 32 40 34" stroke="#e662ab" fill="none" stroke-width="6" stroke-linecap="round"/>'),d:art('<rect width="48" height="48" fill="#4274f5"/><path fill="white" d="M38 21q4 0 6-6-5 3-8 0-2-4-6-3 0 6 5 9-3 9-11 2Q10 10 5 22q-2 10 13 14 12 4 20-15M10 24q2-6 9 1-4 0-9-1"/><circle cx="16" cy="28" r="1.5" fill="#4274f5"/>')};

const $=s=>document.querySelector(s),base=location.hostname==='127.0.0.1'?location.origin:'http://127.0.0.1:8329';
const N={codex:'Codex',antigravity:'Antigravity',deepseek:'DeepSeek',user:'我',system:'提示'};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let token=sessionStorage.getItem('tethys')||'',S=null,current='',to=[],only=false,reply=0,uploads=[],filter='全部',sending=false,stamp='',timer,loading=false;
let records=[],drafts={},photos={},modal=$('#modal');
const modes={light:'浅色',dark:'深色',system:'跟随系统'},darkSystem=matchMedia('(prefers-color-scheme: dark)');
let mode=localStorage.getItem('tethys-theme')||'system';
if(!Object.keys(modes).includes(mode))mode='system';
const themeMenu=document.createElement('div');
themeMenu.id='themes';themeMenu.hidden=true;themeMenu.setAttribute('role','group');themeMenu.setAttribute('aria-label','外观');
document.body.append(themeMenu);
function theme(){
 const dark=mode==='system'?darkSystem.matches:mode==='dark';
 document.documentElement.dataset.scheme=dark?'dark':'light';
 const b=$('#themeButton');if(!b)return;
 b.title='外观 · '+modes[mode];b.setAttribute('aria-label',b.title);b.setAttribute('aria-expanded',String(!themeMenu.hidden));
 themeMenu.innerHTML=Object.entries(modes).map(([k,v])=>'<button data-act="scheme" data-mode="'+k+'" aria-pressed="'+(k===mode)+'"><span class="sample '+k+'"></span>'+v+'<b>'+(k===mode?'✓':'')+'</b></button>').join('')
}
function hideThemes(){themeMenu.hidden=true;$('#themeButton')?.setAttribute('aria-expanded','false')}
theme();
darkSystem.addEventListener('change',theme);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#themes,#themeButton'))hideThemes()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!themeMenu.hidden){hideThemes();$('#themeButton')?.focus()}});
window.addEventListener('storage',e=>{if(e.key==='tethys-theme'&&Object.keys(modes).includes(e.newValue)){mode=e.newValue;theme()}});
const btn=(a,k,s,extra='')=>'<button data-act="'+a+'" title="'+esc(s)+'" aria-label="'+esc(s)+'" '+extra+'>'+i(k)+'</button>';
const label=(a,s,x='')=>'<button data-act="'+a+'" '+x+'>'+s+'</button>';
const av=n=>S?.profiles?.[n]?.avatar?'<div class="av"><img src="'+esc(S.profiles[n].avatar)+'" alt=""></div>':'<div class="av">'+(gfx[{codex:'c',deepseek:'d',antigravity:'a',user:'mine'}[n]]||'<img src="/core.svg" alt="">')+'</div>';
const room=()=>S.rooms[current], living=()=>room().members.filter(n=>S.online[n]), here=()=>activeMessages().filter(x=>x.room===current);
const fileSize=n=>n<1024?n+' B':n<1048576?Math.ceil(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
function when(ts,full=false){
 let d=new Date(ts*1000),today=d.toDateString()===new Date().toDateString(),hm=d.toTimeString().slice(0,5);
 return (today?(full?'今天　':''):d.getMonth()+1+'月'+d.getDate()+'日 ')+(today||full?hm:'')
}
function toast(t){
 const e=$('#toast');clearTimeout(timer);e.textContent=t;e.hidden=false;timer=setTimeout(()=>e.hidden=true,4000);
 if(modal.open){let w=$('#modal .warn');if(w)w.textContent=t}
}
function resetLogin(msg=''){
 hideThemes();clearTimeout(saveTimer);document.querySelectorAll('#printView').forEach(v=>v.remove());
 token='';sessionStorage.removeItem('tethys');sessionStorage.removeItem('room');
 for(let k in photos)URL.revokeObjectURL(photos[k]);photos={};records=[];S=null;stamp='';drafts={};current='';reply=0;uploads=[];to=[];only=false;
 modal.close();modal.innerHTML='';$('#desk').hidden=true;$('#entry').hidden=false;document.body.className='login';
 $('#pass').value='';$('#pass').type='password';$('#show').classList.remove('on');$('#error').textContent=msg;
 $('#compose').value='';$('#search').value='';$('.thread').replaceChildren();$('#list').replaceChildren();$('article').replaceChildren();
 if(location.protocol!=='file:') history.replaceState({},'','/');
}
async function api(path,data,blob=false){
 const opt={headers:{'X-Tethys':'1'},cache:'no-store',signal:AbortSignal.timeout(path==='probe'?205000:30000)};
 if(token)opt.headers.Authorization='Bearer '+token;
 if(data){opt.headers['Content-Type']='application/json';opt.method='POST';opt.body=JSON.stringify(data)}
 let res;
 try{res=await fetch(base+'/api/'+path,opt)}catch{throw Error('请双击桌面「Tethys 聊天」。使用域名时，请允许浏览器连接本地网络。')}
 if(res.status===401&&path!=='login'){resetLogin('请重新登录。');throw Error('请重新登录。')}
 if(!res.ok){let e=await res.json().catch(()=>({}));throw Error(typeof e.detail==='string'?e.detail:'操作失败，请重试。')}
 return blob?res.blob():res.json()
}
$('#email').value=localStorage.getItem('rememberEmail')||'';$('#remember').checked=!!$('#email').value;
$('#show').onclick=()=>{let p=$('#pass');p.type=p.type==='password'?'text':'password';$('#show').classList.toggle('on',p.type==='text');$('#show').ariaLabel=p.type==='text'?'隐藏密码':'显示密码'};
$('#form').onsubmit=async e=>{
 e.preventDefault();$('#signin').disabled=true;$('#error').textContent='正在连接本机…';
 try{
 const email=$('#email').value.trim(),r=await api('login',{email,password:$('#pass').value});
 $('#pass').value='';token=r.token;sessionStorage.setItem('tethys',token);
 if($('#remember').checked)localStorage.setItem('rememberEmail',email);else localStorage.removeItem('rememberEmail');
 await refresh(true)
 }catch(err){$('#error').textContent=err.message}finally{$('#signin').disabled=false}
};
function nav(){
 $('nav').innerHTML='<div class="brand"><img alt="Tethys" src="/core.svg"></div>'+btn('home','chat','全部会话','class="active"')+btn('agents','people','我的 AI')+btn('allfiles','folder','全部文件')+btn('stars','star','收藏消息')+'<div class="spacer"></div>'+btn('settings','menu','设置与退出')+label('themes',av('user'),'id="themeButton" aria-controls="themes"');
 theme();
 $('aside header button').innerHTML=i('plus',31);
 paint();$('#bar').innerHTML=btn('emoji','face','表情')+btn('at','at','提及 AI')+btn('picture','pic','添加图片')+btn('attach','clip','添加文件')+btn('files','folder','聊天文件')+label('preview','上下文','class="contextBtn" title="查看本次输入及记忆"');
 $('.send').innerHTML='发送 '+i('send',17)
}
function row(r,m,match=false){
 let preview=S.busy[r.id]?.length?N[S.busy[r.id][0]]+' 正在思考…':m?(N[m.sender]||m.sender)+'：'+(m.text||m.files.map(f=>f.name).join('、')):(r.dm?(S.online[r.members[0]]?'开始单聊':'等待配置'):r.members.length?'发一条消息开始讨论':'只保存在本机');
 const key=r.members[0],pic=r.dm?av(key):r.id===Object.keys(S.rooms)[0]?av('team'):'<div class="av" style="background:'+(r.members.length?'#e7ecfe;color:#6968af':'#ffeed8;color:#b87735')+'">'+i(r.members.length?'code':'pic',23)+'</div>';
 return label('room',pic+'<div class="info"><div class="line"><b>'+(r.pinned?'↑ ':'')+esc(r.name)+'</b>'+(!match&&unread(r)?'<i class="unreadDot" aria-label="未读"></i>':'')+'<span class="time">'+(m?when(m.ts):'')+'</span></div><div class="sub">'+esc(preview)+'</div></div>','class="row '+(current===r.id?'sel':'')+'" data-id="'+r.id+'" data-mid="'+(match?m.id:0)+'"')
}
function list(){
 $('.tabs').innerHTML=['全部','群聊','单聊'].map(f=>label('tab',filter===f?'<b>'+f+'</b>':f,'data-tab="'+f+'"')).join('');
 let q=$('#search').value.toLowerCase().trim(),out='';
 for(let dm of [false,true]){
 if(dm&&filter==='群聊'||!dm&&filter==='单聊')continue;
 if(dm&&filter==='全部')out+='<div class="label">我的 AI</div>';
 const rs=Object.values(S.rooms).filter(r=>r.dm===dm&&visibleRoom(r)).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned));
 for(let r of rs){
 let m=activeMessages().filter(x=>x.room===r.id).at(-1);
 if(!q||r.name.toLowerCase().includes(q))out+=row(r,m)
 }}
 if(q){
 let hits=activeMessages().filter(m=>visibleRoom(S.rooms[m.room])&&(m.text+' '+m.files.map(f=>f.name).join(' ')).toLowerCase().includes(q)).reverse().slice(0,80);
 out+='<div class="label">匹配的消息和文件 · '+hits.length+'</div>'+hits.map(m=>row(S.rooms[m.room],m,true)).join('')
 }
 $('#list').innerHTML=out;
}
function person(n){
 return label(n==='user'?'settings':'agent',av(n)+(n==='user'?'':statusDot(n))+'<span class="truncate">'+N[n]+'</span><small>'+esc(n==='user'?'群主':health(n)[1])+'</small>','class="person" data-n="'+n+'"')
}
function side(){
 let r=room(),members=r.members,files=here().flatMap(m=>m.files).reverse();
 const active=S.activeEfforts?.[members[0]],title=(active?.model||S.models[members[0]]||'客户端默认模型')+(active?.effort?' · '+effortText(active.effort):'');
 $('.top').innerHTML=btn('back','menu','会话列表','class="back"')+'<div><strong>'+esc(r.name)+(r.dm?'':' ('+(members.length+1)+')')+'</strong><div class="sub">'+(r.dm?statusDot(members[0]):'')+(!members.length?'私人收藏':r.dm?label('agent',esc(S.online[members[0]]?title:'待配置'),'title="修改模型与推理档位" data-n="'+members[0]+'"'):living().length+' 位已配置 · '+workModes[r.mode||'normal'])+'</div></div><div class="tools">'+btn('find','search','搜索记录')+btn('panel','panel','成员和文件')+btn('more','more','更多操作')+'</div>';
 $('article').innerHTML='<div class="detail line">'+(r.dm?'单聊信息':'群聊信息')+btn('panel','panel','收起信息')+'</div><div class="room">'+av(r.dm?members[0]:'team')+'<div class="info"><b>'+esc(r.name)+'</b><div class="sub">Tethys 私人'+(r.dm?'单聊':'群聊')+'</div></div></div><div class="block"><div class="line"><b>'+(r.dm?'AI 设置':'群成员 · '+(members.length+1))+'</b>'+btn('agents','people','我的 AI')+'</div>'+(r.dm?'':person('user'))+members.map(person).join('')+(r.dm?'':label('edit',i('plus',20)+'添加 AI 成员','class="add"'))+'</div><div class="block"><div class="line"><b>聊天文件</b>'+btn('files','right','查看全部文件')+'</div>'+(files.length?files.slice(0,3).map(fileRow).join(''):'<span class="dim">还没有文件</span>')+'</div><div class="block">'+(!r.dm?'<div class="line" '+(r.mode&&r.mode!=='normal'?'hidden':'')+'>允许 AI 互相讨论<button aria-label="允许 AI 互相讨论" aria-pressed="'+r.discuss+'" class="toggle '+(r.discuss?'':'off')+'" data-act="toggle"></button></div>'+label('edit','协作 · '+workModes[r.mode||'normal']+' '+i('right',16),'class="line" style="width:100%"'):'')+label('context','上下文与记忆 '+i('right',16),'class="line" style="width:100%"')+label('settings','模型与密钥 '+i('right',16),'class="line" style="width:100%"')+'</div><div class="foot"><div class="line"><span class="brand-small"><img src="/core.svg" width="25" alt=""> Tethys</span>'+label('logout','退出登录')+'</div></div>';
 pending()
}
function fileRow(f){
 return label('download','<div class="av">'+i(f.kind.startsWith('image')?'pic':'doc')+'</div><span><b class="truncate">'+esc(f.name)+'</b><span class="sub">'+fileSize(f.size)+' · 下载</span></span>','class="file" data-id="'+f.id+'"')
}
async function getFile(id){
 if(!photos[id])photos[id]=URL.createObjectURL(await api('files/'+id,null,true));
 return photos[id]
}
function rich(t){
 return t.split('\x60\x60\x60').map((x,j)=>j%2?'<pre>'+label('copycode','复制代码','style="float:right;color:white"')+'<code>'+esc(x.replace(/^[\w+-]*\n/,'')).replace(/\b(const|let|class|function|return|def|import|async|await|if|else|for|while|true|false)\b/g,'<em>$1</em>')+'</code></pre>':esc(x).replace(/@(codex|antigravity|deepseek|all)\b/ig,'<b class="tag">$&</b>').replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>')).join('')
}
function card(m){
 if(m.sender==='system')return '<div id="m'+m.id+'" class="stamp">'+esc(m.text)+'</div>';
 let quote=records.find(v=>v.id===m.ref),mine=m.sender==='user',saved=S.stars.includes(m.id);
 const media=m.files.map(f=>f.kind==='image/jpeg'?'<img class="photo" data-id="'+f.id+'" data-act="zoom" alt="'+esc(f.name)+'" '+(photos[f.id]?'src="'+photos[f.id]+'"':'')+'>':fileRow(f)).join('');
 return '<div class="msg '+(mine?'me':'')+'" id="m'+m.id+'" data-mid="'+m.id+'">'+av(m.sender)+'<div>'+(mine?'':'<div class="name">'+esc(N[m.sender]||m.sender)+'<span>'+esc([m.model,m.phase].filter(Boolean).join(' · '))+'</span><span>'+when(m.ts)+'</span></div>')+'<div class="bubble">'+(quote?label('jump',esc(N[quote.sender]+'　'+(quote.text||'附件')),'class="quote" data-mid="'+quote.id+'"'):'')+rich(m.text)+media+'</div><div class="acts '+(saved?'saved':'')+'">'+(mine?when(m.ts)+label('revision','编辑'):'')+label('reply','引用')+label('copy','复制')+label('star',saved?'★ 已收藏':'收藏')+label('msgMenu','•••','aria-label="消息操作"')+'</div>'+(m.private?'<div class="privateFlag">仅本机 · 不发送给 AI</div>':'')+(m.edited?label('version','已编辑 · 上个版本','class="privateFlag"'):'')+'</div></div>'
}
function show(force=false){
 let thread=$('.thread'),bottom=thread.scrollHeight-thread.scrollTop-thread.clientHeight<90,old=thread.scrollTop;
 const group=here(),r=room(),active=S.busy[current]?.[0];let last=0,html='';
 for(const m of group){
 if(m.ts-last>360)html+='<div class="stamp">'+when(m.ts,true)+'</div>';
 html+=card(m);last=m.ts
 }
 if(!html)html='<div class="intro"><img src="/core.svg" alt=""><h2>'+esc(r.name)+'</h2><p>'+(r.members.length?(living().length?'直接发送给已连接的成员，或用 @ 指定谁来回答。':'请先在设置中连接 AI。'):'收藏文字、图片和文件，内容仅保存在这台电脑。')+'</p><div class="examples">'+(r.members.length&&!living().length?label('settings','连接 AI'):r.members.length?label('sample','一起讨论一个想法')+label('at','@ 选择成员'):label('attach','添加文件'))+'</div></div>';
 if(active)html+='<div class="typing">'+av(active)+'<div class="dots"><i></i><i></i><i></i></div>'+esc(S.busy[current].map(k=>N[k]).join('、'))+' · '+esc(S.stages[current]||'正在思考')+'…'+label('stop','停止生成','class="pill"')+'</div>';
 thread.innerHTML=html;
 for(let img of document.querySelectorAll('img.photo:not([src])')){
 getFile(img.dataset.id).then(u=>{img.onload=()=>{if(bottom||force)thread.scrollTop=thread.scrollHeight};img.src=u}).catch(()=>{})
 }
 thread.scrollTop=bottom||force?thread.scrollHeight:old;
 $('.send').disabled=sending||!!active;list();side()
}
function openRoom(id,mid=0){
 if(!visibleRoom(S.rooms[id]))return shelf();modal.close();storeDraft();current=id;sessionStorage.room=id;
 const d=drafts[id]||{};reply=d.reply||0;uploads=d.uploads||[];to=d.to||[];only=!!d.only;$('#compose').value=d.text||'';
 $('#desk').classList.remove('listing');markRead();show(true);restoreDraft(id).catch(err=>toast(err.message));if(mid)jump(mid)
}
function jump(id){const e=$('#m'+id);if(e){e.scrollIntoView({block:'center'});e.animate([{background:'#ffdf94'},{background:'transparent'}],1400)}}
async function refresh(force=false){
 if(!token)return;
 if(loading&&!force)return;
 const prev=token;loading=true;
 try{
 let s,reloaded=false;
 do{s=await api('state?since='+(records.at(-1)?.id||0));if(prev!==token)return;
 if(!reloaded&&S&&S.rev!==s.rev&&records.length){reloaded=true;records=[];s=await api('state?since=0');if(prev!==token)return}
 const seen=new Set(records.map(m=>m.id));for(let m of s.messages)if(!seen.has(m.id))records.push(m)
 }while(s.messages.length===500);
 delete s.messages;S=s;Object.assign(N,S.names||{});
 if(!visibleRoom(S.rooms[current])){current=visibleRoom(S.rooms[sessionStorage.room])?sessionStorage.room:Object.values(S.rooms).find(visibleRoom).id;const d=drafts[current]||{};$('#compose').value=d.text||'';reply=d.reply||0;to=d.to||[];only=!!d.only;uploads=d.uploads||[];restoreDraft(current).catch(e=>toast(e.message))}
 const first=$('#desk').hidden;
 if(first){$('#entry').hidden=true;$('#desk').hidden=false;document.body.className='chat';$('#desk').className=innerWidth<=1160?'noside':'';nav();history.replaceState({},'','/chat/')}
 announce(first);let next=JSON.stringify(S)+records.length;
 if(next!==stamp||force||first){stamp=next;show(first)}
 }finally{loading=false}
}
function pending(){
 const q=records.find(m=>m.id===reply);
 $('#pending').innerHTML=(q?label('unquote','引用 '+esc(q.text.slice(0,55)||'附件')+' ×'):'')+uploads.map((f,j)=>label('remove',esc(f.name)+' ×','data-i="'+j+'"')).join('');
 $('.chip').innerHTML=i('people',16)+'<span class="truncate">'+(only||!room().members.length?'仅保存':to.length?esc(to.map(n=>N[n]).join('、')):room().dm?N[room().members[0]]:'全体成员')+'</span>'+i('down',14)
}
async function upload(fs){
 if(uploads.length+fs.length>4||uploads.concat(fs).reduce((a,f)=>a+f.size,0)>8388608)return toast('最多 4 个文件，合计不超过 8 MB');
 if(!fs.length)return;
 uploads.push(...fs);pending();toast('点击「上下文」查看每个成员能读到哪些附件。')
}
function encoded(f){return new Promise((ok,fail)=>{let r=new FileReader();r.onload=()=>ok({name:f.name,data:r.result.split(',')[1]});r.onerror=fail;r.readAsDataURL(f)})}
async function send(){
 let text=$('#compose').value.trim(),rid=current;
 if(sending||S.busy[rid]||(!text&&!uploads.length))return;
 clearTimeout(saveTimer);sending=true;$('.send').disabled=true;
 try{
 const b={room:rid,text,ref:reply,to,only,files:await Promise.all(uploads.map(encoded))};
 await draftChain;await api('send',b);delete drafts[rid];
 if(current===rid){$('#compose').value='';reply=0;uploads=[];to=[];only=false;pending()}else delete drafts[rid];
 await refresh(true);$('.thread').scrollTop=$('.thread').scrollHeight
 }finally{sending=false;$('.send').disabled=!!S?.busy[current]}
}
function popup(title,html,save='',saveText='保存'){
 modal.innerHTML='<h2>'+esc(title)+'</h2>'+html+'<div class="warn" role="status"></div><div class="actions">'+label('close',save?'取消':'关闭')+(save?label(save,saveText,'class="send"'):'')+'</div>';
 modal.scrollTop=0;if(!modal.open)modal.showModal()
}
const checked=v=>v?' checked':'';
function checks(names,selected){return names.map(n=>'<label><input name="members" type="checkbox" value="'+n+'"'+checked(selected.includes(n))+'>'+N[n]+(S.online[n]?'':'（待配置）')+'</label>').join('')}
const selection=()=>[...modal.querySelectorAll('[name=members]:checked')].map(x=>x.value);
function manage(fresh){
 const r=room();popup(fresh?'新建群聊':'群聊设置','<label>名称<input id="rname" maxlength="32" value="'+(fresh?'':esc(r.name))+'" placeholder="输入群聊名称"></label><p class="dim">选择成员。留空可作为私人收藏夹。</p>'+checks(Object.keys(S.roles),fresh?[]:r.members)+'<hr>'+loadMode(fresh)+'<label><input type="checkbox" id="discussion"'+checked(!fresh&&r.discuss)+'>让后面的成员参考本轮已有回答</label>',fresh?'create':'saveRoom');bindMode();
}
function modelOptions(items,current){
 return items.map(k=>'<option value="'+esc(k)+'" '+(current===k?'selected':'')+'>'+esc(k||'客户端默认模型')+'</option>').join('')
}
function provider(n=''){
 const edit=!!n;
 popup(edit?'更换 '+N[n]+' 密钥':'接入其他厂商 API',
 '<p class="dim">支持 OpenAI 兼容的 Chat Completions 接口。密钥在本机加密保存，只向你填写的厂商发送。请核对网址。</p>'+
 (edit?'':'<label>厂商预设<select id="preset">'+vendors.map((v,j)=>opt(j,v[0],0)).join('')+'</select></label>')+
 '<label>AI 名称<input id="providerName" maxlength="24" placeholder="例如 通义千问" value="'+esc(edit?N[n]:'')+'" '+(edit?'readonly':'')+'></label>'+
 '<label>接口地址<input id="providerBase" type="url" placeholder="https://api.openai.com/v1" value="'+esc(edit?S.endpoints[n]:'')+'" '+(edit?'readonly':'')+'></label>'+
 '<label>API 密钥<input type="password" id="secret" autocomplete="off" placeholder="粘贴厂商提供的密钥"></label>'+
 '<div class="modelTools">'+label('fetchModels','获取模型','class="link"')+'</div>'+
 '<label>模型 ID<input maxlength="160" id="providerModel" placeholder="手动输入或点击获取模型" value="'+esc(edit?S.models[n]:'')+'"></label>'+
 '<select hidden id="providerList" aria-label="厂商模型列表"></select>'+
 '<p class="dim">保存后可在单聊中测试。发消息会消耗厂商额度，新 AI 不会自动加入群聊。</p>','saveProvider',edit?'保存密钥':'保存并打开单聊');
 modal.dataset.n=n;preset();
 $('#providerList').onchange=e=>{$('#providerModel').value=e.target.value};
 for(let s of ['#providerBase','#secret'])$(s).oninput=()=>{$('#providerList').hidden=true};
}
async function working(el,message,fn){
 const old=el.innerHTML;el.disabled=true;el.textContent=message;
 try{await fn()}finally{el.disabled=false;el.innerHTML=old}
}
function agent(n){
 if(n==='deepseek'&&!S.online[n])return keyPanel();
 const custom=S.endpoints?.[n],attr='class="action" data-n="'+n+'"';
 popup(N[n],(custom?'<p class="dim endpoint">'+esc(custom)+'</p>':'')+
 '<label>群内角色<input id="role" maxlength="18" value="'+esc(S.roles[n])+'"></label>'+
 '<label>模型<select id="model">'+modelOptions(S.choices[n],S.models[n])+'</select></label>'+
 '<div class="modelTools">'+label('manual','＋ 添加模型','class="link"')+label('refreshModels','刷新列表','class="link" data-n="'+n+'"')+'</div>'+
 '<label hidden id="manualBox">新模型 ID<input id="manualId" maxlength="160" placeholder="填写厂商给出的完整模型 ID"></label>'+
 '<label>推理档位<select id="effort" aria-describedby="effortHint" disabled><option>读取中…</option></select></label>'+
 '<div class="dim" id="effortHint" role="status"></div><p class="dim">按成员和模型保存，对所有会话生效。高档位可能更慢、更耗额度。</p>'+
 '<label>自定义提示词<textarea id="agentPrompt" rows="5" maxlength="2000" placeholder="例如：先给结论，再列出具体步骤。遇到不确定的事实请明确说明。">'+esc(S.profiles[n]?.prompt||'')+'</textarea></label>'+
 '<div class="line dim"><span>只发给这位 AI · 留空恢复默认</span><span id="promptCount"></span></div>'+
 extras(n)+label('probe','测试已保存的模型 · 消耗少量额度',attr)+label('dm','打开单聊',attr)+
 (n==='deepseek'?label('key','更换 DeepSeek 密钥',attr):custom?label('provider','更换 API 密钥',attr)+label('enable',S.online[n]?'停用这位 AI':'启用这位 AI',attr):''),'saveAgent');modal.dataset.n=n;bindExtras(n)
}
function keyPanel(){popup('连接 DeepSeek','<p class="dim">向 DeepSeek 官方验证，在本机使用 Windows 账户加密保存。调用会消耗 API 余额。</p><input type="password" placeholder="粘贴 API 密钥" id="secret" autocomplete="off">','saveKey','验证并保存')}
function files(all){let a=(all?activeMessages():here()).flatMap(m=>m.files).reverse();popup(all?'全部文件':'聊天文件',a.map(fileRow).join('')||'<p class="dim">还没有文件。</p>')}
function choices(list){return list.map(([a,t,k])=>label(a,i(k,19)+t,'class="action"')).join('')}
async function act(el){
 const a=el.dataset.act,n=el.dataset.n,id=el.dataset.id,mid=Number(el.dataset.mid||el.closest('.msg')?.dataset.mid||0),r=room(),m=records.find(x=>x.id===mid);
 if(['star','copy','reply'].includes(a)&&modal.open)modal.close();
 switch(a){
 case 'themes':themeMenu.hidden=!themeMenu.hidden;theme();if(!themeMenu.hidden){themeMenu.style.left=($('nav').offsetWidth+8)+'px';themeMenu.style.bottom=Math.max(12,innerHeight-el.getBoundingClientRect().bottom)+'px';themeMenu.querySelector('[aria-pressed=true]').focus()}break;
 case 'scheme':mode=el.dataset.mode;localStorage.setItem('tethys-theme',mode);hideThemes();theme();$('#themeButton').focus();break;
 case 'home':filter='全部';$('#search').value='';list();break;
 case 'room':openRoom(id,mid);break;
 case 'tab':filter=el.dataset.tab;list();break;
 case 'back':$('#desk').classList.add('listing');break;
 case 'panel':$('#desk').classList.toggle('noside');break;
 case 'find':if(innerWidth<=850)$('#desk').classList.add('listing');$('#search').focus();break;
 case 'more':menu(r);break;
 case 'agents':case 'settings':popup('我的 AI',label('provider',i('plus',18)+'接入其他厂商 API','class="connect"')+Object.keys(S.roles).map(person).join('')+'<p class="dim">点成员设置模型、头像、性格和单价。状态基于最近 30 分钟的调用或连接测试。</p><div class="menuGrid">'+entry('usage','用量与余额')+entry('looks','外观与提醒')+entry('shelf','归档与回收站')+entry('backup','备份与恢复')+'</div>'+choices([['key','设置 DeepSeek 密钥','lock'],['logout','退出登录','right'],['shutdown','关闭本机后台','menu']]));break;
 case 'agent':agent(n);break;
 case 'dm':openRoom(Object.values(S.rooms).find(q=>q.dm&&q.members[0]===n).id);break;
 case 'manual':{
  let box=$('#manualBox');box.hidden=!box.hidden;$('#model').disabled=!box.hidden;
  $('#model').onchange();el.textContent=box.hidden?'＋ 添加模型':'从列表选择';
  if(!box.hidden)$('#manualId').focus();break
 }
 case 'refreshModels':await working(el,'读取中…',async()=>{
  let sel=$('#model'),v=sel.value;const result=await api('discover',{agent:n});await refresh(true);
  if(!sel.isConnected)return;sel.innerHTML=modelOptions(S.choices[n],v);
  $('#manualBox').hidden=true;sel.disabled=false;sel.onchange();$('[data-act=manual]').textContent='＋ 添加模型';
  toast('已获取 '+result.ids.length+' 个模型，选择后点保存。')
 });break;
 case 'probe':await working(el,'等待回复…',async()=>{await api('probe',{agent:n});if(el.isConnected){$('.warn').innerHTML='<span class="link">测试成功，已收到回复。</span>'}});break;
 case 'provider':provider(n);break;
 case 'fetchModels':await working(el,'获取中…',async()=>{
  const l=$('#providerList'),input=$('#providerModel');
  const {ids}=await api('discover',{base:$('#providerBase').value.trim(),key:$('#secret').value.trim()});
  if(!l.isConnected)return;l.hidden=false;l.innerHTML=modelOptions(ids,input.value);input.value=l.value;l.focus();toast('已获取 '+ids.length+' 个模型。')
 });break;
 case 'saveProvider':await working(el,'正在保存…',async()=>{
  let agent=modal.dataset.n;
  const p=await api('provider',{agent,name:$('#providerName').value.trim(),base:$('#providerBase').value.trim(),key:$('#secret').value.trim(),model:$('#providerModel').value.trim()});
  if(el.isConnected)modal.close();await refresh(true);
  if(!agent)openRoom(Object.values(S.rooms).find(q=>q.dm&&q.members[0]===p.agent).id);
  toast('已保存。首次使用请测试连接。')
 });break;
 case 'enable':await api('enable',{agent:n,enabled:!S.online[n]});modal.close();await refresh(true);break;
 case 'saveAgent':{
  const manual=!$('#manualBox').hidden;
  const model=manual?$('#manualId').value.trim():$('#model').value;
  if($('#effort').dataset.ready!==model)throw Error('请等待档位列表加载后再保存。');
  await api('agent',{...profileBody(),agent:modal.dataset.n,role:$('#role').value,model,effort:$('#effort').value,manual});
  modal.close();await refresh(true);toast(manual?'模型已添加并启用':'设置已保存');break
 }
 case 'key':keyPanel();break;
 case 'saveKey':el.disabled=true;el.textContent='正在验证…';try{await api('key',{key:$('#secret').value});$('#secret').value='';modal.close();await refresh(true);toast('DeepSeek 已连接')}finally{el.disabled=false;el.textContent='验证并保存'}break;
 case 'close':modal.close();break;
 case 'new':case 'edit':manage(a==='new');break;
 case 'create':case 'saveRoom':{const v=await api(a==='create'?'new':'edit',{name:$('#rname').value,room:current,members:selection(),mode:$('#mode').value,host:$('#host').value,discuss:$('#discussion').checked});await refresh(true);openRoom(v.id);to=[];only=false;pending();break}
 case 'toggle':await api('edit',{room:current,name:r.name,members:r.members,mode:r.mode||'normal',host:r.host,discuss:!r.discuss});await refresh(true);break;
 case 'send':await send();break;
 case 'sample':$('#compose').value='我想做一个以黑海岸为主题的开场，请各提一个想法。';$('#compose').focus();break;
 case 'stop':await api('stop',{room:current});await refresh(true);toast('已请求停止本轮生成');break;
 case 'picture':case 'attach':$('#pick').accept=a==='picture'?'image/jpeg,image/png,image/webp':'.png,.jpg,.jpeg,.webp,.txt,.md,.csv,.json,.py,.js,.css,.log,.ts,.toml,.pdf,.docx,.xlsx,.pptx,.zip';$('#pick').click();break;
 case 'remove':uploads.splice(Number(el.dataset.i),1);pending();break;
 case 'at':popup('提及 AI',r.members.map(w=>label('insert','@'+N[w]+(S.online[w]?'':'（待配置）'),'class="action" data-n="'+w+'"')).join('')||'请先添加成员');break;
 case 'emoji':popup('表情',[...'😊😄😂🥰😎🤔👍👏🎉✨🌊🌙🌸🦋💡📝🚀✅'].map(x=>label('insert',x,'style="font-size:25px;padding:8px" data-emoji="'+x+'"')).join(''));break;
 case 'insert':{modal.close();let e=$('#compose');e.setRangeText(el.dataset.emoji||'@'+N[n]+' ',e.selectionStart,e.selectionEnd,'end');if(n){only=false;pending()}e.focus();break}
 case 'recipient':popup('本次发送给',checks(r.members,to)+'<label><input type="checkbox" id="only"'+checked(only)+'>仅保存，不调用 AI</label><p class="dim">不勾选时发给所有可用成员。消息里的 @ 点名优先。</p>','recipients','确定');break;
 case 'recipients':to=selection();only=$('#only').checked;pending();modal.close();break;
 case 'reply':reply=mid;pending();$('#compose').focus();break;
 case 'unquote':reply=0;pending();break;
 case 'jump':jump(mid);break;
 case 'star':await api('star',{room:current,id:mid,on:!S.stars.includes(mid)});await refresh(true);break;
 case 'stars':popup('收藏消息',activeMessages().filter(x=>S.stars.includes(x.id)).reverse().map(x=>row(S.rooms[x.room],x,true)).join('')||'在消息下方点「收藏」后会显示在这里。');break;
 case 'copy':case 'copycode':await navigator.clipboard.writeText(a==='copy'?m.text:el.nextElementSibling.textContent);toast('已复制');break;
 case 'files':case 'allfiles':files(a==='allfiles');break;
 case 'zoom':await zoom(id);break;
 case 'download':{let link=document.createElement('a');link.href=await getFile(id);link.download=records.flatMap(x=>x.files).find(x=>x.id===id).name;link.click();break}
 case 'logout':storeDraft();await draftChain;await api('logout',{});resetLogin();break;
 case 'shutdown':if(confirm('关闭本机聊天服务？下次双击桌面 Tethys 聊天即可重新打开。')){await api('shutdown',{});resetLogin('已关闭后台，可以关闭此页。')}break;
 default:await feature(a,el,r,m);
 }
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-act]');if(el&&S)act(el).catch(err=>toast(err.message))});
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()});
$('#search').oninput=list;
$('#pick').onchange=e=>{upload([...e.target.files]);e.target.value=''};
$('#compose').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send().catch(err=>toast(err.message))}};
$('#compose').onpaste=e=>{if(e.clipboardData.files.length){e.preventDefault();upload([...e.clipboardData.files])}};
window.ondragover=e=>e.preventDefault();window.ondrop=e=>{e.preventDefault();if(S)upload([...e.dataTransfer.files])};
window.addEventListener('keydown',e=>{if(S&&e.ctrlKey&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').focus()}});
window.addEventListener('resize',()=>{if(innerWidth<=1160)$('#desk').classList.add('noside');if(innerWidth>850)$('#desk').classList.remove('listing')});
const vendors=[
 ['自定义','',''],['MiniMax 国内','https://api.minimax.cn/v1','MiniMax-M4','MiniMax'],
 ['MiniMax 国际','https://api.minimax.io/v1','MiniMax-M4','MiniMax'],
 ['通义千问 · 北京','https://dashscope.aliyuncs.com/compatible-mode/v1','qwen-plus','通义千问'],
 ['智谱','https://open.bigmodel.cn/api/paas/v4','glm-4.5-flash'],
 ['硅基流动','https://api.siliconflow.cn/v1',''],['OpenRouter','https://openrouter.ai/api/v1',''],
 ['OpenAI','https://api.openai.com/v1','gpt-4.1-mini'],['火山方舟','https://ark.cn-beijing.volces.com/api/v3',''],
 ['DeepSeek','https://api.deepseek.com','deepseek-v4-flash','DeepSeek-2']
];
const workModes={normal:'普通聊天',parallel:'并行回答',debate:'辩论',split:'分工协作',host:'主持人'};
const descriptions={normal:'按顺序回复。可让后面的 AI 看到本轮已有回答。',parallel:'同时回答，互相看不到本轮答案。',debate:'先各自提出观点，再互相评议。每位调用两次。',split:'同时按各自的群内角色完成不同部分。',host:'主持人先分配任务，其他成员并行执行，最后由主持人汇总。'};
const opt=(k,v,sel)=>'<option value="'+esc(k)+'"'+(sel===k?' selected':'')+'>'+esc(v)+'</option>';
const entry=(a,v,extra='')=>label(a,v,'class="action" '+extra);
const visibleRoom=r=>r&&!r.deleted&&!r.archived;
const activeMessages=()=>records.filter(m=>!m.replaced&&!S.rooms[m.room]?.deleted);
let newAvatar,saveTimer,draftChain=Promise.resolve(),audioCtx,currentThemeImage='',notifyId=0;
function preset(){
 if(!$('#preset'))return;
 $('#preset').onchange=e=>{
  const [name,url,id,nick]=vendors[+e.target.value];
  $('#providerBase').value=url;$('#providerName').value=nick||(url?name:'');
  $('#secret').value='';$('#providerList').hidden=true;$('#providerModel').value=id;
  $('#secret').focus()
 }
}
function extras(n){
 const p=S.profiles[n]||{};
 return '<details class="fold"><summary>头像、昵称与性格</summary><label>昵称<input id="nick" maxlength="24" value="'+esc(N[n])+'"></label><label>性格与回答偏好<textarea id="persona" maxlength="320" placeholder="例如 先给结论，尽量用表格比较">'+esc(p.persona)+'</textarea></label><label>头像<input id="avatarFile" type="file" accept="image/png,image/jpeg,image/webp"></label>'+label('resetAvatar','恢复默认头像','class="link"')+'</details>'+
 (S.endpoints[n]?'<label><input id="vision" type="checkbox"'+checked(p.vision)+'>允许发送图片给此接口</label><div class="dim">仅在当前模型支持图片时开启。图片会发送给该厂商。</div>':'')+
 (S.endpoints[n]||n==='deepseek'?'<details class="fold"><summary>当前模型的费用估算</summary><div class="dim">输入每百万 Token 单价，留空不估算。</div><div class="rates"><label>输入<input type="number" min="0" id="inPrice"></label><label>输出<input type="number" min="0" id="outPrice"></label><label>币种<select id="currency"><option>CNY</option><option>USD</option></select></label></div></details>':'')
}
const effortLabels={none:'关闭思考',minimal:'最低',low:'低',medium:'中',high:'高',xhigh:'极高',max:'最大',ultra:'超强',persistent:'持续推理'};
const effortText=k=>effortLabels[k]+' · '+k.toUpperCase();
function bindEffort(n){
 const sel=$('#effort'),hint=$('#effortHint'),save=$('#modal [data-act=saveAgent]');
 let seq=0,timer,prior=null;
 const local=new Map();
 sel.onchange=()=>{local.set(prior,sel.value)};
 return ()=>{
  const model=$('#manualBox').hidden?$('#model').value:$('#manualId').value.trim();
  const ticket=++seq;
  clearTimeout(timer);save.disabled=true;sel.disabled=true;delete sel.dataset.ready;
  sel.innerHTML='<option>读取中…</option>';hint.textContent='';
  if(!model&&!$('#manualBox').hidden){sel.innerHTML='<option>请先填写模型 ID</option>';return}
  timer=setTimeout(async()=>{
   try{
    const data=await api('effort',{agent:n,model});
    if(!sel.isConnected||seq!==ticket)return;
    const v=local.get(model)??data.value;
    const def='跟随默认'+(data.default?'（'+effortText(data.default)+'）':'');
    sel.innerHTML=opt('',def,v)+data.values.map(k=>opt(k,effortText(k),v)).join('');
    hint.textContent=data.hint;sel.disabled=!data.values.length;prior=model;
    sel.dataset.ready=model;save.disabled=false
   }catch(err){
    if(sel.isConnected&&ticket===seq){sel.innerHTML='<option>读取失败</option>';hint.textContent=err.message+' 请重新打开设置。'}
   }
  },$('#manualBox').hidden?0:180)
 }
}
function bindExtras(n){
 newAvatar=undefined;
 const prompt=$('#agentPrompt');
 prompt.oninput=()=>$('#promptCount').textContent=prompt.value.length+' / 2000';
 prompt.oninput();
 $('#avatarFile').onchange=async e=>{
  if(!e.target.files.length)return;
  try{newAvatar=await resized(e.target.files[0],100,true);toast('已选择头像，保存后生效。')}catch{toast('无法读取图片。')}
 };
 const updateEffort=bindEffort(n);
 const restore=()=>{
  updateEffort();
  if(!$('#inPrice'))return;
  const p=S.profiles[n]?.rates?.[$('#manualBox').hidden?$('#model').value:$('#manualId').value];
  $('#inPrice').value=p?.input??'';$('#outPrice').value=p?.output??'';$('#currency').value=p?.currency||'CNY'
 };
 $('#model').onchange=restore;$('#manualId').oninput=restore;restore()
}
function profileBody(){
 let price=null;
 if($('#inPrice')&&($('#inPrice').value||$('#outPrice').value)){
  if(!$('#inPrice').value||!$('#outPrice').value)throw Error('请同时填写两项单价。');
  price={input:+$('#inPrice').value,output:+$('#outPrice').value,currency:$('#currency').value}
 }
 return {nick:$('#nick').value,prompt:$('#agentPrompt').value,persona:$('#persona').value,avatar:newAvatar,vision:!!$('#vision')?.checked,price}
}
function health(n){
 if(!S.online[n])return ['off',S.endpoints[n]?'已停用':'待配置'];
 let h=S.health[n];
 if(!h||h.model!==S.models[n]||Date.now()/1000-h.ts>1800)return ['idle','未验证'];
 return h.ok?['good','最近成功']:['bad','最近失败']
}
function statusDot(n){
 let [state,title]=health(n);
 return '<i class="dot '+state+'" title="'+title+'"></i>'
}
function loadMode(fresh){
 const r=room(),mode=fresh?'normal':r.mode||'normal';
 return '<label>协作模式<select id="mode">'+Object.entries(workModes).map(([k,v])=>opt(k,v,mode)).join('')+'</select></label><div class="dim" id="modeHelp"></div><label id="hostLabel">主持人<select id="host"></select></label>'
}
function bindMode(){
 const update=()=>{
  let mode=$('#mode').value,people=selection(),host=$('#host').value||room().host;
  $('#host').innerHTML=people.map(k=>opt(k,N[k],host)).join('');
  $('#hostLabel').hidden=mode!=='host';$('#discussion').parentElement.hidden=mode!=='normal';
  $('#modeHelp').textContent=descriptions[mode]+' 只选一位时由该成员单独回答。'
 };
 $('#mode').onchange=update;modal.querySelectorAll('[name=members]').forEach(el=>el.onchange=update);update()
}
function ctxPanel(add=''){
 const r=room(),v=[r.memory,add].filter(Boolean).join('\n');
 popup('上下文与记忆','<p class="dim">每位 AI 每次调用的文字上限。优先放本轮问题、指定记忆和附件摘录，再从近到远选取最多 60 条历史。图片和客户端自带提示另算。</p>'+
 '<label>文字预算<select id="cap">'+[6000,12000,20000].map((k,j)=>opt(k,['精简 · 6,000 字符','均衡 · 12,000 字符','详细 · 20,000 字符'][j],r.cap||12000)).join('')+'</select></label>'+
 '<label><input type="checkbox" id="hist"'+checked(r.history!==false)+'>参考本会话历史</label>'+
 '<label>长期记忆 · 只对当前会话生效<textarea id="memory" maxlength="900" placeholder="项目目标、常用偏好、已确认的决定">'+esc(v)+'</textarea></label>'+
 '<div class="dim">记忆随每次提问发送给所选 AI。仅保存、升级前的记录和被替换的消息不会自动带入。关闭历史后仍使用记忆和明确引用。</div>','saveContext');
 if(v.length>900)toast('请将记忆精简至 900 字以内。')
}
async function preview(){
 const text=$('#compose').value.trim();
 if(!text&&!uploads.length)return ctxPanel();
 const data=await api('preview',{room:current,text,files:await Promise.all(uploads.map(encoded)),to,only,ref:reply});
 const count=data.plan.reduce((j,v)=>j+v.agents.length,0);
 popup('发送前预览',count?'<div class="summary">'+data.items.length+' 位成员 · 预计调用 '+count+' 次</div><p class="dim">'+data.plan.map(v=>esc((v.stage||'回答')+' · '+v.agents.map(n=>N[n]).join('、'))).join('<br>')+'</p>'+
 data.items.map(item=>'<details class="fold"><summary>'+esc(N[item.agent])+' · '+item.chars+' / '+item.cap+' 字符</summary><p class="dim">'+item.history+' 条历史<br>'+esc(item.files.join('，'))+'</p><pre class="readable">'+esc(item.preview)+'</pre></details>').join('')+
 '<p class="dim">展开查看本轮起始内容。后续分工、评议、总结会加入本轮答案，仍受同一上限约束。图片另计。</p>':'<p>仅保存在本机，不发送给 AI。</p>', 'context','调整记忆')
}
function draftData(){
 return {text:$('#compose').value,reply,to,only}
}
function storeDraft(){
 clearTimeout(saveTimer);
 if(!current||!S||sending)return;
 const rid=current,who=token,d=draftData();
 drafts[rid]={...d,uploads};
 draftChain=draftChain.catch(()=>{}).then(()=>who===token&&api('draft',{room:rid,body:d})).catch(()=>toast('草稿未同步，请检查本机连接。'))
}
async function restoreDraft(id){
 if(drafts[id])return;
 const key=token,d=await api('draft',{room:id});
 if(key!==token||current!==id||drafts[id]||$('#compose').value||!d.text&&!d.only&&!d.reply&&!d.to?.length)return;
 $('#compose').value=d.text||'';only=!!d.only;reply=d.reply||0;to=d.to||[];pending()
}
$('#compose').addEventListener('input',()=>{clearTimeout(saveTimer);saveTimer=setTimeout(storeDraft,350)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)storeDraft();if(!document.hidden&&S)markRead()});
function unread(r){
 const last=Number(localStorage.getItem('seen-'+r.id)||0);
 return activeMessages().some(m=>m.room===r.id&&m.id>last&&m.sender!=='user')
}
function markRead(){
 if(!S||!current||document.hidden||$('#desk').classList.contains('listing'))return;
 const last=here().at(-1);if(last)localStorage.setItem('seen-'+current,String(last.id))
}
function beep(){
 try{if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),now=audioCtx.currentTime;
 osc.frequency.value=740;osc.connect(gain);gain.connect(audioCtx.destination);gain.gain.value=.08;gain.gain.exponentialRampToValueAtTime(.0001,now+.34);osc.start();osc.stop(now+.35)}catch{}
}
document.addEventListener('click',()=>{if(localStorage.sound==='1'&&window.AudioContext){audioCtx??=new AudioContext();audioCtx.resume().catch(()=>{})}});
function announce(first){
 const newest=records.at(-1)?.id||0;
 if(first){notifyId=newest;for(const r of Object.values(S.rooms))if(localStorage.getItem('seen-'+r.id)===null)localStorage.setItem('seen-'+r.id,String(newest))}
 if(newest>notifyId){
  const m=records.filter(x=>x.id>notifyId&&!['user','system'].includes(x.sender)).at(-1);
  if(m){
   if(localStorage.sound==='1')beep();
   if(localStorage.alerts==='1'&&window.Notification?.permission==='granted'&&(document.hidden||m.room!==current||!document.hasFocus())){
    try{let note=new Notification('Tethys · '+N[m.sender]+' 已回复',{body:'点击查看会话',tag:'room-'+m.room});note.onclick=()=>{window.focus();if(S)openRoom(m.room)}}catch{}
   }
  }
  notifyId=newest
 }
 markRead()
}
function menu(r){
 popup(r.name,'<div class="menuGrid">'+entry('context','上下文与记忆')+entry('date','按日期查找')+entry('pin',r.pinned?'取消置顶':'置顶会话')+entry('archive','归档会话')+entry('export','导出聊天')+entry('trash','删除会话')+'</div>'+
 choices([[r.dm?'agents':'edit',r.dm?'我的 AI':'群聊与协作模式','people'],['files','聊天文件','folder'],['stars','收藏消息','star'],['settings','设置与退出','menu']]))
}
function shelf(){
 const rooms=Object.values(S.rooms).filter(r=>!visibleRoom(r));
 popup('归档与回收站',rooms.map(r=>entry('restore',esc(r.name)+' · '+(r.deleted?'已删除':'已归档')+' · 恢复','data-id="'+r.id+'"')).join('')||'<p class="dim">这里还没有会话。</p>')
}
function revision(m){
 popup(m.private?'编辑本机消息':'编辑并重新提问','<textarea id="revision" maxlength="3000">'+esc(m.text)+'</textarea><p class="dim">'+(m.private?'修改后仍然只在本机保存。':'将保留附件，按当前群模式和模型重新生成。默认沿用原接收人，新 @ 优先。旧版问题和回答可查看，不再作为历史发送。')+'</p>','revise',m.private?'保存修改':'重新发送');modal.dataset.mid=m.id
}
function version(m){
 popup('修改前的记录',records.filter(x=>x.id===m.edited||x.turn===m.edited).map(x=>'<h4>'+esc(N[x.sender]||x.sender)+'</h4><pre class="readable">'+esc(x.text)+'</pre>').join(''))
}
function msgMenu(m){
 popup('消息操作',entry('reply','引用')+entry('copy','复制')+entry('star',S.stars.includes(m.id)?'取消收藏':'收藏')+(m.sender==='user'?entry('revision','编辑消息'):'')+(!m.private&&m.text?entry('remember','加入本会话记忆'):'')+(m.edited?entry('version','查看上个版本'):''));
 modal.querySelectorAll('.action').forEach(el=>el.dataset.mid=m.id)
}
document.addEventListener('contextmenu',event=>{
 const el=event.target.closest('.msg');if(!S||!el||getSelection().toString())return;
 event.preventDefault();msgMenu(records.find(m=>m.id===+el.dataset.mid))
});
async function stats(){
 const {items}=await api('usage',{});
 popup('用量统计 · 近 30 天','<div class="summary">共 '+items.reduce((j,x)=>j+x.calls,0)+' 次调用，含连接测试</div><p class="dim">只统计升级后的调用。横线表示厂商未提供数据。费用以厂商账单为准，可在 AI 设置中填写模型单价。</p>'+
 items.map(x=>'<div class="usage"><strong>'+esc(N[x.agent]||x.agent)+' · '+esc(x.model)+'</strong><p>'+esc(x.result)+' '+x.calls+' 次　输入 '+(x.inp??'—')+' / 输出 '+(x.out??'—')+' Token</p><small>'+esc(x.cost==null?'费用未提供':x.source+' '+x.cost.toFixed(6)+' '+x.currency)+'</small></div>').join('')+entry('balance','查询 DeepSeek 可用余额')+'<p id="balance"></p>')
}
async function resized(file,w,crop){
 if(!file||file.size>12000000)throw Error('图片应小于 12 MB。');
 let image=new Image(),uri=URL.createObjectURL(file);
 try{image.src=uri;await image.decode();let cw=image.width,ch=image.height;
 const c=document.createElement('canvas'),short=Math.min(cw,ch);
 if(crop){c.width=w;c.height=w;c.getContext('2d').drawImage(image,(cw-short)/2,(ch-short)/2,short,short,0,0,w,w)}
 else{const ratio=Math.min(1,w/Math.max(cw,ch));c.width=cw*ratio;c.height=ch*ratio;c.getContext('2d').drawImage(image,0,0,c.width,c.height)}
 return c.toDataURL('image/jpeg',.78)
 }finally{URL.revokeObjectURL(uri)}
}
function appearance(){
 popup('外观与提醒','<label>聊天字号<select id="fontSize">'+[14,16,18,20,24].map(n=>opt(n,n+' px',Number(localStorage.chatFont||16))).join('')+'</select></label><label>聊天背景<input id="wall" type="file" accept="image/png,image/jpeg,image/webp"></label>'+label('resetWall','恢复默认背景','class="link"')+
 '<label><input type="checkbox" id="alerts"'+checked(localStorage.alerts==='1')+'>桌面通知</label><label><input type="checkbox" id="sound"'+checked(localStorage.sound==='1')+'>回复提示音</label><p class="dim">仅在聊天页打开时提醒，桌面通知不显示消息内容。以上外观保存在当前浏览器。</p>','applyLook');
 currentThemeImage=localStorage.wall||''
}
function paint(){
 const bg=localStorage.wall;
 $('.thread').style.backgroundImage=bg?.startsWith('data:image/jpeg;base64,')?'url("'+bg+'")':'';
 $('.thread').classList.toggle('wall',!!bg);
 $('#desk').dataset.font=localStorage.chatFont||'16'
}
function exportRoom(pdf){
 const r=room(),lines=here().map(m=>({title:(N[m.sender]||m.sender)+(m.model?' · '+m.model:'')+' · '+new Date(m.ts*1000).toLocaleString()+(m.private?' · 本机记录':''),text:m.text+'\n'+m.files.map(f=>'附件 · '+f.name).join('\n')}));
 if(pdf){
  const area=document.createElement('div');area.id='printView';area.innerHTML='<h1>'+esc(r.name)+'</h1>'+lines.map(x=>'<h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p>').join('');document.body.append(area);modal.close();window.print();area.remove()
 }else{
  let href=URL.createObjectURL(new Blob(['# '+r.name+'\n\n'+lines.map(x=>'## '+x.title+'\n\n'+x.text).join('\n\n')],{type:'text/markdown;charset=utf-8'}));
  let link=document.createElement('a');link.href=href;link.download=r.name.replace(/[\\/:*?"<>|]/g,'_')+'.md';link.click();setTimeout(()=>URL.revokeObjectURL(href),3000)
 }
}
async function zoom(id){
 const src=await getFile(id);
 popup('图片预览','<div class="pan"><img class="zoom" draggable="false" alt="图片预览" src="'+src+'"></div><div class="zoomTools"><button id="smaller">−</button><button id="fit">适应窗口</button><button id="larger">＋</button>'+label('download','下载图片','data-id="'+id+'"')+'</div>');
 let img=$('.zoom'),pad=$('.pan'),z=1,x=0,y=0,point=null;
 const paintZoom=()=>img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';
 const scale=mult=>{z=Math.max(.4,Math.min(8,z*mult));paintZoom()};
 $('#fit').onclick=()=>{x=y=0;z=1;paintZoom()};$('#larger').onclick=()=>scale(1.3);$('#smaller').onclick=()=>scale(1/1.3);
 pad.onwheel=ev=>{ev.preventDefault();scale(ev.deltaY>0?.86:1.16)};
 pad.onpointerdown=ev=>{pad.setPointerCapture(ev.pointerId);point=[ev.clientX-x,ev.clientY-y]};
 pad.onpointermove=ev=>{if(point){x=ev.clientX-point[0];y=ev.clientY-point[1];paintZoom()}};
 pad.onlostpointercapture=()=>point=null
}
async function feature(a,el,r,m){
 switch(a){
 case 'context':ctxPanel();break;
 case 'preview':await working(el,'读取中…',preview);break;
 case 'remember':ctxPanel(m.text);break;
 case 'saveContext':await api('context',{room:current,cap:+$('#cap').value,memory:$('#memory').value,history:$('#hist').checked});modal.close();await refresh(true);break;
 case 'usage':await stats();break;
 case 'balance':$('#balance').textContent=(await api('balance',{})).items.join(' / ');break;
 case 'resetAvatar':newAvatar='';toast('保存后恢复默认头像。');break;
 case 'revision':revision(m);break;
 case 'version':version(m);break;
 case 'msgMenu':msgMenu(m);break;
 case 'revise':await working(el,'保存中…',async()=>{await api('revise',{mid:+modal.dataset.mid,room:current,text:$('#revision').value});modal.close();await refresh(true);$('.thread').scrollTop=$('.thread').scrollHeight});break;
 case 'pin':case 'archive':case 'trash':case 'restore':{
  if(a==='trash'&&!confirm('将此会话移到回收站？可以在设置中恢复。'))return;
  let id=el.dataset.id||current;
  const op=a==='restore'?(S.rooms[id].deleted?'deleted':'archived'):({pin:'pinned',archive:'archived',trash:'deleted'})[a];
  if(a!=='restore')storeDraft();
  await api('organize',{room:id,op,on:a==='pin'?!r.pinned:a!=='restore'});
  modal.close();await refresh(true);if(a==='restore')openRoom(id);break
 }
 case 'shelf':shelf();break;
 case 'date':popup('查找本会话','<label>日期<input id="day" type="date"></label><label>关键词<input id="term" type="search"></label><div id="hits"></div>');
  $('#day').oninput=$('#term').oninput=()=>{$('#hits').innerHTML=here().filter(v=>{let d=new Date(v.ts*1000);return (!$('#day').value||new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)===$('#day').value)&&v.text.toLowerCase().includes($('#term').value.toLowerCase())}).reverse().map(v=>row(r,v,true)).join('')||'无匹配消息'};break;
 case 'looks':appearance();break;
 case 'resetWall':currentThemeImage='';$('#wall').value='';toast('保存后恢复默认背景。');break;
 case 'applyLook':{
  let alerts=$('#alerts').checked;
  if(alerts)alerts=!!window.Notification&&await Notification.requestPermission()==='granted';
  if($('#wall').files[0])currentThemeImage=await resized($('#wall').files[0],1450,false);
  localStorage.wall=currentThemeImage;localStorage.chatFont=$('#fontSize').value;
  localStorage.alerts=alerts?'1':'0';localStorage.sound=$('#sound').checked?'1':'0';
  if(!alerts&&$('#alerts').checked)toast('浏览器没有允许通知。');
  paint();modal.close();break
 }
 case 'export':popup('导出当前会话','<p class="dim">包含本机记录、消息正文、模型和附件名。请妥善保存。PDF 请在打印窗口选择「另存为 PDF」。</p>'+entry('md','下载 Markdown')+entry('pdf','打印 / 另存为 PDF'));break;
 case 'md':case 'pdf':exportRoom(a==='pdf');break;
 case 'backup':popup('备份与恢复','<p class="dim">打开电脑上的 agentchattr 文件夹，双击「Tethys 备份与恢复」。备份包含聊天、附件和 API 密钥。请另设密码，保存在安全位置。恢复前请先关闭本机后台。</p>');break;
 }
}

function poll(){if(token&&(!document.hidden||localStorage.alerts==='1'||localStorage.sound==='1'))refresh().catch(e=>toast(e.message))}
if(token)refresh(true).catch(e=>resetLogin(e.message));else if(location.pathname!=='/')history.replaceState({},'','/');
setInterval(poll,1650);document.addEventListener('visibilitychange',poll);

