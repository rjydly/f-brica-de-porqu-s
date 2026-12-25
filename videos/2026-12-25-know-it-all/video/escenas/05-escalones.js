// «Not why. How. Step by step. And then, you go quiet.» Ante Bruno se despliega una escalera sin fin, un peldaño tras otro; Lola se sienta con palomitas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, LOLA, gente, letrero, prohibido, rayos, sala, sombra, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "not@5", COMO = f.en("how"), PASO = f.en("step"), CALLA = f.en("quiet");
export function pinta(c, t) {
  const n = t > PASO - 0.3, m = t > CALLA - 0.7, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [PASO, 1.04], [CALLA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!n) { rayos(c, t, "#7a5cd6", "#866ae0", 1200); const h = t > COMO - 0.1; letrero(c, 540, h ? 980 : 1200, "WHY", h ? 130 : 260, { fondo: "#8b93a8", color: "#fff", ang: -0.05, k: p.rebota(p.rango(t, f.desde - 0.15, f.desde + 0.05)) }); prohibido(c, 540, h ? 980 : 1200, h ? 130 : 260, p.rebota(p.rango(t, f.desde + 0.2, f.desde + 0.35))); if (h) letrero(c, 540, 1420, "HOW", 270, { fondo: "#ffe04a", color: "#1f1b3d", k: p.rebota(p.rango(t, COMO - 0.1, COMO + 0.1)), ang: 0.04 + 0.02 * w }); return; }
    if (!m) { sala(c, t, { a: "#a6dcf5", b: "#98d3ef", s: "#6fa8c4", y: 1950 }); e.objeto(c, (c) => { for (let i = 8; i >= 0; i--) { const k = p.rebota(p.rango(t, PASO - 0.3 + i * 0.09, PASO - 0.1 + i * 0.09)); if (k <= 0) continue; const x = 420 + i * 96, h = 90 + i * 108; e.caja(c, x, 1960 - h * k, 700, h * k + 300, 8, ["#ffb52e", "#ffc65c"][i % 2]); } }); for (let i = 0; i < 7; i++) if (t > PASO + i * 0.09) texto(c, 470 + i * 96, 1960 - 90 - i * 108 + 60, `${i + 1}`, 66, { color: "#1f1b3d" }); sombra(c, 230, 2026, 170); gente(c, LISTO, { x: 230, suelo: 2020, alto: 900, pose: "cabeza", cara: "susto", mira: 1, miraY: -0.8, giro: -0.06 + 0.03 * w, t }); return; }
    sala(c, t, { a: "#ffb8cf", b: "#ffabc6", s: "#c9708f" }); const g = p.rango(t, CALLA - 0.7, CALLA - 0.4); e.objeto(c, (c) => { e.caja(c, 200, 1420, 680, 460, 120, "#5b6cff"); e.caja(c, 160, 1700, 760, 260, 90, "#6f7dff"); }); const r = gente(c, LOLA, { x: 540, suelo: 2010 - 40 * (1 - g), alto: 1040, pose: "sentado", cara: "contento", mira: 0.6 * w, giro: 0.03 * w, t }), [bx, by] = r.boca; e.objeto(c, (c) => { e.pieza(c, (q) => { q.beginPath(); q.moveTo(390, 1700); q.lineTo(690, 1700); q.lineTo(650, 1960); q.lineTo(430, 1960); q.closePath(); }, "#fff"); c.fillStyle = "#ff3b4e"; for (const q of [430, 520, 610]) { p.poligono(c, [[q, 1706], [q + 42, 1706], [q + 36, 1954], [q + 8, 1954]]); c.fill(); } for (let i = 0; i < 9; i++) e.bola(c, 405 + i * 34, 1690 - (i % 2) * 34, 32, "#fff3c4"); const u = (t * 1.8) % 1; e.bola(c, p.mezcla(560, bx, u), p.mezcla(1640, by, u) - 90 * Math.sin(Math.PI * u), 26, "#fff3c4"); }); if (t > CALLA - 0.1) texto(c, 540, 850, "shhh", 190, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, CALLA - 0.1, CALLA + 0.1)), ang: -0.05 });
  });
}
