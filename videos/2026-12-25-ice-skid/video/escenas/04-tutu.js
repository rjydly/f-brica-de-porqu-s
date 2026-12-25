// «And now you’re figure skating. In a two ton dress.» El coche, con tutú, hace una pirueta en la pista; tres pinos con notas de jurado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, coche, estallido, gente, letrero, ojos, pino, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", PATINA = f.en("skating"), DOS = f.en("two"), VESTIDO = f.en("dress");
export function pinta(c, t) {
  const g = t > DOS - 0.2, w = Math.sin(t * 5), sx = Math.cos((t - f.desde) * 5), k = p.rebota(p.rango(t, DOS - 0.2, DOS + 0.05));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PATINA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#4a3f9a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "rgba(255,240,180,0.22)"; for (const q of [-1, 1]) { p.poligono(c, [[540 + q * 520, 700], [540 - 330 + q * 60, 2060], [540 + 330 + q * 60, 2060]]); c.fill(); } c.fillStyle = "#c4ecff"; p.ovalo(c, 540, 2060, 900, 260); c.fill(); for (let i = 0; i < 3; i++) { pino(c, 200 + i * 340, 1420, 0.66); ojos(c, 200 + i * 340, 1330, 0.5, t, { boca: "o", mira: w }); } e.objeto(c, (c) => e.caja(c, 60, 1410, 960, 90, 16, "#8a5a34")); if (g) for (let i = 0; i < 3; i++) { const q = p.rebota(p.rango(t, VESTIDO - 0.3 + i * 0.12, VESTIDO - 0.1 + i * 0.12)); if (q > 0.01) { c.save(); c.translate(200 + i * 340, 1450); c.scale(q, q); e.objeto(c, (c) => e.caja(c, -80, -56, 160, 112, 14, "#fff")); texto(c, 0, 4, ["2.0", "1.5", "2.0"][i], 74, { color: "#e8334f" }); c.restore(); } } c.save(); c.translate(540, 2010 - 30 * Math.abs(w)); c.scale((0.45 + 0.55 * Math.abs(sx)) * Math.sign(sx || 1), 1); coche(c, 0, 0, 1.0, t, { ang: 0.06 * w, boca: "o", cejas: -0.7, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 440, pose: "arriba", cara: "susto", t }) }); e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.moveTo(-390, -92); for (let i = 0; i <= 8; i++) h.quadraticCurveTo(-450 + i * 112, 20 + (i % 2) * 24 + 10 * w, -390 + i * 98, 0 + (i % 2) * 20); h.lineTo(390, -92); h.closePath(); }, "#ff9ac6"); }); c.restore(); estallido(c, 540, 1500, 1, 0, "#fff"); letrero(c, 540, 870, g ? "2 TONS" : "ta-daaa!", 138, { fondo: g ? "#ff9ac6" : "#ffd23f", k: g ? k : p.rebota(p.rango(t, PATINA - 0.2, PATINA)), ang: -0.03 });
  });
}
