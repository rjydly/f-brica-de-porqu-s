// «When it says it's safe, you go home. And yes. There's still a line at the checkout.» La radio da el visto bueno y salen; pero en la caja, la cola sigue igual, con caracol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, caracol, LOL, botiga, radio, sombra, texto, letrero, BRUNO, ABUELO } from "../comun.js";
const f = voz.frase(16);
export const empieza = "when@16", SEGUR = f.en("safe"), CASA = f.en("home"), CUA = f.en("line");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SEGUR, 1.05], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { rayos(c, t, "#8fe0b0", "#80d8a4", 1450); sombra(c, 330, 2010, 180); gente(c, LOL, { x: 330, suelo: 2004 - 16 * Math.abs(w), alto: 960, pose: t > SEGUR - 0.1 ? "arriba" : "quieto", cara: "contento", mira: 0.6, t }); radio(c, 790, 1720 + 10 * w, 0.72, t, { ones: 1, mira: -0.6 }); letrero(c, 540, 850, t > CASA - 0.2 ? "home!" : "all clear", 140, { fondo: "#8fe05c", k: entra(t, t > CASA - 0.2 ? CASA - 0.18 : SEGUR - 0.2), ang: -0.03 }); return; } botiga(c); e.objeto(c, (c) => { e.caja(c, 860, 1330, 26, 340, 8, "#8a92ab"); e.caja(c, 790, 1210, 170, 150, 30, "#63c132"); e.caja(c, 640, 1640, 480, 320, 24, "#565c86"); e.caja(c, 620, 1610, 520, 54, 18, "#2f3350"); }); texto(c, 875, 1288, "1", 120, { color: "#fff" }); for (let i = 0; i < 6; i++) { c.fillStyle = "#6a72a0"; c.fillRect(640 + ((i * 84 + t * 60) % 480), 1622, 12, 30); } [[ABUELO, 550, 0], [BRUNO, 335, 1.2], [LOL, 115, 2.1]].forEach(([q, x, d]) => { sombra(c, x, 1996, 110); gente(c, q, { x, suelo: 1990 - 5 * Math.abs(Math.sin(t * 4 + d)), alto: 650, pose: d === 2.1 ? "quieto" : "jarras", cara: d === 2.1 ? "enfado" : "dormido", mira: 0.7, t: t + d }); }); caracol(c, p.mezcla(560, 700, p.rango(t, f.en("and"), FIN)), 2060, 0.9, t); letrero(c, 540, 850, "still. a. line.", 128, { fondo: "#ffd23f", k: entra(t, CUA - 0.25), ang: 0.03 });
  });
}
