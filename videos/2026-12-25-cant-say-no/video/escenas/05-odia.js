// «The one who said no was sure. She hates me now.» Bruno, encogido; detrás crece una Iris gigante con cuernos y rayos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRI, bocadillo, gente, sombra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "the@5", SEGURO = f.en("sure"), ODIA = f.en("hates");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, SEGURO - 0.3, ODIA)), w = Math.sin(t * 24);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [SEGURO, 1], [ODIA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#4a1f4c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#6a2a5c"; for (let i = 0; i < 9; i++) { const a = -Math.PI * (i + 0.5) / 9 + 0.1 * Math.sin(t * 2); c.beginPath(); c.moveTo(540, 1800); c.lineTo(540 + Math.cos(a - 0.1) * 1800, 1800 + Math.sin(a - 0.1) * 1800); c.lineTo(540 + Math.cos(a + 0.1) * 1800, 1800 + Math.sin(a + 0.1) * 1800); c.closePath(); c.fill(); } if (u > 0) { const r = gente(c, { ...IRI, ropa: "#e8334f" }, { x: 690, suelo: p.mezcla(4400, 3050, u), alto: 1900, pose: "jarras", cara: "enfado", mira: -0.4, miraY: 0.8, giro: 0.03 * Math.sin(t * 5), t }); const [x, y] = r.cabeza, R = r.radio; e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => { g.beginPath(); g.moveTo(x + q * R * 0.45, y - R * 0.86); g.quadraticCurveTo(x + q * R * 0.95, y - R * 1.0, x + q * R * 0.9, y - R * 1.4); g.quadraticCurveTo(x + q * R * 1.15, y - R * 0.9, x + q * R * 0.75, y - R * 0.62); g.closePath(); }, "#ff5c3d"); }); } c.fillStyle = "#2b1233"; c.fillRect(-900, 1960, 2900, 900); sombra(c, 250, 2010, 150); gente(c, BRUNO, { x: 250 + 4 * w * u, suelo: 2004, alto: 700, pose: u > 0.4 ? "tiembla" : "boca", cara: u > 0.4 ? "grito" : "preocupado", mira: u > 0.4 ? 0.6 : 0, miraY: u > 0.4 ? -0.7 : 0, t }); if (t > ODIA - 0.35) bocadillo(c, 470, 880, "she hates me", 108, p.rebota(p.rango(t, ODIA - 0.35, ODIA - 0.15)), { ang: -0.03, lado: -1 });
  });
}
