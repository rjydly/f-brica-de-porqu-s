// node taller/crea.mjs <spec.mjs>…   → carpeta del vídeo con guion.md, idea.md, pie.txt, guion.json y auto.json
import { existsSync, writeFileSync, mkdirSync, rmSync } from "node:fs"; import { join, resolve } from "node:path"; import { spawnSync } from "node:child_process";
import { dirname, join as junta } from "node:path"; import { fileURLToPath } from "node:url";
const TALLER = dirname(fileURLToPath(import.meta.url)), CASA = junta(TALLER, "..");
const R=CASA;
for (const f of process.argv.slice(2)) { const s=(await import(resolve(f))).default, dir=join(R,"videos",`${s.fecha||new Date().toISOString().slice(0,10)}-${s.nombre}`);
 mkdirSync(join(dir,"video","escenas"),{recursive:true});
 const n=s.frases.length, pal=s.frases.map(x=>x[0]).join(" ").split(/\s+/).length;
 writeFileSync(join(dir,"guion.md"),`# ${s.titulo}\n\n**En una frase:** ${s.una}\n**Duración:** unos ${Math.round(pal/2.9)} segundos (${pal} palabras).\n\n## El gancho\n\n> ${s.frases.slice(0,s.gancho).map(x=>x[0]).join(" ")}\n\nPrimer segundo: ${s.primero}\n\n## Frase a frase\n\n| # | Frase | Resalta | Lo que se ve |\n|---|---|---|---|\n${s.frases.map((x,i)=>`| ${i+1} | ${x[0]} | ${x[1]} | ${x[2]} |`).join("\n")}\n\n## Para leer de corrido\n\n${s.frases.map(x=>x[0]).join(" ")}\n`);
 writeFileSync(join(dir,"idea.md"),`# ${s.pregunta}\n\nHecho el ${new Date().toISOString().slice(0,10)}.\n\n## En una frase\n${s.una}\n\n## Los datos y de dónde salen\n${(s.datos||["Es una broma: no lleva datos."]).map(x=>`- ${x}`).join("\n")}\n`);
 writeFileSync(join(dir,"pie.txt"),s.pie.join("\n")+"\n");
 if(!existsSync(join(dir,"guion.json"))) writeFileSync(join(dir,"guion.json"),JSON.stringify({titulo:s.titulo,idioma:"en",estilo:"viva",subtitulos:"arriba",portada:{titular:s.portada},voz:{idioma:"en"},frases:[]},null,2)+"\n");
 const r=spawnSync("node",["fabrica.mjs","guion",dir,"--gancho",String(s.gancho),"--idioma","en","--estilo","viva"],{cwd:R,encoding:"utf8"}); if(r.status) {console.log(r.stdout,r.stderr);process.exit(1)}
 rmSync(join(dir,"plan.md"),{force:true});
 if(!existsSync(join(dir,"auto.json"))) writeFileSync(join(dir,"auto.json"),JSON.stringify({aMano:true,pronto:true,...(s.desde?{desde:s.desde}:{}),...(s.caduca?{caduca:s.caduca}:{}),red:s.red,...(s.formato?{formato:s.formato}:{}),creado:new Date().toISOString().slice(0,10),pregunta:s.pregunta,titulo:s.titulo,hechos:["tema","guion"],intentos:1,notas:[],uso:[],dudas:false},null,2)+"\n");
 for(const x of s.frases) if(!x[0].toLowerCase().includes(x[1].toLowerCase())) console.log("resalta mal:",x[0],x[1]);
 console.log(dir.split("/").pop(),n,"frases",pal,"palabras"); }
