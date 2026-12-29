// «Almost everyone runs the wrong way. And almost everyone misses a small blue sign.» Siluetas que corren todas hacia el mismo lado, mal; luego, un cartel azul vacío con un interrogante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, camp, blau, sombra, texto, letrero, flecha, NORA, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "almost@2", CORRE = f.en("runs"), MAL = f.en("wrong"), BLAU = f.en("blue"), SENYAL = f.en("sign");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; camp(c, t); if (!n) { for (let i = 0; i < 6; i++) { const x = ((i * 260 + t * 420) % 1560) - 240, y = 1860 + (i % 3) * 110; sombra(c, x, y, 90); gente(c, [IRIS, SAMIR, LOLA, BRUNO, NORA, ABUELO][i], { x, suelo: y, alto: 560 + (i % 3) * 60, pose: "corre", cara: "susto", mira: 1, t: t + i }); } const m = t > MAL - 0.15; flecha(c, 240, 1130, 560 + 30 * w, 0, m ? "#ff3b4e" : "#fff", { ancho: 90, k: entra(t, CORRE - 0.2) }); letrero(c, 540, 850, m ? "the WRONG way" : "everyone runs", 120, { fondo: m ? "#ff3b4e" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? MAL - 0.1 : CORRE - 0.1), ang: -0.03 }); return; } const k = entra(t, BLAU - 0.25); c.save(); c.translate(0, 700 * (1 - Math.min(1, k))); blau(c, 540, 1440, 1.15, t, { ple: 0 }); texto(c, 540, 1436, "?", 300, { color: "#ffd23f", ang: 0.06 * w }); c.restore(); letrero(c, 540, 850, "1 small BLUE sign", 104, { fondo: "#8fc3ff", k: entra(t, BLAU - 0.1), ang: 0.03 });
  });
}
