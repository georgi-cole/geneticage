import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
const app = 'xyz.kolequant.geneticage';
const adb = (...args) => execFileSync('adb', args, { timeout: 20000 }).toString().trim();
async function until(fn, timeout = 20000) {
  let last;
  for (const end = Date.now()+timeout; Date.now()<end; ) {
    try { const r = await fn(); if (r) return r; } catch (reason) { last = reason; }
    await sleep(175);
  }
  throw last || Error('Timed out waiting for Android state');
}
adb('shell','cmd','overlay','enable-exclusive','--category','com.android.internal.systemui.navbar.threebutton');
adb('shell','am','start','-n',app+'/.MainActivity');
const pid = await until(()=>adb('shell','pidof',app));
const port = adb('forward','tcp:0','localabstract:webview_devtools_remote_'+pid);
const target = await until(async ()=>(await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(x=>x.type==='page'));
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve,reject)=>{
  ws.addEventListener('open',resolve,{once:true});
  ws.addEventListener('error',reject,{once:true});
});
const pending = new Map();
let id = 0;
ws.addEventListener('message',({data})=>{
  const message=JSON.parse(data);
  const callback=pending.get(message.id);
  if(callback){ pending.delete(message.id); callback(message); }
});
async function send(method,params={}){
  const key=++id;
  const message=await new Promise(resolve=>{
    pending.set(key,resolve);
    ws.send(JSON.stringify({id:key,method,params}));
  });
  if(message.error)throw Error(JSON.stringify(message.error));
  return message.result;
}
async function evaluate(expression){
  const result=await send('Runtime.evaluate',{expression,returnByValue:true,userGesture:true});
  if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text);
  return result.result.value;
}
const state=()=>evaluate('({page: document.querySelector(".mobile-nav [aria-current=page]")?.textContent.trim(), modal:document.querySelector("#modal-title")?.textContent.trim() || null, theme:document.documentElement.dataset.theme, moving:!!(document.documentElement.dataset.themeTransition || document.documentElement.dataset.launch)})');
const click=(s)=>evaluate('document.querySelector('+JSON.stringify(s)+').click()');
const back=()=>adb('shell','input','keyevent','4');
async function bars(theme,color){
  await until(async()=>{ const s=await state();return s.theme===theme&&!s.moving; });
  let observed;
  await until(async()=>{
    const raw=execFileSync('adb',['exec-out','screencap'],{timeout:55000,maxBuffer:18000000});
    const info={width:raw.readUInt32LE(0),height:raw.readUInt32LE(4),channels:4};
    const data=raw.subarray(raw.length - info.width*info.height*info.channels);
    assert.ok(info.width>=300&&info.height>=500&&data.length>=info.width*info.height*info.channels,'Valid Android screenshot');
    console.log('Read Android screen', info.width, info.height);
    const count=(y)=>{
      let matching=0;
      for(let x=14;x<info.width-14;x+=3){
        const i=(y*info.width+x)*info.channels;
        if(data.subarray(i,i+3).toString('hex')===color)matching++;
      }
      return matching;
    };
    observed=[count(12),count(info.height-13)];
    return observed.every(count=>count>info.width/5);
  },63000).catch(error=>{throw Error(theme+' bars: '+JSON.stringify(observed),{cause:error});});
  console.log(theme+' status and navigation bars both match #'+color);
}
async function change(theme){
  await click('#appearance-control summary');
  await click('[data-theme-preference='+theme+']');
}
try{
  await until(async()=>{ const s=await state();return s.page==='Overview'&&!s.moving; });
  for(const [action,title] of [['method','About the assessments'],['signup','Sign in or create an account']]){
    await click('.mobile-nav [data-route=settings]');
    await click('#main [data-action='+action+']');
    assert.equal((await state()).modal,title);
    back();
    await until(async()=>{const s=await state();return !s.modal&&s.page==='Account';});
    back();
    await until(async()=> (await state()).page==='Overview');
    console.log(title+': hardware Back dismissed first and navigated second');
  }
  await bars('blood-moon','131012');
  await change('black-metal');
  await bars('black-metal','101012');
  await change('bionic');
  await bars('bionic','f6f5f1');
  adb('shell','cmd','overlay','enable-exclusive','--category','com.android.internal.systemui.navbar.gestural');
  await sleep(1000);
  await bars('bionic','f6f5f1');
  await change('blood-moon');
  await bars('blood-moon','131012');
} finally { ws.close(); }
