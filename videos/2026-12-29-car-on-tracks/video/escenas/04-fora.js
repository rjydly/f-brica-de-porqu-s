// «Everybody out. Leave the bags. Leave the birthday cake.» Las puertas se abren; los hermanos salen; el pastel de cumpleaños se queda dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, PX, PY, camp, viaF, trenF, cotxe, pastis, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(4);
export const empieza = "everybody@4", FORA = f.en("out"), BOSSES = f.en("bags"), PASTIS = f.en("cake");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PASTIS, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); viaF(c, t); trenF(c, PX, PY + 90, 0.3, t); const u = p.llega(p.rango(t, FORA - 0.15, FORA + 0.5)); cotxe(c, 540, 1960, 0.95, { portes: Math.min(1, u * 1.4), fum: 1, t, dins: (c) => { pastis(c, 128, -240, 0.62, t); if (t < FORA + 0.1) gente(c, TEO, { x: -76, suelo: -40, alto: 360, pose: "quieto", cara: "susto", t }); } }); const x = p.mezcla(400, 190, u); if (u > 0.05) { sombra(c, x, 2110, 120); gente(c, TEO, { x, suelo: 2104, alto: 760, pose: u < 1 ? "corre" : "quieto", cara: "susto", mira: 0.8, t }); sombra(c, 1080 - x, 2126, 90); gente(c, PETIT, { x: 1080 - x, suelo: 2120, alto: 540, pose: u < 1 ? "corre" : "quieto", cara: t > PASTIS - 0.2 ? "triste" : "susto", mira: -0.9, t }); } const i = t > PASTIS - 0.35 ? 2 : t > BOSSES - 0.3 ? 1 : 0; letrero(c, 540, 850, ["OUT!", "leave the bags", "even the CAKE"][i], [190, 120, 122][i], { fondo: ["#ff3b4e", "#fff", "#ff9ec2"][i], color: i ? undefined : "#fff", k: entra(t, [FORA - 0.1, BOSSES - 0.2, PASTIS - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
