const routeNotes=[
 ['Facebook or Zalo','Acknowledge the question and identify who should answer it.','Track the number of inquiries that reach the right team.'],
 ['A named consultant','Connect the person to a consultant who can address the request.','Track how many inquiries lead to a consultation.'],
 ['Permission to stay in touch','Ask for consent before collecting details for the customer record.','Track records with permission for follow-up.'],
 ['A clear next contact','Agree on who should respond next and what information the customer needs.','Track completed follow-ups.']
]
function explainStep(i){const [name,task,measure]=routeNotes[i];return '<h3>'+name+'</h3><p>'+task+'</p><p>'+measure+'</p>'}
const caseStudies = {
 bayer:['digital-marketing','farmer','Bayer Crop Science','2019–2024','Farmer engagement across 15+ brands','60M+ target audience reach · 55% organic follower growth'],
 elanco:['digital-marketing','horse','Elanco Animal Health','2025–2027','A three-year digital roadmap','7.14M video views · 55% of the annual target in H1 2026'],
 broadcast:['digital-marketing','sound','Bayer Crop Science','2021–2022','Live crop advice for farmers','127 livestreams and 6.88M reach in 2022'],
 sing:['digital-marketing','record','Bayer Crop Science','2022','Nông Gia Hát Cùng Bayer','2.3M Facebook reach · SMARTIES Silver 2023'],
 journey:['consulting','orbits','Elanco Animal Health','Strategy proposal','Partner and customer journeys','30-day partner plan for Facebook and Zalo follow-up'],
 informa:['design','pavilion','UBM Asia / Informa','2013–2018','Exhibition design'],
 webinar:['design','poultry','Elanco Animal Health','2026','AviPro® Thymovac webinar'],
 identity:['design','brandkit','Visual identity','Print & signage','Brand identity'],
 sites:['design','devices','Web design','Selected layouts','Website design'],
 collection:['design','salad','Print & posters','Selected studies','365 Designs']
}
for(const [key,[area,image,brand,period,name,outcome]] of Object.entries(caseStudies)) {
 caseStudies[key]={area,image,brand,period,name,outcome}
}
const disciplines={'digital-marketing':'Digital Marketing',design:'Design',consulting:'Consulting',projects:'All'}
const projectKeys=Object.keys(caseStudies)
function projectsFor(area){
 if(area==='projects')return projectKeys
 if(area==='consulting')return ['elanco','journey']
 if(area==='digital-marketing')return projectKeys.filter(k=>caseStudies[k].area!=='design')
 return projectKeys.filter(k=>caseStudies[k].area===area)
}
function illustration(type){
  if(!['sound','steps','orbits'].includes(type)) return ''
  let item=''
  if(type==='sound'){
    for(let x=0;x<=312;x+=4){
      const d=Math.abs(x-156), h=(5+69*Math.exp(-d*d/2100)+28*Math.exp(-((d-86)**2)/310))*(.36+Math.abs(Math.sin(x*.94)*.67))
      item+='<rect x="'+x+'" y="'+(100-h)+'" width="2" height="'+(2*h)+'" rx="1" />'
    }
  } else if(type==='steps'){
    for(let j=0;j<23;j++)item+='<path transform="translate('+(j*15-45)+' '+(170-j*6)+')" fill="rgb('+(65+j*8)+' '+(65+j*8)+' '+(65+j*8)+')" d="M0 0l34 -25 15 5 -34 25Z"/><path transform="translate('+(j*15-45)+' '+(170-j*6)+')" d="M0 0l15 5v200H0Z" fill="#141415" stroke="#616163" stroke-width=".65"/>'
  } else {
    for(let i=0;i<22;i++)item+='<ellipse cx="156" cy="100" rx="96" ry="38" transform="rotate('+(i*5-65)+' 156 100)" fill="none" stroke="#e2e2e2" stroke-width=".9"/>'
  }
  return '<svg class="artwork" viewBox="0 0 312 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+item+'</svg>'
}
const plate=(file,caption)=>{
  const url=file.includes('/')?file:'archive/'+file+'.webp'
  return '<figure class="plate"><button class="art" aria-haspopup="dialog" aria-label="Enlarge '+caption+'"><img src="'+url+'" alt="'+caption+'" loading="lazy"></button><figcaption>'+caption+'</figcaption></figure>'
}
const panel=(type,body)=>'<section class="'+type+'"><div class="wrap">'+body+'</div></section>'
const intro=(key,name,text)=>'<div class="editor"><p class="credit">'+caseStudies[key].brand+' · '+caseStudies[key].period+'</p><h2 id="story-title" tabindex="-1">'+name+'</h2><p>'+text+'</p></div>'
const copy=(title,lead)=>'<div class="duo"><h3>'+title+'</h3><p>'+lead+'</p></div>'
const pair=(...figures)=>'<div class="pair">'+figures.join('')+'</div>'
const metrics=(...data)=>'<dl class="metrics">'+data.map(([v,k])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
const mast=(k,t)=>'<p class="credit">'+caseStudies[k].brand+' · '+caseStudies[k].period+'</p><h2 id="story-title" tabindex="-1">'+t+'</h2>'
const fileURL=f=>f.includes('/')?f:'archive/'+f+'.webp'
function showcase(mode,items){
 return '<div class="picker '+mode+'"><div class="sheets">'+items.map(([f,label,caption],i)=>'<div class="sheet" '+(i?'hidden':'')+'>'+plate(f,caption)+'</div>').join('')+'</div><div class="pick-nav" role="group" aria-label="Choose artwork">'+items.map(([f,label],i)=>'<button aria-pressed="'+(!i)+'" data-pick="'+i+'"><img alt="" src="'+fileURL(f)+'"><span>'+label+'</span></button>').join('')+'</div></div>'
}
const phases=[
 ['2025','Foundation','Where were viewers dropping off?','Livestock content recorded 2.84M in reach and 4.28M video views. Average retention was about 4.5%. I used that baseline to decide what the team should test next.','8.7M+','Target audience reach across Elanco Vietnam in 2025'],
 ['2026','Optimisation','Testing the first five seconds','I asked the agency to move the main message into the opening seconds, compare 30- and 60-second edits and retarget viewers by watch time. We added retention and clicks to our reviews.','55%','Of the annual video view target reached in H1'],
 ['2027','Follow-up','From inquiry to consultation','I proposed connecting Facebook, Zalo and the website. With consent, a partner could see the original question, arrange a consultation and record the next step.','Proposed for 2027','']
]
const roadmap=()=>panel('roadmap',`
 <div class="plan-intro">
  <div>
   <p class="credit">Elanco Animal Health &nbsp;·&nbsp; 2025–2027</p>
   <h2 id="story-title" tabindex="-1">Digital roadmap</h2>
   <p>I replaced one-off content requests with a three-year plan for Livestock and Pet Health. Each team could see which audiences to prioritise, where to invest and how to measure progress.</p>
  </div>
  <div class="horse-photo"><img src="editorial.webp" alt="" width="887" height="1774"></div>
 </div>
 <div class="timeline">
  <div class="phase-nav" role="group" aria-label="Choose a year">
   ${phases.map(([year,focus],i)=>`<button data-phase="${i}" aria-pressed="${!i}" aria-controls="phase-${year}">${year}<span>${focus}</span></button>`).join('')}
  </div>
  <div aria-live="polite" aria-atomic="true">
   ${phases.map(([year,,title,body,value,label],i)=>`
    <div class="phase" id="phase-${year}" ${i?'hidden':''}>
     <h3>${title}</h3><p>${body}</p>
     <p class="plan-result">${!label?value:`<strong>${value}</strong> ${label}`}</p>
    </div>`).join('')}
  </div>
 </div>`)+panel('report silver-report',
 '<p class="credit">Elanco Vietnam · Livestock Facebook · H1 2026</p><h3>Halfway through the year, 55% of the annual video target.</h3>'+
 metrics(['7.14M','Video views'],['6.88M','Reported reach'],['10.6K','Engagements'],['2,033','Link clicks'])+
 '<p class="footnote">The team used watch time and link clicks to decide which videos to shorten and which audiences to reach again.</p>')+
 panel('viewing',`
 <div><h3>Which video held attention?</h3>
 <p>The 51-second Catosal video held attention at more than twice the rate of the longer Optimize video. The two videos reached different audiences, so I used the gap to guide the next edit test.</p></div>
 <figure class="comparison">
  <figcaption>Video retention</figcaption>
  ${[['Optimize · 3:21 · 1.1M',7.3],['Catosal · 0:51 · 974K',15.7]].map(([views,rate])=>`<div><span>${views} views</span><strong>${rate}%</strong><i style="--share:${rate/15.7*100}%" aria-hidden="true"></i></div>`).join('')}
 </figure>`)+panel('branches',`
 <h3>One plan, two audiences</h3>
 <div class="sectors"><div><h4>Livestock</h4><p>I aligned expert videos, webinars and landing pages with seasonal product priorities. The plan gave farmers a way to ask technical questions and the team a way to follow up.</p></div>
 <div><h4>Pet Health</h4><p>I planned testimonials with clinics and pet shops, joint campaigns with retail partners and tests of affiliate traffic to online stores.</p></div></div>`)
const skills=[
 ['Assess','Where are partners getting stuck?','I start with their latest posts and customer replies. That tells us where they need help with audience selection, publishing or follow-up.'],
 ['Enable','What needs a demonstration?','I use examples from the team’s own channels to explain who should see a post, which format to use and what to measure.'],
 ['Create','What goes into the calendar?','The partner drafts a brief with an audience, a topic, a format and a publishing date. We use those briefs to fill the first month.'],
 ['Govern','Who signs off?','The team names a reviewer for each piece and agrees which questions need a specialist before anyone replies.'],
 ['Activate','Who takes the next step?','Each item gets a channel owner, a deadline and a person responsible for answering customers.'],
 ['Measure','What changed after training?','The review checks which activities the team adopted and whether customer questions received follow-up.']
]
const stories={
 bayer:()=>panel('harvest',mast('bayer','A channel for<br><span>every season.</span>')+'<p>I helped Bayer’s field teams and agencies build an editorial calendar around farmers’ questions. Across 15+ brands, each crop season shaped the next expert session, field story or practical video.</p>')+
 panel('report silver-report','<p class="credit">Bayer Crop Science Vietnam · 2019–2024</p><h3>60M+ target audience reach</h3>'+
 metrics(['4M+','Engagements'],['300+','Livestreams'],['1,000+','Social content assets'],['400+','Video productions'])+'<p class="footnote">Organic followers grew 55% over the period. I reviewed performance with the agency each month to decide which formats to repeat and where paid distribution could help.</p>')+
 panel('organic','<div><p class="credit">Bayer · Facebook · 2021</p><h3>Organic reach grew nearly fivefold.</h3><p>We used recurring crop advice, farmer stories and expert Q&amp;As to bring growers back between launches. Facebook reach came in at 526% of target, with 596,000 engagements.</p></div><figure class="comparison"><figcaption>Organic reach</figcaption><div><span>2020</span><strong>~975K</strong><i style="--share:20%"></i></div><div><span>2021</span><strong>4.87M</strong><i style="--share:100%"></i></div></figure>')+
 panel('platforms',plate('bayer','Bayer Crop Science Vietnam · Facebook channel')+'<div><p class="credit">Bayer · 2024 through October</p><h3>Beyond Facebook</h3><p>Facebook remained the largest channel. I tracked the full audience separately so the team could see what other channels contributed.</p>'+metrics(['20.4M','Facebook reach'],['67.1K','Facebook followers'],['20.8M','Reach across platforms'],['83.8K','Followers across platforms'])+'</div>'),
 elanco:roadmap,
 informa:()=>panel('shows',intro('informa','Exhibition design<br><span>across print and web.</span>','I designed the invitations, websites and printed guides for Vietwater, Vietstock and Vietbeauty. Exhibitors needed a reason to book a stand. Visitors needed a reason to come.')+plate('webs','Exhibition websites'))+
 panel('white exhibit','<h3>From inbox to exhibition floor</h3>'+showcase('samples',[
 ['mailers','Email','Vietstock and Vietbeauty · Email invitations'],['banner','Banner','Vietwater Expo & Forum · Web banner'],['stock','Vietstock','Vietstock · Print layout'],['water','Vietwater','Vietwater · Exhibition brochure']])),
 identity:()=>panel('stationery',mast('identity','<span>Visual</span> identity')+plate('identity','Folders, business cards and accessories')+'<p>I used a diagonal band of colour to carry the identity from a folder down to the barrel of a pen.</p>')+
 panel('paper signage','<div>'+plate('fish','Dejifish Québec · Signage')+'<h3>From the street to the screen</h3><p>The fish fills the hanging sign. On the site, I moved the mark into the navigation to give the photography more space.</p></div>'+plate('fishsite','Dejifish Québec · Website')),
 sing:()=>panel('karaoke',mast('sing','<span lang="vi">Nông gia hát<br><span>cùng Bayer</span></span>')+'<div class="medal"><span>Silver</span><span>MMA SMARTIES<br>Vietnam 2023</span></div>')+
 panel('silver performance',plate('campaign','Nông gia hát cùng Bayer · Campaign recap')+'<div><h3>The farmers took the stage.</h3><p>Usually, farmers asked the questions and our experts did the talking. For this contest, I gave farmers the microphone. I pitched the idea, briefed the agency and directed the work from the first music video through the live finale.</p></div>')+
 panel('report campaign-data','<p class="credit">Campaign performance · 2022</p><h3>From the first play to the live finale</h3><div class="sectors"><div><h4>Facebook</h4>'+metrics(['2,300,417','Reach'],['35,504','Engagements'])+'</div><div><h4>YouTube</h4>'+metrics(['306K','TrueView views'],['61.44%','View rate'])+'</div></div><p class="footnote">Viewers watched for an average of 68.8 seconds on YouTube. Short edits of the music video invited farmers to take part in the contest.</p>'),
 broadcast:()=>panel('onair','<div>'+mast('broadcast','Crop advice, <span>live.</span>')+'<p>When COVID-19 disrupted field visits, I coordinated technical experts, field teams and agency partners to run up to four live sessions a week. Farmers’ questions set the agenda for the next broadcast.</p></div>'+illustration('sound').replace('xMidYMid slice','none')+plate('stream','Bayer Vietnam · Livestream programme'))+
 panel('report silver-report',copy('Reach doubled in a year.','The team ran 38 more sessions in 2022 than in 2021. Engagements grew 3.7 times. We kept the programme running after in-person events resumed.')+'<div class="records"><table><thead><tr><th>Annual results</th><th>2021</th><th>2022</th></tr></thead><tbody><tr><th>Livestreams</th><td>89</td><td>127</td></tr><tr><th>Reach</th><td>3,316,979</td><td>6,883,087</td></tr><tr><th>Engagements</th><td>329,770</td><td>1,219,676</td></tr></tbody></table></div>')+
 panel('dark liveposts',plate('live2','Bayer Vietnam · Advice for pepper growers')+plate('series','Bayer Vietnam · Recurring content formats')),
 collection:()=>panel('printbook paper','<div class="spine">'+mast('collection','<span>365</span> Designs')+'<p>On 1 November 2018, I set myself a challenge to design beyond the day’s brief. These are five pieces from that archive.</p></div>'+showcase('posters',[
 ['salad','Street poster','Green · Street poster study'],['coffee','Barista','Food & Hotel Hanoi · Barista workshop flyer, 2018'],['gelato','Gelato','Food & Hotel Hanoi · Folded workshop flyer, 2018'],['event','CBRE','CBRE Vietnam · Client Appreciation Night · Design test'],['tour','SASCO','SASCO · Phu Quoc bus tour · Design test']])) ,
 webinar:()=>panel('screening',mast('webinar','AviPro® <span>Thymovac</span>')+showcase('film',[
 ['assets/holding.webp','Waiting screen','January 2027 · Webinar waiting screen'],['slide0','Opening','Opening slide'],['slide1','Content','Speaker content layout'],['slide2','Closing','Closing slide']])+'<p>I carried the two chicks and pearl backdrop from the invitation into a widescreen webinar. The team can change the title, time and approval code in the deck without rebuilding the artwork.</p>'),
 sites:()=>panel('devicespread',mast('sites','Designing for <span>the web.</span>')+plate('devices','Desktop and laptop mockups')+'<p>I researched how people would browse each site, planned the pages and worked with developers to carry the layout into the browser.</p>')+
 panel('white browsers',copy('Two ways to browse','One homepage gives each destination a photograph. The other gives readers a column of articles and a sidebar to find the next one.')+pair(plate('webone','Photography-led homepage'),plate('webtwo','Editorial layout'))),
 journey:()=>panel('map',illustration('orbits')+mast('journey','From inquiry<br><span>to follow-up.</span>')+'<p>I designed a handoff process for Elanco Vietnam. When someone asks a question on Facebook or Zalo, the plan identifies who responds, what needs consent and how the partner follows up.</p><div class="pathway"><div class="path-steps" role="group" aria-label="Proposed journey">'+['Inquiry','Consultation','Consent & CRM','Follow-up'].map((n,i)=>'<button data-step="'+i+'" aria-pressed="'+(!i)+'">'+n+'</button>').join('')+'</div><div class="step-note" aria-live="polite">'+explainStep(0)+'</div></div><p class="proposal">Proposed workflow and measures. Implementation results are pending.</p>')+
 panel('manual','<div class="manualCover"><p class="credit">Partner capability plan</p><h3 id="partner-plan">The first 30 days</h3><p>I designed a six-step plan for local partners. The brand team sets publishing standards, employees and experts contribute content, and partners own the next customer conversation.</p>'+illustration('steps')+'</div><div class="contents">'+skills.map(([name,q,a],i)=>'<details name="handbook" '+(!i?'open':'')+'><summary>'+name+'</summary><h3>'+q+'</h3><p>'+a+'</p></details>').join('')+'</div>')
}
