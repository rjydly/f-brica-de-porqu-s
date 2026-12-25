// «But first, the thing almost everyone forgets. The exhaust pipe.» Viaje por detrás del coche hasta el tubo de escape: tapado de nieve, con cara, tosiendo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, nieve, ojos, paramo, texto, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "but@7", OLVIDA = f.en("forgets"), TUBO = f.en("exhaust");
export function tubo(c, x, y, s, t, { tapado = 1, boca = "mal", cejas = -0.9, mira = 0 } = {}) { const h = 1 + 0.07 * Math.max(0, Math.sin(t * 9)) * tapado; e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); e.caja(c, -60, -140, 560, 280, 40, "#8a93ad"); e.caja(c, -90, -170, 130, 340, 50, "#b4bccf"); e.pieza(c, (g) => p.ovalo(g, -90, 0, 80, 168), "#2b2a45"); c.save(); c.scale(h, h); if (tapado > 0) e.pieza(c, (g) => { g.beginPath(); g.arc(-100, 0, 150 * tapado, 0, 6.3); g.closePath(); }, "#fff"); c.restore(); ojos(c, 240, -30, 1.25, t, { boca, cejas, mira }); c.restore(); }); }
export function pinta(c, t) {
  const n = t > TUBO - 0.25, w = Math.sin(t * 9), [a, b] = n ? tiembla(t, TUBO, 0.4, 20) : [0, 0];
  p.pantalla(c, { x: 540 + a, y: 1140 + b, zoom: n ? p.recorrido([[TUBO - 0.25, 1.3], [TUBO, 1], [f.hasta + 0.4, 1.1]])(t) : p.recorrido([[f.desde, 1], [OLVIDA, 1.1]])(t) }, () => {
    if (!n) { c.fillStyle = "#4b4f9a"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 9; i++) texto(c, 140 + (i % 3) * 400, 820 + Math.floor(i / 3) * 420 + 24 * Math.sin(t * 4 + i), "?", 260 + 40 * Math.sin(t * 5 + i * 2), { color: i % 2 ? "#7a80d6" : "#ffe04a", contorno: "#1f1b3d", ang: 0.25 * Math.sin(t * 3 + i), k: p.rebota(p.rango(t, f.desde - 0.1 + i * 0.05, f.desde + 0.1 + i * 0.05)) }); return; }
    paramo(c, t, { y: 1700 }); c.fillStyle = "#ffb52e"; e.objeto(c, (c) => { e.caja(c, 620, 560, 900, 900, 120, "#ffb52e"); e.caja(c, 660, 900, 130, 240, 40, "#ff5c6c"); e.caja(c, 600, 1330, 900, 150, 50, "#6f7690"); }); tubo(c, 470 + 7 * w, 1570, 1.15, t, { boca: Math.sin(t * 9) > 0.3 ? "o" : "mal", mira: -0.6 }); c.fillStyle = "#eaf3ff"; c.beginPath(); c.moveTo(-600, 2600); c.lineTo(-600, 1760); c.quadraticCurveTo(200, 1620, 700, 1800); c.quadraticCurveTo(1100, 1880, 1800, 1780); c.lineTo(1800, 2600); c.closePath(); c.fill(); for (let i = 0; i < 6; i++) { const q = (t * 1.43 + i / 6) % 1; c.save(); c.globalAlpha = 1 - q; c.fillStyle = "#fff"; p.circulo(c, 330 - 260 * q, 1570 + (i - 3) * 60 * q, 26); c.fill(); c.restore(); } nieve(c, t, { n: 40, viento: 0.7 });
  });
}
