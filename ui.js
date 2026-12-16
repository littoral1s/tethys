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
const av=n=>'<div class="av">'+(gfx[{codex:'c',deepseek:'d',antigravity:'a',user:'mine'}[n]]||'<img src="/core.svg" alt="">')+'</div>';
const room=()=>S.rooms[current], living=()=>room().members.filter(n=>S.online[n]), here=()=>records.filter(x=>x.room===current);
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
 hideThemes();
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
 $('#bar').innerHTML=btn('emoji','face','表情')+btn('at','at','提及 AI')+btn('picture','pic','添加图片')+btn('attach','clip','添加文件')+btn('files','folder','聊天文件');
 $('.send').innerHTML='发送 '+i('send',17)
}
function row(r,m,match=false){
 let preview=S.busy[r.id]?.length?N[S.busy[r.id][0]]+' 正在思考…':m?(N[m.sender]||m.sender)+'：'+(m.text||m.files.map(f=>f.name).join('、')):(r.dm?(S.online[r.members[0]]?'开始单聊':'等待配置'):r.members.length?'发一条消息开始讨论':'只保存在本机');
 const key=r.members[0],pic=r.dm?av(key):r.id===Object.keys(S.rooms)[0]?av('team'):'<div class="av" style="background:'+(r.members.length?'#e7ecfe;color:#6968af':'#ffeed8;color:#b87735')+'">'+i(r.members.length?'code':'pic',23)+'</div>';
 return label('room',pic+'<div class="info"><div class="line"><b>'+esc(r.name)+'</b><span class="time">'+(m?when(m.ts):'')+'</span></div><div class="sub">'+esc(preview)+'</div></div>','class="row '+(current===r.id?'sel':'')+'" data-id="'+r.id+'" data-mid="'+(match?m.id:0)+'"')
}
function list(){
 $('.tabs').innerHTML=['全部','群聊','单聊'].map(f=>label('tab',filter===f?'<b>'+f+'</b>':f,'data-tab="'+f+'"')).join('');
 let q=$('#search').value.toLowerCase().trim(),out='';
 for(let dm of [false,true]){
 if(dm&&filter==='群聊'||!dm&&filter==='单聊')continue;
 if(dm&&filter==='全部')out+='<div class="label">我的 AI</div>';
 const rs=Object.values(S.rooms).filter(r=>r.dm===dm);
 for(let r of rs){
 let m=records.filter(x=>x.room===r.id).at(-1);
 if(!q||r.name.toLowerCase().includes(q))out+=row(r,m)
 }}
 if(q){
 let hits=records.filter(m=>(m.text+' '+m.files.map(f=>f.name).join(' ')).toLowerCase().includes(q)).reverse().slice(0,80);
 out+='<div class="label">匹配的消息和文件 · '+hits.length+'</div>'+hits.map(m=>row(S.rooms[m.room],m,true)).join('')
 }
 $('#list').innerHTML=out;
}
function person(n){
 return label(n==='user'?'settings':'agent',av(n)+'<i class="dot" '+(n!=='user'&&!S.online[n]?'style="background:#a2acb4"':'')+'></i><span class="truncate">'+N[n]+'</span><small>'+esc(n==='user'?'群主':!S.online[n]?'待配置':S.roles[n])+'</small>','class="person" data-n="'+n+'"')
}
function side(){
 let r=room(),members=r.members,files=here().flatMap(m=>m.files).reverse();
 $('.top').innerHTML=btn('back','menu','会话列表','class="back"')+'<div><strong>'+esc(r.name)+(r.dm?'':' ('+(members.length+1)+')')+'</strong><div class="sub"><i class="dot"></i>'+(!members.length?'私人收藏':r.dm?esc(S.online[members[0]]?(S.models[members[0]]||'客户端默认模型'):'待配置'):living().length+' 位 AI 已连接')+'</div></div><div class="tools">'+btn('find','search','搜索记录')+btn('panel','panel','成员和文件')+btn('more','more','更多操作')+'</div>';
 $('article').innerHTML='<div class="detail line">'+(r.dm?'单聊信息':'群聊信息')+btn('panel','panel','收起信息')+'</div><div class="room">'+av(r.dm?members[0]:'team')+'<div class="info"><b>'+esc(r.name)+'</b><div class="sub">Tethys 私人'+(r.dm?'单聊':'群聊')+'</div></div></div><div class="block"><div class="line"><b>'+(r.dm?'AI 设置':'群成员 · '+(members.length+1))+'</b>'+btn('agents','people','我的 AI')+'</div>'+(r.dm?'':person('user'))+members.map(person).join('')+(r.dm?'':label('edit',i('plus',20)+'添加 AI 成员','class="add"'))+'</div><div class="block"><div class="line"><b>聊天文件</b>'+btn('files','right','查看全部文件')+'</div>'+(files.length?files.slice(0,3).map(fileRow).join(''):'<span class="dim">还没有文件</span>')+'</div><div class="block">'+(!r.dm?'<div class="line">允许 AI 互相讨论<button aria-label="允许 AI 互相讨论" aria-pressed="'+r.discuss+'" class="toggle '+(r.discuss?'':'off')+'" data-act="toggle"></button></div>'+label('edit','群聊设置 '+i('right',16),'class="line" style="width:100%"'):'')+label('settings','模型与密钥 '+i('right',16),'class="line" style="width:100%"')+'</div><div class="foot"><div class="line"><span class="brand-small"><img src="/core.svg" width="25" alt=""> Tethys</span>'+label('logout','退出登录')+'</div></div>';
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
 return '<div class="msg '+(mine?'me':'')+'" id="m'+m.id+'" data-mid="'+m.id+'">'+av(m.sender)+'<div>'+(mine?'':'<div class="name">'+esc(N[m.sender]||m.sender)+'<span>'+when(m.ts)+'</span></div>')+'<div class="bubble">'+(quote?label('jump',esc(N[quote.sender]+'　'+(quote.text||'附件')),'class="quote" data-mid="'+quote.id+'"'):'')+rich(m.text)+media+'</div><div class="acts '+(saved?'saved':'')+'">'+(mine?when(m.ts):'')+label('reply','引用')+label('copy','复制')+label('star',saved?'★ 已收藏':'收藏')+'</div></div></div>'
}
function show(force=false){
 let thread=$('.thread'),bottom=thread.scrollHeight-thread.scrollTop-thread.clientHeight<90,old=thread.scrollTop;
 const group=here(),r=room(),active=S.busy[current]?.[0];let last=0,html='';
 for(const m of group){
 if(m.ts-last>360)html+='<div class="stamp">'+when(m.ts,true)+'</div>';
 html+=card(m);last=m.ts
 }
 if(!html)html='<div class="intro"><img src="/core.svg" alt=""><h2>'+esc(r.name)+'</h2><p>'+(r.members.length?(living().length?'直接发送给已连接的成员，或用 @ 指定谁来回答。':'请先在设置中连接 AI。'):'收藏文字、图片和文件，内容仅保存在这台电脑。')+'</p><div class="examples">'+(r.members.length&&!living().length?label('settings','连接 AI'):r.members.length?label('sample','一起讨论一个想法')+label('at','@ 选择成员'):label('attach','添加文件'))+'</div></div>';
 if(active)html+='<div class="typing">'+av(active)+'<div class="dots"><i></i><i></i><i></i></div>'+N[active]+' 正在思考…'+(S.busy[current].length>1?label('stop','停止后续回复','class="pill"'):'')+'</div>';
 thread.innerHTML=html;
 for(let img of document.querySelectorAll('img.photo:not([src])')){
 getFile(img.dataset.id).then(u=>{img.onload=()=>{if(bottom||force)thread.scrollTop=thread.scrollHeight};img.src=u}).catch(()=>{})
 }
 thread.scrollTop=bottom||force?thread.scrollHeight:old;
 $('.send').disabled=sending||!!active;list();side()
}
function openRoom(id,mid=0){
 modal.close();drafts[current]={text:$('#compose').value,reply,uploads,to,only};current=id;sessionStorage.room=id;
 const d=drafts[id]||{};reply=d.reply||0;uploads=d.uploads||[];to=d.to||[];only=!!d.only;$('#compose').value=d.text||'';
 $('#desk').classList.remove('listing');show(true);if(mid)jump(mid)
}
function jump(id){const e=$('#m'+id);if(e){e.scrollIntoView({block:'center'});e.animate([{background:'#ffdf94'},{background:'transparent'}],1400)}}
async function refresh(force=false){
 if(!token)return;
 if(loading&&!force)return;
 const prev=token;loading=true;
 try{
 let s;
 do{s=await api('state?since='+(records.at(-1)?.id||0));if(prev!==token)return;
 const seen=new Set(records.map(m=>m.id));for(let m of s.messages)if(!seen.has(m.id))records.push(m)
 }while(s.messages.length===500);
 delete s.messages;S=s;Object.assign(N,S.names||{});
 if(!current||!S.rooms[current])current=S.rooms[sessionStorage.room]?sessionStorage.room:Object.keys(S.rooms)[0];
 const first=$('#desk').hidden;
 if(first){$('#entry').hidden=true;$('#desk').hidden=false;document.body.className='chat';$('#desk').className=innerWidth<=1160?'noside':'';nav();history.replaceState({},'','/chat/')}
 let next=JSON.stringify(S)+records.length;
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
 uploads.push(...fs);pending();toast('文本可供 AI 阅读，图片由 Codex 查看，其他文件仅保存。')
}
function encoded(f){return new Promise((ok,fail)=>{let r=new FileReader();r.onload=()=>ok({name:f.name,data:r.result.split(',')[1]});r.onerror=fail;r.readAsDataURL(f)})}
async function send(){
 let text=$('#compose').value.trim(),rid=current;
 if(sending||S.busy[rid]||(!text&&!uploads.length))return;
 sending=true;$('.send').disabled=true;
 try{
 const b={room:rid,text,ref:reply,to,only,files:await Promise.all(uploads.map(encoded))};
 await api('send',b);
 if(current===rid){$('#compose').value='';reply=0;uploads=[];to=[];only=false;pending()}else delete drafts[rid];
 await refresh(true);$('.thread').scrollTop=$('.thread').scrollHeight
 }finally{sending=false;$('.send').disabled=!!S?.busy[current]}
}
function popup(title,html,save='',saveText='保存'){
 modal.innerHTML='<h2>'+esc(title)+'</h2>'+html+'<div class="warn" role="status"></div><div class="actions">'+label('close',save?'取消':'关闭')+(save?label(save,saveText,'class="send"'):'')+'</div>';
 if(!modal.open)modal.showModal()
}
const checked=v=>v?' checked':'';
function checks(names,selected){return names.map(n=>'<label><input name="members" type="checkbox" value="'+n+'"'+checked(selected.includes(n))+'>'+N[n]+(S.online[n]?'':'（待配置）')+'</label>').join('')}
const selection=()=>[...modal.querySelectorAll('[name=members]:checked')].map(x=>x.value);
function manage(fresh){
 const r=room();popup(fresh?'新建群聊':'群聊设置','<label>名称<input id="rname" maxlength="32" value="'+(fresh?'':esc(r.name))+'" placeholder="输入群聊名称"></label><p class="dim">选择成员。留空可作为私人收藏夹。</p>'+checks(Object.keys(S.roles),fresh?[]:r.members)+'<hr><label><input type="checkbox" id="discussion"'+checked(!fresh&&r.discuss)+'>允许 AI 互相讨论</label><p class="dim">开启后，后面的 AI 可参考本轮已有回答，并可 @ 其他群成员。每位成员每轮最多回复一次。</p>',fresh?'create':'saveRoom');
}
function modelOptions(items,current){
 return items.map(k=>'<option value="'+esc(k)+'" '+(current===k?'selected':'')+'>'+esc(k||'客户端默认模型')+'</option>').join('')
}
function provider(n=''){
 const edit=!!n;
 popup(edit?'更换 '+N[n]+' 密钥':'接入其他厂商 API',
 '<p class="dim">支持 OpenAI 兼容的 Chat Completions 接口。密钥在本机加密保存，只向你填写的厂商发送。请核对网址。</p>'+
 '<label>AI 名称<input id="providerName" maxlength="24" placeholder="例如 通义千问" value="'+esc(edit?N[n]:'')+'" '+(edit?'readonly':'')+'></label>'+
 '<label>接口地址<input id="providerBase" type="url" placeholder="https://api.openai.com/v1" value="'+esc(edit?S.endpoints[n]:'')+'" '+(edit?'readonly':'')+'></label>'+
 '<label>API 密钥<input type="password" id="secret" autocomplete="off" placeholder="粘贴厂商提供的密钥"></label>'+
 '<div class="modelTools">'+label('fetchModels','获取模型','class="link"')+'</div>'+
 '<label>模型 ID<input maxlength="160" id="providerModel" placeholder="手动输入或点击获取模型" value="'+esc(edit?S.models[n]:'')+'"></label>'+
 '<select hidden id="providerList" aria-label="厂商模型列表"></select>'+
 '<p class="dim">保存后可在单聊中测试。发消息会消耗厂商额度，新 AI 不会自动加入群聊。</p>','saveProvider',edit?'保存密钥':'保存并打开单聊');
 modal.dataset.n=n;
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
 '<p class="dim">保存后对所有会话生效。可用模型取决于账号权限。</p>'+
 label('probe','测试已保存的模型 · 消耗少量额度',attr)+label('dm','打开单聊',attr)+
 (n==='deepseek'?label('key','更换 DeepSeek 密钥',attr):custom?label('provider','更换 API 密钥',attr)+label('enable',S.online[n]?'停用这位 AI':'启用这位 AI',attr):''),'saveAgent');modal.dataset.n=n
}
function keyPanel(){popup('连接 DeepSeek','<p class="dim">向 DeepSeek 官方验证，在本机使用 Windows 账户加密保存。调用会消耗 API 余额。</p><input type="password" placeholder="粘贴 API 密钥" id="secret" autocomplete="off">','saveKey','验证并保存')}
function files(all){let a=(all?records:here()).flatMap(m=>m.files).reverse();popup(all?'全部文件':'聊天文件',a.map(fileRow).join('')||'<p class="dim">还没有文件。</p>')}
function choices(list){return list.map(([a,t,k])=>label(a,i(k,19)+t,'class="action"')).join('')}
async function act(el){
 const a=el.dataset.act,n=el.dataset.n,id=el.dataset.id,mid=Number(el.dataset.mid||el.closest('.msg')?.dataset.mid||0),r=room(),m=records.find(x=>x.id===mid);
 switch(a){
 case 'themes':themeMenu.hidden=!themeMenu.hidden;theme();if(!themeMenu.hidden){themeMenu.style.left=($('nav').offsetWidth+8)+'px';themeMenu.style.bottom=Math.max(12,innerHeight-el.getBoundingClientRect().bottom)+'px';themeMenu.querySelector('[aria-pressed=true]').focus()}break;
 case 'scheme':mode=el.dataset.mode;localStorage.setItem('tethys-theme',mode);hideThemes();theme();$('#themeButton').focus();break;
 case 'home':filter='全部';$('#search').value='';list();break;
 case 'room':openRoom(id,mid);break;
 case 'tab':filter=el.dataset.tab;list();break;
 case 'back':$('#desk').classList.add('listing');break;
 case 'panel':$('#desk').classList.toggle('noside');break;
 case 'find':if(innerWidth<=850)$('#desk').classList.add('listing');$('#search').focus();break;
 case 'more':popup(r.name,choices([[r.dm?'agents':'edit',r.dm?'我的 AI':'群聊设置','people'],['files','聊天文件','folder'],['stars','收藏消息','star'],['settings','设置与退出','menu']]));break;
 case 'agents':case 'settings':popup('我的 AI',label('provider',i('plus',18)+'接入其他厂商 API','class="connect"')+Object.keys(S.roles).map(person).join('')+'<p class="dim">点 AI 名称添加模型或刷新列表。所选成员会收到当前会话最近 12 条消息和文字附件前 3500 字，图片仅发给 Codex。PDF、Office 和 ZIP 只存储和下载。</p>'+choices([['key','设置 DeepSeek 密钥','lock'],['logout','退出登录','right'],['shutdown','关闭本机后台','menu']]));break;
 case 'agent':agent(n);break;
 case 'dm':openRoom(Object.values(S.rooms).find(q=>q.dm&&q.members[0]===n).id);break;
 case 'manual':{
  let box=$('#manualBox');box.hidden=!box.hidden;$('#model').disabled=!box.hidden;
  el.textContent=box.hidden?'＋ 添加模型':'从列表选择';
  if(!box.hidden)$('#manualId').focus();break
 }
 case 'refreshModels':await working(el,'读取中…',async()=>{
  let sel=$('#model'),v=sel.value;const result=await api('discover',{agent:n});await refresh(true);
  if(!sel.isConnected)return;sel.innerHTML=modelOptions(S.choices[n],v);
  $('#manualBox').hidden=true;sel.disabled=false;$('[data-act=manual]').textContent='＋ 添加模型';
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
  await api('agent',{agent:modal.dataset.n,role:$('#role').value,model:manual?$('#manualId').value.trim():$('#model').value,manual});
  modal.close();await refresh(true);toast(manual?'模型已添加并启用':'设置已保存');break
 }
 case 'key':keyPanel();break;
 case 'saveKey':el.disabled=true;el.textContent='正在验证…';try{await api('key',{key:$('#secret').value});$('#secret').value='';modal.close();await refresh(true);toast('DeepSeek 已连接')}finally{el.disabled=false;el.textContent='验证并保存'}break;
 case 'close':modal.close();break;
 case 'new':case 'edit':manage(a==='new');break;
 case 'create':case 'saveRoom':{const v=await api(a==='create'?'new':'edit',{name:$('#rname').value,room:current,members:selection(),discuss:$('#discussion').checked});await refresh(true);openRoom(v.id);to=[];only=false;pending();break}
 case 'toggle':await api('edit',{room:current,name:r.name,members:r.members,discuss:!r.discuss});await refresh(true);break;
 case 'send':await send();break;
 case 'sample':$('#compose').value='我想做一个以黑海岸为主题的开场，请各提一个想法。';$('#compose').focus();break;
 case 'stop':await api('stop',{room:current});toast('本次回答完成后停止');break;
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
 case 'stars':popup('收藏消息',records.filter(x=>S.stars.includes(x.id)).reverse().map(x=>row(S.rooms[x.room],x,true)).join('')||'在消息下方点「收藏」后会显示在这里。');break;
 case 'copy':case 'copycode':await navigator.clipboard.writeText(a==='copy'?m.text:el.nextElementSibling.textContent);toast('已复制');break;
 case 'files':case 'allfiles':files(a==='allfiles');break;
 case 'zoom':popup('图片预览','<img class="zoom" alt="图片预览" src="'+await getFile(id)+'">'+label('download','下载图片','class="action" data-id="'+id+'"'));break;
 case 'download':{let link=document.createElement('a');link.href=await getFile(id);link.download=records.flatMap(x=>x.files).find(x=>x.id===id).name;link.click();break}
 case 'logout':await api('logout',{});resetLogin();break;
 case 'shutdown':if(confirm('关闭本机聊天服务？下次双击桌面 Tethys 聊天即可重新打开。')){await api('shutdown',{});resetLogin('已关闭后台，可以关闭此页。')}break;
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
function poll(){if(token&&!document.hidden)refresh().catch(e=>toast(e.message))}
if(token)refresh(true).catch(e=>resetLogin(e.message));else if(location.pathname!=='/')history.replaceState({},'','/');
setInterval(poll,2400);document.addEventListener('visibilitychange',poll);

