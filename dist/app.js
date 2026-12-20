const $=s=>document.querySelector(s), main=$("main"), list=projects.filter(p=>p.visible)
const nameText=profile.name||"Operations & Technology"
$(".brand span").textContent=nameText
$("footer span").textContent="© "+new Date().getFullYear()+" "+nameText
const contact=[profile.email&&['Email','mailto:'+profile.email],profile.linkedin&&['LinkedIn',profile.linkedin],profile.resume&&['Resume',profile.resume]].filter(Boolean).map(([label,url])=>'<a class="btn" '+(label==='Resume'?'download="Kenneth-Creary-Resume.pdf"':'')+' href="'+url+'">'+label+'</a>').join('')
$("nav").innerHTML=['Home','About','Projects',...(contact?['Contact']:[])].map(t=>'<a href="#'+t.toLowerCase()+'">'+t+'</a>').join('')+(profile.resume?'<a download="Kenneth-Creary-Resume.pdf" href="'+profile.resume+'">Resume</a>':'')
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("")
const wave='<svg aria-hidden="true" class="wave" viewBox="0 0 820 400" fill="none" preserveAspectRatio="none">'+repeat(48,i=>'<path stroke="hsl('+(224-i*.36)+' 78% '+(35+i*.45)+'%)" stroke-width="1.15" d="M0 '+(235+i*2)+' C175 '+(245-i*3)+' 220 '+(70+i*6.5)+' 398 '+(195+i*2.4)+' S650 '+(330-i*7.1)+' 840 '+(60+i*4)+'"/>')+'</svg>'
const views={
schedule:[
['Weekly Schedule','See who covers each role for the week. The absence column shows when a rotation needs attention.','Day|Guide|Pilot|Tech|Absence','Mon|Mod 1|Mod 2|Mod 3|—','Tue|Mod 3|Mod 1|Mod 2|—','Wed|Mod 2|Mod 3|Mod 1|—','Thu|Mod 1|Mod 2|Mod 3|—','Fri|Mod 3|Mod 1|Mod 2|—'],
['Balance History','Compare assignments by role across a four-week cycle. The example shows how the extra assignment shifts between people.','Moderator|Guide|Pilot|Tech','Mod 1|7|7|6','Mod 2|6|7|7','Mod 3|7|6|7'],
['Absences','Check who is away before assigning coverage for the next cycle.','Employee|Start date|End date','Mod 2|Week 2 · Tue|Week 2 · Wed','Mod 1|Week 3 · Fri|Week 3 · Fri'],
['OT Opportunities','Compare open Saturday shifts with available spots.','OT date|Available spots|Status','Sat · Week 1|0|Filled','Sat · Week 2|2|Open'],
['OT Requests','Review availability and approval status before assigning roles.','Employee|OT date|Available|Status','Mod 1|Sat · Week 1|Yes|Approved','Mod 2|Sat · Week 1|Yes|Approved','Mod 3|Sat · Week 1|Yes|Approved','Mod 1|Sat · Week 2|Yes|Pending'],
['OT Schedule','Check the final role assignments for a Saturday shift.','Saturday|Guide|Pilot|Tech','Week 1|Mod 2|Mod 3|Mod 1']],
market:[
['Customer Requests','Follow request R-01 from a customer’s initial brief through vendor outreach and follow-up.','Request ID|Event type|Guests|Cuisine','R-01|Office lunch|80|Tacos','R-02|Block party|150|BBQ','R-03|Graduation|60|Pizza'],
['Vendors','Compare cuisine, service capacity and booking notice against the event brief.','Vendor ID|Cuisine|Guests / hour|Notice','V-01|Tacos|90|7 days','V-02|BBQ|100|14 days','V-03|Pizza|75|7 days','V-04|Tacos|85|10 days'],
['Vendor Outreach','Use the request ID to compare responses from multiple vendors for the same event.','Request ID|Vendor ID|Method|Response','R-01|V-01|Email|Available','R-01|V-04|Phone|Declined','R-02|V-02|Email|Pending'],
['Operations View','Check the selected vendor and decide what to communicate next. This example illustrates the planned view.','Request ID|Vendor|Next action|Follow-up','R-01|V-01|Send quote|Mon','R-02|—|Check availability|Tue','R-03|—|Contact vendor|Wed']],
nonprofit:[
['Shared documents','I organized program documents in a central Google Drive workspace. For example, a program folder can hold materials, participant feedback and reports together.'],
['Google Forms','The post-program survey asks how satisfied participants were, how relevant the content felt and what actions they took.'],
['Google Sheets','Each response enters a shared sheet. The response tab preserves submissions and a separate tab organizes data for reporting.'],
['Looker Studio','The executive overview shows a participant count, satisfaction and relevance scores, and a breakdown of reported actions.']],
store:[
['Browse the menu','I organized the menu so customers could choose what to order.'],
['Pickup','Customers can review the location and pickup time through Square.'],
['Stay in the loop','An email signup offers customers a link to the secret menu.']]
}
function sheet(row,mini=false){
 const data=row.slice(2,mini?6:undefined)
 return '<div class="scroll" '+(mini?'':'tabindex="0" role="region" aria-label="'+row[0]+' sample"')+'><table aria-label="'+row[0]+'"><thead>'+data.map((r,i)=>{let t=i?'td':'th';return (i===1?'</thead><tbody>':'')+'<tr>'+r.split('|').map((v,j)=>'<'+t+'>'+(i&&j===r.split('|').length-1&&/Pending|Booked|Available|Complete|Approved|Open|Filled|Declined/.test(v)?'<span class="pill '+v+'">'+v+'</span>':v)+'</'+t+'>').join('')+'</tr>'}).join('')+'</tbody></table></div>'
}
function cover(p){
 if(p.id==='nonprofit')return '<div class="panel nonprofit"><div class="tree"><strong>Program documents</strong><div>Program materials</div><div>Participant feedback</div><div>Reports &amp; dashboards</div></div></div>'
 if(p.id==='market')return '<div class="panel market"><div class="map"><span>Office lunch<br><em>Sample · 80 guests</em></span><i></i><div><span>V-01 · Available</span><span>V-04 · Declined</span></div></div></div>'
 if(p.id==='store')return '<div class="panel store"><img src="truck.webp" alt="Everything Iz Good food truck"></div>'
 const v=views[p.id], first=v[0]
 return '<div class="panel '+p.id+'">'+(first.length>2?'<div class="paper"><div class="strip">'+first[0]+'<span>Sample data</span></div>'+sheet(first,true)+'</div>':'<div class="journey"><strong>'+(p.id==='store'?'Everything Iz Good':'From form to report')+'</strong>'+v.map(([label])=>'<div>'+label+'</div>').join('')+'</div>')+'</div>'
}
function explorer(p){
 const v=views[p.id], demo=v[0].length>2
 return '<section class="demo"><h2>'+(demo?'Explore the workbook':'Explore the customer journey'.replace('the customer journey',p.id==='store'?'the customer journey':'document storage and reporting'))+'</h2>'+(demo?'<p class="note">Interactive reconstruction using selected workbook fields and fictional sample data.</p>':'')+'<div class="switches" role="group" aria-label="Project views">'+v.map(([label],i)=>'<button type="button" aria-pressed="'+(!i)+'">'+label+'</button>').join('')+'</div><div id="sample" aria-live="polite"></div></section>'
}
function showView(p,i){
 const row=views[p.id][i]
 $('#sample').innerHTML='<h3>'+row[0]+'</h3><p>'+row[1]+'</p>'+(row.length>2?sheet(row):'')
 if(p.id==='nonprofit') $('#sample').innerHTML+='<p class="hubnote">Illustrative reconstruction · Fictional sample data</p>'+hubViews[i]
 document.querySelectorAll('.switches button').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.onclick=()=>showView(p,j)})
}

