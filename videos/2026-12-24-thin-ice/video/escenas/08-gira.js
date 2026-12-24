// «So turn around. Back to where you came from.» Teo gira en el agua hasta mirar atrás; una flecha en curva da la vuelta por encima y las huellas le esperan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, corte, enAgua, huellas, nieve, salpica } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", GIRA = f.en("turn"), VUELVE = f.en("back");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, GIRA, GIRA + 0.5)), a = p.rango(t, GIRA - 0.1, GIRA + 0.5), v = p.suaviza(p.rango(t, VUELVE - 0.15, VUELVE + 0.4));
  p.pantalla(c, { x: p.mezcla(560, 330, v), y: 970, zoom: p.recorrido([[f.desde, 1.2], [GIRA + 0.3, 1.06], [f.hasta + 0.3, 1.18]])(t) }, () => {
    corte(c, t, { dentro: (c) => { c.save(); c.translate(540, 0); c.scale(1 - 0.35 * Math.sin(Math.PI * u), 1); c.translate(-540, 0); enAgua(c, t, { cara: u < 0.5 ? "duda" : "listo", mira: p.mezcla(1, -1, u), giro: -0.1 * v, manoI: v > 0.3 ? [330 - 10 * Math.sin(t * 9), 1010] : undefined, manoD: v > 0.3 ? [430, 1000 + 10 * Math.sin(t * 9)] : undefined }); c.restore(); } });
    huellas(c, 300, HIELO + 18, 9, 3 + (((t - f.desde) * 5) % 7)); salpica(c, 540, HIELO + 20, t, GIRA + 0.1, { n: 12, f: 0.6 });
    if (a > 0) { const A0 = -0.35, A1 = A0 - 2.5 * p.llega(a), R = 350, X = 540, Y = 890; for (const [col, g] of [["#1f1b3d", 74], ["#21c063", 50]]) { c.strokeStyle = col; c.lineWidth = g; c.lineCap = "round"; c.beginPath(); c.arc(X, Y, R, A0, A1, true); c.stroke(); } const px = X + Math.cos(A1) * R, py = Y + Math.sin(A1) * R; c.save(); c.translate(px, py); c.rotate(A1 - Math.PI / 2); e.pieza(c, (g) => p.poligonoRedondo(g, [[-10, -80], [100, 0], [-10, 80]], 12), "#21c063"); c.restore(); }
  });
  nieve(c, t);
}
