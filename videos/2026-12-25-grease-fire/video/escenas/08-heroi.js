// «Now, the hero of this story. The lid.» Foco; cae la tapa con capa y pose de superhéroe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { confeti, estallido, letrero, rayos, sombra, tapa, tiembla, tira } from "../comun.js";
const f = voz.frase(8);
export const empieza = "now@8", HEROE = f.en("hero"), TAPA = f.en("lid");
export function pinta(c, t) {
  const u = p.rango(t, TAPA - 0.4, TAPA - 0.05), w = Math.sin(t * 4), [dx, dy] = tiembla(t, TAPA - 0.05, 0.35, 28), y = 1560, n = u >= 1;
  p.pantalla(c, { x: 540 + dx, y: 1150 + dy, zoom: p.recorrido([[f.desde, 1.05], [HEROE, 1], [TAPA, 1.08], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (n) rayos(c, t, "#3a4fd8", "#4860e8", 1450); else { c.fillStyle = "#211a4a"; c.fillRect(-900, -900, 2900, 3700); } c.fillStyle = `rgba(255,240,170,${n ? 0.3 : 0.24 + 0.05 * Math.sin(t * 8)})`; const s = n ? 0 : 160 * Math.sin(t * 5); p.poligono(c, [[470, 100], [610, 100], [900 + s, 1960], [180 + s, 1960]]); c.fill(); c.fillStyle = "rgba(255,240,170,0.45)"; p.ovalo(c, 540 + s, 1960, 360, 60); c.fill(); if (!n) { c.save(); c.translate(540, 1560 + 10 * w); c.rotate(0.03 * w); c.fillStyle = "#0f0a26"; c.beginPath(); c.moveTo(-320, 0); c.quadraticCurveTo(-270, -230, 0, -230); c.quadraticCurveTo(270, -230, 320, 0); c.lineTo(370 + 30 * w, 350); c.lineTo(-370 + 30 * w, 350); c.closePath(); c.fill(); p.circulo(c, 0, -270, 48); c.fill(); c.fillStyle = "#fff"; for (const q of [-1, 1]) { p.ovalo(c, q * 80, -100, 34, Math.sin(t * 3) > 0.9 ? 4 : 26); c.fill(); } c.restore(); } if (n) { { sombra(c, 540, 1970, 220); tapa(c, 540, y, 1.35, t, { capa: 1 }); for (const q of [-1, 1]) { tira(c, [540 + q * 110, 1580, 540 + q * 150, 1760, 540 + q * 120, 1930], 44, "#8f9cb8"); e.caja(c, 540 + q * 130 - 60, 1910, 120, 56, 22, "#e8233f"); tira(c, [540 + q * 250, 1560, 540 + q * 420, 1660, 540 + q * 290, 1740], 40, "#8f9cb8"); } } tapa(c, 540, y, 1.35, t, { boca: "feliz", cejas: 0.6 }); } estallido(c, 540, 1930, 600, p.rango(t, TAPA - 0.06, TAPA + 0.2), "#ffe04a"); if (n) letrero(c, 540, 860, "THE LID", 150, { fondo: "#ffd23f", k: p.rebota(p.rango(t, TAPA, TAPA + 0.2)), ang: -0.04 });
  });
}
