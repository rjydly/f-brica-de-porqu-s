// «Now the part almost nobody knows. It cannot pull you under.» El mar cortado: la corriente pasa por arriba con Teo encima; abajo, un pez tranquilo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HONDO, MAR, MAR2, TEO, agua, chevron, enAgua } from "../comun.js";
const f = voz.frase(10);
export const empieza = "now@10", BAJA = f.en("knows"), NO = f.en("under");
const burbujas = p.azar("burbujas"), B = Array.from({ length: 22 }, () => [burbujas.entre(40, 1040), burbujas(), burbujas.entre(7, 20)]);
export function pinta(c, t) {
  const y = p.recorrido([[f.desde, 1240], [BAJA, 1180], [BAJA + 0.75, 915]])(t);
  e.cielo(c, { tiempo: "despejado", t });
  agua(c, y - 30, t, { color: MAR2, amp: 12 });
  enAgua(c, t, { x: 540, y, alto: 760, quien: TEO, pose: "nada", cara: t < NO - 0.7 ? "susto" : t < NO + 0.2 ? "duda" : "feliz", mira: t > BAJA && t < NO ? 0.2 : 0, miraY: t > BAJA && t < NO ? 1 : 0, color: MAR });
  // la capa de arriba corre; la de abajo está quieta
  const g = c.createLinearGradient(0, y + 40, 0, y + 900); g.addColorStop(0, "rgba(18,84,155,0.15)"); g.addColorStop(0.35, "rgba(18,84,155,0.75)"); g.addColorStop(1, "#0b2f63"); c.fillStyle = g; c.fillRect(-600, y + 40, 2300, 1600);
  for (let i = 0; i < 10; i++) { const x = ((i * 190 + t * 620) % 1500) - 200; chevron(c, x, y + 190 + 72 * (i % 3), 34, "#8fd0ff", Math.PI / 2); }
  c.fillStyle = "rgba(255,255,255,0.45)"; for (const [x, u, r] of B) { const v = (u + t * 0.09) % 1; p.circulo(c, x + 14 * Math.sin(t + x), y + 1000 - v * 560, r); c.fill(); }
  // el fondo con algas y el pez
  c.fillStyle = "#c99a5a"; c.beginPath(); c.moveTo(-600, 2400); for (let x = -600; x <= 1700; x += 40) c.lineTo(x, y + 830 + 26 * Math.sin(x / 150)); c.lineTo(1700, 2400); c.fill();
  for (const [x, h] of [[120, 230], [190, 160], [880, 250], [960, 170]]) { c.strokeStyle = e.color.contorno; c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 40], ["#2fae66", 25]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y + 850); c.quadraticCurveTo(x + 40 * Math.sin(t * 1.2 + x), y + 850 - h * 0.6, x + 20 * Math.sin(t * 1.2 + x + 1), y + 850 - h); c.stroke(); } }
  const X = 560 + 26 * Math.sin(t * 0.9), Y = y + 640 + 10 * Math.sin(t * 2), parpa = Math.sin(t * 1.7) > 0.97;
  e.objeto(c, (c) => {
    e.pieza(c, (g) => { g.beginPath(); const a = 26 * Math.sin(t * 4); g.moveTo(X + 130, Y); g.lineTo(X + 250, Y - 90 + a); g.quadraticCurveTo(X + 205, Y, X + 250, Y + 90 + a); g.closePath(); }, "#ffb03a");
    e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - 40, Y - 100); g.quadraticCurveTo(X + 40, Y - 190, X + 90, Y - 70); g.closePath(); }, "#ffb03a");
    e.pieza(c, (g) => p.ovalo(g, X, Y, 175, 116), "#ff7a3d");
    c.save(); p.ovalo(c, X, Y, 175, 116); c.clip(); c.fillStyle = "#fff"; c.fillRect(X - 40, Y - 130, 34, 260); c.fillRect(X + 62, Y - 130, 30, 260); c.restore();
    e.bola(c, X - 105, Y - 28, 32, "claro", { plano: true, grosor: 5 }); c.fillStyle = e.color.contorno; p.ovalo(c, X - 110, Y - 26, 15, parpa ? 2 : 17); c.fill();
    c.strokeStyle = e.color.contorno; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); c.arc(X - 128, Y + 26, 22, 0.2, 1.7); c.stroke();
  });
}
