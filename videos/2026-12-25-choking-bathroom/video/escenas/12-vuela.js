// «And the steak? It flies. All the way into grandpa’s soup.» El filete, con cara de felicidad, cruza el restaurante a cámara lenta por delante de todas las caras; ¡plof!, en la sopa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, IRIS, NORA, SAMIR, TEO, estallido, filete, gente, mesa, resto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", VUELA = f.en("flies"), SOPA = f.en("soup");
export function sopa(c, x, y, s, t, chof = 0) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-200, -60); g.quadraticCurveTo(-170, 90, -60, 100); g.lineTo(60, 100); g.quadraticCurveTo(170, 90, 200, -60); g.closePath(); }, "#e9ecff"); e.pieza(c, (g) => p.ovalo(g, 0, -60, 200, 44), "#ff9d4c"); if (chof > 0 && chof < 1) for (let i = 0; i < 8; i++) { const a = -2.8 + i * 0.35; e.bola(c, 330 * chof * Math.cos(a), -70 + 420 * chof * Math.sin(a) + 460 * chof * chof, 30 * (1 - chof) + 4, "#ff9d4c", { grosor: 6 }); } c.restore(); }); }
export function pinta(c, t) {
  const u = p.rango(t, VUELA - 0.15, SOPA), n = t > SOPA - 0.55, X = p.mezcla(400, 1860, u), chof = p.rango(t, SOPA, SOPA + 0.7), w = Math.sin(t * 6), cam = p.mezcla(540, 1700, p.suaviza(p.rango(u, 0.05, 0.95)));
  p.pantalla(c, { x: cam, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [VUELA, 1], [SOPA, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.save(); c.translate(cam - 540 - ((cam - 540) % 290), 0); resto(c, t); c.restore(); gente(c, SAMIR, { x: 180, suelo: 2080, alto: 1000, pose: u > 0 ? "arriba" : "empuja", cara: u > 0 ? "feliz" : "dolor", mira: 1, giro: 0.05 * w, t }); [[NORA, 640], [TEO, 960], [IRIS, 1270]].forEach(([q, x], i) => gente(c, q, { x, suelo: 2040, alto: 840, pose: "quieto", cara: "susto", mira: Math.max(-1, Math.min(1, (X - x) / 240)), miraY: -0.7, giro: 0.03 * Math.sin(t * 5 + i), t: t + i })); gente(c, ABUELO, { x: 1860, suelo: 2100, alto: 1000, pose: "quieto", cara: "contento", mira: 0, giro: 0.03 * w, t }); mesa(c, 1860, 1850, 1.2, t, { plato: 0 }); if (u > 0 && u < 1) filete(c, X, 1500 - 520 * Math.sin(Math.PI * Math.min(1, u * 0.96)) + 270 * u, 0.95, t, { cara: 1, boca: "risa", ang: u * 9, mira: 1 }); sopa(c, 1860, 1780, 0.9, t, chof); estallido(c, 1860, 1700, 420, p.rango(t, SOPA, SOPA + 0.2), "#fff");
  });
}
