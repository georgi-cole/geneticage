import {App} from '@capacitor/app';
import {Capacitor,registerPlugin} from '@capacitor/core';
import {currentTheme} from '../public/theme-system.mjs';

if (Capacitor.getPlatform()==='android') {
 const bars=registerPlugin('GeneticAgeSystemBars');
 const root=document.documentElement;
 root.dataset.androidSystemBars='';

 function syncSystemBars(){
  const color=getComputedStyle(root).getPropertyValue('--header-bg').trim();
  const light=currentTheme().scheme==='light';
  void bars.setPalette({color,light}).catch(error=>console.warn('Could not update Android system bars.',error));
 }

 window.addEventListener('kq:theme-change',syncSystemBars);
 syncSystemBars();

 void App.addListener('backButton',({canGoBack})=>{
  const dismiss=document.querySelector('#modal-root .modal .close');
  if(dismiss){
   dismiss.click();
   return;
  }
  if(canGoBack)window.history.back();
 }).catch(error=>console.warn('Could not register Android Back handler.',error));
}
