// «Go to the middle of the store. Or the basement, if there is one.» El súper visto desde arriba: el puntito con la cara de Lola va hasta el centro; el sótano saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, letrero, flecha } from "../comun.js";
const f = voz.frase(6);
export const empieza = "go@6", MIG = f.en("middle"), SOTERRANI = f.en("basement");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MIG, 1.06], [SOTERRANI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fe0b0", "#86d9a8"); const n = t > SOTERRANI - 0.25, u = p.suaviza(p.rango(t, f.desde - 0.1, MIG + 0.1)); e.objeto(c, (c) => { e.caja(c, 110, 1000, 860, 920, 40, "#fff6e4"); }); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { if ((i === 1 || i === 2) && j === 2) continue; e.caja(c, 180 + i * 190, 1080 + j * 165, 150, 74, 14, ["#ff7a3d", "#4cc9f0", "#ffc93c", "#a895ff", "#ff5c8a"][(i + j) % 5]); } const pi = 1 + 0.08 * Math.sin(t * 8); c.strokeStyle = "#ff3b4e"; c.lineWidth = 16; c.setLineDash([34, 26]); c.lineDashOffset = -t * 90; p.circulo(c, 540, 1450, 150 * pi); c.stroke(); c.setLineDash([]); const x = p.mezcla(540, 540, u), y = p.mezcla(1960, 1450, u); if (u < 1) { c.strokeStyle = "rgba(255,92,92,0.6)"; c.lineWidth = 14; c.beginPath(); c.moveTo(540, 1960); c.lineTo(x, y); c.stroke(); } e.objeto(c, (c) => { e.bola(c, x, y - 78, 34, "#5a3524"); e.bola(c, x, y, 82, "#5cc0ff"); e.bola(c, x, y, 66, "#b97a50"); }); ojos(c, x, y - 8, 0.72, t, { boca: u >= 1 ? "risa" : "o", miraY: u < 1 ? -0.8 : 0 }); if (n) { const k = entra(t, SOTERRANI - 0.2); c.save(); c.translate(800, 1750); c.scale(k, k); c.rotate(0.03 * w); e.objeto(c, (c) => { e.caja(c, -180, -170, 360, 330, 30, "#565c86"); }); flecha(c, 0, -10 + 16 * w, 110, 1.571, "#ffd23f", { ancho: 74 }); ojos(c, 0, -90, 0.95, t, { boca: null, miraY: 0.9 }); c.restore(); } letrero(c, 540, 860, n ? "or the basement" : "the MIDDLE", n ? 112 : 136, { fondo: n ? "#fff" : "#ffd23f", k: entra(t, n ? SOTERRANI - 0.2 : MIG - 0.2), ang: -0.03 });
  });
}
