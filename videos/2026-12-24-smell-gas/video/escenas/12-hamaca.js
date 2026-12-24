// «That doesn’t mean it’s gone. It means your nose got bored.» La nariz duerme en una hamaca; la cámara se abre y detrás de ella la nube es enorme y sonríe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gas, nariz, sombra, texto, tufo } from "../comun.js";
const f = voz.frase(12);
export const empieza = "that@12", SIGUE = f.en("gone"), ABURRE = f.en("bored");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, SIGUE - 0.35, SIGUE + 0.2)), a = 0.13 * Math.sin(t * 3.4), w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: p.mezcla(1330, 1010, v), zoom: p.recorrido([[f.desde, 1.75], [SIGUE - 0.35, 1.7], [SIGUE + 0.2, 0.96], [ABURRE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#4b4a86"; c.fillRect(-600, -600, 2400, 3200); c.fillStyle = "#35346b"; c.fillRect(-600, 1640, 2400, 1200); gas(c, 540, 880 - 14 * w, 2.0 * (0.9 + 0.1 * v), t, { boca: "risa", miraY: 1, cejas: 1 }); tufo(c, 540, 1300, t, { n: 7, ancho: 1000, alto: 460 });
    for (const q of [-1, 1]) e.objeto(c, (c) => { e.caja(c, 540 + q * 450 - 28, 960, 56, 760, 16, "#8a5a44"); }); sombra(c, 540, 1740, 360);
    c.save(); c.translate(540, 1010); c.rotate(a); c.translate(-540, -1010); for (const q of [-1, 1]) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; for (let i = -1; i < 2; i++) { c.beginPath(); c.moveTo(540 + q * 440, 1040); c.lineTo(540 + q * 300, 1400 + i * 36); c.stroke(); } } c.save(); c.translate(540, 1400); c.rotate(-1.35); nariz(c, 0, 0, 0.86 * (1 + 0.03 * Math.sin(t * 3)), t, { boca: Math.sin(t * 3) > 0 ? "o" : "feliz", cierra: 1, ancha: 0.5 + 0.5 * Math.sin(t * 3) }); c.restore();
    e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(230, 1370); g.quadraticCurveTo(540, 1560, 850, 1370); g.quadraticCurveTo(780, 1650, 540, 1660); g.quadraticCurveTo(300, 1650, 230, 1370); g.closePath(); }, "#ff7a3d")); c.strokeStyle = "#ffd84d"; c.lineWidth = 20; for (const d of [60, 130]) { c.beginPath(); c.moveTo(262 + d * 0.3, 1390 + d); c.quadraticCurveTo(540, 1530 + d * 0.8, 818 - d * 0.3, 1390 + d); c.stroke(); } c.restore();
    for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; texto(c, 330 - 90 * q, 1240 - 260 * q, "Z", 80 + 60 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: 0.2 * w }); }
  });
}
