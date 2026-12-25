// «The nose works too. But the nose lives right next to the mouth. Bad neighborhood.» La nariz, casita con jardín; al lado, la boca, una cueva de dientes con neón de peligro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, letrero, mar, ojos, sombra, texto, burbujas, mascara } from "../comun.js";
const f = voz.frase(5);
export const empieza = "the@5", NARIZ = f.en("nose"), BOCA = f.en("mouth"), BARRIO = f.en("neighborhood");
export function pinta(c, t) {
  const w = Math.sin(t * 5), u = p.suaviza(p.rango(t, f.en("but") - 0.1, BOCA)), ab = 0.5 + 0.5 * Math.sin(t * 4.5), n = Math.sin(t * 17) > -0.7;
  p.pantalla(c, { x: p.mezcla(400, 560, u), y: 1230, zoom: p.recorrido([[f.desde, 1.3], [NARIZ, 1.35], [BOCA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    mar(c, t, { a: u > 0.5 ? "#1f4a80" : "#2f8fd0", b: u > 0.5 ? "#183c6c" : "#256fb0", fondoY: 1800 }); sombra(c, 300, 1846, 200); e.objeto(c, (c) => { c.save(); c.translate(300, 1840); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-200, 0); g.quadraticCurveTo(-230, -330, 0, -350); g.quadraticCurveTo(230, -330, 200, 0); g.closePath(); }, "#7d92b3"); for (const q of [-1, 1]) e.pieza(c, (g) => p.ovalo(g, q * 90, -40, 38, 28), "#33405c"); e.caja(c, -46, -120, 92, 120, 40, "#ff7a5c"); e.caja(c, 90, -440, 56, 130, 6, "#c9502c"); for (let i = 0; i < 5; i++) if (Math.abs(i - 2) > 0) e.caja(c, -250 + i * 120, -56, 30, 70, 8, "#fff"); c.restore(); }); ojos(c, 300, 1640, 1.2, t, { boca: null, cejas: u > 0.4 ? -0.8 : 0, mira: u > 0.4 ? 0.8 : 0 }); if (u > 0) { const h = 170 + 90 * ab; e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 800, 1620, 260, h + 40), "#5a6d8a"); e.pieza(c, (g) => p.ovalo(g, 800, 1620, 215, h), "#5c1428"); }); c.fillStyle = "#fff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 6; for (let i = 0; i < 7; i++) { const X = 640 + i * 53, d = h * Math.sqrt(Math.max(0, 1 - ((X - 800) / 215) ** 2)); for (const q of [-1, 1]) { p.poligono(c, [[X - 25, 1620 + q * d], [X + 25, 1620 + q * d], [X, 1620 + q * (d - 70)]]); c.fill(); c.stroke(); } } e.objeto(c, (c) => { e.caja(c, 610, 1130, 380, 130, 24, "#1f1b3d"); }); texto(c, 800, 1198, "DANGER", 92, { color: n ? "#ff4f6a" : "#7a2a3c" }); } if (t > BARRIO - 0.2) letrero(c, 540, 880, "0 stars", 120, { fondo: "#ffd23f", k: p.rebota(p.rango(t, BARRIO - 0.2, BARRIO)), ang: -0.03 }); burbujas(c, 800, 1400, t, { alto: 300 }); void w;
  });
}
