// «In two thousand four, a ten year old girl saw the sea bubble on a beach in Thailand.» Una niña en la orilla mira la espuma con lupa; detrás, los mayores duermen al sol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NENA, SAMIR, gente, letrero, ojos, playa, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "in@10", DIEZ = f.en("ten"), BURBUJA = f.en("bubble"), TAI = f.en("thailand");
export function pinta(c, t) {
  const n = t > BURBUJA - 0.2, w = Math.sin(t * 6), z = p.suaviza(p.rango(t, BURBUJA - 0.4, BURBUJA + 0.2));
  p.pantalla(c, { x: p.mezcla(540, 500, z), y: 1150, zoom: p.recorrido([[f.desde, 1.08], [DIEZ, 1], [BURBUJA, 1.12], [f.hasta + 0.4, 1.04]])(t) }, () => {
    playa(c, t, { fuga: 0.45 }); e.objeto(c, (c) => { for (const [X, h] of [[1000, 560], [60, 470]]) { e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - 24, 1480); g.quadraticCurveTo(X + 34, 1480 - h * 0.6, X - 6, 1480 - h); g.lineTo(X + 26, 1480 - h); g.quadraticCurveTo(X + 74, 1480 - h * 0.6, X + 26, 1480); g.closePath(); }, "#b07a44"); for (let i = 0; i < 5; i++) { const a = -2.9 + i * 0.68 + 0.04 * Math.sin(t * 2 + i); e.pieza(c, (g) => p.ovalo(g, X + 10 + 90 * Math.cos(a), 1480 - h + 70 * Math.sin(a), 100, 26, a), "#3fae5a"); } } }); c.fillStyle = "#fff"; for (let i = 0; i < 26; i++) { const u = (t * 1.2 + i * 0.21) % 1; p.circulo(c, 120 + ((i * 173) % 900), 1262 + ((i * 41) % 60) - 60 * u, (10 + (i % 4) * 7) * Math.sin(Math.PI * u) * (0.5 + 0.8 * z)); c.fill(); } [[SAMIR, 800, 1700, "#ff5c6c"], [ABUELO, 850, 1960, "#4c8dff"]].forEach(([q, x, y, col], i) => { e.objeto(c, (c) => e.caja(c, x - 330, y - 40, 640, 70, 24, col)); gente(c, q, { x: x + 40, suelo: y - 10, alto: 560, pose: "tumbado", cara: "dormido", mira: 0, t: t + i }); }); sombra(c, 260, 1816, 120); gente(c, NENA, { x: 260, suelo: 1810, alto: 620, pose: n ? "senala" : "quieto", cara: n ? "susto" : "duda", mira: 1, miraY: -0.5, giro: 0.04 * w, t }); if (t > DIEZ - 0.1 && !n) letrero(c, 270, 1010, "age 10", 110, { fondo: "#ff8fc7", color: "#1f1b3d", k: p.rebota(p.rango(t, DIEZ - 0.1, DIEZ + 0.1)), ang: -0.05 }); if (t > TAI - 0.2) letrero(c, 540, 850, "Thailand, 2004", 110, { k: p.rebota(p.rango(t, TAI - 0.2, TAI)), ang: -0.02 });
  });
}
