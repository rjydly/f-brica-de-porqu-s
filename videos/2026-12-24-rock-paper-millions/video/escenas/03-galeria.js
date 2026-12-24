// «2005. A boss in Japan wants to sell his paintings. Van Gogh. Picasso.» El jefe pasea por su galería; los cuadros lo saludan; en cada nombre, el cuadro da un paso al frente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { JEFE, cuadro, estallido, galeria, letrero, sombra, texto, traje } from "../comun.js";
const f = voz.frase(3);
export const empieza = "2005@3", JAPON = f.en("japan"), VENDE = f.en("sell"), GOGH = f.en("van"), PICASSO = f.en("picasso");
export function pinta(c, t) {
  const cam = p.recorrido([[f.desde, 300], [JAPON, 540], [VENDE + 0.4, 820], [GOGH - 0.15, 900], [GOGH + 0.1, 900], [PICASSO - 0.2, 940], [PICASSO + 0.1, 1300], [f.hasta + 0.5, 1310]])(t), x = p.recorrido([[f.desde, 200], [VENDE + 0.4, 620], [GOGH, 640], [f.hasta + 0.4, 700]])(t), and = t < VENDE + 0.4, w = Math.sin(t * 9), a = p.rebota(p.rango(t, GOGH - 0.06, GOGH + 0.2)), b = p.rebota(p.rango(t, PICASSO - 0.06, PICASSO + 0.2));
  p.pantalla(c, { x: cam, y: 1050, zoom: p.recorrido([[f.desde, 1.1], [VENDE, 1], [GOGH, 1.1], [f.hasta + 0.5, 1.18]])(t) }, () => {
    galeria(c, t); [[-60, 2], [330, 1], [1700, 0]].forEach(([X, k], i) => cuadro(c, X, 850 + 8 * Math.sin(t * 4 + i), 0.86, t, k, { ang: 0.05 * Math.sin(t * 6 + i), mira: X < x ? 1 : -1, boca: "risa" })); for (const X of [0, 520, 1040, 1560]) { e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, X + q * 90 - 14, 1500, 28, 170, 10, "#ffc93c"); }); c.strokeStyle = "#e0442f"; c.lineWidth = 20; c.beginPath(); c.moveTo(X - 90, 1520); c.quadraticCurveTo(X, 1600 + 10 * w, X + 90, 1520); c.stroke(); }
    sombra(c, x, 1846, 170); traje(c, JEFE, { x, suelo: 1840, alto: 860, pose: and ? "camina" : "saluda", ritmo: 0.8, cara: "contento", mira: 1, t }); cuadro(c, 960, 980 + 60 * a, 0.9 + 0.5 * a, t, 0, { ang: 0.08 * w * a, boca: a > 0.5 ? "risa" : "feliz" }); cuadro(c, 1390, 980 + 60 * b, 0.9 + 0.5 * b, t, 2, { ang: 0.08 * Math.cos(t * 9) * b }); estallido(c, 960, 1040, 460, p.rango(t, GOGH - 0.06, GOGH + 0.14), "#ffffff"); estallido(c, 1390, 1040, 460, p.rango(t, PICASSO - 0.06, PICASSO + 0.14), "#ffffff");
    if (t < JAPON) texto(c, 560, 1730, "2005", 210, { color: "#ffd23c", contorno: "#1f1b3d", k: p.rebota(p.rango(t, f.desde, f.desde + 0.2)) * (1 - p.rango(t, JAPON - 0.15, JAPON)), ang: -0.06 });
  });
}
