// Rendered geometry, keyboard behavior and draft identity for the isolated design reference.
// See docs/MOBILE-RECORDS.md for the opt-in browser command.
const p=require(process.env.PUPPETEER_MODULE||'puppeteer-core');
const path=require('node:path'),os=require('node:os');
const base=process.env.MOBILE_RECORDS_URL||'http://127.0.0.1:7788';
const out=process.env.QA_OUTPUT_DIR||path.join(os.tmpdir(),'centring-mobile-patterns-proof');
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
const browser=await p.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
const page=await browser.newPage(),errors=[],writes=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))writes.push(r.method()+' '+r.url())});
await page.goto(base+'/patterns/mobile-records.html');await page.evaluate(()=>document.fonts.ready);
const results=[];
for(const width of [320,390,768,1024,1440])for(const text of ['standard','large','larger']){
await page.setViewport({width,height:1000});await page.select('#text-size',text);
const r=await page.evaluate(()=>{
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
 const records=[...document.querySelectorAll('.record')].map(e=>({id:e.dataset.record,display:getComputedStyle(e).display,box:rect(e),scroll:e.scrollWidth,cells:[...e.children].map(c=>({box:rect(c),scroll:c.scrollWidth,text:c.innerText}))}));
 const controls=[...document.querySelectorAll('button,summary,select')].filter(e=>e.checkVisibility()).map(e=>({name:e.innerText||e.getAttribute('aria-label'),box:rect(e)}));
 return{viewport:innerWidth,text:document.body.dataset.textSize,scroll:document.documentElement.scrollWidth,records,controls,font:document.fonts.check('20px Sentient')};
});
assert(r.font);assert(r.scroll<=width+1,JSON.stringify({width,text,overflow:r.scroll}));
assert.equal(r.records.length,6);
for(const row of r.records){assert.equal(row.cells.length,6);assert(row.scroll<=row.box.w+1,JSON.stringify({width,text,row}));for(const c of row.cells){assert(c.box.w>0&&c.box.h>0);assert(c.box.x>=row.box.x-1&&c.box.right<=row.box.right+1,JSON.stringify({width,text,id:row.id,c}));assert(c.scroll<=c.box.w+1,JSON.stringify({width,text,id:row.id,c}));}if(width<=390){assert.equal(row.display,'grid');assert(row.cells[1].box.y>=row.cells[0].box.bottom-1);}}
for(const c of r.controls){assert(c.box.h>=43.9,JSON.stringify({width,text,c}));assert(c.box.x>=-1&&c.box.right<=width+1);}
results.push(r);
}
// A native keyboard group toggle does not consume or erase the member draft.
await page.setViewport({width:390,height:1000});await page.select('#text-size','larger');await page.click('[data-edit="aroha"]');await page.$eval('#edit-aroha input',e=>e.select());await page.keyboard.type('Kōkua — programme coordination 🌺');
await page.evaluate(()=>window.originalInput=document.querySelector('#edit-aroha input'));
for(const width of [1440,768,320,390]){await page.setViewport({width,height:1000});assert(await page.evaluate(()=>originalInput===document.querySelector('#edit-aroha input')&&document.activeElement===originalInput&&originalInput.value==='Kōkua — programme coordination 🌺'));}
await page.focus('#team-group>summary');await page.keyboard.press('Enter');assert.equal(await page.$eval('#team-group',e=>e.open),false);await page.keyboard.press('Space');assert.equal(await page.$eval('#team-group',e=>e.open),true);assert.equal(await page.$eval('#edit-aroha input',e=>e.value),'Kōkua — programme coordination 🌺');
await page.click('#edit-aroha [data-cancel]');assert(await page.$eval('[data-edit="aroha"]',e=>e===document.activeElement));assert.equal(await page.$eval('#edit-aroha input',e=>e.value),'Grant coordinator');
await page.click('[data-edit="aroha"]');await page.$eval('#edit-aroha input',e=>e.select());await page.keyboard.type('   ');await page.click('#edit-aroha button[type=submit]');assert.equal(await page.$eval('#edit-aroha',e=>e.hidden),false);assert.equal(await page.$eval('[data-role-value]',e=>e.textContent),'Grant coordinator');await page.click('#edit-aroha [data-cancel]');await page.click('[data-edit="aroha"]');assert(await page.$eval('#edit-aroha input',e=>e.checkValidity()));await page.$eval('#edit-aroha input',e=>e.select());await page.keyboard.type('Community reviewer');await page.click('#edit-aroha button[type=submit]');assert.equal(await page.$eval('[data-role-value]',e=>e.textContent),'Community reviewer');
await page.click('[data-edit="obligation"]');await page.$eval('#edit-obligation textarea',e=>e.select());await page.keyboard.type('Whānau 🌺 — confirm the reporting period.');await page.evaluate(()=>window.obligationInput=document.querySelector('#edit-obligation textarea'));
await page.setViewport({width:1440,height:1000});await page.setViewport({width:320,height:1000});assert(await page.evaluate(()=>document.activeElement===obligationInput&&obligationInput===document.querySelector('#edit-obligation textarea')&&obligationInput.value==='Whānau 🌺 — confirm the reporting period.'));await page.click('#edit-obligation [data-cancel]');
await page.focus('#january-group>summary');await page.keyboard.press('Enter');assert(await page.$eval('#january-group',e=>e.open));assert(await page.$eval('#january-group',e=>e.textContent.includes('No published deadlines for January')));
const session=await page.createCDPSession();const tree=await session.send('Accessibility.getFullAXTree');const roles=tree.nodes.filter(n=>!n.ignored&&['table','columnheader','row','cell'].includes(n.role?.value)).reduce((o,n)=>(o[n.role.value]=(o[n.role.value]||0)+1,o),{});assert.equal(roles.table,3);assert.equal(roles.columnheader,18);assert.equal(roles.cell,36);
assert.deepEqual(errors,[]);assert.deepEqual(writes,[]);
fs.mkdirSync(out,{recursive:true});
await page.reload();await page.select('#text-size','standard');await page.setViewport({width:390,height:1000});await page.evaluate(async()=>{await document.fonts.ready;document.activeElement?.blur()});
for(const id of ['team','months','obligations'])await (await page.$('#'+id)).screenshot({path:out+'/'+id+'-390.png'});
await page.setViewport({width:1440,height:1100});await page.screenshot({path:out+'/desktop-1440.png',fullPage:true});
fs.writeFileSync(out+'/results.json',JSON.stringify({browser:await browser.version(),results,keyboard:'Enter and Space toggle groups; cancel restores trigger focus',drafts:'same input, focus and Unicode text survive resize/collapse',ax:roles,writes,errors},null,2));
console.log(JSON.stringify({pass:true,layouts:results.length,records:6,fields:36,roles,writes,errors}));
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
