// «And he warns you first. Ears back. Hair up. Exactly like your mother.» Primer plano: orejas atrás, lomo erizado; al lado, la madre con el mismo pelo y la zapatilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, alce, flecha, gente, letrero, nevado, rayos, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", OREJAS = f.en("ears"), PELO = f.en("hair"), MADRE = f.en("mother");
export function pinta(c, t) {
  const n = t > f.en("exactly") - 0.2, a = p.suaviza(p.rango(t, OREJAS - 0.1, OREJAS + 0.2)), b = p.rebota(p.rango(t, PELO - 0.1, PELO + 0.2)), w = Math.sin(t * 6), z = p.suaviza(p.rango(t, OREJAS - 0.4, OREJAS));
  p.pantalla(c, { x: n ? 540 : p.mezcla(540, 560, z), y: n ? 1180 : p.mezcla(1180, 1240, z), zoom: n ? p.recorrido([[MADRE - 0.4, 1.06], [f.hasta + 0.4, 1]])(t) : p.recorrido([[f.desde, 1], [OREJAS, 1.12], [PELO, 1.08], [f.hasta, 1.1]])(t) }, () => {
    if (!n) { nevado(c, t); sombra(c, 380, 2106, 330); alce(c, 380, 2100, 1.0, t, { orejas: a, eriza: b, vapor: t > PELO }); if (t > OREJAS - 0.1 && t < PELO - 0.1) letrero(c, 540, 870, "1. ears back", 84, { k: p.rebota(p.rango(t, OREJAS - 0.1, OREJAS + 0.1)), ang: -0.03 }); if (t > PELO - 0.1) letrero(c, 540, 870, "2. hair up", 84, { fondo: "#ffe04a", k: p.rebota(p.rango(t, PELO - 0.1, PELO + 0.1)), ang: 0.03 }); return; }
    rayos(c, t, "#ff5c6c", "#ff6f7d", 1300); alce(c, 150, 2060, 0.72, t, { orejas: 1, eriza: 1, vapor: 1 }); sombra(c, 780, 2066, 170); const r = gente(c, { ...NORA, pelo: "punta", ropa: "#8d74cf", franja: "#d3bcff" }, { x: 780, suelo: 2060, alto: 900, pose: "jarras", cara: "enfado", mira: -0.6, giro: 0.02 * Math.sin(t * 30), t, manoD: [940, 1500 + 24 * w] }), [x, y] = r.manoD; e.objeto(c, (c) => { c.save(); c.translate(x, y - 70); c.rotate(0.3 + 0.12 * w); e.pieza(c, (g) => { g.beginPath(); g.ellipse(0, -40, 52, 116, 0, 0, Math.PI * 2); }, "#ff8fc0"); e.pieza(c, (g) => p.ovalo(g, 0, -80, 60, 46), "#ffd8e6"); c.restore(); }); if (t > MADRE - 0.15) letrero(c, 540, 850, "same energy", 124, { k: p.rebota(p.rango(t, MADRE - 0.15, MADRE + 0.05)), ang: -0.03 });
  });
}
