// «How to make your ex regret everything, in five steps.» Lola, con el móvil y una sonrisa malvada; en la pantalla, la foto de su ex partida en dos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, EX, platja, habitacio, sombra, letrero, LOLA } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, REGRET = f.en("regret"), CINC = f.en("five");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [REGRET, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c); const n = t > CINC - 0.15; sombra(c, 330, 2036, 200); gente(c, LOLA, { x: 330, suelo: 2030, alto: 1060, pose: "quieto", cara: "listo", mira: 0.9, giro: 0.02 * w, t, manoD: [540, 1650 + 6 * w] }); movil(c, 760, 1600 + 8 * w, 1.05, t, { ang: 0.06, dentro: (c) => { c.fillStyle = "#fff"; c.fillRect(-140, -250, 280, 500); const q = p.rebota(p.rango(t, REGRET - 0.15, REGRET + 0.1)) * (t > REGRET - 0.15 ? 1 : 0); for (const z of [-1, 1]) { c.save(); c.translate(z * 16 * q, z * 8 * q); c.rotate(z * 0.05 * q); c.beginPath(); const L = [[0, -190], [-26, -120], [22, -50], [-22, 30], [24, 100], [0, 170]]; L.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.lineTo(z * 220, 170); c.lineTo(z * 220, -190); c.closePath(); c.clip(); platja(c, -120, -180, 240, 340, t, { cara: q ? "triste" : "contento" }); c.restore(); } } }); letrero(c, 540, 850, n ? "in 5 STEPS" : "your EX", 146, { fondo: n ? "#ffd23f" : "#ff5c8a", color: n ? undefined : "#fff", k: entra(t, n ? CINC - 0.15 : 0.12), ang: n ? 0.03 : -0.03 });
  });
}
