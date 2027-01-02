// node taller/fi.mjs videos/<video> [segundo de la portada]: escenas.json, plan.md, portada i hechos a partir de les escenes
import {readFileSync as r,writeFileSync as w,readdirSync} from "node:fs";import {execFileSync} from "node:child_process";
import {resolve} from "node:path";
const d=resolve(process.argv[2]),s=process.argv[3],g=JSON.parse(r(d+"/guion.json"));
const o=execFileSync("node",["automatico/prueba.mjs",d,"escenas"],{encoding:"utf8"}).trim().split("\n").pop(),R=JSON.parse(o);if(R.errores.length||R.avisos.length)console.log(R.errores,R.avisos);
const l=JSON.parse(r(d+"/voz/linea.json"));
const E=readdirSync(d+"/video/escenas").sort().map((a,i)=>{const t=r(`${d}/video/escenas/${a}`,"utf8"),x=R.escenas[i],emp=/empieza = ("([^"]+)"|0)/.exec(t);return{archivo:a,empieza:emp?.[2]??0,frases:l.frases.filter(f=>f.desde>=x.empieza-0.15&&f.desde<x.acaba-0.15).map(f=>f.n),que:t.split("\n")[0].replace(/^\/\/ «.*?» ?/,""),desde:x.empieza,hasta:x.acaba}});
w(d+"/escenas.json",JSON.stringify(E,null,2)+"\n");
w(d+"/plan.md",`# Plan: ${g.titulo}\n\n| Escena | Frases | Lo que se ve |\n|---|---|---|\n${E.map(x=>`| ${x.archivo} | ${x.frases.map(n=>g.frases[n-1].dice).join(" ")} | ${x.que} |`).join("\n")}\n`);
if(s){g.portada={...g.portada,segundo:+s};w(d+"/guion.json",JSON.stringify(g,null,2)+"\n")}
const a=JSON.parse(r(d+"/auto.json"));a.hechos=["tema","guion","voz","plan","escenas","repaso","efectos","render"];w(d+"/auto.json",JSON.stringify(a,null,2)+"\n");
console.log(E.map(x=>`${x.archivo} ${x.desde.toFixed(1)} [${x.frases}]`).join("\n"));
