// «Scientists tested this. They put students in a really embarrassing T-shirt.» La científica le encaja a Teo la camiseta con la cara gigante cantando; él se muere de vergüenza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, carota, confeti, estallido, fondo, gente, rayos, sombra, ojos } from "../comun.js";
const f = voz.frase(4);
export const empieza = "scientists@4", PONEN = f.en("put"), ROPA = f.en("embarrassing");
export const CIENCIA = { ...NORA, ropa: "#f4f6ff", franja: "#cfd6ee", gafas: true };
export function pinta(c, t) {
  const k = p.rango(t, PONEN, ROPA), w = Math.sin(t * 7), ya = k >= 1;
  p.pantalla(c, { x: p.mezcla(480, 620, p.suaviza(p.rango(t, PONEN - 0.2, ROPA))), y: 1130, zoom: p.recorrido([[f.desde, 1.14], [PONEN, 1], [ROPA, 1.04], [f.hasta + 0.4, 1.22]])(t) }, () => {
    rayos(c, t, "#58b7d9", "#67c1e1"); c.fillStyle = "#3d8fb0"; c.fillRect(-900, 1850, 2900, 1300); sombra(c, 250, 1936, 160); gente(c, CIENCIA, { x: 250, suelo: 1930, alto: 900, pose: "quieto", cara: ya ? "contento" : "listo", mira: 1, giro: 0.05 * w, t, manoD: ya ? [420, 1330 + 20 * w] : [430, p.mezcla(1290, 1440, k)] }); sombra(c, 750, 1936, 190); const r = gente(c, { ...TEO, ...(ya ? { ropa: "#ffffff", franja: "#ffffff" } : {}) }, { x: 750, suelo: 1930, alto: 1000, pose: ya ? "tiembla" : "quieto", cara: ya ? "ahogo" : "duda", mira: ya ? 0 : -1, giro: 0.03 * w, t, ...(ya ? { manoI: [560, 1700], manoD: [940, 1700] } : {}) }); if (ya) carota(c, r.pecho[0], r.pecho[1] + 40, 0.9, t, { boca: Math.sin(t * 9) > 0 ? "risa" : "o", mira: 0.8 * w }); else { const y = p.mezcla(900, 1420, k * k); e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(560, 750, p.suaviza(k)), y); c.rotate(0.06 * w); e.pieza(c, (g) => p.poligonoRedondo(g, [[-130, -170], [130, -170], [270, -60], [200, 30], [150, -20], [150, 200], [-150, 200], [-150, -20], [-200, 30], [-270, -60]], 20), "#fff"); c.restore(); }); carota(c, p.mezcla(560, 750, p.suaviza(k)), y + 20, 0.9, t, { boca: "risa" }); } estallido(c, 750, 1480, 560, p.rango(t, ROPA, ROPA + 0.2), "#ffe27a");
  });
}
