// The HTML file supplies timeline() and draw(el) for the chosen design.
const page = document.querySelector('.eda')
const dark = document.querySelector('#dark')
const params = new URLSearchParams(location.search)
dark.checked = params.get('theme') === 'dark'
let week = dates.findIndex(d => d.d === params.get('date'))
if (week === -1) week = 1

function syncLinks() {
  const query = new URLSearchParams({date: active().d})
  if (dark.checked) query.set('theme', 'dark')
  document.querySelectorAll('nav a').forEach(link => link.search = query.toString())
}
dark.addEventListener('change', syncLinks)

const counts=lessons.map((b,i)=>skills[i].length)

const house='<svg viewBox="0 0 20 18" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 8.5 10 1.5l8.5 7"/><path d="M3.5 8.3V16h4v-3.6a2.5 2.5 0 0 1 5 0V16h4V8.3"/></g></svg>'
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const jump=(id,caption)=>'<button class="link" data-key="'+id+'">'+esc(caption)+'</button>'
const lessonName=i=>lessons[i].block+' · '+lessons[i].title

const active=()=>dates[week]
const upcoming=()=>homework[active().part].filter(h=>h.day>=active().day)
const idsFor=p=>lessons.map((l,i)=>l.block.startsWith(p+'.')?i:-1).filter(i=>i>=0)
const links=ids=>ids.map(i=>jump(i,lessons[i].block)).join(' · ')
const revisits=()=>'<span class="revision">'+links(idsFor(active().part-1))+'</span>'
const arrowButton=(dir,name)=>'<button data-week="'+dir+'" aria-label="'+name+'" '+(!dates[week+dir]?'disabled':'')+'><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(dir===1?'M7 4l6 6-6 6':'M13 4l-6 6 6 6')+'"/></svg></button>'
function seat(){
 const d=active()
 return '<div class="readout"><span class="today">Today · '+d.d+'</span><button class="topic" data-key="'+d.now+'">'+esc(lessonName(d.now))+'</button><span class="simulation">'+arrowButton(-1,'Previous sample week')+'Sample week'+arrowButton(1,'Next sample week')+'</span></div>'
}
function strip(){
 let out='<div class="bar"><div class="strip"><button class="house" aria-label="Course home" data-key="-1">'+house+'</button><div class="rail">'
 for(let p=1;p<=6;p++){
  out+='<div class="part" role="group" aria-label="Part '+p+'"><span class="number">'+p+'</span>'
  lessons.forEach((b,i)=>{
   if(!b.block.startsWith(p+'.'))return
   out+='<button class="block '+(i===active().now?'now':'')+'" data-key="'+i+'" style="--count:'+counts[i]+'" aria-label="Block '+esc(lessonName(i))+', '+counts[i]+' skills'+(i===active().now?', current block':'')+'"><span class="group">'+'<span class="square"></span>'.repeat(counts[i])+'</span></button>'
  })
  out+='</div>'
 }
 return out+'</div></div>'+seat()+'</div>'
}
const hours='<div class="hours-title"><h2>Office hours</h2><span>Drop in without an appointment.</span></div><div class="hours">'+[
 ['Wednesday',['10 AM–noon','Kayla','4923 Posvar'],['2:30–3:30 PM','Taylor','4702 Posvar']],
 ['Thursday',['2:30–3:30 PM','Taylor','4702 Posvar']],
 ['Friday',['1:30–3:30 PM','Jillian & Arifah','4911 Posvar'],['1:30–3:30 PM','Olga','4923 Posvar']]
].map(([day,...slots])=>'<div><div class="cap">'+day+'</div>'+slots.map(([time,name,room])=>'<div class="slot"><span>'+time+'</span><b>'+name+'</b><small>'+room+'</small></div>').join('')+'</div>').join('')+'</div>'

