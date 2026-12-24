// «Lie down, and you’re the bread.» Lola, tumbada sobre una rebanada, moja en la sopa eléctrica; el rayo, con servilleta, la espera con la cuchara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, chispa, estallido, gente, rayo, rayos } from "../comun.js";
const f = voz.frase(3);
export const empieza = "lie@3", PAN = f.en("bread");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.2, PAN)), w = Math.sin(t * 6), z = t > PAN - 0.05;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.12], [PAN, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    rayos(c, t, "#6a5ad0", "#7566da"); rayo(c, 850, 1420, 0.92, t, { boca: "risa", mira: -0.6, miraY: 0.7, ang: 0.05 * w, brazos: [[-260, -200 + 24 * w], [240, -260]] }); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[790, 1130], [930, 1130], [890, 1250], [840, 1250]], 8), "#fff"); }); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(40, 1560); g.quadraticCurveTo(120, 2080, 540, 2080); g.quadraticCurveTo(960, 2080, 1040, 1560); g.closePath(); }, "#ff7a9c"); e.pieza(c, (g) => p.ovalo(g, 540, 1560, 500, 120), "#ffd23c"); }); c.save(); c.beginPath(); p.ovalo(c, 540, 1560, 480, 104); c.clip(); c.fillStyle = "#fff0a0"; for (let i = 0; i < 6; i++) { p.ovalo(c, 540 + 340 * Math.sin(i * 2 + t), 1560 + 60 * Math.cos(i * 3 + t * 1.4), 90, 20); c.fill(); } c.restore(); for (let i = 0; i < 4; i++) if ((t * 7 + i * 1.3) % 2 < 1.1) chispa(c, 180 + i * 230, 1570, 140 + i * 260, 1400, 1, { semilla: "s" + i + Math.floor(t * 7), w: 11 }); c.save(); c.translate(p.mezcla(300, 430, u), p.mezcla(1000, 1420, u) + 14 * w); c.rotate(p.mezcla(-0.5, 0.16, u) + 0.04 * w); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-390, -80); g.quadraticCurveTo(-460, -190, -300, -190); g.lineTo(300, -190); g.quadraticCurveTo(460, -190, 390, -80); g.lineTo(390, 130); g.lineTo(-390, 130); g.closePath(); }, "#c98a4a"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-350, -80); g.quadraticCurveTo(-400, -150, -280, -150); g.lineTo(280, -150); g.quadraticCurveTo(400, -150, 350, -80); g.lineTo(350, 90); g.lineTo(-350, 90); g.closePath(); }, "#ffe3b0", { grosor: 7 }); }); c.rotate(Math.PI / 2); gente(c, LOLA, { x: 10, suelo: 380, alto: 720, pose: "tiembla", cara: z ? "grito" : "susto", mira: 0, t }); c.restore(); estallido(c, 540, 1520, 520, p.rango(t, PAN, PAN + 0.2), "#fff");
  });
}
