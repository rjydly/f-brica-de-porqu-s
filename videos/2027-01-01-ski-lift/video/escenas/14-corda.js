// «A rope goes over the cable. A little seat comes up. Your brother goes first.» La cuerda pasa por encima del cable; el pequeño baja sentado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, PATRULLA, PATRULLA2, serra, cable, cadira, germans, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "a@14", CORDA = f.en("rope"), SEIENT = f.en("seat"), PRIMER = f.en("first");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 1, y: 1990 }); cable(c, 380, 1010); const baixa = t > PRIMER - 0.7, u = p.suaviza(p.rango(t, PRIMER - 0.5, FIN + 0.1)), k = p.llega(p.rango(t, CORDA - 0.2, CORDA + 0.2)), s = p.llega(p.rango(t, SEIENT - 0.3, SEIENT + 0.2)); cadira(c, 380, 1010, 0.8, t, { barra: baixa ? 0.2 : 1 }, (c) => germans(c, t, { junts: 0, sol: baixa ? 1 : 0, g: { cara: baixa ? "contento" : "feliz", mira: 0.6, miraY: baixa ? 0.6 : 0 }, k: { cara: "susto", mira: 0.6 } })); const sy = baixa ? p.mezcla(1480, 1900, u) : p.mezcla(1950, 1560, s), sx = 800 + 10 * Math.sin(t * 2); c.strokeStyle = "#ffb52e"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(800, 985); c.lineTo(sx, p.mezcla(985, sy - 110, k)); c.moveTo(830, 985); c.quadraticCurveTo(880, 1500, 930, p.mezcla(985, 1950, k)); c.stroke(); if (s > 0) e.objeto(c, (c) => e.caja(c, sx - 110, sy, 220, 44, 20, "#e8303e")); if (baixa) { gente(c, PETIT, { x: sx, suelo: sy + 110, alto: 460, pose: "quieto", cara: u > 0.4 ? "feliz" : "susto", miraY: 0.4, t, manoI: [sx - 14, sy - 130], manoD: [sx + 22, sy - 130] }); e.objeto(c, (c) => e.caja(c, sx - 110, sy + 4, 220, 36, 18, "#e8303e")); } gente(c, PATRULLA, { x: 1000, suelo: 2130, alto: 450, pose: "quieto", cara: "listo", mira: -0.5, miraY: -0.7, t, manoI: [928, 1960 + 12 * Math.sin(t * 6)], manoD: [960, 1985 + 12 * Math.sin(t * 6)] }); gente(c, PATRULLA2, { x: 190, suelo: 2140, alto: 420, pose: "arriba", cara: "feliz", mira: 0.5, miraY: -0.7, t }); letrero(c, 540, 850, baixa ? "brother FIRST" : t > SEIENT - 0.3 ? "a little SEAT" : "a ROPE", baixa ? 124 : t > SEIENT - 0.3 ? 130 : 190, { fondo: baixa ? "#8fe05c" : "#ffd23f", k: entra(t, baixa ? PRIMER - 0.4 : t > SEIENT - 0.3 ? SEIENT - 0.25 : CORDA - 0.15), ang: -0.03 });
  });
}
