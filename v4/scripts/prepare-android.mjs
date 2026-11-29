import {readFile,writeFile,readdir,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const v4=fileURLToPath(new URL('../',import.meta.url));
const res=path.join(v4,'android/app/src/main/res');
const java=path.join(v4,'android/app/src/main/java/io/github/cstl364/recallizer/MainActivity.java');
await writeFile(java,`package io.github.cstl364.recallizer;
import android.os.Bundle;
import android.view.View;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.graphics.Insets;
import com.getcapacitor.BridgeActivity;
public class MainActivity extends BridgeActivity {
 @Override public void onCreate(Bundle state) {
  super.onCreate(state);
  WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
  View root = findViewById(android.R.id.content);
  root.setBackgroundColor(android.graphics.Color.rgb(20,25,30));
  WindowCompat.getInsetsController(getWindow(),root).setAppearanceLightStatusBars(false);
  WindowCompat.getInsetsController(getWindow(),root).setAppearanceLightNavigationBars(false);
  ViewCompat.setOnApplyWindowInsetsListener(root,(view,insets)->{
   Insets bars=insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
   view.setPadding(bars.left,bars.top,bars.right,bars.bottom);
   return WindowInsetsCompat.CONSUMED;
  });
  ViewCompat.requestApplyInsets(root);
 }
}
`);
for(const dir of await readdir(res)){
 if(!/^mipmap-(mdpi|hdpi|xhdpi|xxhdpi|xxxhdpi)$/.test(dir))continue;
 for(const name of ['ic_launcher.png','ic_launcher_round.png','ic_launcher_foreground.png']){
  await copyFile(path.join(v4,'..',name.includes('foreground')?'icon-maskable.png':'icon-512.png'),path.join(res,dir,name));
 }
}
for(const dir of ['mipmap-anydpi-v26','mipmap-anydpi']){
 for(const name of ['ic_launcher.xml','ic_launcher_round.xml']){
  const file=path.join(res,dir,name);
  try{let xml=await readFile(file,'utf8');xml=xml.replace(/android:drawable="@drawable\/ic_launcher_foreground"/g,'android:drawable="@mipmap/ic_launcher_foreground"');await writeFile(file,xml)}catch(e){if(e.code!=='ENOENT')throw e}
 }
}
console.log('Android safe areas and launcher artwork prepared.');

 // Keep Java namespace fixed; only the installed application identity changes.
const channel=process.env.VITE_OTA_CHANNEL==='public'?'public':'dev';
const appId='io.github.cstl364.recallizer'+(channel==='dev'?'.dev':'');
const appName=channel==='dev'?'Recallizer Dev':'Recallizer';
const gradle=path.join(v4,'android/app/build.gradle');
let build=await readFile(gradle,'utf8');
if(!/applicationId\s+["'][^"']+["']/.test(build))throw Error('Android applicationId not found');
build=build.replace(/applicationId\s+["'][^"']+["']/,'applicationId "'+appId+'"');
await writeFile(gradle,build);
const strings=path.join(res,'values/strings.xml');
let labels=await readFile(strings,'utf8');
for(const key of ['app_name','title_activity_main','package_name','custom_url_scheme']){
 const value=['app_name','title_activity_main'].includes(key)?appName:appId;
 labels=labels.replace(new RegExp('(<string name="'+key+'">)[^<]*(</string>)'),'$1'+value+'$2');
}
await writeFile(strings,labels);
console.log('Android '+channel+' identity: '+appId);
