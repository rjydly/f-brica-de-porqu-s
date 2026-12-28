// «Step five. Run into them by accident. It's the fourth accident this week.» Lola sale de detrás de una planta; el ex, con su café, ya la ha visto cuatro veces.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, EX, sombra, letrero, LOLA } from "../comun.js";
const f = voz.frase(7);
export const empieza = "step@7", TOPA = f.en("run"), ACC = f.en("accident"), QUART = f.en("fourth");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TOPA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffdca8", "#ffd49a", 1880, "#c98a4c"); const u = p.llega(p.rango(t, TOPA - 0.3, TOPA + 0.2)), x = p.mezcla(170, 340, u), h = 6 * Math.sin(t * 20) * (1 - u); sombra(c, x, 2036, 180); gente(c, LOLA, { x, suelo: 2030, alto: 900, pose: u > 0.1 ? "saluda" : "quieto", cara: u > 0.1 ? "contento" : "listo", mira: 0.9, giro: 0.03 * w, t }); c.save(); c.translate(150 + h, 0); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-130, 1840], [130, 1840], [100, 2070], [-100, 2070]], 20), "#d9694a"); }); e.objeto(c, (c) => { for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.33 + 0.03 * w, L = 330 + (i % 3) * 60; e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 1850); g.quadraticCurveTo(L * 0.6 * Math.cos(a - 0.22), 1850 + L * 0.7 * Math.sin(a - 0.22), L * Math.cos(a), 1850 + L * Math.sin(a)); g.quadraticCurveTo(L * 0.6 * Math.cos(a + 0.22), 1850 + L * 0.7 * Math.sin(a + 0.22), 0, 1850); g.closePath(); }, i % 2 ? "#4fae5a" : "#6fc040"); } }); c.restore(); sombra(c, 850, 2036, 170); gente(c, EX, { x: 850, suelo: 2030, alto: 900, pose: "quieto", cara: t > QUART - 0.1 ? "duda" : u > 0.5 ? "susto" : "normal", mira: -0.9, t, manoI: [735, 1690] }); e.objeto(c, (c) => { e.caja(c, 690, 1580, 80, 120, 14, "#fff"); e.caja(c, 683, 1560, 94, 34, 10, "#8a5a34"); }); letrero(c, 540, 850, t > QUART - 0.3 ? "accident no. 4" : t > ACC - 0.2 ? "by ACCIDENT" : "oh, HI!", t > ACC - 0.2 ? 122 : 150, { fondo: t > QUART - 0.3 ? "#ff5c8a" : "#fff", color: t > QUART - 0.3 ? "#fff" : undefined, k: entra(t, t > QUART - 0.3 ? QUART - 0.1 : t > ACC - 0.2 ? ACC - 0.1 : TOPA - 0.1), ang: 0.03 });
  });
}
