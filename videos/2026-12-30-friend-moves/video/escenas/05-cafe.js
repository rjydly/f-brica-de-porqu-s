// «Step three. If they catch you, arrive late. With coffee for everybody. Nobody yells at coffee.» Samir llega tardísimo con una bandeja de cafés; las caras de enfado se derriten.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, camio, caixa, cafe, sombra, corazones, letrero, TEO, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(5);
export const empieza = "step@5", AGAFEN = f.en("catch"), TARD = f.en("late"), CAFE = f.en("coffee"), CRIDA = f.en("yells");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); const u = p.llega(p.rango(t, TARD - 0.5, CAFE)), ok = t > CAFE + 0.1; camio(c, 860, 2010, 0.62, (c) => { caixa(c, 0, -140, 1.2, {}); }); for (const [Q, x, H] of [[IRIS, 860, 820], [TEO, 640, 860]]) { sombra(c, x, 2106, 140); gente(c, Q, { x, suelo: 2100 - (ok ? 10 * Math.abs(Math.sin(t * 6 + x)) : 0), alto: H, pose: ok ? "quieto" : "jarras", cara: ok ? "contento" : "enfado", mira: -0.8, t }); } if (t > TARD - 0.5) { const X = p.mezcla(-200, 250, u), b = u < 1 ? 10 * Math.abs(Math.sin(t * 9)) : 0; sombra(c, X, 2126, 150); gente(c, SAMIR, { x: X, suelo: 2120 - b, alto: 940, pose: u < 1 ? "camina" : "quieto", cara: "contento", mira: 0.8, t, manoD: [X + 170, 1760 - b], manoI: [X + 80, 1790 - b] }); e.objeto(c, (c) => e.caja(c, X + 20, 1770 - b, 260, 24, 8, "#c98a5a")); for (let i = 0; i < 3; i++) cafe(c, X + 60 + i * 88, 1705 - b, 0.85, t + i); } if (t > CRIDA) corazones(c, 760, 1380, t); const i = t > CRIDA - 0.4 ? 2 : t > CAFE - 0.2 ? 1 : 0; if (t < AGAFEN - 0.1) letrero(c, 540, 850, "STEP 3", 170, { fondo: "#ffd23f", k: entra(t, f.desde + 0.05), ang: 0.03 }); if (t > AGAFEN - 0.1 || i) letrero(c, 540, 850, [t > TARD - 0.2 ? "arrive LATE" : "CAUGHT?", "with COFFEE", "nobody YELLS"][i], [t > TARD - 0.2 ? 140 : 156, 136, 128][i], { fondo: ["#fff", "#ffd23f", "#8fe05c"][i], k: entra(t, [t > TARD - 0.2 ? TARD - 0.15 : AGAFEN, CAFE - 0.15, CRIDA - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
