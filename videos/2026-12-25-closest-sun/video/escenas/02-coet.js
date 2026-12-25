// «Three million miles closer than in July. That’s six round trips to the Moon.» La Tierra se desliza hacia el Sol; un cohete va y viene a la Luna, contador de 1 a 6, cada vez más mareado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { espacio, letrero, ojos, sol, texto, tierra, flecha } from "../comun.js";
const f = voz.frase(2);
export const empieza = "three@2", CERCA = f.en("closer"), SEIS = f.en("six"), LUNA = f.en("moon");
export function pinta(c, t) {
  const n = t > f.en("that's") - 0.1, u = p.suaviza(p.rango(t, f.desde + 0.2, CERCA + 0.5)), v = p.rango(t, f.en("that's"), LUNA + 0.3) * 6, k = Math.min(6, Math.floor(v) + 1), q = v >= 6 ? 0 : v % 1, d = 1 - Math.abs(2 * q - 1), vuelve = q > 0.5;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [CERCA, 1.06], [f.en("that's"), 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    espacio(c, t); if (!n) { sol(c, 180, 1330, 300, t, { mira: 0.8, brazoI: null, brazoD: [1.25, -0.4] }); const x = p.mezcla(960, 760, u); c.setLineDash([26, 22]); c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 9; c.beginPath(); c.moveTo(560, 1640); c.lineTo(x, 1640); c.stroke(); c.setLineDash([]); tierra(c, 960, 1330, 104, t, { cara: 0 }); c.fillStyle = "rgba(42,36,96,0.62)"; p.circulo(c, 960, 1330, 124); c.fill(); tierra(c, x, 1330, 128, t, { mira: -0.8, boca: "o" }); if (t > f.desde + 0.1) letrero(c, 580, 850, "-3,000,000 miles", 100, { fondo: "#ffd23f", k: p.rebota(p.rango(t, f.desde + 0.05, f.desde + 0.3)), ang: -0.03 }); return; }
    tierra(c, 250, 1640, 230, t, { mira: 0.7 }); e.objeto(c, (c) => { e.bola(c, 860, 1060, 130, "#e6e3f2"); for (const [x, y, r] of [[810, 1000, 24], [920, 1110, 30], [900, 990, 16]]) e.bola(c, x, y, r, "#c5c0dc"); }); ojos(c, 855, 1062, 0.95, t, { boca: "feliz", mira: -0.7 }); const x = p.mezcla(420, 740, d), y = p.mezcla(1430, 1170, d) - 120 * Math.sin(Math.PI * d) * (vuelve ? -0.6 : 0.6), a = Math.atan2(-260, 320) + Math.PI / 2 + (vuelve ? Math.PI : 0); c.save(); c.translate(x, y); c.rotate(a); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[-30, 70], [30, 70], [0, 130 + 34 * Math.abs(Math.sin(t * 30))]]), "#ffb52e"); for (const s of [-1, 1]) e.pieza(c, (g) => p.poligono(g, [[s * 34, 20], [s * 84, 84], [s * 34, 74]]), "#ff5c5c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, -130); g.quadraticCurveTo(64, -50, 44, 76); g.lineTo(-44, 76); g.quadraticCurveTo(-64, -50, 0, -130); g.closePath(); }, "#fff"); }); ojos(c, 0, -10, 0.55, t, { boca: k > 4 ? "mal" : "feliz", cejas: k > 4 ? -0.8 : 0 }); c.restore(); texto(c, 330, 1010, `x${k}`, 230, { color: "#ffe04a", contorno: "#1f1b3d", k: 1 + 0.2 * Math.max(0, 1 - q * 5) });
  });
}
