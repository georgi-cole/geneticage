import assert from 'node:assert/strict';
import {test,after} from 'node:test';
import {JSDOM} from 'jsdom';
import {shell} from '../public/app-shell.mjs';
import {sampleLabs} from '../public/model.mjs';

const dom=new JSDOM('<!doctype html><html lang="en" data-hosting="pages" data-theme="black-metal"><body>'+shell+'</body></html>',{url:'https://example.test/geneticage/?payment_order=not-a-real-order',pretendToBeVisual:true});
const {window}=dom;
window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
for(const key of ['window','document','NodeFilter','MutationObserver','CustomEvent','localStorage','location','history'])Object.defineProperty(globalThis,key,{configurable:true,value:key==='window'?window:window[key]});
for(const key of ['requestAnimationFrame','cancelAnimationFrame','getComputedStyle'])globalThis[key]=window[key].bind(window);
let requests=0;globalThis.fetch=async()=>{requests++;throw Error('A static preview must not call the backend.');};
const $=selector=>document.querySelector(selector);
let moving;
const historyGo=history.go.bind(history);
history.go=delta=>{
 moving=new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>reject(Error('Browser history traversal timed out')),1000);
  window.addEventListener('popstate',()=>{clearTimeout(timeout);resolve();},{once:true});
 });
 historyGo(delta);
};
async function flush(){
 await new Promise(resolve=>setImmediate(resolve));
 while(moving){
  const traversal=moving;
  await traversal;
  if(moving===traversal)moving=null;
 }
}
async function click(selector){assert.ok($(selector),selector);$(selector).click();await flush();}
async function enter(selector,value,event='input'){const input=$(selector);assert.ok(input,selector);input.value=value;input.dispatchEvent(new window.Event(event,{bubbles:true}));await flush();}
async function submit(selector){$(selector).dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();}
async function pickOverview(type){
 await click('#overview-switch');
 await click(`.overview-option[data-type="${type}"]`);
}
async function swipeOverview(dx,dy){
 const card=$('.home-workspace [data-overview-swipe]');
 for(const [type,clientX,clientY] of [['pointerdown',160,180],['pointerup',160+dx,180+dy]]){
  card.dispatchEvent(Object.assign(new window.Event(type,{bubbles:true}),{pointerId:1,pointerType:'touch',isPrimary:true,clientX,clientY}));
 }
 await flush();
}

after(()=>window.close());

