// «And if it's your friend? They'll run. Everybody runs. Stop them, get them down, and blanket on top.» Teo corre en círculos con la manga encendida; Iris lo para, lo tumba y le echa la manta encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, llama, salon, rueda, mantaVuela, sombra, letrero, TEO, IRIS } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", AMIGO = f.en("friend"), CORREN = f.en("run"), PARALOS = f.en("stop"), TUMBA = f.en("down"), MANTA = f.en("blanket");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1], [CORREN, 1.03], [PARALOS, 1], [MANTA, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const T2 = { ...TEO, ropa: "#5cc0ff" }; salon(c, t, { a: "#cfe6ff", b: "#c0dcfb", s: "#6f8fd0" }); const D = t > TUMBA - 0.15, P = t > PARALOS - 0.1, x = P ? 420 : 520 + 330 * Math.sin(t * 3.6), dir = Math.cos(t * 3.6) > 0 ? 1 : -1; if (!D) { sombra(c, x, 1986, 150); c.save(); c.translate(x, 0); c.scale(P ? 1 : dir, 1); const g = gente(c, T2, { x: 0, suelo: 1980 - (P ? 0 : 26 * Math.abs(Math.sin(t * 12))), alto: 880, pose: P ? "quieto" : "corre", ritmo: 1.7, cara: P ? "susto" : "grito", mira: 0.8, t }); llama(c, g.pecho[0] - 110, g.pecho[1] + 80, 260, t, { boca: "risa", mira: 0.6 }); c.restore(); } else { sombra(c, 440, 1990, 380); rueda(c, 440, 1880, 0.98, 0, { t, col: "#5cc0ff", cinta: "#fff", pant: "#4c5a8c", piel: "#b97a50", pelo: "#2b1d1a", zap: "#ffd23f" }); const v = p.suaviza(p.rango(t, MANTA - 0.3, MANTA + 0.05)); if (v < 1) llama(c, 520, 1800, 230 * (1 - 0.7 * v), t, { boca: "o", cejas: -0.8 }); if (v > 0) mantaVuela(c, p.mezcla(700, 500, v), p.mezcla(1200, 1850, v), 480, 260, t); }
    const I = p.llega(p.rango(t, CORREN + 0.1, PARALOS)); if (I > 0) { sombra(c, p.mezcla(1300, 840, I), 1990, 150); gente(c, IRIS, { x: p.mezcla(1300, 840, I), suelo: 1985, alto: 900, pose: "quieto", cara: "enfado", mira: -0.8, miraY: D ? 0.7 : 0, t, manoI: [p.mezcla(1300, 840, I) - 160, D ? 1700 : 1560], manoD: [p.mezcla(1300, 840, I) + 110, 1650] }); if (!D) { c.save(); mantaVuela(c, 960, 1700, 250, 260, t); c.restore(); } } if (P) letrero(c, 540, 860, t > MANTA - 0.2 ? "blanket" : D ? "down" : "stop!", 138, { fondo: t > MANTA - 0.2 ? "#ff9c9c" : D ? "#ffb52e" : "#ff3b4e", color: D ? "#1f1b3d" : "#fff", k: entra(t, t > MANTA - 0.2 ? MANTA - 0.2 : D ? TUMBA - 0.15 : PARALOS - 0.1), ang: -0.03 });
  });
}
