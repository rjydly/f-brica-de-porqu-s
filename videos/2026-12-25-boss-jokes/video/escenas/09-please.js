// «That’s what a laugh is. Not, that was funny. More like, please like me.» Un «HA HA» con patas, de rodillas, ofrece un ramo a la corona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { corazones, fondo, letrero, ojos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "that's@9", GRACIA = f.en("funny"), FAVOR = f.en("please");
export function pinta(c, t) {
  const n = t > FAVOR - 0.35, k = p.rebota(p.rango(t, f.desde, f.desde + 0.3)), u = p.suaviza(p.rango(t, FAVOR - 0.35, FAVOR)), w = Math.sin(t * 6), x = 420, y = 1560 + 60 * u - 14 * Math.abs(w);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [GRACIA, 1.03], [FAVOR, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#ffd6e6", "#ffcadf", 1880, "#ff9cc0"); sombra(c, x, 1976, 270); c.save(); c.translate(x, y); c.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k); e.objeto(c, (c) => { for (const q of [-1, 1]) { tira(c, u > 0.5 && q > 0 ? [q * 130, 130, q * 220, 210, q * 200, 340] : u > 0.5 ? [q * 130, 130, q * 130, 300, q * 240, 330] : [q * 130, 130, q * 134, 390], 40, "#e8a52c"); tira(c, q > 0 && u > 0 ? [230, 0, 320, 10 - 20 * u, 380, -40 * u + 40] : [q * 230, 0, q * 320, 60, q * 260, 120 + 20 * w], 38, "#e8a52c"); } e.caja(c, -260, -170, 520, 320, 90, "#ffd23f"); }); texto(c, 0, 84, "HA HA", 120, { color: "#ff5c3d", contorno: "#fff" }); ojos(c, 0, -60, 1.25, t, { boca: null, cejas: n ? -0.9 : 0.2, mira: n ? 0.9 : 0.3 * w }); c.restore(); if (u > 0) { e.objeto(c, (c) => { c.save(); c.translate(x + 400, y - 40 + 8 * w); c.scale(u, u); e.pieza(c, (g) => p.poligono(g, [[-74, -30], [74, -30], [14, 130], [-14, 130]]), "#8fdcff"); for (const [a, b, col] of [[-50, -56, "#ff5c8a"], [50, -56, "#ff9a3d"], [0, -92, "#a06bff"], [0, -40, "#ff4f5c"]]) { e.bola(c, a, b, 42, col); e.bola(c, a, b, 15, "#ffe04a"); } c.restore(); }); corazones(c, x + 400, y - 180, t, { n: 5, ancho: 260, alto: 240, tam: 42 }); } if (n) letrero(c, 540, 870, "please like me", 116, { fondo: "#ff5c8a", color: "#fff", k: p.rebota(p.rango(t, FAVOR - 0.35, FAVOR - 0.1)), ang: -0.03 }); else if (t > f.en("not") - 0.1) { letrero(c, 540, 870, "\"that was funny\"", 104, { k: p.rebota(p.rango(t, f.en("not") - 0.1, f.en("not") + 0.1)), ang: 0.02 }); const z = p.rango(t, GRACIA, GRACIA + 0.2); if (z > 0) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 20; c.lineCap = "round"; c.beginPath(); c.moveTo(160, 900); c.lineTo(160 + 760 * z, 900 - 50 * z); c.stroke(); } }
  });
}
