// «But a science writer looked at it, and said it doesn’t even work as math.» La calculadora lo intenta, saca humo y se desmaya; Nora, con bloc, niega.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, calculadora, fondo, gente, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(6);
export const empieza = "but@6", ESCRITOR = f.en("writer"), NO = f.en("doesn't"), MATES = f.en("math");
export function pinta(c, t) {
  const w = Math.sin(t * 6), g = t > NO - 0.15, d = t > MATES - 0.15 ? p.rebota(p.rango(t, MATES - 0.15, MATES + 0.35)) : 0, v = t > f.en("said") && t < MATES ? 5 * Math.sin(t * 50) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [ESCRITOR, 1], [NO, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#c6e6d8", "#b9ddcd", 1900, "#6aa890"); sombra(c, 290, 2004, 170); const r = gente(c, { ...NORA, ropa: "#5a628a", franja: "#fff" }, { x: 290, suelo: 2000, alto: 960, pose: "quieto", cara: g ? "enfado" : "duda", mira: 0.7, giro: g ? 0.06 * Math.sin(t * 10) : 0.02 * w, t, manoD: [470, 1600], manoI: [330, 1640] }); e.objeto(c, (c) => { c.save(); c.translate(r.manoD[0] - 60, r.manoD[1] + 10); c.rotate(-0.1); e.caja(c, -90, -110, 180, 220, 12, "#fff"); e.caja(c, -90, -120, 180, 34, 10, "#e8334f"); c.restore(); tira(c, [r.manoI[0], r.manoI[1], r.manoI[0] + 40, r.manoI[1] - 60], 14, "#ffb52e"); }); sombra(c, 780, 2004, 190); calculadora(c, 780 + v - 90 * d, 2000, 1.15, t, { ang: 0.3 * d, pantalla: d > 0 ? "ERROR" : g ? "???" : "1+1=2", boca: d > 0 ? "mal" : g ? "o" : "feliz", cejas: g ? -0.9 : 0, cierra: d > 0.5 ? 1 : 0, mira: -0.6, humo: t > f.en("said") }); letrero(c, 540, 870, t > MATES - 0.15 ? "not math" : g ? "nope" : "let me see...", t > MATES - 0.15 ? 140 : 116, { fondo: g ? "#ff5c5c" : "#fff", color: g ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, t > MATES - 0.15 ? MATES - 0.15 : g ? NO - 0.15 : ESCRITOR - 0.2, (t > MATES - 0.15 ? MATES - 0.15 : g ? NO - 0.15 : ESCRITOR - 0.2) + 0.2)), ang: -0.03 });
  });
}
