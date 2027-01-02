// «A minute ago, you weren't feeling them at all. They were there the whole time.» El cerebro, con auriculares, baila; abajo, los calcetines gritan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cervell, mitjo, sombra, texto, rot } from "../comun.js";
const f = voz.frase(7);
export const empieza = "a@7", SENTIA = f.en("feeling"), TOTA = f.en("whole");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#ffc2a0"; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = "#ffb78f"; for (let i = 0; i < 9; i++) c.fillRect(i * 150 - 90, -900, 70, 2420); c.fillStyle = "#7a5cff"; c.fillRect(-900, 1500, 2900, 1700); e.objeto(c, (c) => e.caja(c, -60, 1470, 1200, 50, 10, "#fff"));
    cervell(c, 540, 1474 - 20 * Math.abs(Math.sin(t * 7)), 0.84, t, { cierra: 1, boca: "risa", ang: 0.08 * Math.sin(t * 7), mI: [-210, -150 - 40 * Math.sin(t * 7)], mD: [210, -150 + 40 * Math.sin(t * 7)] }); const y = 1474 - 20 * Math.abs(Math.sin(t * 7)); c.save(); c.translate(540, y); c.rotate(0.08 * Math.sin(t * 7)); c.scale(0.84, 0.84); e.objeto(c, (c) => { c.strokeStyle = "#1f1b3d"; c.lineWidth = 46; c.beginPath(); c.arc(0, -290, 236, 3.3, 6.12); c.stroke(); c.strokeStyle = "#4cc9f0"; c.lineWidth = 28; c.stroke(); for (const q of [-1, 1]) e.caja(c, q * 236 - 44, -340, 88, 150, 38, "#4cc9f0"); }); c.restore();
    for (let i = 0; i < 4; i++) { const q = (t * 0.6 + i / 4) % 1, X = 540 + (i % 2 ? 1 : -1) * (330 + 60 * q), Y = 1300 - 220 * q; c.save(); c.globalAlpha *= Math.sin(q * 3.14); c.translate(X, Y); e.objeto(c, (c) => { e.bola(c, 0, 0, 26, "#1f1b3d"); e.caja(c, 16, -100, 12, 104, 5, "#1f1b3d"); e.caja(c, 16, -100, 50, 24, 8, "#1f1b3d"); }); c.restore(); }
    for (const q of [-1, 1]) { const s = 18 * Math.abs(Math.sin(t * 8 + q)); sombra(c, 540 + q * 230, 2126, 180); mitjo(c, 540 + q * 200, 2120 - s, 0.84, t + q, { dir: q, boca: "risa", cejas: 0.9, mira: q * -0.4, miraY: -1, bra: 1 }); } const n = t > TOTA - 0.5; for (let i = 0; i < 2; i++) { const q = (t * 0.9 + i / 2) % 1; c.save(); c.globalAlpha *= Math.sin(q * 3.14); texto(c, i ? 810 : 270, 1650 - 70 * q, i ? "HELLOOO" : "HEY!", i ? 84 : 110, { color: "#ffd23f", contorno: "#1f1b3d", ang: i ? 0.1 : -0.1 }); c.restore(); }
    rot(c, t, [[SENTIA - 0.35, "feeling NOTHING"], [TOTA - 0.4, "the WHOLE time", "#ff3b4e", "#fff"]]);
  });
}
