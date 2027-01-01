// «And you think everybody heard. And everybody remembers.» Un foco enorme sobre Teo; todos lo miran.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, focus, sombra, letrero, NORA, TEO, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", TOTS = f.en("everybody"), RECORDA = f.en("remembers");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1f1b3d"; c.fillRect(-900, -900, 2900, 3900); focus(c, 540, 2060, t, 0.85 + 0.1 * Math.sin(t * 3), 320); [NORA, LOLA, SAMIR, IRIS, BRUNO, ABUELO].forEach((Q, i) => { const k = p.rebota(p.rango(t, TOTS - 0.1 + i * 0.08, TOTS + 0.2 + i * 0.08)); if (t < TOTS - 0.1 + i * 0.08) return; const X = [90, 250, 70, 1000, 850, 1010][i], Y = [1660, 1950, 2230, 1660, 1950, 2230][i]; gente(c, Q, { x: X, suelo: Y, alto: 470 * k, pose: t > RECORDA - 0.2 ? "piensa" : "quieto", cara: "duda", mira: X < 540 ? 0.9 : -0.9, tinte: ["#1f1b3d", 0.3], t: t + i }); }); sombra(c, 540, 2066, 180); gente(c, TEO, { x: 540, suelo: 2060, alto: 820, pose: "cubierto", cara: "susto", sudor: true, giro: 0.02 * Math.sin(t * 18), mira: 0.5 * Math.sin(t * 2.5), t }); letrero(c, 540, 850, t > RECORDA - 0.2 ? "and REMEMBERS" : "EVERYBODY heard", t > RECORDA - 0.2 ? 108 : 98, { fondo: "#fff", k: entra(t, t > RECORDA - 0.2 ? RECORDA - 0.15 : TOTS - 0.1), ang: 0.03 });
  });
}
