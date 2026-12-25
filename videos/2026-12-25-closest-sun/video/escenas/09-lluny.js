// «Now the strange part. The whole planet is warmer in July. When the Sun is farther away.» La Tierra con un termómetro en la boca, colorada; el Sol, pequeño y lejos, saluda con un pañuelo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { espacio, estallido, letrero, ojos, sol, tierra, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "now@9", RARO = f.en("strange"), JULIO = f.en("july"), LEJOS = f.en("farther");
export function pinta(c, t) {
  const k = p.suaviza(p.rango(t, f.en("warmer") - 0.3, JULIO)), u = p.suaviza(p.rango(t, f.en("when") - 0.1, LEJOS + 0.3)), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [JULIO, 1.02], [LEJOS, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    espacio(c, t, { a: "#3a1f5c", b: "#482a70" }); const X = p.mezcla(200, 170, u), Y = p.mezcla(1150, 1000, u), r = p.mezcla(180, 74, u); if (u > 0.05) { c.setLineDash([24, 22]); c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 9; c.beginPath(); c.moveTo(X + r * 1.5, Y + r); c.lineTo(500, 1290); c.stroke(); c.setLineDash([]); } sol(c, X, Y, r, t, { mira: 0.7, miraY: 0.4, brazoI: null, brazoD: [1.6, -0.9 + 0.3 * w] }); if (u > 0.3) e.objeto(c, (c) => { const x = X + r * 1.6, y = Y - r * (0.9 - 0.3 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 50 + 14 * w, x + 90, y - 26); g.quadraticCurveTo(x + 70, y + 10, x + 80, y + 40 + 10 * w); g.quadraticCurveTo(x + 30, y + 20, x, y); g.closePath(); }, "#fff"); }); tierra(c, 660, 1500, 330, t, { ang: 0.2 + 0.03 * w, caliente: k, boca: null, mira: -0.6, cejas: -0.6 }); e.objeto(c, (c) => { c.save(); c.translate(640, 1650); c.rotate(-1.2 + 0.05 * w); e.caja(c, -26, -330, 52, 360, 26, "#fff"); e.bola(c, 0, 20, 46, "#ff3b4e"); e.caja(c, -11, -30 - 260 * k, 22, 50 + 260 * k, 10, "#ff3b4e"); c.restore(); }); if (k > 0.5) for (let i = 0; i < 4; i++) { const q = (t * 0.8 + i / 4) % 1; c.fillStyle = `rgba(143,220,255,${1 - q})`; p.ovalo(c, 480 + i * 130, 1240 + 200 * q, 14, 23); c.fill(); } if (t > RARO - 0.15 && t < f.en("whole") - 0.1) letrero(c, 540, 850, "plot twist", 130, { fondo: "#ff5c8a", color: "#fff", k: p.rebota(p.rango(t, RARO - 0.15, RARO + 0.05)), ang: -0.04 }); else if (t > JULIO - 0.15) letrero(c, 780, 880, "JULY", 130, { fondo: "#ff8f3d", color: "#fff", k: p.rebota(p.rango(t, JULIO - 0.15, JULIO + 0.05)), ang: 0.03 });
  });
}
