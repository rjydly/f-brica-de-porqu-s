// «And if everybody laughs at yours, check. You may be the boss.» Todos se ríen de Teo; él se toca la cabeza, ¡clin!, y hay una corona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, KEVIN, NORA, TEO, estallido, gente, jajas, letrero, oficina, rie, corona } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", MIRA = f.en("check"), JEFE_ = f.en("boss");
export function pinta(c, t) {
  const n = t > MIRA - 0.1, k = p.rebota(p.rango(t, f.en("you") - 0.15, f.en("you") + 0.15)), w = Math.sin(t * 6), z = t > f.en("you") - 0.15;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [MIRA, 1.1], [JEFE_, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    oficina(c, t); e.objeto(c, (c) => e.caja(c, 290, 1660, 500, 260, 26, "#ff9a3d")); const r = gente(c, TEO, { x: 540, suelo: 1690, alto: 760, pose: n ? "cabeza" : "jarras", cara: z ? "susto" : n ? "duda" : "contento", mira: z ? 0 : 0.4 * w, miraY: z ? -0.8 : 0, giro: 0.03 * w, t }); if (z) corona(c, r, t, k); if (z) for (let i = 0; i < 4; i++) { const a = i * 1.57 + t * 1.5; c.fillStyle = "#fff"; p.estrella(c, r.cabeza[0] + Math.cos(a) * 250, r.cabeza[1] - 130 + Math.sin(a) * 110, 4, 30, 11, a); c.fill(); } jajas(c, 150, 1440, t, { n: 3, ancho: 260, alto: 340, tam: 90, seed: 3 }); jajas(c, 930, 1440, t, { n: 3, ancho: 260, alto: 340, tam: 90, seed: 8 }); [[NORA, 180], [KEVIN, 540], [IRIS, 900]].forEach(([Q, x], i) => rie(c, Q, x, 2070, 620, t, i)); estallido(c, 540, 1050, 420, p.rango(t, f.en("you") - 0.1, f.en("you") + 0.15), "#ffe04a"); if (t > JEFE_ - 0.15) letrero(c, 250, 905, "uh-oh", 92, { fondo: "#ffd23f", k: p.rebota(p.rango(t, JEFE_ - 0.15, JEFE_ + 0.05)), ang: -0.04 });
  });
}
