// «It broke eardrums forty miles away.» Un barco; dos marineros con las manos en la cabeza y humo en las orejas; hasta el pez se tapa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TEO, anillos, gente, letrero, mar, ojos, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "it@4", TIMPANO = f.en("eardrums"), CUARENTA = f.en("forty");
export function pinta(c, t) {
  const g = t > TIMPANO - 0.15, a = (g ? 0.13 : 0.04) * Math.sin(t * (g ? 7 : 2)), w = Math.sin(t * 4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [TIMPANO, 1], [CUARENTA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    mar(c, t, { a: "#ffb48a", b: "#ff9f74", y: 1700 }); anillos(c, -500, 1500, t, f.desde - 0.6, { n: 14, cada: 0.22, v: 1100, col: "#fff2c0" }); c.save(); c.translate(540, 1800 + 14 * w); c.rotate(a); [[TEO, -170, 0], [SAMIR, 170, 1]].forEach(([Q, x, i]) => { const r = gente(c, Q, { x, suelo: 40, alto: 720, pose: g ? "cabeza" : "saluda", cara: g ? "dolor" : "contento", giro: g ? 0.03 * Math.sin(t * 30 + i) : 0, t }); if (g) e.objeto(c, (c) => { for (const q of [-1, 1]) for (let j = 0; j < 3; j++) { const u = (t * 1.4 + j / 3) % 1; e.bola(c, r.cabeza[0] + q * (r.radio * 1.05 + 70 * u), r.cabeza[1] - 90 * u, 14 + 24 * u, "#eef0f8"); } }); }); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-430, -130); g.lineTo(430, -130); g.quadraticCurveTo(380, 130, 270, 150); g.lineTo(-270, 150); g.quadraticCurveTo(-380, 130, -430, -130); g.closePath(); }, "#c9743a"); e.caja(c, -440, -160, 880, 50, 20, "#ffd23f"); }); ojos(c, 0, 0, 1, t, { boca: g ? "o" : "feliz", cejas: g ? -0.9 : 0, mira: -0.6 }); c.restore(); c.fillStyle = "#2478b4"; c.beginPath(); c.moveTo(-600, 2700); for (let i = 0; i <= 40; i++) c.lineTo(-600 + i * 60, 1925 + 18 * Math.sin(i * 0.8 + t * 2.6)); c.lineTo(1800, 2700); c.closePath(); c.fill(); if (t > CUARENTA - 0.2) letrero(c, 540, 860, "40 miles away", 112, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, CUARENTA - 0.2, CUARENTA)), ang: -0.03 }); void tira;
  });
}
