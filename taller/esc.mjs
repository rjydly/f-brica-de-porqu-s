// node taller/esc.mjs <spec.mjs> [només escenes 01-x,02-y] → comun.js, accion.js, escenes i efectos.js
// spec: { video, copia:{ "video": "f1,f2" }, comun:"codi", e:[[arxiu, que, n, paraula, {CONST:"paraula"|"=expr"}, "zoom", "cos", "sons"]] }
import {readFileSync as r,writeFileSync as w,readdirSync,copyFileSync,existsSync,rmSync,mkdirSync} from "node:fs";import {resolve} from "node:path";
import { dirname, join as junta } from "node:path"; import { fileURLToPath } from "node:url";
const TALLER = dirname(fileURLToPath(import.meta.url)), CASA = junta(TALLER, "..");
const S=TALLER,R=CASA+"/videos/";
const s=(await import(resolve(process.argv[2]))).default,D=R+readdirSync(R).find(x=>x.endsWith("-"+s.video))+"/video";
const treu=(v,n)=>{const L=r(R+readdirSync(R).find(x=>x.endsWith("-"+v))+"/video/comun.js","utf8").split("\n"),i=L.findIndex(l=>new RegExp(`^(export )?(const|function) ${n}\\b`).test(l));if(i<0)throw Error(`${v}: no hi ha ${n}`);let j=i;const obre=(a)=>(a.match(/[{([]/g)||[]).length-(a.match(/[})\]]/g)||[]).length;let k=obre(L[i]);while(k>0)k+=obre(L[++j]);return L.slice(i,j+1).join("\n")};
let com=r(S+"/base.js","utf8").trimEnd()+"\n";
for(const [v,ns] of Object.entries(s.copia||{}))for(const n of ns.split(","))com+=treu(v,n.trim())+"\n";
com=`// ${s.que||"Los dibujos de este vídeo."}\n`+com+s.comun.trim()+"\n";
com=com.replace(/export \* from ".\/accion.js";/,m=>m+"\nimport { texto, sombra, estallido, polvo, corazones, letrero, flecha } from \"./accion.js\";").replace(/\nimport \{ texto \} from "[^"]+";/g,"");
mkdirSync(D+"/escenas",{recursive:true});w(D+"/comun.js",com);copyFileSync(S+"/accio.js",D+"/accion.js");
const noms=[...new Set([...(com+r(S+"/accio.js","utf8")).matchAll(/^export (?:const|function) (\w+)/gm)].map(m=>m[1]).concat("NORA TEO IRIS BRUNO LOLA SAMIR ABUELO".split(" ")))];
const nomes=process.argv[3]?.split(",");let fx="",imp="";
const T=(x,K,i)=>/^[\d.]+$/.test(x)?`f(${K.n}).desde + ${x}`:x.replace(/\b([A-Z][A-Z0-9_]*)\b/g,(m)=>K.c[m]!==undefined?`${m}${i}`:m).replace(/\bFIN\b/g,`f(${K.n}).hasta`);
s.e.forEach(([a,que,n,pal,cs,zoom,cos,sons=""],i)=>{const ks=Object.keys(cs),usa=noms.filter(x=>new RegExp(`(?<!["\\w]|[^.]\\.)${x}\\b(?!:)`).test(cos));
 const g=JSON.parse(r(D+"/../guion.json","utf8"));
 const c=`// «${[].concat(n).map(k=>g.frases[k-1].dice).join(" ")}» ${que}
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ${usa.join(", ")} } from "../comun.js";
const f = voz.frase(${[].concat(n)[0]})${Array.isArray(n)?n.slice(1).map((k,j)=>`, f${j+2} = voz.frase(${k})`).join(""):""};
export const empieza = ${pal===0?0:`"${pal}@${[].concat(n)[0]}"`}${ks.map(k=>`, ${k} = ${cs[k][0]==="="?cs[k].slice(1):`f.en("${cs[k]}")`}`).join("")};
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = ${Array.isArray(n)?`f${n.length}`:"f"}.hasta, zoom = p.recorrido([[f.desde, ${zoom.split("|")[0]}], ${zoom.split("|")[1]||""}[FIN + 0.4, ${zoom.split("|")[2]||1.1}]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    ${cos.trim()}
  });
}
`; if(!nomes||nomes.includes(a))w(`${D}/escenas/${a}.js`,c);
 if(ks.length)imp+=`import { ${ks.map(k=>`${k} as ${k}${i}`).join(", ")} } from "./video/escenas/${a}.js";\n`;
 const K={n:[].concat(n)[0],c:cs},l=sons.split(";").map(x=>x.trim()).filter(Boolean).map(x=>{const [so,te,ni="-5",to,...q]=x.split(" ");return `suena("${so}", ${T(te,K,i)}, { nivel: ${ni}${to&&to!=="1"?`, tono: ${to}`:""}${q.length?`, que: "${q.join(" ")}"`:""} });`});if(l.length)fx+=l.join(" ")+"\n";});
const viu=new Set(s.e.map(x=>x[0]+".js"));for(const x of readdirSync(D+"/escenas"))if(!viu.has(x))rmSync(`${D}/escenas/${x}`);
w(D+"/../efectos.js",`// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).\nimport { voz } from "#voz";\n${imp}const lista = [], suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op }), f = (n) => voz.frase(n);\n${fx}export default lista;\n`);
console.log(s.video,s.e.length,"escenes");
