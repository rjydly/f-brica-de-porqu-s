// «But relax. He calls you buddy too.» Samir también sonríe con pánico: tampoco sabe cómo se llama Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, DANIEL, festa, etiqueta, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "but@14", CALMA = f.en("relax"), BUDDY = f.en("buddy"), TAMBE = f.en("too");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TAMBE, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); const n = t > BUDDY - 0.4, u = t > TAMBE - 0.15; sombra(c, 270, 2086, 180); sombra(c, 800, 2086, 180); const h = n ? 8 * Math.sin(t * 16) : 0; gente(c, TEO, { x: 270, suelo: 2080, alto: 960, pose: "quieto", cara: u ? "susto" : "contento", mira: 0.9, t, sudor: n, manoD: n ? [530, 1700 + h] : undefined }); gente(c, DANIEL, { x: 800, suelo: 2080, alto: 960, pose: "quieto", cara: u ? "susto" : "contento", mira: -0.9, habla: n && !u, t, sudor: n, manoI: n ? [545, 1700 + h] : undefined }); if (n) { etiqueta(c, 800, 1068, 0.44, "???", { k: entra(t, BUDDY - 0.35), ang: 0.1 * w, mida: 130 }); if (u) etiqueta(c, 270, 1068, 0.44, "???", { k: entra(t, TAMBE - 0.1), ang: -0.1 * w, mida: 130, col: "#4c8dff" }); } letrero(c, 540, 850, u ? "him TOO" : n ? "hey... buddy!" : "RELAX", u ? 130 : n ? 116 : 170, { fondo: u ? "#ffd23f" : n ? "#fff" : "#8fe05c", k: entra(t, u ? TAMBE - 0.05 : n ? BUDDY - 0.3 : CALMA - 0.1), ang: u ? 0.03 : -0.03 });
  });
}
