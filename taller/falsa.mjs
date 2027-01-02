// veu provisional (només temps): node taller/falsa.mjs videos/<video>
import {readFileSync as r,writeFileSync as w,mkdirSync as m,existsSync as x} from "node:fs";
import { dirname, join as junta } from "node:path"; import { fileURLToPath } from "node:url";
const TALLER = dirname(fileURLToPath(import.meta.url)), CASA = junta(TALLER, "..");
const d=process.argv[2],g=JSON.parse(r(d+"/guion.json"));m(d+"/voz",{recursive:true});if(x(d+"/voz/voz.mp3")){console.log("ja té veu");process.exit()}
const ex=JSON.parse(r(CASA+"/videos/2026-12-24-short-friend-logistics/voz/linea.json"));
let t=0;const fr=[],pa=[];g.frases.forEach((f,i)=>{const a=t;f.dice.split(/\s+/).forEach(p=>{const l=0.13+p.replace(/\W/g,"").length*0.045;pa.push({dice:p,desde:t,hasta:t+l,frase:i+1,resaltada:false});t+=l+(/[.,?!]$/.test(p)?0.18:0.02)});fr.push({n:i+1,...f,desde:a,hasta:t-0.1});t+=0.22});
for(const q of pa)for(const k of Object.keys(q))if(!(k in ex.palabras[0]))delete q[k];
w(d+"/voz/linea.json",JSON.stringify({firma:"falsa",dura:+t.toFixed(2),frases:fr,palabras:pa},null,1));console.log("dura",t.toFixed(1),JSON.stringify(pa[0]));
