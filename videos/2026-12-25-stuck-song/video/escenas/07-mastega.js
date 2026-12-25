// «So give them another job. Chew.» El chicle cae sobre el escenario; los músicos se quedan pegados; Teo masca, encantado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, banda, chicle, estallido, foco, fondo, gente, letrero, rayos, sombra, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", TRABAJO = f.en("job"), MASCA = f.en("chew");
export function pinta(c, t) {
  const T = TRABAJO, u = p.rango(t, T - 0.4, T), g = t > T ? p.rebota(p.rango(t, T, T + 0.25)) : 0, [dx, dy] = tiembla(t, T, 0.4, 30), n = t > MASCA - 0.1, w = Math.sin(t * 5), m = Math.sin(t * 11);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.03], [T, 1], [MASCA - 0.1, 1.05], [MASCA + 0.1, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (n) { fondo(c, "#ffc0dc", "#ffb4d4", 2100, "#e08ab4"); sombra(c, 540, 2090, 240); const r = gente(c, TEO, { x: 540, suelo: 2240 + 8 * m, alto: 1240, pose: "jarras", cara: "contento", giro: 0.03 * m, t }); c.fillStyle = "#ff9ac6"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 10; const R = 46 + 40 * p.suaviza(p.rango(t, MASCA + 0.1, f.hasta + 0.4)) + 8 * m; p.circulo(c, r.boca[0], r.boca[1] + 6, R); c.fill(); c.stroke(); c.fillStyle = "rgba(255,255,255,0.7)"; p.ovalo(c, r.boca[0] - R * 0.35, r.boca[1] - R * 0.35, R * 0.22, R * 0.14, -0.6); c.fill(); letrero(c, 540, 860, "CHEW", 160, { fondo: "#ff4f9a", color: "#fff", k: p.rebota(p.rango(t, MASCA - 0.1, MASCA + 0.1)) * (1 + 0.04 * m), ang: -0.04 }); return; } rayos(c, t * 2, "#2f2268", "#38297a", 1500); foco(c, 540 + 30 * w, 560, 1840, 330); e.objeto(c, (c) => e.caja(c, -100, 1820, 1300, 300, 10, "#a8703c")); banda(c, 1830, t, { toca: t < T ? 1 : 0, pegados: g, mira: 0.7 * w }); if (u > 0 && u < 1) chicle(c, 540, p.mezcla(720, 1560, u * u), 0.9, t, { capa: 1, boca: "risa", cejas: 0.8, ang: 0.3 * (1 - u) }); estallido(c, 540, 1660, 520, p.rango(t, T - 0.03, T + 0.22), "#ff9ac6"); if (t > T) letrero(c, 540, 870, "splat", 130, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, T, T + 0.15)), ang: 0.04 });
  });
}
