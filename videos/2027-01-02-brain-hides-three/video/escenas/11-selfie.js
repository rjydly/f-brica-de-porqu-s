// «Now try it with your selfie camera. There they are.» El móvil enorme con la cara de Lola: ahí los ojos sí saltan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, ullsM, mobil, salt, sombra, rot, LOLA } from "../comun.js";
const f = voz.frase(11);
export const empieza = "now@11", SELFIE = f.en("selfie"), AQUI = f.en("There");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AQUI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#7a5cff", "#8a6eff", 1550); const n = t > AQUI - 0.05, m = n ? salt(t, 0.55) : 0, u = p.rebota(p.rango(t, SELFIE - 0.5, SELFIE - 0.1)); if (t < SELFIE - 0.5) { sombra(c, 540, 2100, 170); } const X = p.mezcla(540, 272, u); sombra(c, X, 2126, 170); gente(c, LOLA, { x: X, suelo: 2120, alto: 900, pose: "quieto", cara: n ? "susto" : "listo", mira: 0.9 * u, t, manoD: [X + 90 + 130 * u, 1740 - 20 * u] });
    if (u > 0) { c.save(); mobil(c, p.mezcla(1400, 745, u), 1600, 1.16, t, (c) => { c.fillStyle = "#8fdcff"; c.fillRect(-204, -402, 408, 804); const h = gente(c, LOLA, { x: 0, suelo: 780, alto: 1000, pose: "quieto", cara: n ? "normal" : "listo", mira: 0, t }); if (n) ullsM(c, h, m); }, { ang: 0.04 }); c.restore(); }
    rot(c, t, [[SELFIE - 0.3, "SELFIE camera", "#ff9ec2"], [AQUI - 0.05, "THERE they are!", "#8fe05c"]]);
  });
}
