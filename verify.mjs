import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {projects,views,profile,sampleResponses} from './dist/content.js';

const read=f=>readFileSync(f,'utf8');
const origin='https://kennethc-portfolio.vercel.app';
const output=JSON.parse(read('vercel.json')).outputDirectory;
assert.equal(output,'dist');
const getFile=path=>join(output,path,path.endsWith('/')?'index.html':'');
const urls=['/',...projects.map(p=>'/projects/'+p.id+'/'),'/scheduling/'];
const pages=new Map(urls.map(url=>[url,read(getFile(url))]));
const links=new Set(),titles=new Set();
let anchors=0,assets=0;
for(const [route,html] of pages){
 const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
 assert.equal(new Set(ids).size,ids.length,'duplicate id in '+route);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,route);
 assert(!/Screenshot placeholder|to be added|Avg Satisfactory|Relevant Score|\bTimestamp\b|\bundefined\b|<img\b(?![^>]*\balt=)/i.test(html),route);
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
 assert(title?.includes('Kenneth Creary'));titles.add(title);
 for(const meta of ['description','og:image','og:description','og:title','og:url','twitter:card'])assert(html.includes('"'+meta+'"'),route+' missing '+meta);
 const image=html.match(/property="og:image" content="([^"]+)"/)[1];
 const png=readFileSync(getFile(new URL(image).pathname));
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1200,630]);
 for(const m of html.matchAll(/ (href|src)="([^"]*)"/g)){
  const raw=m[2];const u=new URL(raw,origin+route);
  if(u.origin!==origin){links.add(raw);continue}
  const file=getFile(u.pathname);
  assert(existsSync(file)&&statSync(file).isFile(),route+' missing '+file);
  if(u.hash)assert(pages.get(u.pathname)?.includes('id="'+u.hash.slice(1)+'"'),route+' bad fragment '+raw);
  if(m[1]==='href')anchors++;else assets++;
 }
 if(route.startsWith('/projects/'))assert(html.includes('Behind the Project')&&html.includes('Back to Projects'));
 assert(read('dist/sitemap.xml').includes(origin+route+'</loc>'));
}
assert.equal(titles.size,8);
assert.deepEqual([...links].sort(),['mailto:'+profile.email,profile.linkedin,projects.find(p=>p.id==='store').url].sort());
assert.equal(read(getFile('/')).match(/<article>/g)?.length,6);
assert.equal(projects.filter(p=>p.featured).length,2);
assert.equal(sampleResponses.length,2);
for(const r of sampleResponses)assert([r.satisfaction,r.relevance].every(n=>n>=1&&n<=5)&&/^\d{4}-\d{2}-\d{2}$/.test(r.date));
assert(read('dist/'+profile.resume).startsWith('%PDF-'));
for(const [id,sheets] of Object.entries(views)){
 const html=pages.get('/projects/'+id+'/');
 assert.equal(html.match(/aria-controls="view-/g)?.length,sheets.length);
 for(const [, ,head,...rows] of sheets)for(const line of rows)assert.equal(line.split('|').length,head.split('|').length);
}
const counts=views.schedule[1].slice(3).map(row=>row.split('|').slice(1).map(Number));
for(const row of counts)assert.deepEqual([...row].sort(),[6,7,7]);
for(let i=0;i<3;i++)assert.equal(counts.reduce((a,row)=>a+row[i],0),20);
for(const f of ['dist/app.js','dist/content.js','dist/scheduling/journal.js'])execFileSync(process.execPath,['--check',f]);
console.log(pages.size+' static pages, '+anchors+' local links, '+assets+' src references, '+links.size+' external destinations, 22 interactive views. All checks passed.');
