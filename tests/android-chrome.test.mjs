import assert from 'node:assert/strict';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {setImmediate} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {JSDOM} from 'jsdom';
import {renderShell} from '../public/app-shell.mjs';
import {THEME_KEY,themeBootstrap} from '../public/theme-system.mjs';

// Bundle the real native entry point while replacing the bridge to Android.
const [{outputFiles:[bundle]},styles,themes]=await Promise.all([
 build({
  absWorkingDir:fileURLToPath(new URL('../',import.meta.url)),
  entryPoints:['native/entry.mjs'],
  bundle:true,platform:'browser',format:'iife',write:false,
  plugins:[{
   name:'capacitor-test-bridge',
   setup(builder){
    builder.onResolve({filter:/^(@capacitor\/|@capgo\/native-purchases$)/},args=>({path:args.path,namespace:'test-bridge'}));
    builder.onLoad({filter:/.*/,namespace:'test-bridge'},({path})=>({contents:({
     '@capacitor/app':'export const App=globalThis.Capacitor.Plugins.App;',
     '@capacitor/core':'export const {Capacitor}=globalThis; export const {registerPlugin}=Capacitor;',
     '@capacitor/filesystem':'export const Filesystem={};',
     '@capacitor/share':'export const Share={};',
    })[path]??''}));
   },
  }],
 }),
 readFile(new URL('../public/styles.css',import.meta.url),'utf8'),
 readFile(new URL('../public/themes.css',import.meta.url),'utf8'),
]);

const dialogs=[
 ['method','About the assessments'],
 ['signup','Sign in or create an account'],
];

async function openAndroidApp(t,savedTheme){
 const dom=new JSDOM(`<!doctype html><html lang="en" data-hosting="native"><head>
  <meta name="geneticage-account-origin" content="https://accounts.example.test">
  <style>${styles}</style><style>${themes}</style></head>
  <body>${renderShell({consultations:false})}</body></html>`,{
  url:'https://localhost/',pretendToBeVisual:true,runScripts:'outside-only',
 });
 const {window}=dom;
 t.after(()=>window.close());
 const listeners=new Map(),palettes=[];
 window.Capacitor={
  getPlatform:()=>'android',
  Plugins:{App:{async addListener(event,listener){listeners.set(event,listener);}}},
  registerPlugin(name){
   assert.equal(name,'GeneticAgeSystemBars');
   return {async setPalette(palette){palettes.push({...palette});}};
  },
 };
 window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
 window.Headers=Headers;
 window.fetch=async (url,{method='GET'}={})=>{
  assert.equal(method,'GET');
  assert.equal(url,'https://accounts.example.test/api/native/session');
  return Response.json({emailSignIn:true},{status:401});
 };
 if(savedTheme)window.localStorage.setItem(THEME_KEY,savedTheme);
 window.eval(themeBootstrap);
 window.eval(bundle.text);
 await setImmediate();
 const query=selector=>window.document.querySelector(selector);
 return {
  window,palettes,query,
  click(selector){const element=query(selector);assert.ok(element,selector);element.click();},
  pressBack(canGoBack){
   const listener=listeners.get('backButton');
   assert.ok(listener,'Android Back listener is registered by the native entry point');
   listener({canGoBack});
  },
  screen:()=>query('.mobile-nav [aria-current="page"]')?.dataset.route,
  dialog:()=>query('#modal-title')?.textContent,
 };
}

test('Android Back dismisses each reported dialog before it traverses history',async t=>{
 const app=await openAndroidApp(t);
 assert.equal(app.screen(),'home');
 const historyBack=t.mock.method(app.window.history,'back');
 for(const [action,title] of dialogs){
  app.click('.mobile-nav [data-route="settings"]');
  app.click(`#main [data-action="${action}"]`);
  assert.equal(app.dialog(),title);
  const previousState=app.window.history.state;
  const calls=historyBack.mock.callCount();

  app.pressBack(true);
  assert.equal(app.dialog(),undefined);
  assert.equal(app.screen(),'settings');
  assert.deepEqual(app.window.history.state,previousState);
  assert.equal(historyBack.mock.callCount(),calls);

  const changed=once(app.window,'popstate',{signal:AbortSignal.timeout(1000)});
  app.pressBack(true);
  await changed;
  assert.equal(app.screen(),'home');
  assert.equal(historyBack.mock.callCount(),calls+1);
 }
 app.click('#main [data-action="method"]');
 assert.equal(app.dialog(),dialogs[0][1]);
 app.pressBack(false);
 assert.equal(app.dialog(),undefined);
 assert.equal(app.screen(),'home');
 assert.equal(historyBack.mock.callCount(),dialogs.length);
});

test('a backdrop tap closes either reported dialog without navigating or dismissing a drag from inside',async t=>{
 const app=await openAndroidApp(t);
 app.click('.mobile-nav [data-route="settings"]');
 for(const [action,title] of dialogs){
  app.click(`#main [data-action="${action}"]`);
  assert.equal(app.dialog(),title);
  const dialog=app.query('#modal-root [role="dialog"]');
  const backdrop=dialog.parentElement;

  dialog.dispatchEvent(new app.window.Event('pointerdown',{bubbles:true}));
  backdrop.click();
  assert.equal(app.dialog(),title);

  backdrop.dispatchEvent(new app.window.Event('pointerdown',{bubbles:true}));
  backdrop.click();
  assert.equal(app.dialog(),undefined);
  assert.equal(app.screen(),'settings');
 }
});

test('Android sends the active theme color and icon contrast on launch, selection and reopening',async t=>{
 const app=await openAndroidApp(t);
 assert.ok(app.window.document.documentElement.hasAttribute('data-android-system-bars'));
 const bloodMoon={color:'#131012',light:false};
 const blackMetal={color:'#101012',light:false};
 const bionic={color:'#f6f5f1',light:true};
 assert.deepEqual(app.palettes,[bloodMoon]);
 for(const [theme,palette] of [['black-metal',blackMetal],['blood-moon',bloodMoon],['bionic',bionic]]){
  app.click(`[data-theme-preference="${theme}"]`);
  await setImmediate();
  assert.deepEqual(app.palettes.at(-1),palette);
 }
 assert.deepEqual(app.palettes,[bloodMoon,blackMetal,bloodMoon,bionic]);

 const savedTheme=app.window.localStorage.getItem(THEME_KEY);
 assert.equal(savedTheme,'bionic');
 const reopened=await openAndroidApp(t,savedTheme);
 assert.deepEqual(reopened.palettes,[bionic]);
});
