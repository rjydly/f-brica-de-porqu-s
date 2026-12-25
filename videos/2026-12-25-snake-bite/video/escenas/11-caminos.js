// «So your odds are great. If you go to the hospital. Not to the internet.» Un cruce: a la izquierda, el hospital con alfombra roja; a la derecha, un portátil humeante lleno de consejos malos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, campo, flecha, gente, hospital, letrero, ojos, prohibido, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", BIEN = f.en("great"), HOSPI = f.en("hospital"), INTER = f.en("internet");
export function pinta(c, t) {
  const h = t > HOSPI - 0.4, i = t > INTER - 0.45, w = Math.sin(t * 6), k = p.rebota(p.rango(t, HOSPI - 0.4, HOSPI - 0.1)), q = p.rebota(p.rango(t, INTER - 0.45, INTER - 0.2));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [HOSPI, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    campo(c, t, { y: 1500 }); if (h) { e.objeto(c, (c) => e.pieza(c, (g) => p.poligono(g, [[215, 1500], [345, 1500], [600, 2100], [330, 2100]]), "#ff3b4e")); hospital(c, 280, 1510, 0.72 * k, t); } if (q > 0.02) { c.save(); c.translate(810, 1510); c.scale(q, q); e.objeto(c, (c) => { e.caja(c, -200, -330, 400, 280, 24, "#2b2a45"); c.fillStyle = "#8f7bff"; c.fillRect(-176, -306, 352, 232); e.caja(c, -240, -50, 480, 50, 18, "#c5cbdd"); ojos(c, 0, -200, 1.3, t, { boca: "risa", cejas: 0.9 }); }); c.font = e.letra("fuerte", 50); c.restore(); for (let j = 0; j < 4; j++) { const u = (t * 0.7 + j / 4) % 1; c.save(); c.globalAlpha = 0.6 * (1 - u); c.fillStyle = "#6f7690"; p.circulo(c, 740 + j * 46, 1160 - 220 * u, 26 + 40 * u); c.fill(); c.restore(); }  prohibido(c, 810, 1330, 210, t > INTER ? p.rebota(p.rango(t, INTER, INTER + 0.14)) : 0); } if (!h) letrero(c, 540, 860, "99.9%", 230, { fondo: "#3fbf7f", color: "#fff", k: p.rebota(p.rango(t, BIEN - 0.1, BIEN + 0.12)), ang: -0.04 + 0.01 * w }); sombra(c, 560, 2126, 170); gente(c, TEO, { x: 560, suelo: 2120, alto: h ? 720 : 1000, pose: h ? "senala" : "arriba", cara: "contento", mira: h ? -1 : 0, giro: 0.05 * w, t }); if (i) letrero(c, 810, 1640, "try garlic?", 66, { k: q, ang: 0.05 + 0.02 * w });
  });
}
