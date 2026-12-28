// «Now turn on your flashlight. Hold the phone right next to your eyes. And sweep the room, slowly.» El móvil junto a los ojos; el círculo de luz barre la habitación.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, pis, fosc, letrero, NORA } from "../comun.js";
const f = voz.frase(3);
export const empieza = "now@3", LLUM = f.en("flashlight"), ULLS = f.en("eyes"), LENT = f.en("slowly");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ULLS, 1.05], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05, on = t > LLUM - 0.2, my = p.mezcla(1560, 1370, p.suaviza(p.rango(t, ULLS - 0.5, ULLS - 0.1))); if (!n) { c.fillStyle = "#1f1d4a"; c.fillRect(-900, -900, 2900, 3800); if (on) { c.save(); c.translate(765, my - 60); c.rotate(-0.12 + 0.03 * w); for (const k of [1, 0.6]) { c.fillStyle = "rgba(255,244,190,0.22)"; c.beginPath(); c.moveTo(0, -20); c.lineTo(900, -420 * k); c.lineTo(900, 420 * k); c.lineTo(0, 20); c.closePath(); c.fill(); } c.restore(); } const a = t > ULLS - 0.5; gente(c, NORA, { x: 470, suelo: 2130, alto: 1200, pose: "quieto", cara: "listo", mira: 0.9, t, manoD: a ? [735, 1500] : [745, 1660] }); movil(c, 745, my, 0.42, t, { ang: 0.05, dentro: (c) => { c.fillStyle = "#fffbe0"; c.fillRect(-140, -250, 280, 500); } }); if (!on) fosc(c, 0, 0, 0, 0.4); letrero(c, 540, 850, a ? "next to your EYES" : "flashlight ON", 96, { fondo: a ? "#ffd23f" : "#fff", k: entra(t, a ? ULLS - 0.25 : LLUM - 0.2), ang: -0.03 }); return; } pis(c, t, { ull: 0 }); const u = p.rango(t, f.en("and"), FIN), x = p.mezcla(150, 860, u), y = 1300 + 260 * Math.sin(u * 6); fosc(c, x, y, 260); letrero(c, 540, 850, "slowly...", 140, { fondo: "#fff", k: entra(t, LENT - 0.3), ang: 0.02 });
  });
}
