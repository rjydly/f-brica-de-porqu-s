// «You don’t even know the song. You know one line. Your brain thinks that’s plenty.» El disco con cara gira; la aguja salta siempre al mismo surco: la misma línea, otra vez.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cerebro, letrero, ojos, rayos, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "you@3", UNA = f.en("one"), SOBRA = f.en("plenty");
export function pinta(c, t) {
  const q = (t * 1.5) % 1, sal = q > 0.86 ? (q - 0.86) / 0.14 : 0, g = t > UNA - 0.1 ? q * 1.4 : t * 3, n = t > f.en("your") - 0.12, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.04], [UNA, 1.1], [f.en("your"), 1], [f.hasta + 0.4, 1.07]])(t) + 0.012 * sal }, () => {
    rayos(c, t, "#ff8f5c", "#ff9d6e", 1500); const Y = n ? 1640 : 1520; e.objeto(c, (c) => { e.caja(c, 70, Y - 420, 940, 860, 60, "#8a5a34"); }); e.objeto(c, (c) => e.bola(c, 480, Y, 370, "#2b2038")); c.strokeStyle = "rgba(255,255,255,0.16)"; c.lineWidth = 6; for (let i = 0; i < 6; i++) { p.circulo(c, 480, Y, 180 + i * 32); c.stroke(); } c.save(); c.translate(480, Y); c.rotate(g); c.fillStyle = "rgba(255,255,255,0.14)"; for (const a of [0, Math.PI]) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 360, a, a + 0.5); c.closePath(); c.fill(); } if (t > UNA - 0.1) { c.strokeStyle = "#ffd23f"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); c.arc(0, 0, 292, 5.0, 5.9); c.stroke(); } c.restore(); e.bola(c, 480, Y, 142, "#ff4f9a"); ojos(c, 480, Y - 10, 1.05, t, { boca: sal > 0 ? "o" : "feliz", cejas: sal > 0 ? -0.6 : 0, mira: Math.cos(g * 2) }); e.objeto(c, (c) => { e.bola(c, 900, Y - 300, 66, "#c9d2e0"); const a = 0.1 * q - 0.14 * sal; tira(c, [900, Y - 300, 960, Y - 40, 780 - 60 * a * 5, Y + 110 - 50 * sal], 30, "#e4e9f4"); e.caja(c, 730 - 60 * a * 5, Y + 90 - 50 * sal, 80, 60, 12, "#ffd23f"); }); if (n) { cerebro(c, 540, 1070 + 10 * w, 165, t, { boca: "feliz", cierra: Math.sin(t * 4) > 0 ? 1 : 0, brazos: [[-1.5, 0.55], [1.5, -0.4 + 0.1 * w]] }); } if (t > UNA - 0.12 && !n) letrero(c, 540, 870, ["la la la", "la la la", "la la... la"][Math.floor(t * 1.5) % 3], 124, { fondo: "#ffd23f", k: 1 - 0.12 * sal, ang: -0.03 }); else if (t > SOBRA - 0.15) letrero(c, 540, 840, "it's enough", 100, { k: p.rebota(p.rango(t, SOBRA - 0.15, SOBRA + 0.05)), ang: 0.03 });
  });
}
