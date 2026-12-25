// «And it spreads. In another study, people failed at explaining a zipper, and then felt less sure about how snow works.» Un copo minúsculo con cara baja muy despacio; Teo, temblando, retrocede: «What ARE you?».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, bocadillo, cremallera, gente, ojos, rayas, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", CONTAGIA = f.en("spreads"), CREMA = f.en("zipper"), NIEVE = f.en("snow");
function copo(c, x, y, s, t, op) { c.save(); c.translate(x, y); c.scale(s, s); c.save(); c.rotate(t * 0.7); for (const [q, W] of [["#1f1b3d", 46], ["#fff", 26]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = "round"; for (let i = 0; i < 6; i++) { c.save(); c.rotate((i * Math.PI) / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -230); c.moveTo(-60, -210); c.lineTo(0, -150); c.lineTo(60, -210); c.stroke(); c.restore(); } } c.restore(); e.objeto(c, (c) => { e.bola(c, 0, 0, 122, "#e3f6ff"); ojos(c, 0, -10, 1.35, t, op); }); c.restore(); }
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, CREMA, NIEVE + 0.1)), n = t > NIEVE - 0.1, w = Math.sin(t * 6), z = p.rango(t, CREMA + 0.1, CREMA + 0.6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [CREMA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#5f86c9"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7aa0dc"; p.ovalo(c, 100, 1850, 800, 380); c.fill(); p.ovalo(c, 1000, 1900, 800, 420); c.fill(); c.fillStyle = "#f2f8ff"; c.fillRect(-900, 1880, 2900, 1600); c.fillStyle = "rgba(255,255,255,0.8)"; for (let i = 0; i < 40; i++) { const Y = ((i * 211 + t * (110 + (i % 5) * 30)) % 1700) + 560; p.circulo(c, ((i * 379) % 1300) - 100 + 30 * Math.sin(t + i), Y, 7 + (i % 4) * 3); c.fill(); } if (z < 1) { const g = 0.06 * w; cremallera(c, 780 + 700 * z * z, 1420, 0.95, t, { boca: "risa", mira: -0.8, ang: g, abre: 0.1 + 0.08 * w, cejas: 0 }); } sombra(c, 300, 2036, 180); gente(c, TEO, { x: 310 - 10 * u + (n ? 5 * Math.sin(t * 44) : 0), suelo: 2030, alto: 980, pose: n ? "cabeza" : t < CONTAGIA ? "quieto" : "piensa", cara: n ? "grito" : "preocupado", mira: 1, miraY: n ? -0.2 : 0, giro: 0.03 * w - 0.08 * u, t }); if (u > 0) copo(c, 760 + 40 * Math.sin(t * 2), p.mezcla(500, 1360, u), 0.4 + 0.8 * u, t, { boca: n ? "risa" : "feliz", mira: -0.7 }); if (n) bocadillo(c, 550, 850, "What ARE you?", 108, p.rebota(p.rango(t, NIEVE - 0.1, NIEVE + 0.1)), { lado: -1, ang: -0.03 });
  });
}
