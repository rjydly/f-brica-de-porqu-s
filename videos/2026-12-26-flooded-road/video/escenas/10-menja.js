// «The water eats it from below. And from above, it all looks the same.» El río, con servilleta y tenedor, se come el asfalto; después, dos trozos de agua idénticos: «road» y «no road».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, az, cielo, corriente, rio, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "the@10", COME = f.en("eats"), IGUAL = f.en("same");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [COME, 1.02], [f.en('and') - 0.1, 1.06], [f.en('and'), 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t > f.en("and") - 0.05) { rayos(c, t, "#ffd9a8", "#ffcf96"); for (const [y, s, i] of [[700, "road", 0], [1420, "no road", 1]]) { const k = p.rebota(p.rango(t, f.en("and") + i * 0.25 - 0.05, f.en("and") + 0.2 + i * 0.25)); c.save(); c.translate(540, y + 330); c.scale(k, k); c.translate(-540, -y - 330); c.save(); c.beginPath(); c.roundRect(70, y, 940, 640, 60); c.clip(); c.save(); c.translate(0, y - 1250); cielo(c, t); corriente(c, 1560, t, { trastos: 0 }); c.restore(); c.restore(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 16; c.beginPath(); c.roundRect(70, y, 940, 640, 60); c.stroke(); letrero(c, 540, y + 500, t > IGUAL - 0.1 ? s : "?", 120, { fondo: i ? "#ff5c5c" : "#8fe05c", color: i ? "#fff" : "#1f1b3d", k: t > IGUAL - 0.1 ? entra(t, IGUAL - 0.1) : 1 }); c.restore(); } return; }
    const m = Math.abs(Math.sin(t * 7)); c.fillStyle = "#8a5f3c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7a5236"; for (let i = 0; i < 16; i++) { p.ovalo(c, az(i) * 1100, 700 + az(i + 5) * 1500, 60, 30); c.fill(); } c.fillStyle = "#565d78"; c.fillRect(-900, 1000, 2900, 190); c.fillStyle = "#ffe27a"; for (let i = 0; i < 6; i++) c.fillRect(i * 230 - 40, 1006, 130, 18); c.fillStyle = "#8a5f3c"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; for (let i = 0; i < 5; i++) { const x = 230 + i * 150; if (t > COME - 0.4 + i * 0.2) { p.circulo(c, x, 1196, 92); c.fill(); } }
    rio(c, 540, 1960 - 40 * m, 1.55, t, { boca: m > 0.4 ? "o" : "risa", cejas: 0.4, miraY: -0.8, servilleta: 1, brazos: [[-270, -390 - 50 * m], [270, -400 + 40 * m]] }); e.objeto(c, (c) => { c.save(); c.translate(540 - 418, 1960 - 40 * m - 610 - 78 * m); e.caja(c, -12, -60, 24, 190, 8, "#dfe6f2"); for (const q of [-34, 0, 34]) e.caja(c, q - 8, -150, 16, 100, 6, "#dfe6f2"); e.caja(c, -44, -70, 88, 26, 10, "#dfe6f2"); c.save(); c.translate(0, -170); c.rotate(0.3); e.caja(c, -60, -36, 120, 72, 10, "#565d78"); c.restore(); c.restore(); }); letrero(c, 540, 860, "yum, road", 120, { fondo: "#fff", k: entra(t, COME - 0.1), ang: -0.03 });
  });
}
