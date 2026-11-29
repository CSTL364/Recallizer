import { CapacitorUpdater } from '@capgo/capacitor-updater';
import { Capacitor, CapacitorHttp } from '@capacitor/core';
const tag=import.meta.env.VITE_OTA_CHANNEL==='public'?'recallizer-v4-public-ota':'recallizer-v4-ota';
const endpoint='https://api.github.com/repos/CSTL364/Recallizer/releases/tags/'+tag;
const abi=1;
let busy=false, pending:string|undefined;
export async function applyPending(idle:()=>boolean){if(busy||!pending||!idle())return;busy=true;try{await CapacitorUpdater.set({id:pending});pending=undefined}catch(e){console.warn('OTA activation',e)}finally{busy=false}}
function newer(candidate:string,installed:string){
 const parse=(v:string)=>/^4\.(\d+)\.(\d+)-alpha\.(\d+)$/.exec(v)?.slice(1).map(Number);
 const a=parse(candidate),b=parse(installed);if(!a||!b)return false;
 for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]>b[i]}return false;
}
export async function checkUpdate(idle:()=>boolean,status:(s:string)=>void){
 if(!Capacitor.isNativePlatform()||busy)return;
 busy=true;
 try{
 if(pending){if(idle()){await CapacitorUpdater.set({id:pending});pending=undefined}return;}
 status('Checking for updates…');
 const release=await CapacitorHttp.get({url:endpoint,headers:{Accept:'application/vnd.github+json','Cache-Control':'no-cache'}});
 if(release.status!==200){status('No OTA release available.');return;}
 const asset=release.data?.assets?.find((a:any)=>a.name==='manifest.json');
 if(!asset){status('No update manifest available.');return;}
 const response=await CapacitorHttp.get({url:asset.browser_download_url+'?asset='+asset.id,headers:{'Cache-Control':'no-cache'}});
 if(response.status!==200){status('Could not fetch update manifest.');return;}
 const m=typeof response.data==='string'?JSON.parse(response.data):response.data;
 // Fail closed until a release signing key is provisioned.
 const key=import.meta.env.VITE_OTA_PUBLIC_KEY;
 if(!key){status('OTA signing key not configured.');return;}
 if(m.abi!==abi||!Number.isSafeInteger(m.sequence)||m.sequence<=0||!/^4\.\d+\.\d+-alpha\.\d+$/.test(m.version)||m.url!=='https://github.com/CSTL364/Recallizer/releases/download/'+tag+'/bundle.zip'||! /^[a-f0-9]{64}$/.test(m.checksum)){status('Incompatible update manifest.');return;}
 const payload=JSON.stringify([m.abi,m.sequence,m.version,m.url,m.checksum]);
 const pub=await crypto.subtle.importKey('spki',Uint8Array.from(atob(key),c=>c.charCodeAt(0)),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',pub,Uint8Array.from(atob(m.signature),c=>c.charCodeAt(0)),new TextEncoder().encode(payload)))throw Error('Invalid update signature');
 const current=await CapacitorUpdater.current();
 if(current.bundle.version===m.version||!newer(m.version,__APP_VERSION__)||m.sequence<=Number(localStorage.getItem('recallizer-ota-sequence')||0)) {status('Up to date · '+__APP_VERSION__);return;}
 status('Downloading update…');
 const bundle=await CapacitorUpdater.download({url:m.url,version:m.version,checksum:m.checksum});
 pending=bundle.id;
 status('Update ready. Installs automatically when no session is active.');
 if(idle()){await CapacitorUpdater.set({id:pending});pending=undefined}
 }catch(e){status('Update unavailable; will retry.');console.warn('OTA',e)}finally{busy=false}
}
declare const __APP_VERSION__:string;
