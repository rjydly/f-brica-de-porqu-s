// «And then comes the hardest part. Nothing.» Redoble y foco para la parte más difícil... y nada: los tres quietos mirando al techo, una mosca da vueltas y una planta rodadora cruza la cabina.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, TEO, cabina, sombra, texto } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", NADA = f.en("nothing");
export function pinta(c, t) {
  const n = t > NADA - 0.25, w = Math.sin(t * 9), an = t * 5, mx = 540 + 330 * Math.sin(t * 1.7), my = 760 + 110 * Math.sin(t * 3.1), rx = p.mezcla(-300, 1350, p.rango(t, NADA - 0.25, f.hasta + 0.75)), pasos = (t * 9) % 6.28;
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.1], [NADA - 0.28, 1.28], [NADA - 0.22, 1], [f.hasta + 0.6, 1.04]])(t) }, () => {
    cabina(c, t, { luz: n ? 1 : 0.45 }); if (!n) { c.save(); c.globalAlpha = 0.4; c.fillStyle = "#fff6b8"; const q = 60 * Math.sin(t * 5); p.poligono(c, [[440, -200], [640, -200], [860 + q, 1840], [220 + q, 1840]]); c.fill(); c.restore(); }
    [[190, NORA, 800, 0], [890, SAMIR, 830, 1], [540, TEO, 880, 2]].forEach(([x, q, al, i]) => { sombra(c, x, 1796, al * 0.18); const d = Math.max(-1, Math.min(1, (mx - x) / 300)); e.objeto(c, (c) => p.persona(c, e, { x: x + (n ? 0 : 5 * Math.sin(t * 40 + i)), suelo: 1790, alto: al, quien: q, pose: n ? "quieto" : "tiembla", cara: n ? (i === 2 && t > f.hasta + 0.1 ? "dormido" : "normal") : "preocupado", mira: n ? d : 0, miraY: n ? -0.7 : 0, giro: n ? 0.03 * Math.sin(t * 2 + i) : 0, t: n ? NADA + i : t + i })); });
    if (n) { c.save(); c.translate(mx, my); c.rotate(0.3 * Math.cos(t * 1.7)); c.fillStyle = "rgba(255,255,255,0.8)"; for (const q of [-1, 1]) { p.ovalo(c, q * 18, -16, 24, 12 + 7 * Math.sin(t * 70), q * 0.5); c.fill(); } c.fillStyle = "#1f1b3d"; p.ovalo(c, 0, 0, 22, 15); c.fill(); c.restore(); c.save(); c.translate(rx, 1810 - 90 * Math.abs(Math.sin(t * 5))); c.rotate(an); c.strokeStyle = "#8a5a34"; c.lineWidth = 9; for (let i = 0; i < 9; i++) { c.beginPath(); p.ovalo(c, 0, 0, 92, 30 + i * 7, i * 0.7); c.stroke(); } c.restore(); }
  });
}
