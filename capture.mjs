// Real Chromium captures and input playthrough. Run where local sockets are allowed.
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, statSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || '/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright');
const root=new URL('.',import.meta.url).pathname;
const game=resolve(root,'game');
const server=createServer((req,res)=>{
  try {
    const path=new URL(req.url,'http://localhost').pathname;
    if(path==='/favicon.ico'){res.writeHead(204).end();return;}
    const file=resolve(game,'.'+(path==='/'?'/index.html':path));
    if(!file.startsWith(game+'/'))throw Error('outside game');
    const body=readFileSync(file);
    res.writeHead(200,{'content-type':extname(file)==='.js'?'text/javascript':'text/html','cache-control':'no-store'});res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise((yes,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',yes);});
let browser;
try {
  const executablePath=process.env.CHROMIUM_PATH || '/home/hatch/.cache/ms-playwright/chromium-1169/chrome-linux/chrome';
  browser=await chromium.launch({headless:true,executablePath,args:['--no-sandbox','--disable-dev-shm-usage']});
  const page=await browser.newPage({viewport:{width:1024,height:640},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const url='http://127.0.0.1:'+server.address().port;
  const shots=JSON.parse(readFileSync(resolve(root,'shots.json'),'utf8')).shots;
  mkdirSync(resolve(root,'screenshots'),{recursive:true});
  mkdirSync('/tmp/cottage-evidence',{recursive:true});
  for(const shot of shots){
    await page.goto(url+'/?shot='+shot.shot);
    await page.waitForFunction(()=>window.__cottage?.started);
    await page.locator('canvas').screenshot({path:resolve(root,'screenshots',shot.file),type:'jpeg',quality:90});
    assert(statSync(resolve(root,'screenshots',shot.file)).size<=262144);
    for(const width of [512,300]){
      await page.setViewportSize({width,height:Math.round(width*750/1200)});
      await page.locator('canvas').screenshot({path:`/tmp/cottage-evidence/${width}-${shot.file}`,type:'jpeg',quality:90});
    }
    await page.setViewportSize({width:1024,height:640});
  }
  await page.goto(url);
  await page.waitForFunction(()=>window.__cottage);
  await page.locator('canvas').screenshot({path:'/tmp/cottage-evidence/menu.jpg'});
  for(const width of [512,300]) {
    await page.setViewportSize({width,height:Math.round(width*750/1200)});
    await page.locator('canvas').screenshot({path:`/tmp/cottage-evidence/${width}-menu.jpg`});
  }
  await page.setViewportSize({width:1024,height:640});
  const click=async(x,y)=>{
    console.log('Pointer story:',x,y);
    const b=await page.locator('canvas').boundingBox();
    await page.mouse.click(b.x+x*b.width/1200,b.y+y*b.height/750);
    await page.waitForFunction(()=>!window.__cottage.mira.walking && !window.__cottage.queuedAction,{},{timeout:15000});
  };
  const state=()=>page.evaluate(()=>window.__cottage);
  await click(600,490);assert((await state()).started);
  await click(307,696);await click(1008,267);assert.match((await state()).dialogue.text,/Fish belongs/);
  await click(1022,409);assert.match((await state()).dialogue.text,/Cold tea/);
  await click(303,381);assert(!(await state()).hearthLit);
  await click(600,173);await click(303,381);assert((await state()).hearthLit);
  await click(600,173);await click(1022,409);await click(806,311);assert.deepEqual((await state()).beams,[true,false,false]);
  await click(600,173);assert.equal((await state()).phase,'night');
  await click(600,173);assert.equal((await state()).phase,'day');await click(600,173);
  await click(307,696);await click(475,519);assert((await state()).catFed);
  await click(610,535);
  for(let i=0;i<3;i++)await click(1008,267);
  assert.deepEqual((await state()).beams,[true,true,true]);
  await click(143,696);assert((await state()).won);
  await page.locator('canvas').screenshot({path:'/tmp/cottage-evidence/earned-win.jpg'});
  await click(600,540);assert(!(await state()).won);assert(!(await state()).started);
  await page.keyboard.press('Enter');assert((await state()).started);
  await page.keyboard.press('r');assert(!(await state()).started);
  assert.deepEqual(errors,[]);
  console.log('PASS: 4 browser captures, 512/300 previews, cold-tea gate, night hearth, wrong use, 3 beams, earned win, Play Again, Enter, R restart; zero page errors.');
} finally {
  if(browser)await browser.close();
  server.close();
}
