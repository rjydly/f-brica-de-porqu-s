// «So why write all this? Practice.» Tres oficiales jovencísimos, con el lápiz en la oreja, mueven fichitas de zombi por un mapa enorme; el general asiente detrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { OFICIALES, general, sala, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", TODO = f.en("all"), PRACTICA = f.en("practice");
export const fichita = (c, x, y, s, t) => { e.pieza(c, (g) => p.ovalo(g, x, y + 44 * s, 56 * s, 20 * s), "#1f1b3d"); e.caja(c, x - 26 * s, y - 20 * s, 52 * s, 66 * s, 16 * s, "#8b6fb5", { grosor: 6 }); e.bola(c, x, y - 52 * s, 40 * s, "#9fd67a", { grosor: 6 }); c.fillStyle = "#1f1b3d"; for (const q of [-1, 1]) { p.circulo(c, x + q * 15 * s, y - 54 * s, 6 * s); c.fill(); } };
export function pinta(c, t) {
  const w = Math.sin(t * 9), k = p.rebota(p.rango(t, PRACTICA - 0.05, PRACTICA + 0.15)), m = (i) => Math.sin(t * 3.4 + i * 1.9);
  p.pantalla(c, { x: 540, y: 1100, zoom: p.recorrido([[f.desde, 1.14], [TODO, 1.04], [PRACTICA, 1.06], [f.hasta + 0.5, 1.18]])(t) }, () => {
    sala(c, t, { sirena: 0 }); general(c, { x: 540, suelo: 1690, alto: 900, pose: "jarras", cara: k > 0 ? "contento" : "duda", t, giro: 0.05 * Math.sin(t * 7) }); [[170, 0], [910, 1]].forEach(([x, i]) => e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1870, alto: 800, quien: OFICIALES[i], pose: "quieto", cara: "listo", mira: i ? -1 : 1, miraY: 0.7, giro: 0.05 * m(i), t: t + i, [i ? "manoI" : "manoD"]: [540 + (i ? 190 : -190) + 90 * m(i), 1580 + 20 * w] }), [X, Y] = r.cabeza, R = r.radio; c.save(); c.translate(X + (i ? 1 : -1) * R * 0.95, Y - R * 0.2); c.rotate(i ? -0.5 : 0.5); e.caja(c, -10, -70, 20, 130, 6, "#ffd23c", { grosor: 5 }); c.restore(); }));
    e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-60, 1560], [1140, 1560], [1300, 2000], [-220, 2000]], 24), "#5fb8d9"); for (const [x, y, a, b, q] of [[200, 1700, 170, 62, "#8fd36b"], [560, 1790, 220, 74, "#ffd98a"], [880, 1680, 180, 58, "#ff9d9d"]]) e.pieza(c, (g) => p.ovalo(g, x, y, a, b), q, { grosor: 7 }); for (let i = 0; i < 5; i++) fichita(c, 210 + i * 165 + 60 * m(i), 1680 + (i % 2) * 110 - 40 * Math.abs(m(i + 1)), 1, t); }); texto(c, 540, 700, "PRACTICE", 170, { color: "#7dffb0", contorno: "#1f1b3d", k, ang: -0.03 + 0.02 * w });
  });
}
