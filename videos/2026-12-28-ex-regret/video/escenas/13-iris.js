// «Send this to the friend who still has grandma's password.» Iris esconde el móvil detrás de la espalda; la abuela, detrás, la mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, movil, AVIA, sombra, letrero, IRIS } from "../comun.js";
const f = voz.frase(13);
export const empieza = "send@13", AMIC = f.en("friend"), ENCARA = f.en("still"), CONTRA = f.en("password");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ENCARA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fb8e8", "#86b0e2", 1880, "#5f86c0"); const n = t > ENCARA - 0.1, v = t > CONTRA - 0.35, u = p.llega(p.rango(t, CONTRA - 0.4, CONTRA)); if (v) { sombra(c, 1200 - 380 * u, 2016, 160); gente(c, AVIA, { x: 1200 - 380 * u, suelo: 2010, alto: 860, pose: "jarras", cara: "enfado", mira: -0.8, t }); } if (n) movil(c, 215, 1700 + 5 * w, 0.42, t, { ang: -0.35 }); sombra(c, 400, 2036, 190); gente(c, IRIS, { x: 400, suelo: 2030, alto: 1000, pose: "quieto", cara: v ? "ahogo" : n ? "preocupado" : "listo", mira: v ? 0.9 : n ? w : 0.5, giro: 0.015 * w, t, manoD: n ? undefined : [590, 1640 + 5 * w], manoI: n ? [270, 1740] : undefined }); if (!n) movil(c, 612, 1570 + 5 * w, 0.42, t, { ang: 0.1 }); letrero(c, 540, 850, n ? "log OUT" : "this friend", 142, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? CONTRA - 0.1 : AMIC - 0.1), ang: -0.03 });
  });
}
