import { sampleResponses, views, projects, profile } from '../dist/content.js';

const paths = {
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 mail:'M3 5h18v14H3z M3 6l9 7 9-7',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 menu:'M3 5h18M3 12h18M3 19h18', close:'M5 5l14 14M5 19 19 5',
 time:'M9 2h6M12 2v3M18 7l2-2M12 9v4l3 2M20.5 13.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0Z',
 wallet:'M20 8V6a2 2 0 0 0-2-2H5a2 2 0 1 0 0 4h15a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6M21 12h-4a2 2 0 1 0 0 4h4',
 store:'M4 11v10h16V11M3 8l2-5h14l2 5v1a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM9 8l1-5M15 8l-1-5M10 21v-6h4v6',
 video:'M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM16 10l6-4v12l-6-4',
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8.5 15.5 11 18l4.5-5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 chart:'M4 20v-8M12 20V4m8 16V8',
 define:'M8 4H5v17h14V4h-3M9 2h6v5H9zM9 12h6m-6 4h4',
 build:'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 check:'M21 12a9 9 0 1 1-9-9M8 11l4 4 9-10',
 improve:'M20 10A8 8 0 0 0 5 7L3 10m0-6v6h6m-5 4a8 8 0 0 0 15 3l2-3m0 6v-6h-6',
 file:'M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6m-6 4h6',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 people:'M2 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 5 5v2',
};
export const icon = name=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
export const pathFor=p=>'/projects/'+p.id+'/';
export const cv=`<a class="resume btn outline" href="/${profile.resume}" download="${profile.resume}">${icon('download')}Resume</a>`;
export const contact=`<section id="contact" class="contact"><div class="wrap"><div><h2>Get in Touch</h2><p>Have a project in mind or a role you’d like to talk about?</p></div><div class="actions">
 <a class="btn" href="mailto:${profile.email}">${icon('mail')}${profile.email}</a>
 <a class="btn outline" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>${cv}</div></div></section>`;
export function header(p){
 return `<a class="skip" href="#main">Skip to content</a><header><div class="wrap bar"><a class="brand" href="/#home"><img src="/favicon.svg" width="35" height="36" alt="">${profile.name}</a>
 <button class="menu" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation">${icon('menu')}${icon('close')}</button>
 <nav id="navigation" aria-label="Main">${[['home','Home'],['projects','Projects'],['method','How I Work'],['about','About'],['contact','Contact']].map(([id,label])=>`<a href="/#${id}"${(p?'projects':'home')===id?' aria-current="location"':''}>${label}</a>`).join('')}${cv}</nav></div></header>`;
}
export const footer = `<footer><div class="wrap bar"><span>© 2026 Kenneth Creary</span><a href="#top">Back to Top</a></div></footer>
<dialog aria-labelledby="image-label"><div class="dialogbar"><button data-zoom aria-pressed="false">Zoom in</button><form method="dialog"><button>Close</button></form></div><div class="canvas" tabindex="0" role="region" aria-label="Enlarged image"></div><p id="image-label"></p></dialog>`;

