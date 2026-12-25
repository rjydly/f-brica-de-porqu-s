// «Then you get a girlfriend. And suddenly you’re a concert ticket.» Teo y Nora; foco de escenario, una multitud con los brazos en alto y Teo con una entrada en la frente: SOLD OUT.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, IRIS, LOLA, NORA, TEO, corazones, gente, letrero, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(3);
export const empieza = "then@3", NOVIA = f.en("girlfriend"), DE_GOLPE = f.en("suddenly"), ENTRADA = f.en("ticket");
export function pinta(c, t) {
  const n = t > DE_GOLPE - 0.1, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [NOVIA, 1.04], [DE_GOLPE, 1.1], [f.hasta + 0.4, 1]])(t) }, () => {
    if (!n) { rayos(c, t, "#ff9dc0", "#ffaccb"); for (const [q, x, m] of [[TEO, 360, 0.8], [NORA, 720, -0.8]]) { sombra(c, x, 1986, 170); gente(c, q, { x, suelo: 1980, alto: 960, pose: "quieto", cara: m > 0 ? "contento" : "feliz", mira: m, giro: 0.05 * w * m, t, ...(m > 0 ? { manoD: [540, 1690] } : { manoI: [540, 1690] }) }); } corazones(c, 540, 1350, t, { n: 9, ancho: 700, alto: 600, tam: 40 }); return; }
    c.fillStyle = "#2a1f5c"; c.fillRect(-900, -900, 2900, 3700); for (const [x, a] of [[60, -0.3], [1020, 0.3]]) { c.save(); c.translate(x, 560); c.rotate(a + 0.12 * Math.sin(t * 3 + x)); c.fillStyle = "rgba(255,227,120,0.3)"; p.poligono(c, [[-30, 0], [30, 0], [260, 1300], [-260, 1300]]); c.fill(); c.restore(); } e.objeto(c, (c) => e.caja(c, 130, 1580, 820, 500, 14, "#7a4bd8")); const r = gente(c, TEO, { x: 540, suelo: 1600, alto: 760, pose: "jarras", cara: "listo", mira: 0, giro: 0.05 * w, t }), [x, y] = r.cabeza, R = r.radio, k = p.rebota(p.rango(t, ENTRADA - 0.25, ENTRADA - 0.02)); if (t > ENTRADA - 0.25) letrero(c, x, y - R * 0.72, "ADMIT ONE", 52, { fondo: "#ffe04a", k, ang: -0.04 }); [[LOLA, 120, 0], [ABUELO, 400, 1], [IRIS, 680, 2], [{ ...NORA, pelo: "corto", ropa: "#17b3a3" }, 960, 3]].forEach(([q, X, i]) => gente(c, q, { x: X, suelo: 2300 - 50 * Math.abs(Math.sin(t * 7 + i)), alto: 720, pose: "arriba", cara: "grito", mira: i < 2 ? 0.5 : -0.5, t: t + i })); if (t > ENTRADA - 0.05) letrero(c, 540, 735, "SOLD OUT", 115, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, ENTRADA - 0.05, ENTRADA + 0.15)), ang: 0.04 });
  });
}
