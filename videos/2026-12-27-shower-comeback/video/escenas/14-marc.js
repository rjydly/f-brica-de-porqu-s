// «And the person who said you look tired? They're in the shower right now. Losing to you. About something you said in March.» Iris, en su ducha, discute con su acondicionador, que cruza los brazos y gana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, bano, ducha, IRD, xampu, sombra, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "and@14", CANSAT = f.en("tired"), DUTXA = f.en("shower"), PERD = f.en("losing"), MARC = f.en("march");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CANSAT, 1.05], [DUTXA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("they're") - 0.05; if (!n) { rayos(c, t, "#ffd6e6", "#ffc4dc", 1500); sombra(c, 540, 2046, 200); gente(c, IRD, { x: 540, suelo: 2040, alto: 1060, pose: "jarras", cara: "listo", mira: 0.5 * w, giro: 0.04 * w, t }); letrero(c, 540, 850, "and HER?", 144, { k: entra(t, f.desde + 0.2), ang: 0.03 }); return; } bano(c, t); const m = t > PERD - 0.1, k = Math.max(0, Math.sin(t * 6)); ducha(c, 370, 1760, t, { cara: m ? "triste" : "enfado", mira: 0.9, op: { quien: IRD, manoD: m ? [560, 1620] : [620 + 30 * k, 1500], manoI: [150, 1620 + 20 * w] } }); e.objeto(c, (c) => e.caja(c, 760, 1700, 500, 44, 14, "#fff")); xampu(c, 920, 1700, 0.88, t, { col: "#5cb8a0", nom: "CONDITIONER", boca: m ? "risa" : "raya", cejas: m ? 0.5 : 0.7, mira: -0.8, manos: m ? [[-190, -430 + 20 * w], [190, -430 - 20 * w]] : [[-160, -170], [160, -170]] }); letrero(c, 540, 860, t > MARC - 0.2 ? "since MARCH" : m ? "losing!" : "meanwhile...", 124, { fondo: t > MARC - 0.2 ? "#ffd23f" : m ? "#ff9cc0" : "#fff", k: entra(t, t > MARC - 0.2 ? MARC - 0.2 : m ? PERD - 0.1 : DUTXA - 0.3), ang: -0.03 });
  });
}
