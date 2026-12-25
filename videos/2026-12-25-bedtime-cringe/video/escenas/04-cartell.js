// «You. Being weird. In high school.» Cartel de cine con bombillas: YOU, BEING WEIRD; en la foto, Iris con aparato baila sola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRP, estallido, fondo, gente, rayos, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "you@4", RARA = f.en("weird"), INSTITUTO = f.en("school");
export function pinta(c, t) {
  const w = Math.sin(t * 7), k = p.rebota(p.rango(t, f.desde - 0.2, f.desde + 0.1)), a = t > RARA - 0.15;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [RARA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#8a2f4c", "#963654", 1450); c.save(); c.translate(540, 1470); c.scale(0.5 + 0.5 * k, 0.5 + 0.5 * k); e.objeto(c, (c) => { e.caja(c, -400, -590, 800, 1180, 30, "#ffd23f"); e.caja(c, -340, -530, 680, 1060, 12, "#7fd8f0"); }); for (let i = 0; i < 30; i++) { const q = i / 30 * 3920, [x, y] = q < 740 ? [-370 + q, -560] : q < 1960 - 100 ? [370, -560 + (q - 740)] : q < 2600 ? [370 - (q - 1860), 560] : [-370, 560 - (q - 2600) * 0.85]; c.fillStyle = (i + Math.floor(t * 4)) % 2 ? "#fff" : "#ff8a1e"; p.circulo(c, x, y, 13); c.fill(); } c.save(); c.beginPath(); c.rect(-336, -526, 672, 1052); c.clip(); c.fillStyle = "#6acbe6"; for (let i = 0; i < 8; i++) c.fillRect(-340 + i * 100, -530, 50, 1060); gente(c, { ...IRP, ropa: "#8fe05c", franja: "#ff5c8a", pantalon: "#ff8a1e", gafas: true }, { x: 30 * w, suelo: 400, alto: 720, pose: a ? (Math.floor(t * 3.2) % 2 ? "arriba" : "jarras") : "quieto", cara: a ? "contento" : "listo", mira: 0.4 * w, giro: 0.16 * w, t }); e.objeto(c, (c) => e.caja(c, -400, 330, 800, 260, 0, "#2b2a45")); c.restore(); texto(c, 0, -440, "YOU", 150, { color: "#ff3b4e", contorno: "#fff" }); if (a) texto(c, 0, 428, t > INSTITUTO ? "PART 2,847" : "BEING WEIRD", 92, { color: "#ffd23f" }); c.restore(); void estallido; void fondo;
  });
}
