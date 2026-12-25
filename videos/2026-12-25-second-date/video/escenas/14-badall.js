// «Send this to the friend who has a shark story.» Bruno, otra vez con lo del tiburón en el sofá de amigos; el tiburón, al lado, bosteza y mira la hora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, bar, gente, letrero, sombra, tiburon, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIGO = f.en("friend"), TIBURON = f.en("shark");
export function pinta(c, t) {
  const w = Math.sin(t * 7), b = p.recorrido([[TIBURON - 0.3, 0], [TIBURON + 0.15, 1], [f.hasta + 0.5, 1], [f.hasta + 0.9, 0.2]])(t), s = p.recorrido([[AMIGO, 1], [TIBURON, 1.15]])(t);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [TIBURON, 1.05], [f.hasta + 0.6, 1.12]])(t) }, () => {
    bar(c, t); sombra(c, 280, 1986, 180); gente(c, BRUNO, { x: 280, suelo: 1980, alto: 860, pose: "arriba", cara: Math.sin(t * 12) > -0.2 ? "grito" : "feliz", mira: 0.8, giro: 0.07 * w, t }); sombra(c, 760, 1986, 260); tiburon(c, 750, 1700 + 5 * w, 0.95 * s, t, { mira: -1, bostezo: b, cierra: b > 0.5 ? 1 : 0, cejas: -0.3, boca: "mal" }); letrero(c, 600, 860, t > TIBURON - 0.1 ? "it was THIS big" : "story #412", 96, { fondo: "#ffd23f", k: p.rebota(p.rango(t, AMIGO - 0.2, AMIGO)), ang: -0.03 }); if (b > 0.6) for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; texto(c, 800 + 110 * q, 1400 - 260 * q, "z", 60 + 60 * q, { color: "#fff", contorno: "#1f1b3d", k: 1 - q * 0.3 }); }
  });
}
