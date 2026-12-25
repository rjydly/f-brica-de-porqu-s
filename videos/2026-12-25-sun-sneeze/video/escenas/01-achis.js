// «The sun just sneezed at us. And you have about eighteen hours.» El Sol coge aire, ¡achís!, y un moco brillante sale hacia la Tierra, que abre un paraguas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cosmos, estallido, letrero, moco, sol, texto, tiembla, tierra, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ACHIS = f.en("sneezed"), HORAS = f.en("eighteen");
export function pinta(c, t) {
  const T = ACHIS - 0.05, n = t > T, u = p.rango(t, T, f.hasta + 0.6), [a, b] = tiembla(t, ACHIS, 0.5, 34), w = Math.sin(t * 7), h = p.rango(t, 0, T);
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[0, 1.1], [ACHIS, 1.02], [f.hasta + 0.4, 1.08]])(t) }, () => {
    cosmos(c, t); sol(c, 330 + (n ? 30 * p.latido(t, ACHIS + 0.1, 0.2) : -30 * h), 1010 + 6 * w, n ? 260 : 260 + 34 * h, t, { boca: n ? (u < 0.35 ? "risa" : "o") : "o", cierra: !n && h > 0.3 ? 1 : u > 0 && u < 0.2 ? 1 : 0, nariz: 1 + (n ? 0 : 0.5 * h), mira: 0.8, miraY: 0.8, cejas: n ? -0.5 : -0.9, ang: n ? 0.16 * (1 - u) : -0.18 * h }); const tx = 830, ty = 1830; tierra(c, tx, ty, 170, t, { boca: n ? "o" : "feliz", mira: -0.8, miraY: -0.8, cejas: n ? -0.9 : 0 }); if (n) { const k = p.rebota(p.rango(t, HORAS - 0.5, HORAS - 0.25)); if (k > 0.02) e.objeto(c, (c) => { c.save(); c.translate(tx - 90, ty - 130); c.rotate(-0.7 + 0.05 * w); c.scale(k, k); e.caja(c, -10, -200, 20, 240, 8, "#8a5a34"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-220, -170); g.quadraticCurveTo(-180, -350, 0, -360); g.quadraticCurveTo(180, -350, 220, -170); for (let i = 0; i < 4; i++) g.quadraticCurveTo(220 - i * 110 - 55, -215, 220 - (i + 1) * 110, -170); g.closePath(); }, "#ff5c9c"); c.restore(); }); moco(c, p.mezcla(430, 640, u), p.mezcla(1180, 1470, u), 84, t, { ang: 0.95 }); for (let i = 0; i < 8; i++) { const v = p.rango(t, T, T + 0.7 + i * 0.05); if (v > 0 && v < 1) e.bola(c, 400 + (200 + i * 70) * v, 1090 + (-160 + i * 90) * v, 22 * (1 - v) + 3, "#ffe04a", { grosor: 5 }); } texto(c, 690, 860, "ACHOO!", 170, { color: "#fff", contorno: "#ff5c4b", k: t < T + 0.9 ? p.rebota(p.rango(t, T, T + 0.15)) : 0, ang: -0.1 }); } estallido(c, 420, 1130, 520, p.rango(t, T, T + 0.22), "#ffe04a"); if (t > HORAS - 0.08) letrero(c, 330, 1560, "18 h", 170, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, HORAS - 0.08, HORAS + 0.12)), ang: -0.05 + 0.02 * w });
  });
}