test('Pages runs the actual app without a backend, fake account or stored health answers',async t=>{
 t.mock.timers.enable({apis:['Date'],now:new Date(2026,11,29)});
 try{await import('../public/app.mjs');}finally{t.mock.timers.reset();}
 await flush();
 assert.match($('#main').textContent,/Start here/);
 assert.equal($('#main [data-count-to]'),null);
 for(const nav of [$('.sidebar-nav'),$('.mobile-nav')]){
  assert.equal(nav.querySelector('[data-route="reports"]').nextElementSibling.textContent,'Biohacks');
 }
 const overviewStory=$('.overview-news-card').dataset.id;
 assert.ok($('.overview-news-card .news-art img'));
 assert.equal($('.overview-news-footer strong').textContent,'Read story');
 assert.ok($('.overview-news-footer .news-read-time'));
 assert.ok($('.overview-news-card .news-card-copy .news-kicker'));
 assert.equal($('.home-workspace .longevity-feature'),null);
 const assessmentButton=$('.overview-orbit-action[data-action="assessments"]');
 assert.ok(assessmentButton);
 assert.equal($('.overview-welcome').nextElementSibling,assessmentButton);
 assert.equal(assessmentButton.nextElementSibling,$('.overview-news'));
 await click('.overview-news-card');
 assert.ok($('.news-reader h1'));
 await click('.news-reader-screen .task-back');
 assert.equal(document.activeElement.dataset.id,overviewStory);
 await click('.overview-news [data-action="overview-news"]');
 assert.equal($('.news-featured').dataset.id,overviewStory);
 await click('.biohacks-pane-switch [data-pane="guides"]');
 assert.equal($('.longevity-screen h1').textContent,'Must dos');
 await click('.biohacks-pane-switch [data-pane="library"]');
 assert.equal($('.longevity-screen h1').textContent,'Biohacks');
 assert.equal($('.mobile-nav [data-route="longevity"]').getAttribute('aria-current'),'page');
 assert.deepEqual([...document.querySelectorAll('.biohacks-switch button')].map(button=>button.textContent),['What you take','What you eat','What you do']);
 assert.equal($('.biohacks-switch [aria-pressed="true"]').dataset.section,'supplements');
 assert.deepEqual([...document.querySelectorAll('.biohacks-story .biohacks-study-art img')].map(img=>img.closest('.biohacks-story').dataset.id),[
  'vitamin-c','nad-precursors','creatine-strength','green-tea','resveratrol','vitamin-a-flu',
  'psyllium-ldl','zinc-cold','vitamin-d-autoimmunity','protein-strength',
  'nmn-aging-evidence','omega-3-vital','glycine-sleep','magnesium-glycinate-sleep','nitric-oxide-products',
  'urolithin-a','sulforaphane-myrosinase','coq10-ubiquinone','ubiquinol','pqq','cocoa-flavanols','ergothioneine','benfotiamine','n-acetylcysteine',
 ]);
 assert.equal(document.querySelectorAll('.biohacks-story[data-locked="true"]').length,21);
 assert.equal($('.biohacks-story[data-locked="true"]').dataset.id,'green-tea');
 assert.deepEqual([...document.querySelectorAll('.biohacks-pane-switch button')].map(button=>button.textContent),['News','Hacks','Must dos']);
 assert.equal($('#biohacks-pane [data-action="longevity-guides"]'),null);
 assert.equal(document.querySelectorAll('.biohacks-story[data-locked="true"] [data-kq-icon="lock"]').length,21);
 assert.match($('.biohacks-story[data-id="nmn-aging-evidence"] img').getAttribute('src'), /\/nad-precursors\.webp$/);
 assert.equal($('.biohacks-story[data-locked="true"] .sr-only').textContent,'Subscription required');
 assert.equal($('.biohacks-story').dataset.id,'vitamin-c');
 assert.match($('.biohacks-story .biohacks-story-text').textContent,/3½ to 4 years younger/);
 await click('.biohacks-story');
 assert.match($('.biohacks-takeaway h1').textContent,/older monkeys’ bone marrow look younger/);
 assert.match($('.biohacks-takeaway .biohacks-study-art img').getAttribute('src'),/assets\/biohacks\/vitamin-c\.webp$/);
 assert.equal($('.biohacks-findings h2').textContent,'What the study found');
 assert.match($('.biohacks-findings').textContent,/40 months/);
 assert.deepEqual([...document.querySelectorAll('.biohacks-findings dd')].map(entry=>entry.textContent),['≈4 years','≈3½ years']);
 assert.match($('.biohacks-action').textContent,/better vaccine responses or fewer infections/);
 assert.equal($('.biohacks-mechanism').open,false);
 await click('.biohacks-mechanism summary');
 assert.match($('.biohacks-mechanism[open]').textContent,/progranulin/);
 await click('.biohacks-evidence summary');
 assert.ok($('.biohacks-evidence[open] [href="https://doi.org/10.1016/j.stem.2026.06.006"]'));
 assert.match($('.biohacks-evidence[open]').textContent,/Supplement safety/);
 await click('.longevity-screen .task-back');
 assert.equal(document.activeElement.dataset.id,'vitamin-c');
 await click('.biohacks-switch [data-section="food"]');
 assert.deepEqual([...document.querySelectorAll('.biohacks-story')].map(card=>card.dataset.id),[
  'fermented-foods','earlier-dinner','potassium-salt','plant-variety','ultra-processed-foods',
  'beans-ldl','olive-oil-heart','beetroot-pressure','blueberries-arteries','broccoli-air-pollution',
  'vegetables-protein-first','meals-around-training',
  'mustard-cooked-broccoli','berry-smoothie-flavanols','pomegranate-urolithin-conversion','late-meal-melatonin-gene',
 ]);
 assert.equal(document.querySelectorAll('.biohacks-story[data-locked="true"]').length,13);
 await click('.biohacks-story');
 assert.match($('.biohacks-takeaway h1').textContent,/19 inflammation markers/);
 assert.match($('.biohacks-action:last-of-type').textContent,/live-culture yogurt/);
 await click('.biohacks-evidence summary');
 assert.ok($('.biohacks-evidence[open] [href="https://stevenbartlett.com/doac/episodes/tim-spector-gut-brain/"]'));
 await click('.longevity-screen .task-back');
 assert.equal($('.biohacks-switch [aria-pressed="true"]').dataset.section,'food');
 assert.equal(document.activeElement.dataset.id,'fermented-foods');
 await click('.biohacks-switch [data-section="lifestyle"]');
 assert.deepEqual([...document.querySelectorAll('.biohacks-story')].map(card=>card.dataset.id),[
  'balance-training','cycling-immune-aging','gum-health','zoster-vaccine','saline-nasal-spray',
  'post-meal-walk','daily-sunscreen','sauna-heart','caffeine-and-sleep','stair-exercise',
  'combined-aerobic-strength','hearing-in-noise','actual-sleep-duration','weekend-workouts','late-workout-sleep',
  'exercise-lactate-brain','midlife-training-heart-stiffness','bedroom-light-heart','cold-plunge-after-lifting',
 ]);
 assert.equal(document.querySelectorAll('.biohacks-story[data-locked="true"]').length,16);
 await click('.biohacks-story');
 assert.match($('.biohacks-findings dd').textContent,/24% fewer/);
 await click('.longevity-screen .task-back');
 assert.equal($('.biohacks-switch [aria-pressed="true"]').dataset.section,'lifestyle');
 await click('.biohacks-pane-switch [data-pane="guides"]');
 assert.equal($('.longevity-screen h1').textContent, 'Must dos');
 assert.deepEqual([...document.querySelectorAll('.biohacks-story')].map(card=>card.dataset.id),[
  'food','sleep','recovery','glucose','movement','quit-smoking','alcohol','radiation','pollution','microplastics',
 ]);
 assert.equal(document.querySelectorAll('.biohacks-story[data-locked]').length,0);
 await click('.biohacks-story[data-id="food"]');
 assert.equal($('.biohacks-takeaway h1').textContent,'Food basics');
 assert.match($('.biohacks-guide-steps').textContent,/25 g/);
 await click('.biohacks-mechanism summary');
 assert.match($('.biohacks-mechanism[open]').textContent,/short-chain fatty acids/);
 await click('#language-toggle');
 assert.equal($('.biohacks-takeaway h1').textContent,'Основи на храненето');
 assert.match($('.biohacks-mechanism[open]').textContent,/късоверижни мастни киселини/);
 await click('#language-toggle');
 await click('.longevity-screen .task-back');
 assert.equal(document.activeElement.dataset.id,'food');
 assert.equal($('.biohacks-switch'),null);
 await click('.biohacks-pane-switch [data-pane="library"]');
 assert.equal($('.biohacks-story').dataset.id,'vitamin-c');
 assert.equal(document.activeElement.dataset.pane,'library');
 for(const [id,result,method] of [
  ['nad-precursors','+17.6 m',/why the trial focused on the legs/i],
  ['creatine-strength','+1.37 kg',/phosphocreatine/],
 ]){
  await click(`.biohacks-cards [data-id="${id}"]`);
  assert.ok($('.biohacks-takeaway .biohacks-study-art img').getAttribute('src').endsWith(`/assets/biohacks/${id}.webp`));
  assert.equal($('.biohacks-findings dd').textContent,result);
  assert.equal($('.biohacks-action h2').textContent.trim(),'Why it matters for healthy aging');
  assert.equal($('.biohacks-protocol h2').textContent,'Amounts and routines studied');
  assert.match($('.biohacks-protocol-note').textContent,/Ask your healthcare provider/);
  assert.ok($('.biohacks-protocol [data-longevity-source]'));
  if(id==='creatine-strength'){
   assert.match($('.biohacks-protocol').textContent,/5 g\/day for six weeks/);
   assert.match($('.biohacks-protocol').textContent,/0\.2 g\/kg/);
   await click('#language-toggle');
   assert.equal($('.biohacks-protocol h2').textContent,'Изследвани количества и режими');
   assert.match($('.biohacks-protocol').textContent,/0,2 г\/кг/);
   await click('#language-toggle');
  }
  await click('.biohacks-mechanism summary');
  assert.match($('.biohacks-mechanism[open]').textContent,method);
  await click('.longevity-screen .task-back');
 }
 await click('.biohacks-cards [data-id="green-tea"]');
 assert.equal($('.biohacks-membership h1').textContent,'Biohacks Plus');
 await click('.longevity-screen .task-back');
 await click('.biohacks-cards [data-id="vitamin-a-flu"]');
 assert.equal($('.biohacks-membership h1').textContent,'Biohacks Plus');
 assert.match($('.biohacks-membership').textContent,/airways’ first line of defense/i);
 assert.match($('.biohacks-price').textContent,/€1\.99\s*\/ month/);
 assert.match($('.biohacks-plan').textContent,/one full report per paid month/);
 assert.match($('.biohacks-plan').textContent,/new articles as they are published/);
 assert.match($('.biohacks-plan').textContent,/Checkout is unavailable in this preview/);
 assert.equal($('.longevity-reading'),null);
 assert.equal($('.biohacks-evidence'),null);
 await click('#language-toggle');
 assert.equal($('.biohacks-membership h1').textContent,'Биохакове Plus');
 assert.match($('.biohacks-price').textContent,/1,99\s*€\s*\/ месец/);
 await click('.longevity-screen .task-back');
 assert.equal($('.longevity-screen h1').textContent,'Биохакове');
 assert.equal($('.biohacks-switch [aria-pressed="true"]').dataset.section,'supplements');
 assert.deepEqual([...document.querySelectorAll('.biohacks-switch button')].map(button=>button.textContent),['Добавки','Хранене','Начин на живот']);
 assert.equal(document.activeElement.dataset.id,'vitamin-a-flu');
 await click('.longevity-screen .task-back');
 assert.ok($('.home-workspace'));
 await click('#language-toggle');
 await click('.mobile-nav [data-route="reports"]');
 assert.equal(document.querySelectorAll('.sample-report-link .report-entry-icon svg').length,6);
 assert.ok($('.sample-report-link[data-type="heart-vascular"] .report-entry-icon [data-kq-icon="pulse"]'));
 await click('.sample-report-grid [data-type="profile"]');
 await click('.longevity-report-link');
 assert.ok($('.longevity-screen'));
 await click('.longevity-screen .task-back');
 assert.ok($('.report-workspace'));
 assert.equal(document.activeElement.classList.contains('longevity-report-link'),true);
 await click('.mobile-nav [data-route="home"]');
 await click('.mobile-nav [data-route="history"]');
 assert.match($('#main').textContent,/Cloud history is available/);
 assert.equal($('#main [data-action="signup"]'),null);
 await click('#main [data-action="start"]');
 $('#consent').checked=true;await click('#main [data-action="consent-next"]');
 const age=$('[data-answer="age"]');assert.ok(age);age.value='52';age.dispatchEvent(new window.Event('input',{bubbles:true}));
 await click('#language-toggle');assert.equal(document.documentElement.lang,'bg');assert.equal(age.value,'52');assert.equal($('[data-answer="age"]'),age);
 await click('#language-toggle');
 await submit('#questions');
 await click('[data-answer="sex"][value="Male"]');await submit('#questions');
 await enter('[data-answer="country"]','Fictional test country');await submit('#questions');
 assert.equal($('[data-action="skip"]'),null,'Height is required in the health profile.');
 await submit('#questions');
 assert.equal($('#questions [role="alert"]').textContent,'Enter your height.');
 await enter('[data-answer="height"]','176');await submit('#questions');
 assert.equal($('[data-action="skip"]'),null,'Weight is required in the health profile.');
 await submit('#questions');
 assert.equal($('#questions [role="alert"]').textContent,'Enter your weight.');
 await enter('[data-answer="weight"]','77');await submit('#questions');
 await enter('[data-answer="weightYearAgo"]','77');await submit('#questions');
 const health=$('[data-answer="health"][value="Good"]'),form=$('#questions');health.focus();health.click();await flush();
 assert.equal($('#questions'),form);assert.equal(document.activeElement,health);assert.equal(health.checked,true);
 await submit('#questions');await click('[data-answer="smokingEver100"][value="No"]');await submit('#questions');
 await click('[data-answer="smoking"][value="Not at all"]');await submit('#questions');
 assert.match($('#main').textContent,/Answer separately from cigarettes/);assert.equal(document.querySelectorAll('[data-answer="nicotine"]').length,7);
 assert.equal($('[data-answer="nicotine"][value="Prefer not to say"]'),null);
 await click('[data-answer="nicotine"][value="Vape or e-cigarette"]');await click('[data-answer="nicotine"][value="None"]');
 assert.equal($('[data-answer="nicotine"][value="Vape or e-cigarette"]').checked,false);assert.equal($('[data-answer="nicotine"][value="None"]').checked,true);
 await click('.mobile-nav [data-route="history"]');await click('[data-action="start-labs"]');
 assert.ok($('#lab-age'),'Switching routes does not start a new consent flow.');assert.equal($('#lab-age').value,'52');
 await enter('#lab-date','2026-11-01');await click('[name="lab-fasting"][value="Yes"]');await click('#lab-context');
 await submit('#labs-form');
 assert.equal($('#lab-reference-group').value,'male');
 assert.equal($('#lab-reference-group').closest('details'),null);
 await enter('#lab-reference-group','female','change');
 const measurement=$('[data-lab="albumin"]'),measurementForm=$('#labs-form');
 assert.equal(measurement.getAttribute('aria-describedby'),'albumin-lab-feedback');
 assert.equal($('#albumin-lab-feedback').textContent,'','An untouched field has no verdict.');
 await enter('[data-lab-reference="albumin"][data-reference-key="referenceLow"]','35');await enter('[data-lab-reference="albumin"][data-reference-key="referenceHigh"]','50');
 for(const [value,status]of [['34','below'],['42','within'],['56','above']]){
  measurement.focus();await enter('[data-lab="albumin"]',value);
  assert.equal(measurement.closest('fieldset').dataset.referenceStatus,'editing');assert.equal($('#albumin-lab-feedback').textContent,'','No stale verdict while editing.');
  $('[data-lab-unit="albumin"]').focus();await flush();
  assert.equal(measurement.closest('fieldset').dataset.referenceStatus,status);assert.equal(measurement.getAttribute('aria-invalid'),'false');
  assert.equal($('#labs-form'),measurementForm);assert.equal($('[data-lab="albumin"]'),measurement);
 }
 measurement.focus();await enter('[data-lab="albumin"]','-4');$('[data-lab-unit="albumin"]').focus();await flush();
 assert.equal(measurement.closest('fieldset').dataset.entryCheck,'invalid');assert.equal(measurement.closest('fieldset').dataset.referenceStatus,'unknown');assert.ok($('#albumin-lab-feedback .lab-check-symbol'));assert.equal(measurement.getAttribute('aria-invalid'),'true');
 const glucose=$('[data-lab="glucose"]');glucose.focus();await enter('[data-lab="glucose"]','2');$('[data-lab-unit="glucose"]').focus();await flush();
 assert.equal(glucose.closest('fieldset').dataset.referenceStatus,'below');assert.ok($('#glucose-lab-feedback .lab-critical-note'));
 await click('#language-toggle');assert.match($('#glucose-lab-feedback').textContent,/критична/);assert.equal(glucose.value,'2');assert.equal($('[data-lab="glucose"]'),glucose);await click('#language-toggle');
 const fictional=sampleLabs();
 for(let step=1;step<=3;step++){
  for(const input of document.querySelectorAll('input[data-lab]'))await enter(`[data-lab="${input.dataset.lab}"]`,fictional[input.dataset.lab].value);
  if(step===1){await enter('[data-lab-reference="albumin"][data-reference-key="referenceLow"]','35');await enter('[data-lab-reference="albumin"][data-reference-key="referenceHigh"]','50');}
  if(step===2){assert.equal($('#crp-assay').closest('details'),null);await enter('#crp-assay','hs-crp','change');}
  await submit('#labs-form');
 }
 $('#lab-valid').checked=true;$('#lab-context').checked=true;await submit('#labs-form');
 assert.ok($('.result-instrument'));
 await click('.mobile-nav [data-route="home"]');
 assert.equal($('#overview-switch'),null,'One result needs no selector.');
 assert.equal($('.home-workspace [data-overview-swipe]'),null);
 await click('.instrument-footer [data-action="results"]');
 await click('[data-action="report"]');
 assert.equal(document.querySelectorAll('.report-tabs button').length,3);assert.equal(document.querySelector('#report-chapter'),null);
 assert.ok($('[data-report-panel="summary"] .personal-report-document'));
 await click('[data-action="report-tab"][data-tab="data"]');
 const answerGroups=$('[data-report-panel="data"]').querySelectorAll('details.report-answer-group');
 assert.ok(answerGroups.length>=2);
 answerGroups[0].querySelector('summary').click();
 assert.equal(answerGroups[0].open,true);
 answerGroups[1].querySelector('summary').click();
 assert.equal(answerGroups[0].open,false);
 assert.equal(answerGroups[1].open,true);
 answerGroups[1].querySelector('summary').click();
 assert.equal(answerGroups[1].open,false);
 assert.match($('[data-report-panel="data"]').textContent,/Fictional test country/);assert.match($('[data-report-panel="data"]').textContent,/52 years/);
 assert.equal(document.querySelectorAll('[data-reference-source="lab"]').length,1);assert.equal(document.querySelectorAll('[data-reference-source="published"]').length,8);
 assert.ok([...$('[data-report-panel="data"]').querySelectorAll('a')].some(a=>a.href==='https://www.mayocliniclabs.com/test-catalog/Overview/800024'));
 let printed=0;const details=[...document.querySelectorAll('.report-paper details')],previous=details.map(el=>el.open);
 window.print=()=>{printed++;};
 // Editorial exports download real PDFs rather than invoking the print dialog.
 // JSDOM cannot load the browser ESM runtime: the user must receive a visible
 // failure, never a false success or an implicit fallback to a different report.
 for(const scope of ['report','technical']){
  await click(`[data-action="print"][data-export="${scope}"]`);
  await flush();
  assert.deepEqual(details.map(el=>el.open),previous);
  assert.equal(document.body.hasAttribute('data-report-export'),false);
  assert.ok(document.querySelector('.kq-pdf-status[data-error]'));
 }
 assert.equal(printed,0);
 await click('#language-toggle');assert.match($('[data-report-panel="data"]').textContent,/Публикуван/);await click('#language-toggle');
 // The existing sample entry is an isolated detour and can restore the real draft.
 await click('[data-action="labs"]');await click('[data-action="sample-labs"]');
 await click('.mobile-nav [data-route="reports"]');await click('[data-action="report"]');assert.match($('#main').textContent,/Illustrative sample data/);
 await click('[data-action="restore-draft"]');assert.equal($('#lab-age').value,'52');
 await click('.mobile-nav [data-route="settings"]');
 assert.match($('#main').textContent,/On this device/);assert.equal($('#main [data-action="signup"]'),null);
 await click('#main [data-action="privacy"]');
 assert.match($('.modal').textContent,/Reloading or closing the page clears them/);await click('.modal [data-action="close"]');
 await click('.mobile-nav [data-route="reports"]');assert.equal($('#main [data-action="signup"]'),null);await click('#main [data-action="report"]');
 assert.match($('#main').textContent,/Unsaved assessment/);assert.match($('#main').textContent,/Fictional test country/);assert.equal($('#main [data-action="save"]'),null);
 const cloud=document.createElement('button');cloud.dataset.action='checkout';document.body.append(cloud);cloud.click();await flush();
 assert.match($('.modal').textContent,/US\$7\.99/);
 assert.equal($('.modal [data-action="purchase-checkout"]'),null);
 await click('.modal [data-action="close"]');
 await click('.mobile-nav [data-route="history"]');await click('[data-action="start-heart"]');
 $('#consent').checked=true;await click('[data-action="consent-next"]');
 assert.match($('.heart-prefill').textContent,/Review your answers.*52.*Male.*Not currently smoking/s);
 await click('[data-action="heart-review-edit"][data-part="age"]');
 assert.equal($('#heart-age').value,'52');await enter('#heart-age','50');await submit('#heart-form');
 await click('[data-action="heart-review-edit"][data-part="smoking"]');
 await click('#heart-form [name="smoking"][value="Some days"]');await submit('#heart-form');
 assert.match($('.heart-prefill').textContent,/50.*Some days/s);
 await submit('#heart-form');
 assert.equal($('#heart-age'),null,'The reviewed age is skipped.');
 await submit('#heart-form');assert.equal(document.activeElement.id,'heart-country');
 await enter('#heart-country','Germany','change');
 await click('#language-toggle');assert.equal($('#heart-country').value,'Germany');assert.match($('#heart-country').selectedOptions[0].textContent,/Германия/);
 await click('#language-toggle');await submit('#heart-form');
 assert.equal($('#heart-form [name="sex"]'),null,'The reviewed sex is skipped.');
 await enter('#heart-smokingDays30','8');await enter('#heart-cigarettes','3');await enter('#heart-smokingYears','12');
 await submit('#heart-form');
 for(const [name,value] of [['conditions','No'],['treatment','No']]){
  await click(`#heart-form [name="${name}"][value="${value}"]`);await submit('#heart-form');
 }
 assert.match($('#heart-bp-hint').textContent,/150\/90/);
 assert.equal($('#heart-total'),null,'Blood pressure has a separate screen.');
 const heartForm=$('#heart-form'),top=$('#heart-systolic');
 const leave=async input=>{input.dispatchEvent(new window.FocusEvent('focusout',{bubbles:true}));await flush();};
 await enter('#heart-systolic','180');assert.equal($('[data-heart-pressure-feedback] .lab-critical-note'),null);
 await leave(top);assert.match($('[data-heart-pressure-feedback]').textContent,/Potentially critical result/);
 assert.equal($('#heart-form'),heartForm);assert.equal($('#heart-systolic'),top);
 await enter('#heart-systolic','140');assert.equal($('[data-heart-pressure-feedback] .lab-critical-note'),null);
 await enter('#heart-diastolic','90');await submit('#heart-form');
 await enter('#heart-total','5.5');await leave($('#heart-total'));await enter('#heart-hdl','1.3');
 assert.equal($('[data-heart-measurement="total"]').dataset.referenceStatus,'above');
 await click('[data-heart-measurement="total"] .reference-editor summary');
 await enter('[name="totalreferenceHigh"]','6,0');await leave($('[name="totalreferenceHigh"]'));
 assert.match($('#heart-total-feedback').textContent,/Within your lab interval/);
 await enter('[name="totalUnit"]','mg/dL','change');
 assert.equal($('[name="totalreferenceHigh"]').value,'232.02');
 await enter('#heart-total','212.685');await leave($('#heart-total'));
 assert.equal($('#heart-apob'),null);await submit('#heart-form');
 assert.match($('.screen-head').textContent,/SPECIALIST TESTS/);
 await enter('#heart-apob','0.95');await enter('#heart-lpa','<12');
 await submit('#heart-form');
 assert.match($('.heart-estimate').textContent,/7\.6%/);assert.match($('.heart-estimate').textContent,/Germany.*Moderate-risk region/s);
 assert.equal($('[data-report-panel="measurements"]').hidden,true);
 await click('[data-action="report-tab"][data-tab="measurements"]');assert.equal($('[data-report-panel="summary"]').hidden,true);
 assert.match($('[data-report-panel="measurements"]').textContent,/140\/90 mmHg/);
 assert.match($('[data-report-panel="measurements"]').textContent,/Within your lab interval/);
 assert.match($('[data-report-panel="measurements"]').textContent,/0\.95 g\/L/);assert.match($('[data-report-panel="measurements"]').textContent,/<12 nmol\/L/);assert.equal($('#main [data-action="save"]'),null);
 await click('[data-action="heart-edit"][data-part="specialist"]');assert.equal($('#heart-apob').value,'0.95');assert.equal($('#heart-total'),null);
 await submit('#heart-form');assert.equal($('[data-report-panel="measurements"]').hidden,false);
 await click('.mobile-nav [data-route="history"]');await click('[data-action="start-labs"]');
 await click('[data-action="edit-existing-assessment"]');assert.equal($('#lab-age').value,'52');
 await click('.mobile-nav [data-route="history"]');await click('[data-action="start-heart"]');
 await click('[data-action="edit-existing-assessment"]');
 if($('[data-action="heart-review-edit"][data-part="country"]'))await click('[data-action="heart-review-edit"][data-part="country"]');
 for(let i=0;i<9&&!$('#heart-country');i++)await submit('#heart-form');
 assert.equal($('#heart-country').value,'Germany');
 await enter('#heart-country','Bulgaria','change');for(let i=0;i<9&&!$('#heart-total');i++)await submit('#heart-form');
 assert.equal($('#heart-total').value,'212.685');
 await submit('#heart-form');
 await enter('#heart-apob','');await enter('#heart-lpa','');assert.match($('#heart-form [type=submit]').textContent,/Continue without these tests/);await submit('#heart-form');
 assert.match($('.heart-estimate').textContent,/14\.0%/);
 await click('[data-action="report-tab"][data-tab="measurements"]');assert.match($('[data-report-panel="measurements"]').textContent,/Add ApoB or Lp\(a\)/);
 assert.match($('[data-report-panel="measurements"]').textContent,/Days you smoked in the past 30 days\s*8/);
 assert.doesNotMatch($('[data-report-panel="methods"]').textContent,/Days you smoked in the past 30 days\s*8/);
 await click('[data-action="heart-edit"][data-part="answers"]');
 await click('[data-action="heart-review-edit"][data-part="age"]');
 await enter('#heart-age','33');await submit('#heart-form');
 for(let i=0;i<9&&!$('[name="conditions"]');i++)await submit('#heart-form');
 await click('#heart-form [name="conditions"][value="Yes"]');await submit('#heart-form');
 await click('#heart-form [name="diagnoses"][value="Diabetes"]');await submit('#heart-form');
 await click('#heart-form [name="diabetesType"][value="Type 2 diabetes"]');await submit('#heart-form');
 await click('#heart-form [name="bpTreatment"][value="Not sure"]');await submit('#heart-form');
 assert.match($('.heart-scope-note').textContent,/routine cholesterol panel/);
 assert.equal($('#heart-systolic').value,'140');
 await submit('#heart-form');
 await enter('#heart-hdl','');await submit('#heart-form');await submit('#heart-form');
 assert.match($('.heart-prevention').textContent,/Your prevention review.*140\/90 mmHg/s);
 assert.match($('.heart-prevention').textContent,/ESC office blood-pressure threshold/);
 assert.match($('.heart-missing').textContent,/Finish your vascular age estimate.*Blood pressure medicine.*HDL cholesterol/s);
 assert.doesNotMatch($('.heart-missing').textContent,/Total cholesterol/);
 await click('.heart-missing [data-complete-age]');
 await click('#heart-form [name="bpTreatment"][value="No"]');await submit('#heart-form');
 assert.equal($('#heart-systolic'),null);
 assert.equal($('#heart-total').value,'212.685');
 await enter('#heart-hdl','1.3');await submit('#heart-form');
 assert.match($('.heart-estimate').textContent,/VASCULAR AGE.*54\s*years.*Framingham reference/s);
 assert.equal($('.heart-result-meta'),null);
 await click('[data-report-panel="summary"] .report-answer-group summary');
 await click('[data-report-panel="summary"] [data-action="heart-arterial"]');
 assert.ok($('#heart-arterial-form'));
 await enter('#heart-cfpwv','8.3');await submit('#heart-arterial-form');
 assert.match($('#heart-cfpwvMethod-error').textContent,/80% of the direct/);
 await click('[name="cfpwvMethod"]');await submit('#heart-arterial-form');
 assert.equal($('#heart-arterial-form'),null);
 assert.match($('.heart-arterial').textContent,/ARTERIAL STIFFNESS AGE.*50\s*years/s);
 await click('.heart-arterial [data-action="heart-arterial"]');
 await click('#heart-arterial-form [value="remove"]');
 assert.equal($('.heart-arterial'),null);
 assert.match($('.heart-estimate').textContent,/54\s*years/);
 await click('[data-action="report-tab"][data-tab="measurements"]');
 assert.match($('[data-report-panel="measurements"]').textContent,/140\/90 mmHg/);
 await click('[data-action="report-tab"][data-tab="methods"]');await click('[data-action="heart-edit"][data-part="answers"]');
 await click('[data-action="heart-review-edit"][data-part="age"]');await enter('#heart-age','60');await submit('#heart-form');
 await click('[data-action="heart-review-edit"][data-part="smoking"]');
 await click('#heart-form [name="smoking"][value="Never smoked"]');await submit('#heart-form');
 await submit('#heart-form');await enter('#heart-country','Germany','change');await submit('#heart-form');
 await submit('#heart-form');await submit('#heart-form');
 assert.ok($('[name="diabetesType"]'));
 await click('#heart-form [name="diabetesType"][value="Type 2 diabetes"]');await submit('#heart-form');
 await submit('#heart-form');
 await click('#heart-form [name="diabetesDamage"][value="No"]');await submit('#heart-form');
 await submit('#heart-form');await submit('#heart-form');
 assert.ok($('#heart-hba1c'));await submit('#heart-form');await submit('#heart-form');
 assert.match($('.heart-missing').textContent,/Finish your risk estimate.*Age at diabetes diagnosis.*HbA1c.*eGFR/s);
 await click('[data-action="heart-edit"][data-part="diabetes-labs"]');
 await enter('#heart-diagnosisAge','60');await enter('#heart-hba1c','50');await enter('#heart-egfr','90');await submit('#heart-form');await submit('#heart-form');
 assert.match($('.heart-estimate').textContent,/11\.0%.*10-year SCORE2-Diabetes risk/s);
 assert.equal($('.heart-arterial'),null);
 await click('[data-action="report-tab"][data-tab="methods"]');
 await click('[data-action="heart-edit"][data-part="answers"]');
 await click('[data-action="heart-review-edit"][data-part="age"]');await enter('#heart-age','19');await submit('#heart-form');
 await click('[data-action="heart-review-edit"][data-part="sex"]');
 await click('#heart-form [name="sex"][value="Female"]');await submit('#heart-form');
 await submit('#heart-form');await submit('#heart-form');
 await click('#heart-form [name="conditions"][value="No"]');await submit('#heart-form');
 await click('#heart-form [name="bpTreatment"][value="No"]');await submit('#heart-form');
 assert.match($('#heart-bp-hint').textContent,/PDAY uses both numbers/);
 await enter('#heart-systolic','125');await enter('#heart-diastolic','80');await submit('#heart-form');
 await enter('#heart-total','200');await submit('#heart-form');
 assert.ok($('#heart-glucose'));await submit('#heart-form');
 await click('#heart-form [data-action="heart-arterial"]');
 assert.ok($('#heart-arterial-form'),'Pulse-wave entry is available before the report.');
 await click('.modal [data-action="close"]');await submit('#heart-form');
 assert.match($('.heart-missing').textContent,/Finish your early vascular age estimate.*Fasting glucose/s);
 assert.doesNotMatch($('.heart-missing').textContent,/Height|Weight|cholesterol/);
 await click('.heart-missing [data-complete-age]');
 await enter('#heart-glucose','5.1');await submit('#heart-form');
 assert.match($('.heart-estimate').textContent,/APPROXIMATE VASCULAR AGE.*19\s*years.*PDAY.*17–21/s);
 assert.equal($('.heart-result-meta'),null);
 assert.equal($('[data-report-panel="summary"] .report-answer-group').open,false);

 // Kidney can reuse earlier blood measurements and still complete a missing routine result.
 await click('.mobile-nav [data-route="history"]');await click('[data-action="start-system"][data-type="kidney"]');
 $('#consent').checked=true;await click('[data-action="consent-next"]');
 assert.match($('#system-form').textContent,/blood draw.*52 years.*Male/s);
 await submit('#system-form');
 await click('[name="kidneyHistory"][value="No known kidney disease"]');await submit('#system-form');
 await click('[name="kidneyContext"][value="Stable health"]');await submit('#system-form');
 if($('#system-creatinine')){await click('[data-action="system-partial"]');assert.match($('.heart-missing').textContent,/Blood creatinine/);
  await click('[data-action="system-finish"]');await enter('#system-creatinine','89');await submit('#system-form');}
 assert.ok($('#system-acr'));await submit('#system-form');
 assert.match($('#main').textContent,/SPECIALIST TEST.*Need help finding this test/s);
 assert.match($('#system-form [type=submit]').textContent,/Continue without cystatin C/);
 await enter('#system-cystatin','0.90');await submit('#system-form');
 assert.match($('.heart-estimate').textContent,/APPROXIMATE KIDNEY AGE/);
 assert.match($('[data-report-panel="summary"]').textContent,/eGFR from creatinine and cystatin C/);
 await click('[data-action="report-tab"][data-tab="methods"]');
 assert.match($('[data-report-panel="methods"]').textContent,/Astley.*Table S10/s);
 await click('[data-action="report-tab"][data-tab="measurements"]');
 assert.ok([...$('[data-report-panel="measurements"]').querySelectorAll('a')].some(a=>a.href==='https://www.mayocliniclabs.com/test-catalog/Overview/617062'));
 await click('.mobile-nav [data-route="history"]');
 assert.equal($('#main [data-action="report"]'),null,'My assessments has no current report shortcut.');
 await click('.mobile-nav [data-route="reports"]');
 await click('.report-feature[data-action="report"]');
 assert.match($('.heart-estimate').textContent,/APPROXIMATE KIDNEY AGE/);
 await click('.mobile-nav [data-route="home"]');
 assert.ok($('.home-workspace .result-instrument'));
 assert.match($('.readout-label').textContent,/APPROXIMATE KIDNEY AGE/);
 assert.match($('.instrument-footer .overview-slide-hint').textContent,/Slide to switch between results/);
 assert.equal($('.instrument-heading #overview-switch'),null);
 await swipeOverview(-20,0);
 await swipeOverview(-35,90);
 assert.match($('.readout-label').textContent,/APPROXIMATE KIDNEY AGE/);
 await swipeOverview(-95,3);
 assert.match($('.readout-label').textContent,/APPROXIMATE VASCULAR AGE/);
 await swipeOverview(95,3);
 assert.match($('.readout-label').textContent,/APPROXIMATE KIDNEY AGE/);
 await click('#overview-switch');
 assert.deepEqual([...document.querySelectorAll('.overview-option')].map(option=>option.dataset.type),['kidney','heart-vascular','phenoage']);
 await click('.overview-option[data-type="phenoage"]');
 assert.equal(document.activeElement,$('#overview-switch'));
 assert.equal(document.querySelectorAll('.home-workspace .result-instrument').length,1);
 assert.match($('.readout-label').textContent,/CLINICAL PHENOAGE/);
 await click('.instrument-footer [data-action="open-overview-draft"]');
 assert.ok($('#main [data-action="report"]'),'The result link opens the selected draft.');
 await click('.mobile-nav [data-route="home"]');
 assert.match($('#result-instrument-title').textContent,/Clinical PhenoAge/);
 await pickOverview('kidney');
 await click('.instrument-footer [data-action="open-overview-draft"]');
 assert.match($('.heart-estimate').textContent,/APPROXIMATE KIDNEY AGE/);
 await click('.mobile-nav [data-route="history"]');
 await click('[data-action="start-system"][data-type="fitness"]');
 await click('.consent-screen [data-action="sample"][data-type="fitness"]');
 assert.match($('.system-report .report-heading').textContent,/ILLUSTRATIVE SAMPLE.*Fitness/s);
 assert.match($('.heart-estimate').textContent,/APPROXIMATE FITNESS AGE/);
 await click('.mobile-nav [data-route="history"]');
 await click('[data-action="start-system"][data-type="fitness"]');
 $('#consent').checked=true;await click('[data-action="consent-next"]');
 await click('[data-action="system-review-edit"][data-part="age"]');
 await enter('#system-age','33');await submit('#system-form');
 await click('#system-form [data-action="sample"][data-type="fitness"]');
 await click('.system-report [data-action="restore-draft"]');
 assert.match($('#system-prefill-age').parentElement.textContent,/33 years/,'Trying the sample leaves the personal draft available.');
 await click('.mobile-nav [data-route="history"]');
 await click('[data-action="start-system"][data-type="kidney"]');
 assert.match($('.modal').textContent,/Starting new clears this assessment’s working answers and keeps your saved history/);
 await click('[data-action="edit-existing-assessment"]');
 assert.ok($('#system-age').value,'Edit opens the completed assessment with its answers.');
 await click('.mobile-nav [data-route="history"]');
 await click('[data-action="start-system"][data-type="kidney"]');
 await click('[data-action="restart-assessment"]');
 assert.equal($('#consent').checked,false);
 await click('.consent-screen [data-action="sample"][data-type="kidney"]');
 assert.match($('.system-report .report-heading').textContent,/ILLUSTRATIVE SAMPLE.*Kidney/s);
 assert.match($('.heart-estimate').textContent,/APPROXIMATE KIDNEY AGE/);
 await click('.mobile-nav [data-route="history"]');
 await click('[data-action="start-system"][data-type="metabolic"]');
 assert.equal($('.consent-screen .eyebrow').textContent,'Metabolic');
 assert.equal($('.consent-screen h1').textContent,'Before you begin');
 assert.doesNotMatch($('.consent-screen').textContent,/under development|Before you start/);
 assert.equal($('.consent-screen .task-back').textContent,'My assessments');
 await click('.consent-screen .task-back');
 assert.ok($('.assessments-screen'));
 assert.equal(document.activeElement,$('[data-action="start-system"][data-type="metabolic"]'));
 await click('[data-action="start-system"][data-type="metabolic"]');
 await click('.consent-screen [data-action="sample"][data-type="metabolic"]');
 assert.match($('.system-report .report-heading').textContent,/ILLUSTRATIVE SAMPLE.*Metabolic/s);
 assert.match($('.heart-estimate').textContent,/APPROXIMATE METABOLIC AGE/);
 await click('.system-report [data-action="report-tab"][data-tab="methods"]');
 history.go(-1);await flush();
 assert.ok($('.consent-screen [data-action="sample"][data-type="metabolic"]'),'A preview returns to the exact screen it was opened from.');
 await click('.consent-screen [data-action="sample"][data-type="metabolic"]');
 await click('.mobile-nav [data-route="reports"]');
 await click('.reports-screen [data-action="report"]');
 assert.equal($('.system-report .task-back').textContent,'Reports');
 history.go(-1);await flush();
 assert.ok($('.reports-screen'));
 history.go(1);await flush();
 assert.ok($('.system-report'));
 await click('.system-report .task-back');
 await click('.reports-screen [data-action="remove-local"]');
 await click('[data-action="confirm-remove-local"]');
 assert.ok($('.reports-screen [data-action="sample-report"]'),'Removing an unsaved sample clears the current report.');
 for(const [type,title] of [['labs','Clinical PhenoAge'],['heart-vascular','Heart & Vascular'],['metabolic','Metabolic'],['kidney','Kidney'],['fitness','Fitness'],['profile','Health & lifestyle profile']]){
  await click('.mobile-nav [data-route="reports"]');
  assert.equal(document.querySelectorAll('.sample-report-grid [data-action="sample-report"]').length,6);
  await click('.sample-report-grid [data-type="'+type+'"]');
  assert.equal($('.report-heading h1').textContent,title);
  assert.ok(type==='functional'?$('.personal-report-document'):$('.kq-editorial'),'Every sample opens its supported report reader.');
  assert.deepEqual([...document.querySelectorAll('.report-tools [data-action="print"]')].map(button=>button.dataset.export),['report','technical']);
  assert.match($('#main').textContent,/This report is not a diagnosis/);
 }
 assert.equal(requests,0);
 assert.ok(Object.keys(localStorage).every(key=>['kq-theme-v2','kq-language-v1','kq-last-featured-news'].includes(key)));
});
