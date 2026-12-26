// «Step four. If somebody comes, say, sorry, I'm in the middle of something. You are. You're in the middle of the hallway.» Paso 4: Teo, muy digno, con la mano en alto; se abre el plano y está plantado en mitad del pasillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, TEU, papel, pasillo, pas, sombra, letrero, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(8);
export const empieza = "step@8", SORRY = f.en("sorry"), ERES = f.en("are"), PASILLO = f.en("hallway");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.3], [SORRY, 1.26], [f.en('are') + 0.3, 1.22], [f.en('are') + 0.7, 1], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > ERES + 0.45; pasillo(c, t, 0, { a: "#ffd9b0", b: "#ffcf9c", s: "#7f9ed8" }); if (n) { c.fillStyle = "#ffd23f"; c.fillRect(-900, 1990, 2900, 18); for (const [Q, i] of [[LOLA, 0], [BRUNO, 1]]) { const q = p.rango(t, ERES + 0.4 + i * 0.5, FIN + 0.9 + i * 0.4), X = i ? p.mezcla(1350, -300, q) : p.mezcla(-300, 1350, q); c.save(); c.translate(X, 0); c.scale(i ? -1 : 1, 1); pas(c, Q, 0, 1950, 800, t + i, { cara: "duda", mira: 0.8 }); c.restore(); } } sombra(c, 540, 2084, 190); const g = gente(c, TEU, { x: 540, suelo: 2080, alto: 1060, pose: "quieto", cara: t > SORRY - 0.1 && !n ? "enfado" : "listo", mira: n ? 0.5 * Math.sin(t * 3) : 0.6, giro: 0.02 * w, t, manoD: [760, 1430 + 10 * w] }); papel(c, g.manoI[0] - 20, g.manoI[1] + 20, 0.8, -0.2, t, { pizza: 1 }); if (n) letrero(c, 540, 850, t > PASILLO - 0.35 ? "the hallway" : "the middle", 122, { fondo: "#ffd23f", k: entra(t, t > PASILLO - 0.35 ? PASILLO - 0.35 : ERES + 0.5), ang: -0.03 }); else bocadillo(c, 540, 1010, "sorry! busy!", 84, entra(t, SORRY - 0.1), { ang: -0.02 });
  });
}