const link=p=>'<a class="btn" href="'+(p.url||'#project/'+p.id)+'" '+(p.url?'target="_blank" rel="noopener"':'')+'>'+p.cta+'</a>'
const tags=(p,n=99)=>'<div class="tags">'+p.tags.split('|').slice(0,n).map(t=>'<span>'+t+'</span>').join('')+'</div>'
function grid(){
$(".grid").innerHTML=list.map(p=>`<article><a href="#project/${p.id}" aria-label="Explore ${p.title}">${cover(p)}</a><div class="body"><b>${p.featured?'Used on site':p.status||p.org||p.label}</b><h3><a href="#project/${p.id}">${p.title}</a></h3><p>${p.summary}</p>${tags(p,3)}<div class="actions"><a class="btn" href="#project/${p.id}">Explore Project</a>${p.url?'<a target="_blank" rel="noopener" href="'+p.url+'">'+p.cta+'</a>':''}</div></div></article>`).join('')
}
function home(){
main.innerHTML=`<section class="hero" id="about">${wave}<div class="wrap">
<div class="intro">
<div class="portrait"><img src="${profile.headshot}" alt="Kenneth Creary" width="310" height="310"></div>
<div class="identity"><b>Business Analysis · Product Development · Workflow Automation</b>
<h1>Hi, I’m <em>Kenneth Creary.</em></h1></div>
<p>I turn everyday business problems into tools and processes teams can use. From running my family’s restaurant to working in AI research, I’ve learned to start by asking where the work gets stuck.<span class="place">Detroit, Michigan</span></p>
<div class="actions"><a class="btn" href="#projects">Explore My Work</a><a class="btn outline" href="#contact">Get in Touch</a></div>
</div>
<details class="bio"><summary>More about me</summary><div class="story"><p>I grew up in Mount Vernon watching basketball, tracking stats and paying attention to what made a team click. Years later, I still find myself asking that same question at work.</p>
<p>Entrepreneurship gave me room to be creative and build something that could last. I started Sneaker Hype Company, reselling limited-release sneakers and streetwear. The business took me across the country and taught me how to build relationships with people I’d just met.</p>
<p>When the pandemic hit, I moved to Rochester to help my dad run our family’s restaurant and food truck, Everything Iz Good. That’s where I got hooked on operations. A customer sees one order. I saw how a decision at the register could affect everyone in the kitchen.</p>
<p>I wanted to understand the technology behind those decisions. I earned my CompTIA A+ certification, worked in IT support and moved into autonomous vehicle research at Roush. I was using AI every day and wanted to see how it was developed. That curiosity brought me to TELUS Digital as an AI Production Analyst.</p>
<p>On site, I knew the scramble of finding out just before a session that I’d be the Guide. I wanted us to walk in ready. With help from ChatGPT, I built a scheduling tool and refined it with my teammates. Seeing them use it every week is what made product development feel personal to me.</p></div></details></div></section>
<div class="wrap">
<section class="method"><h2>How I Work</h2>
<p>Here’s how my team’s last-minute role decisions became a scheduling tool.</p>
<ol>${[
['Discover','I noticed we were choosing roles just before sessions began.','M10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm5-2 6 6'],
['Analyze','I traced how familiar assignments limited practice in other roles.','M4 20V12m8 8V4m8 16V8'],
['Build','I turned our staffing rules into a four-week rotation.','M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M9 10v11m6-11v11'],
['Validate','I checked role counts and tested what happened when someone was away.','M21 12a9 9 0 1 1-9-9M8 11l4 4 9-10'],
['Improve','I used team feedback to refine coverage and add overtime requests.','M20 10A8 8 0 0 0 5 7L3 10m0-6v6h6m-5 4a8 8 0 0 0 15 3l2-3m0 6v-6h-6']
].map(([title,body,path])=>'<li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg><h3>'+title+'</h3><p>'+body+'</p></li>').join('')}</ol></section>
<section id="projects"><h2>Selected Projects</h2><p>Explore a team schedule, a shared document system and two food truck projects.</p>
<div class="grid" aria-live="polite"></div></section>
<section class="lower results"><h2>Professional Impact</h2>
<div class="metrics"><div><strong>57%</strong><h3>Less time per order</h3><p>At ETIG, I reorganized food assembly into a line. Estimated completion time fell from seven minutes to three per order.</p></div>
<div><strong>18%</strong><h3>Shorter research sessions</h3><p>I contributed to team changes at TELUS Digital that cut estimated session time while maintaining recording standards.</p></div>
<div><strong>60</strong><h3>Assignments across 20 workdays</h3><p>In one four-week schedule, each moderator had six or seven assignments in each of three roles.</p><a href="#project/schedule">Explore the rotation</a></div></div></section>
<section class="lower"><h2>Core Capabilities</h2><div class="skills">${Object.entries(skills).map(([k,v])=>'<div><h3>'+k+'</h3>'+v.split('|').slice(0,4).join('<br>')+'</div>').join('')}</div></section>

${contact?'<section id="contact" class="lower"><h2>Let’s Connect</h2><div class="actions">'+contact+'</div></section>':''}</div>`
grid()
}
function gallery(items){return items.filter(x=>x[1]).map(([caption,src])=>'<button class="shot"><img src="'+src+'" alt="'+caption+'">'+caption+' · Enlarge</button>').join('')}
function detail(p){
const i=list.indexOf(p), related=list.filter(q=>q!==p&&q.groups.some(g=>p.groups.includes(g))).sort((a,b)=>Number(b.org===p.org)-Number(a.org===p.org))
const route=(q,t='')=>'<a href="#project/'+q.id+'">'+t+q.title+'</a>'
main.innerHTML=`<div class="wrap detail"><a href="#projects">Back to Projects</a><h1>${p.title}</h1>${p.status||p.org||''}<p>${p.summary}</p>${p.url?link(p):''}${p.id==='store'?brandStory():''}${explorer(p)}
${p.flow?'<div class="flow">'+p.flow.join('<span>→</span>')+'</div>':''}
${p.sections.filter(x=>x[1]).map(([h,t])=>'<h2>'+h+'</h2><p>'+t+'</p>').join('')}
${gallery(p.gallery)}
${(p.dashboards||[]).filter(d=>d.title).map(d=>'<h2>'+d.title+'</h2>'+gallery([[d.title,d.image]])+['Business context','Purpose','KPIs','Questions','Data sources','Tools','Decisions'].map((k,j)=>'<h3>'+k+'</h3><p>'+Object.values(d)[j+1]+'</p>').join('')+(d.url?'<a href="'+d.url+'">View Live Dashboard</a>':'')).join('')}
<h2>Tools & Skills</h2>${tags(p,4)}<h2>Related Projects</h2>${related.map(q=>route(q)).join('<br>')}<div class="pager">${route(list[(i+list.length-1)%list.length],'Previous Project<br>')}${route(list[(i+1)%list.length],'Next Project<br>')}</div></div>`
showView(p,0)
bindGallery()
}
function brandStory(){
 return '<section class="brandStory"><h2>How the identity changed</h2><p>The earlier mark on our green truck paired a fork and spoon. The updated badge puts the utensils at the center and keeps the red, yellow and green that customers knew.</p><div class="logos">'+gallery([['Earlier truck logo','early.webp'],['Updated brand mark','round.webp']])+'</div><div class="campaign">'+gallery([['Truck wrap','truck.webp'],['Grand opening flyer · June 2023','opening.png']])+'</div><h2>Banner and social media</h2><p>The 6 × 8 ft banner pairs the new logo with QR codes for the website, Instagram and Facebook. The Facebook header layouts show how the logo and message fit on desktop and mobile.</p><div class="campaign collateral">'+gallery([['Banner design · 6 × 8 ft','banner.webp'],['Facebook header · Desktop and mobile','facebook.webp']])+'</div><h2>From the truck to the menu</h2><p>I organized the online menu around pickup orders. Here are three dishes from our food photography.</p><div class="food">'+gallery([['Jerk chicken','jerk.webp'],['Beef patties','patty.webp'],['Dumplings','dumpling.webp']])+'</div></section>'
}
const hubViews=[
 '<div class="files"><details open><summary>Program materials</summary><p>Workshop guide · Fall cohort</p><p>Session agenda · Week 1</p></details><details><summary>Participant feedback</summary><p>Post-program survey · Google Forms</p><p>Response log · Google Sheets</p></details><details><summary>Reports</summary><p>Executive overview · Looker Studio</p></details></div>',
 '<div class="survey"><b>Post-program survey</b><p>How satisfied were you with the workshop?</p><span>1　 2　 3　 4　 <strong>5</strong></span><p>What did you do after the workshop?</p><strong>Built a business plan</strong></div>',
 sheet(['Response log','','Response|Satisfaction|Relevance|Action','Demo A|5 / 5|5 / 5|Built a business plan','Demo B|5 / 5|5 / 5|Improved operations']),
 '<div class="kpis"><div><b>2</b>Responses</div><div><b>5 / 5</b>Satisfaction</div><div><b>5 / 5</b>Relevance</div></div><p>See the original demo dashboard below.</p>'
]
function bindGallery(){
 document.querySelectorAll('.shot').forEach(b=>b.onclick=()=>{
 const d=$('dialog'), box=$('dialog div'), img=b.querySelector('img').cloneNode()
 box.innerHTML='<button type="button" aria-pressed="false">Zoom in</button><div class="canvas" tabindex="0" role="region" aria-label="Project image"></div><p></p>'
 box.querySelector('p').textContent=img.alt
 const zoom=box.querySelector('button'),frame=box.querySelector('.canvas')
 frame.append(img)
 zoom.onclick=()=>{
  const on=frame.classList.toggle('zoomed')
  zoom.textContent=on?'Fit to screen':'Zoom in'
  zoom.setAttribute('aria-pressed',String(on))
  frame.scrollLeft=0
  frame.scrollTop=0
 }
 d.showModal()
})
}
function render(){
const hash=location.hash.slice(1)||'home',p=list.find(q=>'project/'+q.id===hash),wasDetail=!!$('.detail')
if(p)detail(p);else if(!$('.grid'))home()
document.title=(p?p.title+' | ':'')+nameText
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(p?'projects':hash)))
const target=document.getElementById(hash)
if(hash==='about' && target) target.querySelector('details').open=true
if(target)target.scrollIntoView({behavior:wasDetail?'instant':'smooth'});else scrollTo({top:0,behavior:'instant'})
}
window.onhashchange=render;render()

