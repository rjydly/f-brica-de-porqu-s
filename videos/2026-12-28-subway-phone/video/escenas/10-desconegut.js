// «And who does everyone forget? The stranger next to you.» La silueta se ilumina: es Samir, que lo ha visto todo desde al lado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, andana, silueta, sombra, texto, letrero, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", TOTHOM = f.en("everyone"), DESCONEGUT = f.en("stranger");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DESCONEGUT, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > DESCONEGUT - 0.1; if (!n) { fondo(c, "#2f2c5c", "#2a2754", 1990, "#211f45"); silueta(c, 540 + 8 * w, 2000, 1050); texto(c, 540 + 8 * w, 1270, "?", 260 + 14 * Math.sin(t * 5), { color: "#ffd23f", contorno: "#1f1b3d" }); letrero(c, 540, 850, "remember?", 130, { fondo: "#ffd23f", k: entra(t, TOTHOM - 0.1), ang: 0.03 }); return; } andana(c); const l = 1 - p.rango(t, DESCONEGUT - 0.1, DESCONEGUT + 0.35); sombra(c, 700, 2016, 190); gente(c, SAMIR, { x: 700, suelo: 2010, alto: 1040, pose: "quieto", cara: "preocupado", mira: -0.7, miraY: 0.3, giro: 0.02 * w, t }); sombra(c, 230, 2046, 160); gente(c, IRIS, { x: 230, suelo: 2040, alto: 920, pose: "quieto", cara: "duda", mira: 0.8, t: t + 0.4 }); if (l > 0) { c.fillStyle = "rgba(255,240,190," + 0.7 * l + ")"; c.fillRect(-900, -900, 2900, 3800); } letrero(c, 540, 850, "a STRANGER", 132, { fondo: "#fff", k: entra(t, DESCONEGUT - 0.05), ang: -0.03 });
  });
}