export function sheet(row) {
 const [title,,header,...rows]=row;
 const cells = line=>line.split('|');
 return `<div class="scroll" tabindex="0" role="region" aria-label="${title} sample"><table aria-label="${title}"><thead><tr>${cells(header).map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>${rows.map(line=>`<tr>${cells(line).map((v,j)=>!j?`<th scope="row">${v}</th>`:`<td>${/^(Pending|Booked|Available|Complete|Approved|Open|Filled|Declined)$/.test(v)?`<span class="pill ${v}">${v}</span>`:v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
const mean=field=>+(sampleResponses.reduce((sum,r)=>sum+r[field],0)/sampleResponses.length).toFixed(1);
const actions = [...new Set(sampleResponses.flatMap(r=>r.actions))];
const kpis=[['Survey responses',sampleResponses.length],['Average Satisfaction',mean('satisfaction')+' / 5'],['Average Relevance',mean('relevance')+' / 5']];
export function dashboard(brief=false){
 return `<div class="dashboard"><div class="dash-head">Program feedback <small>Demo data</small></div>
 <div class="kpis">${kpis.map(([name,value])=>`<div>${name}<strong>${value}</strong></div>`).join('')}</div>
 <div class="responses"><strong>Actions reported</strong>${actions.map((a,i)=>{
 const n=sampleResponses.filter(r=>r.actions.includes(a)).length;
 const percent=Math.round(n/sampleResponses.length*100);
 return `<div class="answer"><span>${a}</span><i><b style="width:${percent}%"></b></i><span>${brief?'':n+' of '+sampleResponses.length+' · '}${percent}%</span></div>`;
 }).join('')}</div>
 ${brief?'':`<p>${new Date(sampleResponses[0].date+'T00:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',dateStyle:'long'})} · Two sample submissions. Both rating scales run from 1 (lowest) to 5 (highest).</p><p>Each bar shows the share of responses that selected that action. People can select multiple actions, so the percentages can add up to more than 100%. Survey submissions alone can’t tell us how many people attended.</p>`}</div>`;
}
const hubViews=[
 `<div class="files"><details open><summary>Program materials</summary><p>Workshop guide · Fall cohort</p><p>Session agenda · Week 1</p></details><details><summary>Participant feedback</summary><p>Post-program survey · Google Forms</p><p>Response log · Google Sheets</p></details><details><summary>Reports</summary><p>Executive overview · Looker Studio</p></details></div>`,
 `<div class="survey"><strong>Post-program survey · Demo A</strong><p>How satisfied were you with the workshop? <b>5 / 5</b></p><p>How relevant was it to you? <b>5 / 5</b></p><p>Ratings range from 1 (lowest) to 5 (highest).</p><p>What did you do after the workshop? Select all that apply.</p><b>Built a business plan</b></div>`,
 sheet(['Response log','','Response|Date|Satisfaction|Relevance|Action',...sampleResponses.map(r=>[r.response,r.date,r.satisfaction+' / 5',r.relevance+' / 5',r.actions.join(', ')].join('|'))]),
 dashboard()
];
export const gallery=items=>items.map(([caption,src])=>`<button class="shot" type="button" aria-label="Enlarge ${caption}"><img loading="lazy" src="/${src}" alt="${caption}"><span>${caption} · Enlarge</span></button>`).join('');
export function explorer(p){
 const items=views[p.id],isSheet=items[0].length>2;
 let heading=isSheet?'Explore the Workbook':p.id==='store'?'The pickup journey':'From shared files to a report';
 return `<section id="workbook" class="demo"><h2>${heading}</h2>
 <p>${p.id==='store'?'Select a step to see how customers use the Square storefront.':p.id==='nonprofit'?'Explore a reconstructed example using two fictional survey responses.':'Interactive reconstruction with fictional sample data. Choose a sheet to explore it.'}</p>
 <div class="switches" role="group" aria-label="Project views">${items.map(([label],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="view-${i}">${label}</button>`).join('')}</div>
 <div id="sample" aria-live="polite">${items.map((r,i)=>`<div class="view" id="view-${i}" ${i?'hidden':''}><h3>${r[0]}</h3><p>${r[1]}</p>${isSheet?sheet(r):p.id==='nonprofit'?hubViews[i]:''}</div>`).join('')}</div>
 </section>`;
}
export function brandStory(){
 return `<section class="brandStory"><h2>How the identity changed</h2><p>The earlier mark on our green truck paired a fork and spoon. The updated badge puts the utensils at the center and keeps the red, yellow and green that customers knew.</p><div class="logos">${gallery([['Earlier truck logo','early.webp'],['Updated brand mark','round.webp']])}</div><div class="campaign">${gallery([['Truck wrap','truck.webp'],['Grand opening flyer · June 2023','opening.png']])}</div><h2>Banner and social media</h2><p>The 6 × 8 ft banner pairs the new logo with QR codes for the website, Instagram and Facebook. The Facebook header layouts show how the logo and message fit on desktop and mobile.</p><div class="campaign collateral">${gallery([['Banner design · 6 × 8 ft','banner.webp'],['Facebook header · Desktop and mobile','facebook.webp']])}</div><h2>From the truck to the menu</h2><p>I organized the online menu around pickup orders. Here are three dishes from our food photography.</p><div class="food">${gallery([['Jerk chicken','jerk.webp'],['Beef patties','patty.webp'],['Dumplings','dumpling.webp']])}</div></section>`;
}
