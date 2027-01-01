// «Don't worry. He's fine. He had garlic bread too. They shared it.» Bruno y el T. rex comparten el pan de ajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, trex, carrer, paAll, pudor, sombra, corazones, letrero, BRUNO } from "../comun.js";
const f = voz.frase(13);
export const empieza = "don't@13", BE = f.en("fine"), PA = f.en("garlic"), JUNTS = f.en("shared");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, { x: 300 }); c.fillStyle = "#7ccf6a"; c.fillRect(-900, 1890, 2900, 1300); const m = t > JUNTS - 0.3, b = 0.35 + 0.35 * Math.abs(Math.sin(t * 7)); sombra(c, 300, 2110, 320); trex(c, 190, 2100, 0.92, t, { boca: m ? b * 0.6 : 0.3, ulls: m ? "tancats" : "feliz", brac: 0.3 }); sombra(c, 850, 2136, 160); gente(c, BRUNO, { x: 870, suelo: 2130, alto: 820, pose: t > PA - 0.2 ? "quieto" : "saluda", cara: "feliz", habla: m && Math.sin(t * 14) > 0, mira: -0.6, t, ...(t > PA - 0.2 ? { manoI: [735, 1700] } : {}) }); if (t > PA - 0.2) { paAll(c, 660, 1620 + 8 * Math.sin(t * 7), 0.95, t, -0.35); pudor(c, 590, 1560, t, { dx: 30, n: 4, amp: 240 }); } if (m) corazones(c, 560, 1180, t, { n: 7, ancho: 820, alto: 260 }); letrero(c, 540, 850, m ? "they SHARED it" : t > PA - 0.2 ? "GARLIC BREAD too" : "he's FINE", m ? 120 : t > PA - 0.2 ? 100 : 176, { fondo: m ? "#ff9ec2" : t > PA - 0.2 ? "#8fe05c" : "#fff", k: entra(t, m ? JUNTS - 0.25 : t > PA - 0.2 ? PA - 0.15 : BE - 0.15), ang: -0.03 });
  });
}
