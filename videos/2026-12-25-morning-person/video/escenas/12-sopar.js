// «It’s dinner time.» Una familia a la mesa, con la cuchara a medio camino, mira por la ventana: Teo saluda desde fuera, corriendo en el sitio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, COR, IRIS, LOLA, fondo, gente, letrero, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "it's@12", CENA = f.en("dinner");
export function pinta(c, t) {
  const w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [CENA, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    fondo(c, "#ffe0c2", "#ffd8b4", 1960, "#b8745a"); e.objeto(c, (c) => { e.caja(c, 330, 990, 420, 470, 18, "#fff"); }); c.save(); c.beginPath(); c.rect(354, 1014, 372, 422); c.clip(); c.fillStyle = "#e8784c"; c.fillRect(340, 1000, 400, 460); gente(c, COR, { x: 540, suelo: 1830 - 18 * Math.abs(w), alto: 700, pose: "saluda", cara: "feliz", mira: 0, giro: 0.08 * w, t }); c.restore(); e.objeto(c, (c) => { e.caja(c, 330, 1440, 420, 34, 8, "#fff"); }); [[ABUELO, 190, 800, 0.8], [IRIS, 540, 640, 0], [LOLA, 890, 820, -0.8]].forEach(([Q, x, h, m], i) => { if (i === 1) return; const r = gente(c, Q, { x, suelo: 2180, alto: h, pose: "quieto", cara: i ? "susto" : "duda", mira: m, miraY: -0.3, t, ...(i ? { manoI: [760, 1720] } : { manoD: [330, 1720] }) }); const [a, b] = i ? r.manoI : r.manoD; e.objeto(c, (c) => { tira(c, [a, b, a + (i ? -20 : 20), b - 70], 14, "#c9d2e0"); e.pieza(c, (g) => p.ovalo(g, a + (i ? -24 : 24), b - 92, 28, 20), "#c9d2e0"); }); }); e.objeto(c, (c) => { e.caja(c, -60, 1800, 1200, 60, 14, "#ff5c5c"); e.pieza(c, (g) => { g.beginPath(); g.rect(-60, 1850, 1200, 700); }, "#fff"); for (const x of [260, 540, 820]) { e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - 90, 1730); g.lineTo(x + 90, 1730); g.quadraticCurveTo(x + 70, 1810, x, 1812); g.quadraticCurveTo(x - 70, 1810, x - 90, 1730); g.closePath(); }, "#8fd0ff"); e.pieza(c, (g) => p.ovalo(g, x, 1730, 90, 18), "#ffb52e"); } }); c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 11; c.lineCap = "round"; for (const x of [260, 540, 820]) { c.beginPath(); c.moveTo(x, 1690); c.quadraticCurveTo(x + 24 * Math.sin(t * 4 + x), 1650, x, 1610); c.stroke(); } letrero(c, 540, 870, "7:30 PM", 134, { fondo: "#2b2a45", color: "#ffd23f", k: p.rebota(p.rango(t, CENA - 0.15, CENA + 0.05)), ang: -0.03 });
  });
}
