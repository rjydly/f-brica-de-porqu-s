// «It’s black. It’s poison. And it makes you sleepy.» El humo mece una cuna y canta una nana; Nora bosteza y se le cierran los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, humo, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "it's@6", NEGRO = f.en("black"), VENENO = f.en("poison"), SUENYO = f.en("sleepy");
export function pinta(c, t) {
  const m = 0.13 * Math.sin(t * 3.2), z = p.suaviza(p.rango(t, SUENYO - 0.4, SUENYO)), v = p.rango(t, VENENO - 0.08, VENENO + 0.14);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.16], [VENENO, 1.04], [SUENYO, 1.08], [f.hasta + 0.5, 1.2]])(t) }, () => {
    c.fillStyle = "#26243d"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#302e4c"; for (let i = 0; i < 24; i++) { p.circulo(c, ((i * 317) % 1300) - 100, 560 + ((i * 193) % 1400) + 20 * Math.sin(t + i), 60 + (i % 4) * 26); c.fill(); } humo(c, 620, 900, 1.2, t, { boca: "o", mira: -0.6, miraY: 1, cierra: z > 0.5 ? 1 : 0, col: p.mezclaColor("#55556e", "#33334a", p.rango(t, f.desde, NEGRO + 0.2)) }); for (const [col, W] of [["#1f1b3d", 112], ["#4a4a63", 90]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(820, 1010); c.quadraticCurveTo(1010, 1200, 860 + 260 * m, 1420); c.stroke(); }
    c.save(); c.translate(500, 1880); c.rotate(m); c.translate(-500, -1880); e.objeto(c, (c) => { p.persona(c, e, { x: 490, suelo: 2060, alto: 880, quien: NORA, pose: "quieto", cara: z > 0.5 ? "dormido" : "duda", mira: 1, miraY: -0.6, giro: 0.16 * z, t }); e.caja(c, 110, 1520, 770, 300, 50, "#ffd98a"); for (let i = 0; i < 6; i++) e.caja(c, 150 + i * 122, 1560, 60, 220, 26, "#e8b04a", { grosor: 7 }); e.pieza(c, (g) => { g.beginPath(); g.moveTo(90, 1810); g.quadraticCurveTo(500, 1990, 900, 1810); g.lineTo(900, 1860); g.quadraticCurveTo(500, 2050, 90, 1860); g.closePath(); }, "#c98a3c"); }); c.restore();
    if (v > 0) e.objeto(c, (c) => { c.save(); c.translate(230, 850 + 10 * Math.sin(t * 6)); c.rotate(0.1 * Math.sin(t * 5)); c.scale(p.rebota(v), p.rebota(v)); e.bola(c, 0, -20, 92, "#fff"); e.caja(c, -48, 40, 96, 66, 16, "#fff"); c.fillStyle = "#1f1b3d"; for (const q of [-1, 1]) { p.circulo(c, q * 36, -20, 25); c.fill(); c.fillRect(q * 18 - 5, 62, 10, 40); } p.poligono(c, [[0, 6], [-14, 34], [14, 34]]); c.fill(); c.restore(); }); for (let i = 0; i < 4; i++) { const q = (t * 0.6 + i / 4) % 1; texto(c, 300 + 440 * q + 50 * Math.sin(q * 7), 1330 - 420 * q, i % 2 ? "♪" : z > 0.3 ? "Z" : "♫", 100, { color: "#c9d6ff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
