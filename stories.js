const reader=one('#reader'), spread=one('#spread'),viewer=one('#lightbox')
const colour=one('#colour')
colour.onclick=()=>{
  const on=reader.classList.toggle('in-colour')
  colour.setAttribute('aria-pressed',String(on))
  colour.title=on?'Switch to black and white':'Show original colour'
}
let routeKeys=[],restoreTarget,frameImages=[],photoIndex=0,zoom=false
function study(key,external=false,restoring=false){
  if(viewer.open)viewer.close()
  if(!reader.open){
    restoreTarget=document.activeElement
    routeKeys=external?projectKeys:projectsFor(activeArea)
    if(!routeKeys.includes(key))routeKeys=projectKeys
    if(!restoring) history.pushState({portfolioCase:true},'','#case/'+key)
    reader.showModal()
  }else if(!restoring)history.replaceState(history.state,'','#case/'+key)
  const returnName=restoreTarget?.closest('#about')?'About me':restoreTarget?.closest('#expertise')?'Expertise':'Selected work'
  one('#back-story span').textContent=history.state?.portfolioCase?returnName:'Selected work'
  const index=routeKeys.indexOf(key)
  const next=routeKeys[(index+1)%routeKeys.length],previous=routeKeys[(index-1+routeKeys.length)%routeKeys.length]
  spread.className='story-'+key
  spread.innerHTML=stories[key]()
  one('#next-title').textContent=caseStudies[next].name
  one('#next-title').onclick=one('#next-story').onclick=()=>study(next)
  one('#previous').onclick=()=>study(previous)
  frameImages=all('#spread .art')
  colour.hidden=!frameImages.length && key!=='elanco'
  frameImages.forEach((b,i)=>b.onclick=()=>openPlate(i))
  const choose=(selector, target)=>{
    const buttons=all('#spread '+selector)
    buttons.forEach((button,i)=>button.onclick=()=>{
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
      all('#spread '+target).forEach((s,j)=>s.hidden=i!==j)
    })
  }
  choose('[data-pick]', '.sheet')
  choose('[data-phase]', '.phase')
  if(key==='journey') {
    const stages=all('.path-steps button')
    function selectStep(i){
      stages.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
      one('.step-note').innerHTML=explainStep(i)
    }
    stages.forEach((b,n)=>b.onclick=()=>selectStep(n))
    selectStep(0)
  }
  one('#story-title').focus({preventScroll:true})
  reader.scrollTo({top:0,behavior:'instant'})
}
function closeReader(){
  if(history.state?.portfolioCase){history.back();return}
  history.replaceState(null,'','#projects')
  reader.close()
  archive.scrollIntoView({behavior:'instant'})
}
one('#back-story').onclick=closeReader
reader.oncancel=e=>{e.preventDefault();closeReader()}
reader.onclose=()=>{
  if (reader.open) return
  if(restoreTarget?.isConnected && restoreTarget!==document.body)restoreTarget.focus({preventScroll:true})
}
function applyZoom(val){
  zoom=val
  viewer.classList.toggle('zoom',val)
  one('#magnify').textContent=val?'Fit to screen':'Zoom in'
  one('.canvas').scrollTo(0,0)
}
function openPlate(i){
  photoIndex=(i+frameImages.length)%frameImages.length
  const tile=frameImages[photoIndex],photo=tile.querySelector('img')
  one('#large').src=photo.src
  one('#large').alt=photo.alt
  one('#photo-caption').textContent=tile.nextElementSibling.textContent
  one('#pic-index').textContent=(photoIndex+1)+' / '+frameImages.length
  one('#prev-pic').hidden=one('#next-pic').hidden=frameImages.length<2
  if(!viewer.open)viewer.showModal()
  applyZoom(false)
}
viewer.onclose=()=>{
  if(!reader.open)return
  const tile=frameImages[photoIndex]
  if(!tile?.isConnected)return
  const sheet=tile.closest('.sheet')
  if(sheet){
    const gallery=sheet.closest('.picker')
    const i=Array.from(gallery.querySelectorAll('.sheet')).indexOf(sheet)
    gallery.querySelectorAll('[data-pick]')[i].click()
  }
  tile.focus({preventScroll:true})
  tile.scrollIntoView({block:'nearest',behavior:'instant'})
}
one('#shut').onclick=()=>viewer.close()
one('#prev-pic').onclick=()=>openPlate(photoIndex-1)
one('#next-pic').onclick=()=>openPlate(photoIndex+1)
one('#magnify').onclick=one('#large').onclick=()=>applyZoom(!zoom)
viewer.onkeydown=e=>{
  if(zoom || frameImages.length<2)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();openPlate(photoIndex+(e.key==='ArrowLeft'?-1:1))
  }
}
