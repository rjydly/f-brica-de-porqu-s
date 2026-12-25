// «And keep moving. Clap. Wiggle your toes. Dance. Nobody’s watching.» Samir da palmas, mueve los dedos, baila sentado; el reno, pegado al cristal, lo ve todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, gente, nieve, reno, sombra, texto } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", PALMAS = f.en("clap"), DEDOS = f.en("wiggle"), BAILA = f.en("dance"), NADIE = f.en("nobody's");
export function pinta(c, t) {
  const w = Math.sin(t * 13), v = Math.sin(t * 6.5), r = p.suaviza(p.rango(t, NADIE - 0.3, NADIE + 0.1)), pies = t > DEDOS - 0.1 && t < BAILA - 0.1, ap = Math.abs(w);
  p.pantalla(c, { x: p.mezcla(540, 640, r), y: pies ? 1300 : 1150, zoom: pies ? 1.16 : p.recorrido([[f.desde, 1.1], [BAILA, 1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    c.fillStyle = "#1f2a5c"; c.fillRect(-900, -900, 2900, 3700); nieve(c, t, { n: 60, viento: 0.5 }); if (r > 0) reno(c, p.mezcla(1400, 860, r), 1080, 1.05, t, { mira: -0.9 }); c.fillStyle = "rgba(190,220,255,0.16)"; c.fillRect(-900, 640, 2900, 700); e.objeto(c, (c) => { e.caja(c, -400, -900, 1900, 1520, 30, "#ffb52e"); e.caja(c, -200, 1320, 1480, 80, 30, "#3a3560"); }); c.fillStyle = "#5a5490"; c.fillRect(-900, 1390, 2900, 1700); if (pies) { for (const q of [-1, 1]) { const X = 540 + q * 190; e.objeto(c, (c) => { c.save(); c.translate(X, 1540); c.rotate(q * 0.12 + 0.08 * Math.sin(t * 9 + q)); e.caja(c, -100, -20, 200, 460, 80, q < 0 ? "#ff7a3d" : "#ff8f5c"); for (let i = 0; i < 5; i++) e.bola(c, -88 + i * 44, -20 - 22 * Math.sin(t * 16 + i * 1.3) - (i === (q < 0 ? 4 : 0) ? 20 : 0), i === (q < 0 ? 4 : 0) ? 40 : 28, "#eeb083"); c.restore(); }); } texto(c, 540, 1180, "wiggle wiggle", 110, { color: "#ffe04a", contorno: "#1f1b3d", ang: 0.05 * w }); return; } e.objeto(c, (c) => e.caja(c, 180, 1330, 480, 900, 90, "#6b64a0")); const d = t > BAILA - 0.1; gente(c, FRIO, { x: 420 + (d ? 50 * v : 0), suelo: 2200 - (d ? 40 * Math.abs(w) : 0), alto: 1040, pose: d ? "arriba" : "quieto", cara: r > 0.7 ? "susto" : "contento", mira: r > 0.7 ? 1 : 0, giro: d ? 0.16 * v : 0.03 * v, t, ...(d ? {} : { manoI: [420 - 24 - 90 * ap, 1610], manoD: [420 + 24 + 90 * ap, 1610] }) }); if (d) for (let i = 0; i < 4; i++) { const u = (t * 0.8 + i / 4) % 1; texto(c, 150 + i * 230 + 30 * Math.sin(t * 3 + i), 1240 - 400 * u, "♪", 130, { color: ["#ff5c9c", "#ffe04a", "#4cc9f0", "#7dffb0"][i], contorno: "#1f1b3d", k: Math.sin(Math.PI * u) }); }
  });
}
