// «How to wake someone up nicely. Open the curtain a little. Say their name. Softly.» Iris abre un poco la cortina; el rayo cae en la nariz de Bruno, que sonríe dormido; ella le susurra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, PIJAMA, bocadillo, cama, cuarto, gente, ronca, sombra, texto } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CORTINA = f.en("curtain"), NOMBRE = f.en("name"), BAJITO = f.en("softly");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, f.en("open") - 0.1, CORTINA + 0.25)), w = Math.sin(t * 3), W = 240 - 110 * a;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.1], [CORTINA, 1], [NOMBRE, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    cuarto(c, t); e.objeto(c, (c) => { e.caja(c, 580, 780, 460, 620, 20, "#fff"); e.caja(c, 606, 806, 408, 568, 10, "#ffe89a"); }); if (a > 0) { c.fillStyle = `rgba(255,236,150,${0.5 * a})`; p.poligono(c, [[610, 830], [610 + 130 * a, 830], [400, 1640], [170, 1640]]); c.fill(); } e.objeto(c, (c) => { for (const q of [0, 1]) e.pieza(c, (g) => { const x0 = q ? 1040 : 580 + 130 * a * 0.9, x1 = q ? 810 : x0 + W; g.beginPath(); g.moveTo(x0, 770); g.lineTo(x1, 770); for (let i = 0; i <= 6; i++) g.lineTo(x1 + 12 * Math.sin(i + t * 3), 770 + i * 115); g.lineTo(x0, 1460); g.closePath(); }, q ? "#e0607a" : "#ff7a94"); e.caja(c, 540, 740, 540, 40, 18, "#a8703c"); }); const r = cama(c, PIJAMA, t, { x: 300, s: 0.92, cara: a > 0.7 ? "contento" : "dormido", giro: 0.015 * w }); if (a < 0.7) ronca(c, r.cabeza[0] + 60, r.cabeza[1] - 160, t, texto); sombra(c, 830, 2010, 170); gente(c, IRIS, { x: 840, suelo: 2005, alto: 880, pose: "senala", cara: "feliz", mira: -0.8, giro: t > NOMBRE ? -0.07 : 0.02 * w, t, manoI: t > NOMBRE - 0.2 ? [700, 1560] : [p.mezcla(640, 720, a), 1420] }); if (t > NOMBRE - 0.2) bocadillo(c, 620, 860, "bruno...", t > BAJITO - 0.1 ? 78 : 104, p.rebota(p.rango(t, NOMBRE - 0.2, NOMBRE)), { ang: -0.02, lado: 1 });
  });
}
