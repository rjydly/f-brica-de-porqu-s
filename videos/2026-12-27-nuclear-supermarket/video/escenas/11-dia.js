// «So you stay inside for a whole day. In a supermarket.» Lola mira el reloj, triste; de pronto se da cuenta de dónde está y el pasillo brilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, LOL, botiga, sombra, baila, confeti, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", DIA = f.en("day"), SUPER = f.en("supermarket");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DIA, 1.06], [SUPER - 0.35, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("in") - 0.02; if (!n) { fondo(c, "#7a86b8", "#7480b2", 1930, "#4f5a8a"); sombra(c, 540, 2010, 210); gente(c, LOL, { x: 540, suelo: 2004, alto: 960, pose: "jarras", cara: "triste", mira: 0.5 * w, giro: 0.02 * w, t }); letrero(c, 540, 860, "24 HOURS", 150, { k: entra(t, f.en("whole") - 0.15), ang: -0.03 }); return; } botiga(c, t * 60); c.save(); c.translate(540, 1500); c.rotate(t * 0.25); c.fillStyle = "rgba(255,246,190,0.42)"; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1500, i * 0.628, i * 0.628 + 0.3); c.closePath(); c.fill(); } c.restore(); baila(c, t, { x: 540, suelo: 2004, alto: 980, quien: LOL, cara: "contento", fuerza: 0.8 }); confeti(c, 540, 1500, t, SUPER - 0.2, { n: 30 }); letrero(c, 540, 850, "wait a second...", 116, { fondo: "#ffd23f", k: entra(t, SUPER - 0.35), ang: 0.03 });
  });
}
