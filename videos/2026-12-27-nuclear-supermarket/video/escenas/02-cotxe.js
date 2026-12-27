// «I know. It has doors, a roof and your favorite songs.» El coche, muy seductor, presume de puertas, techo y canciones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, coche, LOL, nota, sombra, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it@2", PORTES = f.en("doors"), SOSTRE = f.en("roof"), MUSICA = f.en("songs");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SOSTRE, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#ffc4dc", "#ffb6d3", 1500); const b = 14 * Math.abs(Math.sin(t * 7)), m = t > MUSICA - 0.35; sombra(c, 540, 1930, 460); coche(c, 540, 1920 - b, 1.28, t, { boca: "risa", cejas: 0.5, mira: 0.4 * w, ang: 0.02 * w, dentro: (c) => { gente(c, LOL, { x: -10, suelo: 38, alto: 405, cara: m ? "contento" : "duda", mira: 0.3, giro: m ? 0.09 * Math.sin(t * 9) : 0, t }); } }); if (m) for (let i = 0; i < 5; i++) { const q = (t * 0.6 + i / 5) % 1; nota(c, 180 + i * 180, 1330 - 260 * q, 0.7 + 0.3 * Math.sin(q * 3.1), 0.2 * Math.sin(t * 5 + i)); } const L = [["doors", PORTES], ["roof", SOSTRE], ["your songs", MUSICA - 0.2]], i = m ? 2 : t > SOSTRE - 0.1 ? 1 : 0; letrero(c, 540, 860, L[i][0], 140, { fondo: ["#fff", "#ffd23f", "#8fe05c"][i], k: entra(t, L[i][1] - 0.1), ang: i % 2 ? 0.03 : -0.03 });
  });
}
