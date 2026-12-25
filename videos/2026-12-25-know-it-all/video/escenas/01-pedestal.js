// «Here’s how to beat the guy who knows everything. With one question.» Bruno, con gafas, en lo alto de una torre de libros, da lecciones; Lola, abajo, levanta un dedo: «?».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, LOLA, bocadillo, gente, libros, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SABE = f.en("knows"), UNA = f.en("one"), PREGUNTA = f.en("question");
export function pinta(c, t) {
  const n = t > UNA - 0.3, w = Math.sin(t * 6), k = p.rebota(p.rango(t, PREGUNTA - 0.1, PREGUNTA + 0.12));
  p.pantalla(c, { x: p.recorrido([[0, 500], [UNA, 540]])(t), y: 1150, zoom: p.recorrido([[0, 1.12], [SABE, 1.02], [UNA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, "#4b5bd6", "#5767e0", 1100); sombra(c, 350, 2070, 290); libros(c, 350, 2060, 5, t, { tiembla: n ? 0.6 : 0 }); gente(c, LISTO, { x: 350, suelo: 1640, alto: 800, pose: n ? "jarras" : Math.sin(t * 4) > 0 ? "senala" : "arriba", cara: n ? "duda" : "listo", mira: n ? 0.8 : 0.3, miraY: n ? 0.7 : 0, giro: 0.06 * w, t }); if (!n) for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; texto(c, 650 + 170 * u, 1010 + (i - 1) * 90, ["ACTUALLY", "FACT", "WELL..."][i], 80, { color: ["#ffe04a", "#fff", "#ffb3c8"][i], contorno: "#1f1b3d", k: Math.sin(Math.PI * u), ang: 0.08 * (i - 1) }); } sombra(c, 830, 2070, 160); gente(c, LOLA, { x: 830, suelo: 2060, alto: 800, pose: "quieto", cara: n ? "listo" : "duda", mira: -1, miraY: -0.5, giro: 0.03 * w, t, ...(n ? { manoI: [640, 1450] } : {}) }); if (k > 0) texto(c, 800, 990, "?", 360, { color: "#ffe04a", contorno: "#1f1b3d", k, ang: 0.1 * w });
  });
}
