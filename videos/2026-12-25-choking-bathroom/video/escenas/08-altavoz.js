// «Call nine one one. Put it on speaker.» El teléfono marca, le sale un megáfono y se pone firme sobre la mesa; ondas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, estallido, gente, ojos, rayos, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "call@8", ALTAVOZ = f.en("speaker");
export function pinta(c, t) {
  const n = t > ALTAVOZ - 0.2, k = n ? p.rebota(p.rango(t, ALTAVOZ - 0.2, ALTAVOZ)) : 0, w = Math.sin(t * 7), T = [f.en("nine"), f.en("one"), f.en("one", 2)];
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [ALTAVOZ, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, "#ff8f3c", "#ffa055", 1350); c.save(); c.translate(540 - 90 * k, 1420 + 8 * w); c.rotate(-0.06 + (n ? 0 : 0.03 * Math.sin(t * 30))); e.objeto(c, (c) => { if (k > 0) { c.save(); c.translate(200, -120); c.scale(k, k); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, -60); g.lineTo(230, -200); g.lineTo(230, 200); g.lineTo(0, 60); g.closePath(); }, "#ffe04a"); e.pieza(c, (g) => p.ovalo(g, 230, 0, 54, 200), "#c98a1f"); c.restore(); } e.caja(c, -230, -470, 460, 920, 80, "#2b2a45"); c.fillStyle = "#e9ecff"; c.beginPath(); c.roundRect(-196, -430, 392, 840, 50); c.fill(); ojos(c, 0, -240, 1.7, t, { boca: n ? "o" : "raya", cejas: 0.6 }); }); T.forEach((q, i) => { if (t > q - 0.05) texto(c, -118 + i * 118, 100, "911"[i], 210, { color: "#ff3b4e", k: p.rebota(p.rango(t, q - 0.05, q + 0.12)) }); }); c.restore(); if (n) for (let i = 0; i < 3; i++) { const u = (t * 1.4 + i / 3) % 1; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = "#fff"; c.lineWidth = 22; c.lineCap = "round"; c.beginPath(); c.arc(800, 1290, 110 + 260 * u, -0.7, 0.6); c.stroke(); c.restore(); }
  });
}
