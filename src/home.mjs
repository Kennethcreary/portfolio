import {profile,projects} from '../dist/content.js';
import {icon,dashboard,pathFor} from './components.mjs';

// Keep the original site's blue line motif. Lines move behind the photo only.
const wave=`<svg class="wave" aria-hidden="true" viewBox="0 0 850 500" fill="none" preserveAspectRatio="none">
<defs><linearGradient id="ink"><stop stop-color="#3578E5" stop-opacity="0"/><stop offset=".27" stop-color="#397AF4" stop-opacity=".53"/><stop offset="1" stop-color="#497DEF" stop-opacity=".76"/></linearGradient></defs>
<g stroke="url(#ink)" stroke-width="1.15">${Array.from({length:34},(_,i)=>`<path d="M-5 ${290+i*4.2} C155 ${275-i*3.1} 236 ${495-i*10} 413 ${330-i*3.8} S655 ${75+i*11} 860 ${55+i*5.7}"/>`).join('')}</g></svg>`;

const metrics=[
 ['time','57%','Less time per order','I redesigned food assembly. Estimated order time fell from 7 minutes to 3.'],
 ['wallet','15%','Lower operating costs','Better purchasing and vendor relationships helped us cut costs by an estimated 15%.'],
 ['store','~$7K','Grand opening sales','I led launch planning. Sales beat the high end of our forecast by about $2,000.'],
 ['video','18%','Shorter research sessions','I helped our team cut session time by an estimated 18% while meeting client quality standards.'],
 ['calendar','60','Assignments verified','I checked all 20 workdays. Each of 3 moderators had 6 or 7 turns in each role.']
];
const work=[
 ['search','Discover','Who needs what?','At the nonprofit, I asked how staff shared program files and what leadership wanted to learn from surveys.','nonprofit','Stakeholder discovery'],
 ['chart','Analyze','Where does work slow down?','At our restaurant, I traced a seven-minute wait to the way we assembled food.','fulfillment','Assembly workflow'],
 ['define','Define','Which rules matter?','For the marketplace, I turned guest count, cuisine and service timing into a way to qualify vendors.','market','Vendor requirements'],
 ['build','Build','What fits the team?','I used Sheets, Forms and Apps Script to send moderators a weekly schedule by email.','schedule','Scheduling workbook'],
 ['check','Validate','How will I know it works?','I counted each person’s Guide, Pilot and Tech assignments across a full four-week schedule.','schedule','Balance check'],
 ['improve','Improve','What did we learn?','I expanded overtime beyond Saturdays and let people request multiple open dates in one submission.','schedule','Product decisions']
];
export function cover(p){
 switch(p.id){
  case 'schedule':return `<div class="panel rotation"><div class="plan">
   <div class="plan-title">${icon('calendar')} Four-week rotation</div>
   <div class="plan-count"><strong>6 or 7</strong> turns in each role</div>
   <div class="roles">${['Guide','Pilot','Tech'].map((x,i)=>`<span>${x}</span>`).join('')}</div>
   <div class="plan-caption">3 moderators · 20 workdays · 60 assignments</div>
  </div></div>`;
  case 'fulfillment':return `<div class="panel kitchen"><img loading="lazy" src="/jerk.webp" width="780" height="585" alt="Jerk chicken and rice prepared at Everything Iz Good"><div class="kitchen-note">${icon('time')} 7 min to 3 min</div></div>`;
  case 'nonprofit':return `<div class="panel analytics">${dashboard(true)}</div>`;
  case 'market':return `<div class="panel market"><div class="match"><div class="brief">${icon('people')}<strong>Office lunch</strong><span>80 guests · Tacos</span></div><div class="fork"></div><div class="vendors"><div>V-01 <span>Available</span></div><div>V-04 <span>Declined</span></div></div></div><div class="follow">R-01 · Sample follow-up<br><strong>Send quote on Monday</strong></div></div>`;
  case 'store':return `<div class="panel storefront"><img src="/square-menu.jpg" loading="lazy" width="1320" height="734" alt="Everything Iz Good’s Square storefront showing the pickup location and menu"><div>Menu · Location · Order · Pickup</div></div>`;
  case 'events':return `<div class="panel booking"><div class="event-list"><strong>${icon('calendar')} Spring market · Sample</strong>${[['Booking','Booked'],['Payment','Guests pay'],['Preparation','Confirm setup']].map(([name,value])=>`<div><span>${name}</span>${value}</div>`).join('')}</div></div>`;
 }
}
const projectActions = p=>{
 const path=pathFor(p);
 if(p.id==='schedule')return `<a class="btn" href="${path}#workbook">Explore the Workbook</a><a class="btn outline" href="${p.url}">Read the Case Study</a>`;
 const label={fulfillment:'Read the Case Study',nonprofit:'Explore the Dashboard',market:'Follow the Request',store:'Explore the Storefront',events:'Explore the Workflow'}[p.id];
 return `<a class="btn${p.featured?'':' outline'}" href="${path}" aria-label="${label} · ${p.short}">${label}</a>${p.id==='store'?`<a href="${p.url}" target="_blank" rel="noopener">View Live Website</a>`:''}`;
};
function card(p){
 return `<article><a class="project-cover" href="${pathFor(p)}" aria-label="Explore ${p.title}">${cover(p)}</a>
 <div class="body"><span class="status">${p.status}</span><h3><a href="${pathFor(p)}">${p.title}</a></h3><p>${p.summary}</p>
 <div class="actions">${projectActions(p)}</div></div></article>`;
}
function about(){
 return `<section id="about" class="wrap section about"><div class="story-photo"><div><img loading="lazy" src="/portrait.png" alt="Kenneth smiling in a blue polo" width="800" height="800"></div>
 <h2>About Me</h2><span>${icon('pin')} Detroit, Michigan</span></div>
 <div class="story"><p>I grew up in Mount Vernon, New York, watching basketball and keeping track of stats. I wanted to know what made a team click. I still catch myself doing that at work.</p>
 <p>I started Sneaker Hype Company reselling limited-release sneakers and streetwear. I loved the creativity, but the part that stuck with me was building relationships with people I’d just met.</p>
 <p>When the pandemic hit, I moved to Rochester to help my dad run Everything Iz Good, our family restaurant and food truck. I worked my way up to co-owner. A customer sees one order. I started seeing how a decision at the register could affect everyone in the kitchen.</p>
 <p>I wanted to understand the technology behind the work. After earning my CompTIA A+, I worked in IT support at AMI Strategies, then moved into autonomous vehicle research at Roush Industries. My curiosity about how AI gets developed brought me to research operations at TELUS Digital.</p>
 <p>I knew what it felt like to find out I’d be the Guide just as a session was starting. That’s why I built the scheduler. Seeing my teammates use it every week is what made business analysis and product development personal for me.</p></div></section>`;
}
export function home(){
 return `<section class="hero" id="home">${wave}<div class="wrap intro">
 <div class="identity"><div class="eyebrow">Business Analysis · Product Operations</div>
 <h1>I turn everyday<br>workarounds into<br><em>tools teams use.</em></h1>
 <p>At TELUS Digital, we used to pick roles right before each research session. I built a four-week rotation so my team could walk in ready.</p>
 <div class="actions"><a class="btn" href="#projects">Explore My Work</a><a class="btn outline" href="#contact">${icon('mail')}Get in Touch</a></div></div>
 <div class="portrait"><div><img src="/${profile.headshot}" alt="Kenneth Creary wearing amber glasses and a white shirt" width="1250" height="1667" fetchpriority="high"></div><span>${icon('pin')}Detroit, MI</span></div></div></section>
 <section class="impact wrap" id="impact"><h2 class="ruled">Selected Business Impact</h2><div class="metrics">${metrics.map(([pic,number,label,explanation])=>`<div><div class="stat">${icon(pic)}<strong>${number}</strong></div><h3>${label}</h3><p>${explanation}</p></div>`).join('')}</div></section>
 <section class="projects section" id="projects"><div class="wrap"><h2>Featured Projects</h2><div class="grid featured">${projects.filter(p=>p.featured).map(card).join('')}</div>
 <h2 class="ruled">More Projects</h2><div class="grid">${projects.filter(p=>!p.featured).map(card).join('')}</div></div></section>
 <section id="method" class="wrap section"><h2>How I Work</h2>
 <ol class="method">${work.map(([pic,title,question,body,id,label])=>`<li>${icon(pic)}<h3>${title}</h3><strong>${question}</strong><p>${body}</p><a href="${title==='Improve'?'/scheduling/#decisions':'/projects/'+id+'/'+(title==='Validate'?'#balance':'')}">${label}</a></li>`).join('')}</ol>
 <div class="technical"><h3>Technical Skills</h3><p><strong>Data & reporting</strong> · Excel, Access, Google Sheets, Looker Studio<br><strong>Automation & operations</strong> · Google Forms, Apps Script, Python scripts, Square Online, Microsoft Intune</p></div>
 </section>${about()}`;
}
