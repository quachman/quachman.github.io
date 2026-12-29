const one = (q) => document.querySelector(q)
const all = (q) => Array.from(document.querySelectorAll(q))
const menu = one('#menu')
const menuButton = one('.menu-btn')
function setMenu(open) {
  menu.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', String(open))
  menuButton.setAttribute('aria-label',open?'Close menu':'Open menu')
  if (open) menu.querySelector('a').focus()
}
menuButton.onclick = () => setMenu(!menu.classList.contains('open'))
document.addEventListener('click', e => {
  if (!menuButton.contains(e.target) && menu.classList.contains('open')) setMenu(false)
})
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    menuButton.focus()
  }
})
document.addEventListener('focusin', e => {
  if (menu.classList.contains('open') && !e.target.closest('header')) setMenu(false)
})
const navLinks = all('nav a')
function highlight(){
  let active = navLinks.filter(a => one(a.hash).getBoundingClientRect().top <= innerHeight*.35).at(-1) || navLinks[0]
  navLinks.forEach(a => a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()
const layouts = all('.toggle button')
layouts.forEach(button => button.onclick = () => {
  one('.projects').dataset.layout = button.dataset.layout
  layouts.forEach(b => b.setAttribute('aria-pressed', String(b===button)))
})
const archive=one('#projects')
const list=one('.projects')
let activeArea='projects'
function renderWork(area) {
  activeArea=area
  const selected=projectsFor(area)
  list.dataset.area=area
  function card(k){
    const c=caseStudies[k]
    return `<button class="project" data-case="${k}" aria-haspopup="dialog">
      <span class="cover ${c.image}" aria-hidden="true">${illustration(c.image)}</span>
      <span class="project-info">
       <span class="subject">${c.brand} · ${c.period}</span>
       <span class="brand">${c.name}</span>
       ${c.outcome?`<span class="outcome">${c.outcome}</span>`:''}
      </span>
      <span class="field">${disciplines[area==='projects'?c.area:area]}</span>
      <span class="plus"><svg aria-hidden="true"><use href="#plus"/></svg></span>
    </button>`
  }
  const group=(cls,items)=>items.length?`<div class="work-group ${cls}">${items.map(card).join('')}</div>`:''
  const strategy=selected.filter(k=>caseStudies[k].area!=='design')
  const design=selected.filter(k=>caseStudies[k].area==='design')
  list.innerHTML=group('features',strategy.slice(0,2))+group('support',strategy.slice(2))+
    (area==='projects'?'<h3 class="design-title">Design archive</h3>':'')+group('archive-grid',design)
  all('.filters a').forEach(a=>a.dataset.area===area?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))
  one('#count').textContent=selected.length+(selected.length===1?' project':' projects')
}
list.onclick=e=>{
  const card=e.target.closest('.project')
  if(card) study(card.dataset.case)
}
function go(area,focus=true) {
  renderWork(area)
  const index=Object.keys(disciplines).indexOf(area)
  if(index>=0&&index<3) preview(index)
  if(focus) archive.focus({preventScroll:true})
  archive.scrollIntoView({block:'start',behavior:focus?'auto':'instant'})
}
all('a[data-area]').forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
  e.preventDefault()
  if(location.hash!==a.hash) history.pushState(null,'',a.hash)
  go(a.dataset.area)
  if(a.closest('.filters')) a.focus({preventScroll:true})
})
function restore(){
  let area=location.hash.slice(1)
  if(area==='case/capability'){
    area='case/journey'
    history.replaceState(history.state,'','#'+area)
  }
  if(area==='case/photo'){
    history.replaceState(null,'','#projects')
    area='projects'
  }
  if(area.startsWith('case/') && Object.hasOwn(caseStudies,area.slice(5))) {
    study(area.slice(5),false,true)
    return
  }
  if(reader.open){viewer.close();reader.close();return}
  if(area.startsWith('expertise/')){
    const index=topics.findIndex(tab=>tab.id==='t-'+area.slice(10))
    if(index>=0)showTopic(index)
    one('#expertise').scrollIntoView({behavior:'instant'})
    return
  }
  if(Object.hasOwn(disciplines,area)) go(area,false)
  else if(!area||area==='work'||area==='home') renderWork('projects')
}
renderWork('projects')
window.addEventListener('popstate',restore)
window.addEventListener('load',restore,{once:true})
const jobs = [
 ['Elanco Vietnam','Digital Marketing Specialist','Jan 2025 – Present','Digital strategy, media investment and agency direction across livestock and pet health.'],
 ['Bayer Crop Science Vietnam','Digital Marketing & Graphic Design Executive','Jan 2019 – Dec 2024','Farmer engagement, creative direction and media planning across 15+ brands.'],
 ['UBM Asia / Informa','Senior Web & Graphic Designer','Apr 2013 – Apr 2018','Design for international B2B exhibitions across print, digital and physical spaces.'],
 ['DOXA Media','Web & Graphic Designer / Assistant Project Manager','Aug 2012 – Mar 2013','Website design, project coordination and client communication.'],
 ['DRCOM Asia','Junior Web / UI Designer','Apr 2011 – Jul 2012','Interface design for medical marketing applications on iOS.']
]
const dialog = one('dialog')
const content = one('#content')
let priorFocus
function showPanel(html) {
  if(!dialog.open) priorFocus=document.activeElement
  content.innerHTML=html
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
  one('.close').focus({preventScroll:true})
}
function resume(){
  showPanel('<div class="location">Résumé · Ho Chi Minh City</div><h2 id="panel-title">Man Quach</h2><p>Digital Strategy &amp; Transformation<br>quachnguyenman@gmail.com</p>'+
    jobs.map(([company,role,period,scope])=>'<section><h3>'+company+'</h3><small>'+period+'</small><strong>'+role+'</strong><p>'+scope+'</p></section>').join('')+
    '<div class="actions"><a class="pill primary" href="assets/Man-Quach-CV.pdf" download>Download CV</a><a href="mailto:quachnguyenman@gmail.com" class="pill">Email me</a></div>')

}
one('#resume').onclick=one('#experience').onclick=resume
one('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>(priorFocus?.getClientRects().length?priorFocus:menuButton).focus({preventScroll:true})
let timer
one('#copy-email').onclick=async()=>{
  const address=one('.address')
  const feedback=one('#feedback')
  try{await navigator.clipboard.writeText(address.textContent);feedback.textContent='Email copied'}
  catch{
    const range=document.createRange()
    range.selectNodeContents(address)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    feedback.textContent='Email selected. Use Copy to save it.'
  }
  clearTimeout(timer)
  timer=setTimeout(()=>feedback.textContent='',3000)
}

const selectors=all('.areas a'), pieces=all('.sculpture img'), controls=all('.switches button')
const stage=one('.sculpture'), descriptions=all('.personal p')
function preview(i){
  selectors.forEach((a,j)=>{
    a.classList.toggle('active',j===i)
    pieces[j].classList.toggle('active',j===i)
    descriptions[j].classList.toggle('current',j===i)
    descriptions[j].setAttribute('aria-hidden',String(j!==i))
    controls[j].setAttribute('aria-pressed',String(j===i))
  })
  const cat=selectors[i].dataset.area
  stage.href='#'+cat
  stage.dataset.area=cat
  stage.setAttribute('aria-label','Explore '+disciplines[cat]+' projects')
}
selectors.forEach((a,i)=>{
  a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview(i)})
  a.onfocus=()=>preview(i)
  controls[i].addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')preview(i)})
  controls[i].onfocus=()=>preview(i)
  controls[i].onclick=()=>preview(i)
  controls[i].onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      const n=(i+(e.key==='ArrowRight'?1:2))%3
      preview(n)
      controls[n].focus()
    }
  }
})
let startX
stage.ontouchstart=e=>{startX=e.touches[0].clientX}
stage.ontouchend=e=>{
  const delta=e.changedTouches[0].clientX-startX
  if(Math.abs(delta)>50){
    if(e.cancelable)e.preventDefault()
    preview((pieces.findIndex(p=>p.classList.contains('active'))+(delta<0?1:2))%3)
  }
}


const topics=all('.topics [role=tab]')
function showTopic(i) {
  if(location.hash.startsWith('#expertise/')){
    history.replaceState(history.state,'','#expertise/'+topics[i].id.slice(2))
  }
  topics.forEach((button,j)=>{
    const current=i===j
    button.setAttribute('aria-selected',String(current))
    button.tabIndex=current?0:-1
    document.getElementById(button.getAttribute('aria-controls')).hidden=!current
  })
}
topics.forEach((button,index)=>{
  button.onclick=()=>showTopic(index)
  button.onkeydown=event=>{
    const keys={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:topics.length-1}
    if(!Object.hasOwn(keys,event.key))return
    event.preventDefault()
    const target=(keys[event.key]+topics.length)%topics.length
    showTopic(target)
    topics[target].focus()
  }
})
all('[data-example]').forEach(button=>button.onclick=()=>{
 study(button.dataset.example,true)
 if(button.dataset.anchor)document.getElementById(button.dataset.anchor)?.scrollIntoView({block:'start',behavior:'instant'})
})
