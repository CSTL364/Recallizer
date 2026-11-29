import {readFileSync,writeFileSync} from 'node:fs';
import {createHash,createPrivateKey,createPublicKey,sign} from 'node:crypto';
const version=JSON.parse(readFileSync('v4/package.json','utf8')).version;
const key=createPrivateKey(process.env.OTA_PRIVATE_KEY);
if(createPublicKey(key).export({type:'spki',format:'der'}).toString('base64')!==process.env.OTA_PUBLIC_KEY.trim())throw Error('Signing keys do not match');
const tag=process.env.OTA_CHANNEL==='public'?'recallizer-v4-public-ota':'recallizer-v4-ota';
const m={abi:1,sequence:Number(process.env.SEQUENCE),version,url:'https://github.com/CSTL364/Recallizer/releases/download/'+tag+'/bundle.zip',checksum:createHash('sha256').update(readFileSync('bundle.zip')).digest('hex')};
m.signature=sign('sha256',Buffer.from(JSON.stringify([m.abi,m.sequence,m.version,m.url,m.checksum])),key).toString('base64');
writeFileSync('manifest.json',JSON.stringify(m));
