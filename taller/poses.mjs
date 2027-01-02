// node taller/poses.mjs hoja.jpg: todas las posturas de p.persona, para ver que ninguna queda antinatural
import { createCanvas } from "@napi-rs/canvas"; import { writeFileSync } from "node:fs";
const R=new URL("..",import.meta.url).href; const p=await import(R+"pinceles/index.js"), {cargaEstilo,estilo:e}=await import(R+"nucleo/estilo-vivo.js"); await cargaEstilo("viva");
const W=230,H=300; const P=Object.keys((await import(R+"pinceles/persona.js")).POSES);
const mostres=P.flatMap(q=>["camina","corre","empuja","senala","agachado"].includes(q)?[[q,1,.5],[q,1,.62],[q,1,.74],[q,-1,.9]]:[[q,0,.5],[q,1,.9]]);
const N=10,L=createCanvas(N*W,Math.ceil(mostres.length/N)*H),c=L.getContext("2d");
mostres.forEach(([q,m,t],i)=>{c.save();c.translate((i%N)*W,Math.floor(i/N)*H);c.beginPath();c.rect(0,0,W-2,H-2);c.clip();c.fillStyle="#cfefff";c.fillRect(0,0,W,H);p.persona(c,e,{x:W/2,suelo:H-30,alto:225,quien:["nora","teo","iris","bruno"][i%4],pose:q,mira:m,t});c.fillStyle="#000";c.font="15px sans-serif";c.fillText(q+" "+m,4,16);c.restore();});
writeFileSync(process.argv[2],L.toBuffer("image/jpeg",90)); process.exit(0);
