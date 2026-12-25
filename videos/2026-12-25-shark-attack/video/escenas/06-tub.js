// «Use anything you have. A board. A camera. Your brand new snorkel.» Iris le da con la tabla, con la cámara (que hace foto) y con el tubo, que se dobla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, estallido, gente, letrero, mar, mascara, ojos, tibu, tira } from "../comun.js";
const f = voz.frase(6);
export const empieza = "use@6", TABLA = f.en("board"), CAMARA = f.en("camera"), TUBO = f.en("snorkel");
export function pinta(c, t) {
  const i = t < TABLA - 0.3 ? -1 : t < CAMARA - 0.3 ? 0 : t < f.en("your") - 0.1 ? 1 : 2, T = [TABLA, CAMARA, TUBO][Math.max(0, i)], g = i >= 0 ? p.latido(t, T + 0.05, 0.16) : 0, d = i >= 0 && t > T + 0.03, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540 + 10 * g * Math.sin(t * 60), y: 1200, zoom: p.recorrido([[f.desde, 1.04], [TABLA, 1], [f.hasta + 0.4, 1.06]])(t) + 0.03 * g }, () => {
    mar(c, t); tibu(c, 210 - 60 * g, 1480 + 10 * w, 0.88, t, { cejas: d ? -0.8 : 0.9, abre: d ? 0.1 : 0.4 + 0.2 * w, cierra: g > 0.3 ? 1 : 0, ang: 0.08 * g }); const r = gente(c, IRIS, { x: 860, suelo: 1990 + 10 * Math.sin(t * 3), alto: 780, pose: "empuja", cara: i < 0 ? "susto" : "enfado", mira: -0.9, giro: -0.08 - 0.12 * g, t, ...(i >= 0 ? { manoI: [700 - 40 * g, 1610], manoD: [715 - 40 * g, 1650] } : {}) }); mascara(c, r); if (i >= 0) { const x = r.manoI[0], y = r.manoI[1]; if (i === 0) { e.objeto(c, (c) => { c.save(); c.translate(x - 30, y - 60); c.rotate(-0.3 - 0.4 * g); e.pieza(c, (h) => p.ovalo(h, 0, -60, 70, 290), "#ffd23f"); e.pieza(c, (h) => p.ovalo(h, 0, -60, 16, 270), "#ff5c8a"); c.restore(); }); } else if (i === 1) { e.objeto(c, (c) => { c.save(); c.translate(x - 40, y - 20); c.rotate(-0.1); e.caja(c, -110, -80, 220, 160, 26, "#2b2a45"); e.caja(c, -60, -112, 90, 44, 10, "#2b2a45"); e.bola(c, -20, 4, 60, "#8a94ab"); e.bola(c, -20, 4, 36, "#8fdcff"); c.restore(); }); if (g > 0.2) { c.fillStyle = `rgba(255,255,255,${0.7 * g})`; p.circulo(c, x - 90, y - 40, 330); c.fill(); } } else { tira(c, [x + 10, y + 40, x - 30, y - 150, x - 90 + 80 * g, y - 270], 34, "#ff7a3d"); tira(c, [x + 10, y + 40, x - 60, y + 70, x - 80, y + 10], 34, "#ff7a3d"); } } if (i >= 0) { estallido(c, 600, 1440, 300, p.rango(t, T + 0.02, T + 0.25), "#ffe04a"); letrero(c, 540, 870, ["board", "camera", "snorkel (new)"][i], 112, { fondo: ["#ffd23f", "#8fdcff", "#ff9a5c"][i], k: p.rebota(p.rango(t, T - 0.25, T - 0.05)), ang: [-0.03, 0.03, -0.03][i] }); } burbujas(c, r.cabeza[0] + 40, r.cabeza[1] - r.radio * 1.1, t, { alto: 260 });
  });
}
