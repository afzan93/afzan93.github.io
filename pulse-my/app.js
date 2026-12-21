const $=q=>document.querySelector(q),main=$('main'),dialog=$('dialog')
let pref={fav:[1,13,4,14,12,6],recent:[],order:apps.map(a=>a.id),saved:[],name:'Dr. Nova',score:0}
try{Object.assign(pref,JSON.parse(localStorage.medassist||'{}'))}catch{}
function save(){try{localStorage.medassist=JSON.stringify(pref)}catch{}}
let page='home',consult=false,p={},group=0,edit=false,last=Date.now(),step=-1,query='',calc='BMI',pick=0
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const t=(en,bm)=>pref.bm?bm:en
const I=k=>k?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>':''
const B=(label,action,icon='',cls='',title='')=>`<button class="${cls}" onclick="${esc(action)}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${I(icon)}${label}</button>`
const go=(id,label,icon,cls)=>B(label,'openPage('+JSON.stringify(id)+')',icon,cls)
const links=(...ids)=>'<div class="wrap">'+ids.map(n=>'<a target="_blank" rel="noopener noreferrer" href="'+library.sources[n][1]+'">'+library.sources[n][0]+I('ExternalLink')+'</a>').join('')+'</div>'
const panel=s=>'<section class="panel">'+s+'</section>'
const note=(s,w=false)=>'<div class="notice '+(w?'warn':'')+'">'+I(w?'TriangleAlert':'CircleHelp')+' '+s+'</div>'
const search=(hint,fn='filter(this.value)',val='')=>'<div class="search">'+I('Search')+'<input autocomplete="off" type="search" aria-label="'+hint+'" placeholder="'+hint+'" value="'+esc(val)+'" oninput="'+fn+'"></div>'
const nav=()=>[['home','House',t('Home','Utama')],['search','Search',t('Search','Cari')],['fav','Star',t('Favourites','Kegemaran')],[16+1,'Sparkles',t('AI Assistant','Pembantu AI')],['settings','Settings',t('Settings','Tetapan')]]
const navBtn=([k,i,l])=>go(k,'<span>'+l+'</span>',i,page===k?'on':'')
const colors=['dceeff 196ed6','ede6ff 7842cd','d6f7ee 008b78','ddf5ff 087ca8','ffe1ea da416b','eee5ff 8646d4','ffe3df d6423f','ffefd7 c66a10','d8f5f5 00818a','ffe1ef c63b84','e5edff 4264dc','ffead6 d76516','d3f6ef 008b7d','e9e6ff 6247cb']
function card(id){
let a=apps[id-1],[bg,c]=colors[(id-1)%colors.length].split(' '),f=pref.fav.includes(id)
return `<div class="app" data-find="${a.name.toLowerCase()}"><button class="launch" onclick="openPage(${id})"><span class="tile" style="--t:#${bg};--c:#${c}">${I(a.icon)}</span>${a.name}</button>${edit?B('','move('+id+')','ArrowLeft','plain star','Move earlier'):B('','toggleFav('+id+')','Star','plain star '+(f?'gold':''),f?'Remove favourite':'Add favourite')}</div>`}
const grid=ids=>ids.length?'<div class="grid '+(pref.list?'list':'')+'">'+ids.map(card).join('')+'</div>':note(t('Use the stars on apps to add favourites.','Tekan bintang untuk menambah kegemaran.'))
function toggleFav(id){pref.fav=pref.fav.includes(id)?pref.fav.filter(x=>x!==id):[...pref.fav,id];save();draw()}
function move(id){let a=pref.order,i=a.indexOf(id);a.splice(i,1);a.splice(i?i-1:a.length,0,id);save();draw()}
function toggle(k){pref[k]=!pref[k];save();draw()}
function openPage(id){page=id;step=-1;query='';edit=false;pick=0;calc=id===39?'kg → g':'BMI'
if(typeof id==='number'){pref.recent=[id,...pref.recent.filter(x=>x!==id)].slice(0,6);save()}
draw();scrollTo(0,0);if(id==='search')$('main input').focus()}
function filter(q){let n=0;document.querySelectorAll('main [data-find]').forEach(el=>{el.hidden=!el.dataset.find.toLowerCase().includes(q.trim().toLowerCase());if(!el.hidden)n++});if($('#none'))$('#none').hidden=!!n}
function universal(q){query=q;page='search';step=-1;edit=false;main.innerHTML=results();filter(q)}
const none='<p id="none" hidden>No matches in this demo.</p>'
function results(){return '<h1>'+t('Search','Cari')+'</h1>'+search(t('Apps, medicines, terms and topics','Aplikasi, ubat, istilah dan topik'),'query=this.value;filter(query)',query)+none+grid(pref.order)+entries([...library.terms,...library.drugs,...library.topics])}
function mode(v){consult=v;openPage('home')}
function modes(m=''){return '<div class="switch '+m+'">'+B(t('Reference','Rujukan'),'mode(false)','BookOpen',consult?'':'on')+B(t('Consultation','Konsultasi'),'mode(true)','Stethoscope',consult?'on':'')+'</div>'}
function timestamp(){return new Date().toLocaleString(pref.bm?'ms-MY':'en-MY',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'})}
function home(){
let h=new Date().getHours(),g=h<12?t('Good morning','Selamat pagi'):h<18?t('Good afternoon','Selamat petang'):t('Good evening','Selamat malam')
return '<section class="hero">'+skyline()+'<h1>'+g+', '+esc(pref.name)+'</h1><div class="row">'+I('CalendarDays')+'<span id="time">'+timestamp()+'</span></div><div class="wrap">'+B(t('New Patient','Pesakit Baharu'),'fresh()','UserRoundPlus','primary')+(consult&&Object.keys(p).length?B('Resume','flow(p.stage||0)','ChevronRight'):'')+'</div></section>'+
'<div class="bar"><h2>'+t('Favourites','Kegemaran')+'</h2>'+go('fav',t('Manage','Urus'),'Pencil','plain')+'</div>'+grid(pref.fav)+
'<div class="bar"><h2>'+t('All applications','Semua aplikasi')+' <small>('+apps.length+')</small></h2><div class="row">'+B(edit?'Done':t('Reorder','Susun'),'edit=!edit;group=0;draw()','GripVertical','plain')+B('','toggle("list")',pref.list?'LayoutGrid':'List','plain','Switch layout')+'</div></div>'+
(edit?note('Use the arrow on a tile to move it one place earlier. The first tile moves to the end.'):'<div class="tabs">'+(pref.bm?['Semua','Alat klinikal','Rujukan','Kepakaran','Pembelajaran']:['All','Clinical tools','References','Specialties','Learning']).map((x,i)=>B(x,'group='+i+';draw()','',group===i?'on':'')).join('')+'</div>')+
grid(pref.order.filter(id=>!group||apps[id-1].group===group))+
(pref.recent.length?'<div class="bar"><h2>Recently used</h2></div>'+grid(pref.recent):'')+
panel('<h3>Quick calculations</h3><div class="wrap">'+go(13,'BMI','Calculator')+go(39,'Unit conversion','ArrowLeftRight')+'</div>')+panel('<h3>Guideline updates & drug safety</h3><p>Check the official portals for current notices.</p>'+links(0,2,1))}
function settings(){return panel('<label>'+t('Display name','Nama paparan')+'<input maxlength="24" value="'+esc(pref.name)+'" onchange="pref.name=this.value.trim()||&quot;Doctor&quot;;save();draw()"></label><div class="wrap">'+B(pref.dark?'Light mode':'Dark mode','toggle("dark")',pref.dark?'Sun':'Moon')+B(pref.bm?'English':'Bahasa Melayu','toggle("bm")','Languages')+B('Clear recent apps','pref.recent=[];save();draw()','Trash2')+B('End consultation','endCase()','LockKeyhole')+go('admin','Reference admin','ShieldCheck')+'</div>')+note('Synthetic cases only. Case fields stay in memory and clear after 15 minutes of inactivity. Local preferences include app history and bookmarks. Clinical content remains in English. No MOH endorsement or clinical approval.')}
function draw(){
document.body.className=(pref.dark?'dark ':'')+(pref.slim?'slim':'')
document.documentElement.lang=pref.bm?'ms':'en'
let n=nav()
$('aside').innerHTML='<div class="brand"><div class="logo">'+I('Activity')+'</div><span>MedAssist <b>MY</b></span></div>'+n.slice(0,3).map(navBtn).join('')+navBtn(['recent','Clock3',t('Recent','Terkini')])+navBtn(n[3])+'<small>'+t('QUICK ACCESS','AKSES PANTAS')+'</small>'+[1,4,13,20].map(k=>navBtn([k,apps[k-1].icon,['Drug Directory','KKM Guidelines','Calculators','MOH Updates'][[1,4,13,20].indexOf(k)]])).join('')+'<div class="grow"></div>'+navBtn(n[4])+'<small>PULSEFORGE STUDIO<br>DEMO · SYNTHETIC ONLY</small>'
$('footer').innerHTML=n.map(navBtn).join('')
$('header').innerHTML=B('','toggle("slim")','PanelLeft','plain menu','Toggle sidebar')+go('home','','Activity','compact logo')+search(t('Search apps, drugs, guidelines…','Cari aplikasi, ubat, panduan…'),'universal(this.value)',query)+'<div class="grow"></div>'+modes()+go(7,'<span>'+t('Emergency','Kecemasan')+'</span>','Siren','danger')+B('','toggle("dark")',pref.dark?'Sun':'Moon','plain theme','Toggle theme')+go('settings',esc(pref.name.replace(/^Dr\.?( )?/i,'').split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase()||'MY'),'','avatar')
let title=apps[page-1]?.name||({fav:t('Favourites','Kegemaran'),recent:'Recently used',settings:t('Settings','Tetapan'),admin:'Reference administration',flow:steps[step]})[page]
main.innerHTML=modes('compact')+(page==='home'?home():page==='search'?results():'<div class="row">'+go('home',t('Home','Utama'),'ArrowLeft','plain')+'<small> / &nbsp; '+(consult?'Consultation':'Reference')+' · Demo</small></div><div class="bar"><h1>'+title+'</h1>'+(consult?B('New Patient','fresh()','UserRoundPlus'):'')+'</div>'+({fav:()=>grid(pref.fav)+'<h2 style="margin:25px 0 12px">Add applications</h2>'+grid(pref.order.filter(id=>!pref.fav.includes(id))),recent:()=>pref.recent.length?grid(pref.recent):note('Open an app to see it here.'),settings,admin,flow:workflow}[page]||(()=>moduleView(page)))())+'<p class="muted" style="margin-top:24px">MedAssist MY · PulseForge Studio · '+t('Synthetic demo only · Not for clinical use','Demo sintetik sahaja · Bukan untuk kegunaan klinikal')+'</p>'
if(page==='search')filter(query)}
function clearCase(){p={};consult=false;dialog.close();openPage('home')}
function endCase(){if(confirm('Clear the entire synthetic case?'))clearCase()}
function fresh(){if(Object.keys(p).length&&!confirm('Clear the previous case and start a new patient?'))return;p={};consult=true;flow(0)}
for(let e of ['pointerdown','keydown','input'])document.addEventListener(e,()=>{if(Date.now()-last>=900000&&consult)clearCase();last=Date.now()},true)
setInterval(()=>{if($('#time'))$('#time').textContent=timestamp();if(Object.keys(p).length&&Date.now()-last>=900000)clearCase()},10000)
addEventListener('pagehide',()=>{if(Object.keys(p).length)clearCase()})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();$('header input').focus()}})
draw()
if(location.protocol.startsWith('http')&&navigator.serviceWorker)navigator.serviceWorker.register('./service-worker.js').catch(()=>{})