const chart=(alt)=>'<div class="drawing" role="img" aria-label="'+esc(alt)+'"></div>'
function practiceRows(){
 return upcoming().map(h=>'<div class="row"><time>'+h.date+'</time><div class="assign">Homework '+links(h.ids)+' · 5 PM</div></div>').join('')
}
function home(){
 return '<div class="schedule '+(upcoming().length>1?'extra':'')+'">'+timeline()+'</div>'+
 '<div class="info"><p><strong>Practice unlocks the checkpoint.</strong> Revise a skill to try it again at the next checkpoint. This flexibility is built in. No need to email for an extension.</p>'+
 '<p><strong>Materials</strong> · Open a block for notes and assignments. Submit work in Gradescope and check Canvas for announcements.</p></div>'+hours
}

// Shared SVG drawing helpers
const t=(x,y,name,size,cls='',align='middle')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'" font-size="'+size+'" text-anchor="'+align+'">'+name+'</text>'
const path=(s,cls='')=>'<path class="route" d="'+s+'" '+cls+'/>'
const dot=(x,y,fill='var(--paper)',r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="currentColor" stroke-width="2" fill="'+fill+'"/>'
const sq=(x,y,r=6)=>'<rect x="'+(x-r)+'" y="'+(y-r)+'" width="'+2*r+'" height="'+2*r+'" rx="2.4" fill="currentColor"/>'
const arrow=(x,y,a=0)=>'<path class="route" d="M-5 -3.5 L0 0 -5 3.5" transform="translate('+x+' '+y+') rotate('+a+')"/>'

function art(index){
 const b=lessons[index]
 const kind=b.block==='2.2'?'box':b.block==='1.1'||b.block==='1.2'?'bar':b.block==='1.3'||b.block==='4.4'?'line':'dots'
 let marks=''
 const teal='#30a0b4',orange='#e2803a'
 if(kind==='box'){
  ;[[40,57,87,117,140],[46,70,95,107,124],[42,60,74,91,114]].forEach(([lo,a,med,z,hi],k)=>{
   const x=84+k*98,c=[teal,orange,'#a99cf2'][k]
   marks+='<g stroke="'+c+'" stroke-width="2"><path d="M'+x+' '+lo+'V'+a+' M'+x+' '+z+'V'+hi+' M'+(x-9)+' '+lo+'h18 M'+(x-9)+' '+hi+'h18"/><rect x="'+(x-22)+'" y="'+a+'" width="44" height="'+(z-a)+'" fill="'+c+'" fill-opacity=".3"/><path d="M'+(x-22)+' '+med+'h44" stroke-width="3"/></g>'
  })
 }else if(kind==='bar'){
  ;[41,65,92,121,86,70,54,30].forEach((h,k)=>marks+='<rect x="'+(48+k*34)+'" y="'+(160-h)+'" width="'+(index===0?22:33)+'" height="'+h+'" fill="'+teal+'"/>')
 }else if(kind==='line'){
  marks='<path d="M41 130l28-32 25 14 22-27 17 6 27-31 31 30 18-20 26 7 29-32 20 16 27-17" fill="none" stroke="'+teal+'" stroke-width="3"/>'
 }else{
  for(let k=0;k<42;k++){
   const x=44+(k*29)%270,y=137-(x-44)*.31+Math.cos(k*12.08)*19+Math.sin(k*7)*10
   marks+='<circle cx="'+x+'" cy="'+y+'" r="3.7" fill="'+(k%3?teal:orange)+'" opacity=".9"/>'
  }
  marks+='<path d="M40 138L320 51" stroke="#eee" stroke-width="1.5"/>'
 }
 return '<svg viewBox="0 0 352 198" aria-hidden="true"><text x="16" y="23" font-size="14" font-family="EdaRoman,serif" fill="#f2f2f2">'+esc(b.episode.name)+'</text><path d="M34 33V160H326" stroke="#929292" fill="none"/>'+marks+'<text x="16" y="186" font-family="EdaSans,sans-serif" font-size="11" fill="#ccc">ECON 0150  ·  '+b.block+'</text><circle class="play" cx="176" cy="99" r="23" fill="#111" fill-opacity=".72"/><path d="M170 90l15 9-15 9Z" fill="#fff"/></svg>'
}
const video=id=>'https://www.youtube.com/watch?v='+id
function files(items=[],movie){
 const list=movie?[{file:video(movie),label:'Video ↗'},...items]:items
 return '<div class="files">'+list.map(a=>'<a href="'+esc(new URL(a.file,'https://econ-0150.tayweid.io/').href)+'" rel="noopener noreferrer" target="_blank">'+esc(a.label)+'</a>').join('')+'</div>'
}
function lesson(i){
 const b=lessons[i],ep=b.episode
 const media=ep.video?'<a class="image" href="'+video(ep.video)+'" rel="noopener noreferrer" target="_blank" aria-label="Watch '+esc(ep.name)+'">'+art(i)+'</a>':''
 const steps=b.steps.map(s=>{
  const where={homework:'Home',exercise:'In class',livestream:'Optional'}[s.kind]
  const note=s.due?'Due '+s.due:s.sub
  return '<div class="step"><h3>'+esc(s.name)+'</h3><span class="cap">'+where+'</span>'+(note?'<p>'+esc(note)+'</p>':'')+files(s.links,s.video)+'</div>'
 }).join('')
 return '<h2>Block '+b.block+' | '+esc(b.title)+'</h2><p class="intro">'+esc(b.description)+'</p>'+
 '<div class="lesson"><div class="episode">'+media+'<div class="episode-copy"><h3>'+esc(ep.name)+'</h3><p>'+esc(ep.description)+'</p>'+files(ep.links)+'</div></div><div class="practice"><div class="cap">Practice</div>'+steps+'</div></div>'+
 '<div class="skills">'+skills[i].map(name=>'<span><i class="square"></i>'+esc(name)+'</span>').join('')+'</div>'+
 '<div class="turn">'+(i?jump(i-1,'← Block '+lessons[i-1].block):'<span></span>')+(i+1<lessons.length?jump(i+1,'Block '+lessons[i+1].block+' →'):'')+'</div>'
}


function render(key){
 page.querySelectorAll('.strip button').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.key)===key)))
 const body=page.querySelector('.body')
 body.innerHTML=key<0?home():lesson(key)
 const diagram=page.querySelector('.drawing')
 if(diagram)draw(diagram)
}
function build(){
 syncLinks()
 page.innerHTML='<h1>ECON 0150 | Economic Data Analysis</h1>'+strip()+'<div class="body" aria-live="polite"></div>'
 const rail=page.querySelector('.rail')
 const topic=page.querySelector('.topic')
 const today=page.querySelector('.today')
 function identify(e){
  const btn=e?.target.closest('.block')
  const id=btn?Number(btn.dataset.key):active().now
  today.textContent=id===active().now?'Today · '+active().d:'Block'
  today.style.color=id===active().now?'':'var(--sub)'
  topic.textContent=lessonName(id)
  topic.dataset.key=id
 }
 rail.addEventListener('pointerover',identify)
 rail.addEventListener('pointerleave',()=>identify())
 rail.addEventListener('focusin',identify)
 rail.addEventListener('focusout',()=>identify())
 render(-1)
}
page.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.dataset.week){
  const shift=Number(btn.dataset.week)
  if(!dates[week+shift])return
  week+=shift
  build()
  const nxt=page.querySelector('[data-week="'+shift+'"]:enabled')||page.querySelector('[data-week]:enabled')
  nxt.focus({preventScroll:true})
 }else if(btn.hasAttribute('data-key')){
  const key=Number(btn.dataset.key)
  render(key)
  if(!btn.isConnected)page.querySelector('.strip button[aria-pressed=true]').focus({preventScroll:true})
  page.querySelector('.rail').dispatchEvent(new Event('pointerleave'))
 }

})

function redraw() {
  const diagram = page.querySelector('.drawing')
  if (diagram) draw(diagram)
}
new ResizeObserver(redraw).observe(page)
document.fonts.ready.then(redraw)
