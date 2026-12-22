import {mkdirSync,writeFileSync} from 'node:fs';
import {profile,projects} from './dist/content.js';
import {home} from './src/home.mjs';
import {header,contact,footer,icon,pathFor,explorer,brandStory,gallery,dashboard} from './src/components.mjs';
import {behind} from './src/artifacts.mjs';
const origin='https://kennethc-portfolio.vercel.app';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const link=(p,title='')=>`<a href="${pathFor(p)}">${title?`<small>${title}</small>`:''}${p.short}</a>`;
const copy={
 schedule:['Workforce scheduling','I wrote the requirements, designed the rotation and tested coverage rules with the team. We used the schedule on site. The workbook below recreates selected fields with fictional names.'],
 fulfillment:['Everything Iz Good · Co-owner & operations manager','The wait felt like one problem at the counter. In the kitchen, I could narrow it down to how we put an order together.'],
 market:['Vendor coordination · Prototype','What do you tell a customer when two trucks fit the brief but only one is available? Here’s how I’d handle an office lunch for 80.'],
 nonprofit:['Business analysis · Presented prototype','I started with conversations about how staff shared files. Leadership needed a way to review program feedback, and there was no budget for a new database.'],
 store:['Everything Iz Good · Square Online','I designed and configured our family food truck’s online ordering experience. I wanted a customer to know what was on the menu and where to meet us.'],
 events:['Everything Iz Good · In Development','I’m building a way to see what’s booked, who pays and what the food truck team still needs to do before arriving.']
};
function flow(names,label){
 return `<ol aria-label="${label}" class="flow">${names.map(n=>`<li>${n}</li>`).join('')}</ol>`;
}
function process(){
 return `<section id="process"><h2>Where I changed the workflow</h2><p>These high-level maps show the same start and finish. The change was in the middle.</p>
 <figure class="diagram"><div><strong>Before</strong>${flow(['Order received','Delay during food assembly','Order complete'],'Before the change')}</div>
 <div><strong>After</strong>${flow(['Order received','Assembly-line fulfillment','Order complete'],'After the change')}</div><figcaption>Reconstructed process map · Everything Iz Good</figcaption></figure>
 <h2>Estimated time per order</h2><figure class="timing"><div><span>Before</span><div><b></b></div><strong>7 min</strong></div><div><span>After</span><div><b></b></div><strong>3 min</strong></div>
 <figcaption>About 4 minutes less per order. Dividing the 4-minute difference by the original 7 minutes gives an estimated <strong>57% reduction</strong>.</figcaption></figure></section>`;
}
function special(p){
 switch(p.id){
 case 'schedule':return `<aside class="result" id="balance"><h2>6 or 7 turns in every role</h2><p>I checked 60 scheduled assignments across 20 workdays. Each of us had six or seven turns as Guide, six or seven as Pilot and six or seven as Tech. These are planned assignments, before temporary coverage.</p></aside>`+explorer(p)+`<a class="in-text" href="/scheduling/#system">Try the absence and overtime scenarios</a>`;
 case 'nonprofit':return `<section><h2>Program dashboard</h2>${dashboard()}<button class="expand-chart" data-chart>Enlarge dashboard</button></section>`+explorer(p);
 case 'market':return `<section><h2>Matching a request to a truck</h2>${flow(['Customer brief','Qualify trucks','Contact vendors','Compare replies','Follow up'],'Vendor matching workflow')}<p>For the fictional R-01 lunch, both taco vendors list capacity for 80 guests in an hour. V-01 lists 90 guests per hour and V-04 lists 85. The service window still matters. A half-hour lunch would change the recommendation.</p></section>`+explorer(p)+`<section class="letter"><span class="status">Illustrative client email · Fictional R-01</span><h2>Your 80-person office lunch</h2><p>Hi there,</p><p>I heard back from both taco trucks. One is available and the other declined. I’ll send the available vendor’s quote on Monday.</p><p>How long is your lunch break? The truck estimates it can serve 90 people an hour. I’d like to confirm there’s enough time for all 80 guests before we move forward.</p><p>Thanks,<br>Kenneth</p></section>`;
 case 'store':return `<div class="shop-shot">${gallery([['Square storefront with menu and pickup details','square-menu.jpg']])}</div>`+explorer(p);
 case 'events':return `<section><h2>From inquiry to setup</h2>${flow(['Log inquiry','Review needs','Confirm booking','Identify payer','Prepare for service'],'Proposed booking workflow')}<p>Proposed workflow · In the sample below, the spring market is booked but setup still needs confirmation. The team can check the payer in Events and the open tasks in Checklist.</p></section>`+explorer(p);
 }
}
function detail(p){
 const i=projects.indexOf(p), k=p.id==='fulfillment';
 const related=projects.filter(q=>q!==p&&q.groups.some(g=>p.groups.includes(g))).sort((a,b)=>Number(b.org&&b.org===p.org)-Number(a.org&&a.org===p.org)).slice(0,3);
 const [label,lead]=copy[p.id];
 const body=p.sections.map(([h,t])=>`<section><h2>${h}</h2><p>${t}</p></section>`);
 return `<div class="detail ${p.id}"><div class="project-top"><div class="reading">
 <a class="back" href="/#projects">${icon('grid')}Back to Projects</a><div class="eyebrow">${label}</div>
 <h1>${p.title}</h1><p>${lead}</p>
 ${p.url?`<div class="actions"><a class="btn" href="${p.url}" ${p.id==='store'?'target="_blank" rel="noopener"':''}>${p.id==='schedule'?'Read the Case Study':'View Live Website'}</a>${p.id==='schedule'?'<a class="btn outline" href="#workbook">Explore the Workbook</a>':''}</div>`:''}
 </div></div>
 <div class="reading article">
 ${k?body.slice(0,3).join('')+process()+body.slice(3).join(''):special(p)+body.join('')}
 ${p.id==='store'?brandStory():''}
 ${behind(p)}
 <h2>Tools & Skills</h2><div class="tags">${p.tags.split('|').map(t=>`<span>${t}</span>`).join('')}</div>
 <h2>Related Projects</h2><div class="related">${related.map(q=>link(q)).join('')}</div>
 <div class="pager">${link(projects.at(i-1),'Previous Project')}${link(projects[(i+1)%projects.length],'Next Project')}</div></div></div>`;
}
function writePage(p){
 const route=p?pathFor(p):'/';
 const title=p?(p.id==='schedule'?'Internal Scheduling Workbook':p.title)+' | Kenneth Creary':'Kenneth Creary | Business Analysis & Product Operations';
 const description=p?p.summary:'Kenneth Creary’s business analysis and product operations portfolio. Explore a balanced scheduling tool, restaurant workflow redesign and interactive project examples.';
 const url=origin+route;
 const schema=p?{'@type':'Article',headline:p.title,author:{'@type':'Person',name:profile.name,url:origin}}:{'@type':'ProfilePage',mainEntity:{'@type':'Person',name:profile.name,url:origin,image:origin+'/'+profile.headshot,sameAs:[profile.linkedin]}};
 const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}"><meta name="theme-color" content="#123161">
<meta property="og:type" content="${p?'article':'website'}"><meta property="og:site_name" content="Kenneth Creary">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/share.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Kenneth Creary · Business Analysis and Product Operations">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/dm-700.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...schema})}</script></head>
<body id="top">${header(p)}<main id="main" tabindex="-1">${p?detail(p):home()}${contact}</main>${footer}</body></html>`;
 mkdirSync('dist'+route,{recursive:true});
 writeFileSync('dist'+route+'index.html',html);
}
writePage();
projects.forEach(writePage);
const routes=['/',...projects.map(pathFor),'/scheduling/'];
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(r=>'  <url><loc>'+origin+r+'</loc></url>').join('\n')+'\n</urlset>\n');
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
