// «But relax. In a hundred years, they’ve killed about thirty people in all of North America.» El puma, en su sofá, con manta y palomitas, mira a la gente por la tele y prefiere quedarse en casa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA2, fondo, gente, letrero, puma, sombra, texto, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "but@13", CIEN = f.en("hundred"), TREINTA = f.en("thirty");
export function pinta(c, t) {
  const w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CIEN, 1.02], [TREINTA, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#6f5aa8", "#7762b2", 1880, "#4f3f82"); c.fillStyle = `rgba(160,220,255,${0.16 + 0.05 * w})`; p.circulo(c, 800, 1500, 520); c.fill(); e.objeto(c, (c) => { e.caja(c, -90, 1420, 640, 430, 90, "#ff7a5c"); e.caja(c, -120, 1660, 700, 230, 70, "#ff8f70"); e.caja(c, 500, 1560, 120, 330, 54, "#ff7a5c"); e.caja(c, 700, 1800, 320, 160, 14, "#8a5a34"); e.caja(c, 670, 1440, 380, 360, 34, "#2b2038"); e.caja(c, 700, 1470, 320, 280, 20, "#9fe0ff"); tira(c, [820, 1440, 760, 1350], 12, "#2b2038"); tira(c, [890, 1440, 950, 1350], 12, "#2b2038"); }); c.save(); c.beginPath(); c.roundRect(706, 1476, 308, 268, 16); c.clip(); c.fillStyle = "#7ed06a"; c.fillRect(700, 1690, 330, 80); gente(c, NORA2, { x: 860 + 30 * w, suelo: 1735, alto: 250, pose: "camina", cara: "contento", t }); c.restore(); puma(c, 190, 1830, 0.98, t, { sentado: 1, boca: Math.sin(t * 9) > 0 ? "o" : "feliz", cejas: -0.1, miraX: 0.9, miraY: 0.2 }); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-60, 1900); g.quadraticCurveTo(0, 1690, 240, 1700 + 5 * w); g.quadraticCurveTo(460, 1690, 500, 1900); g.closePath(); }, "#4cc2ac"); for (let i = 0; i < 6; i++) e.bola(c, 360 + (i % 3) * 44, 1650 - Math.floor(i / 3) * 26, 26, "#fff3c0"); e.pieza(c, (g) => p.poligono(g, [[330, 1650], [480, 1650], [456, 1810], [354, 1810]]), "#ff4f5c"); }); const q = (t * 1.6) % 1; c.fillStyle = "#fff3c0"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 7; p.circulo(c, 420, 1640 - 150 * Math.sin(Math.PI * q), 18); c.fill(); c.stroke(); if (t > TREINTA - 0.35) letrero(c, 540, 860, "~30 in 100 years", 104, { fondo: "#8fe05c", k: p.rebota(p.rango(t, TREINTA - 0.35, TREINTA - 0.12)), ang: -0.03 }); else if (t > f.en("relax") - 0.1) letrero(c, 540, 860, "relax", 130, { k: p.rebota(p.rango(t, f.en("relax") - 0.1, f.en("relax") + 0.1)), ang: 0.03 }); void sombra; void texto;
  });
}
