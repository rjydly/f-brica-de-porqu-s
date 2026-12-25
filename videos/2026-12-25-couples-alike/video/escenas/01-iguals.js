// «Why do couples start to look alike? You know one. Same jacket. Same face. Same everything.» Dos personas idénticas hacen a la vez el mismo gesto; los carteles los van tachando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, ELLA, gente, lazo, letrero, sala, sombra, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, UNO = f.en("one"), CHAQUETA = f.en("jacket"), CARA = f.en("face"), TODO = f.en("everything");
export function pinta(c, t) {
  const w = Math.sin(t * 6), T = [[TODO, "SAME EVERYTHING", 96], [CARA, "SAME FACE", 124], [CHAQUETA, "SAME JACKET", 120], [UNO, "you know one", 104]].find(([a]) => t > a - 0.15), pose = t > TODO - 0.15 ? "arriba" : t > CARA - 0.15 ? "senala" : t > CHAQUETA - 0.15 ? "jarras" : "quieto", b = 26 * Math.abs(Math.sin(t * 6));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.12], [UNO, 1.02], [CHAQUETA, 1.08], [CARA, 1.13], [TODO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    sala(c, t); for (const [Q, x, q] of [[EL, 300, 1], [ELLA, 780, -1]]) { sombra(c, x, 1996, 180); const r = gente(c, Q, { x, suelo: 1990 - (pose === "arriba" ? b : 0), alto: 930, pose: pose === "senala" ? "quieto" : pose, cara: t > TODO - 0.15 ? "contento" : t > UNO - 0.2 ? "listo" : "feliz", mira: t < UNO - 0.2 ? 0 : 0.7 * q * (w > 0 ? 1 : 0.4), giro: 0.05 * w, t, ...(pose === "senala" ? (q > 0 ? { manoD: [470, 1530 + 10 * w] } : { manoI: [610, 1530 + 10 * w] }) : {}) }); if (q < 0) lazo(c, r); } if (T) letrero(c, 540, 880, T[1], T[2], { fondo: "#ffd23f", k: p.rebota(p.rango(t, T[0] - 0.15, T[0] + 0.05)), ang: -0.03 }); void tira;
  });
}
