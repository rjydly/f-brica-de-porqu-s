// «So you go back. Thirty-eight minutes. Your mom is there. She has a sandwich. You wave again.» El jardín otra vez: la madre con un bocadillo; Bruno asoma, saluda y cae.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, MARE, bru, jardi, forat, espai, tall, minut, sombra, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", MINUT = f.en("Thirty-eight"), MARE2 = f.en("mom"), ENTREPA = f.en("sandwich"), SALUDA = f.en("wave");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ENTREPA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < MARE2 - 0.5) { espai(c, t); const u = p.suaviza(p.rango(t, f.desde, MARE2 - 0.5)); tall(c, 540, 1560, 450, t, p.mezcla(1, -1, u), { cua: u > 0 && u < 1 ? -34 : 0 }); minut(c, 205, 1190, 38 * u, t, 1); letrero(c, 540, 850, "38 more minutes", 108, { fondo: "#ffd23f", k: entra(t, MINUT - 0.1), ang: 0.03 }); return; } jardi(c, t); forat(c, 740, 2000, 270); const cau = p.rango(t, SALUDA + 0.35, FIN + 0.15), s = t > SALUDA - 0.3; c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2920); c.clip(); bru(c, { x: 740, suelo: p.mezcla(3000, 2150, p.llega(p.rango(t, MARE2 - 0.5, MARE2))) + 1300 * cau * cau, alto: 800, pose: s ? "saluda" : "arriba", cara: cau > 0 ? "susto" : "contento", mira: -0.8, t }); c.restore(); sombra(c, 270, 2050, 170); gente(c, MARE, { x: 270, suelo: 2044, alto: 900, pose: "quieto", cara: cau > 0 ? "duda" : "contento", mira: 0.8, t, manoD: [470, 1690 + 6 * w] }); c.save(); c.translate(500, 1650 + 6 * w); c.rotate(-0.1); e.objeto(c, (c) => { e.caja(c, -80, 6, 160, 40, 16, "#e0a052"); e.caja(c, -88, -14, 176, 26, 10, "#8fe05c"); e.caja(c, -80, -56, 160, 48, 22, "#e0a052"); }); c.restore(); const i = s ? 2 : t > ENTREPA - 0.2 ? 1 : 0; letrero(c, 540, 850, ["hi MOM", "a SANDWICH!", "waved. AGAIN."][i], [160, 132, 116][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [MARE2 - 0.2, ENTREPA - 0.1, SALUDA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
