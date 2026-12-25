// «Don’t scream. And don’t stare into his eyes. To him, that’s a duel.» Bruno se tapa la boca; primerísimo plano de ojos; pueblo del Oeste al sol, los dos con sombrero y una bola de paja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calle, gente, ojos, perro, prohibido, sombra, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "don't@5", GRITES = f.en("scream"), OJOS = f.en("eyes"), DUELO = f.en("duel");
export function pinta(c, t) {
  const i = t < f.en("stare") - 0.3 ? 0 : t < f.en("him") - 0.1 ? 1 : 2, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: i === 0 ? 1.05 : i === 1 ? 1 : p.recorrido([[OJOS, 1.1], [DUELO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    if (i === 0) { calle(c, t); gente(c, BRUNO, { x: 540, suelo: 2180, alto: 1180, pose: "boca", cara: "susto", mira: 0, giro: 0.05 * w, t }); return; }
    if (i === 1) { c.fillStyle = "#1f1b3d"; c.fillRect(-900, -900, 2900, 3700); [["#ffd2b0", 1, 640], ["#8a5a3c", -1, 1290]].forEach(([col, d, Y], j) => { const x = 30 * d * Math.sin(t * 2); e.objeto(c, (c) => e.caja(c, -200, Y, 1500, 560, 10, col)); c.save(); c.beginPath(); c.rect(-200, Y + 8, 1500, 544); c.clip(); ojos(c, 540 + x, Y + 300, 4.6, t, { boca: null, mira: 0, miraY: j ? -0.5 : 0.5, cejas: 1 }); c.restore(); }); return; }
    c.fillStyle = "#ffb35c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ffe08a"; p.circulo(c, 540, 1160, 300); c.fill(); c.fillStyle = "#d9793f"; for (const [x, h] of [[-60, 640], [180, 460], [900, 460], [1140, 640]]) { c.fillRect(x - 130, 1640 - h, 260, h); p.poligono(c, [[x - 160, 1640 - h], [x, 1540 - h], [x + 160, 1640 - h]]); c.fill(); } c.fillStyle = "#e8a45c"; c.fillRect(-900, 1630, 2900, 1700); const sombrero = (x, y, s, a = 0) => e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); e.pieza(c, (g) => p.ovalo(g, 0, 0, 200, 38), "#6b4528"); e.caja(c, -96, -140, 192, 146, 46, "#6b4528"); e.caja(c, -98, -36, 196, 28, 6, "#ff3b4e"); c.restore(); }); sombra(c, 830, 2006, 150); const r = gente(c, BRUNO, { x: 830, suelo: 2000, alto: 820, pose: "jarras", cara: "enfado", mira: -1, giro: 0.02 * w, t }); sombrero(r.cabeza[0], r.cabeza[1] - r.radio * 0.72, r.radio / 118); perro(c, 170, 2020, 0.8, t, { cara: "enfado" }); sombrero(370, 1490, 0.8, -0.05); const q = p.rango(t, f.en("him") - 0.1, f.hasta + 0.5), bx = p.mezcla(-150, 1250, q), by = 2120 - 80 * Math.abs(Math.sin(t * 6)); c.save(); c.translate(bx, by); c.rotate(t * 7); c.strokeStyle = "#8a5a34"; c.lineWidth = 11; for (let j = 0; j < 6; j++) { p.ovalo(c, 0, 0, 90, 40 + 9 * j, j * 0.6); c.stroke(); } c.restore(); if (t > DUELO - 0.15) texto(c, 540, 850, "DUEL!", 210, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, DUELO - 0.15, DUELO + 0.05)), ang: -0.05 });
  });
}
