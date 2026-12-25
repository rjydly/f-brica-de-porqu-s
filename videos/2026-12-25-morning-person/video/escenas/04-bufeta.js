// «Step two. Drink a big glass of water before bed. Your bladder doesn’t have a snooze button.» Teo bebe un vaso enorme; la vejiga, con silbato y cara de sargento, se llena y marca el paso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PJ, gente, letrero, nit, rayos, sombra, vejiga } from "../comun.js";
const f = voz.frase(4);
export const empieza = "step@4", AGUA = f.en("water"), VEJIGA = f.en("bladder"), SNOOZE = f.en("snooze");
export function pinta(c, t) {
  const n = t > f.en("your") - 0.12, w = Math.sin(t * 6), u = p.rango(t, f.en("drink"), f.en("bed") + 0.2);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [AGUA, 1.02], [f.en("your") - 0.12, 1.06], [f.en("your"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { nit(c, t); sombra(c, 400, 1996, 180); gente(c, PJ, { x: 400, suelo: 1990, alto: 960, pose: "quieto", cara: u > 0.1 ? "ahogo" : "feliz", mira: 0.6, giro: u > 0 ? -0.05 : 0, t, manoD: [670, 1590], manoI: [520, 1660] }); c.save(); c.translate(740, 1500); c.rotate(-0.9 * p.suaviza(Math.min(1, u * 4))); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[-130, -300], [130, -300], [100, 130], [-100, 130]]), "#e6f6ff"); }); c.fillStyle = "#5cc0ff"; const h = p.mezcla(-260, 100, u); c.beginPath(); c.moveTo(-127 + (h + 300) * 0.07, h); c.lineTo(127 - (h + 300) * 0.07, h + 8 * w); c.lineTo(92, 118); c.lineTo(-92, 118); c.closePath(); c.fill(); c.fillStyle = "rgba(255,255,255,0.8)"; c.beginPath(); c.roundRect(-96, -250, 22, 280, 10); c.fill(); c.restore(); letrero(c, 540, 870, u > 0.1 ? "glug glug" : "step 2", 122, { fondo: u > 0.1 ? "#8fd0ff" : "#ffd23f", k: p.rebota(p.rango(t, u > 0.1 ? f.en("drink") + 0.1 : f.desde, (u > 0.1 ? f.en("drink") + 0.1 : f.desde) + 0.25)), ang: -0.03 }); return; } rayos(c, t, "#ff9ab8", "#ff8cae", 1600); c.fillStyle = "#c94f78"; c.fillRect(-900, 1990, 2900, 900); sombra(c, 540, 2030, 260); const l = p.rango(t, VEJIGA - 0.3, f.hasta), s = t > SNOOZE - 0.2; vejiga(c, 540, 1950 - 22 * Math.abs(w), 1.5 + 0.15 * l, t, { lleno: 0.3 + 0.62 * l, silbato: 1, cejas: 0.9, mira: 0.4 * w, brazos: [[-280, -330 + 50 * w], [280, -330 - 50 * w]] }); letrero(c, 540, 870, s ? "NO SNOOZE" : "wake up!!", 124, { fondo: s ? "#ff3b4e" : "#fff", color: s ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, s ? SNOOZE - 0.2 : VEJIGA - 0.2, (s ? SNOOZE - 0.2 : VEJIGA - 0.2) + 0.2)) * (!s && t < VEJIGA - 0.2 ? 0 : 1), ang: 0.03 * Math.sin(t * 20) });
  });
}
