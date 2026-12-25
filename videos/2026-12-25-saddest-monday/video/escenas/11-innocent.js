// «So Monday is innocent. Well. Of this.» Al lunes le quitan las esposas y llora de alegría entre confeti; el despertador, con tres quejas en la mano, lo mira fatal.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { confeti, letrero, lunes, ojos, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", INOCENTE = f.en("innocent"), BUENO = f.en("well");
export function pinta(c, t) {
  const g = t > BUENO - 0.1, w = Math.sin(t * 7), k = p.rebota(p.rango(t, BUENO - 0.1, BUENO + 0.15)), h = t > INOCENTE - 0.1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [INOCENTE, 1], [BUENO, 1.04], [f.hasta + 0.5, 1.12]])(t) }, () => {
    rayos(c, t, "#ffe9a8", "#ffe08a", 1650); c.fillStyle = "#e0a858"; c.fillRect(-900, 1960, 2900, 900); const X = 540 - 170 * p.suaviza(p.rango(t, BUENO - 0.2, BUENO + 0.2)); sombra(c, X, 2004, 230); lunes(c, X, 2000 - (h && !g ? 40 * Math.abs(w) : 0), g ? 1.02 : 1.2, t, { boca: g ? "o" : h ? "risa" : "raya", cejas: g ? -0.9 : -0.3, mira: g ? 0.9 : 0, lagrimas: h && !g ? 1 : 0, brazos: h ? (g ? null : [[-270, -480], [270, -480]]) : [[-75, -62], [75, -62]] }); if (!h) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 30; for (const col of ["#1f1b3d", "#c9cfe0"]) { c.strokeStyle = col; c.lineWidth = col === "#1f1b3d" ? 34 : 18; for (const q of [-1, 1]) { p.circulo(c, X + q * 90, 1926, 46); c.stroke(); } c.beginPath(); c.moveTo(X - 44, 1926); c.lineTo(X + 44, 1926); c.stroke(); } } confeti(c, 540, 1300, t, INOCENTE - 0.05, { n: 50, fuerza: 900 }); if (k > 0) { const x = 830, y = 1720; sombra(c, x, 2004, 140); c.save(); c.translate(x, y + 260); c.scale(k, k); c.translate(0, -260); e.objeto(c, (c) => { for (const q of [-1, 1]) { tira(c, [q * 70, 140, q * 100, 270], 34, "#e8334f"); e.bola(c, q * 100, -150, 62, "#ffd23f"); } tira(c, [-140, 40, -210, 10, -220, -80 + 10 * w], 32, "#e8334f"); e.bola(c, 0, 0, 170, "#e8334f"); e.bola(c, 0, 0, 132, "#fff"); }); ojos(c, 0, -10, 1.15, t, { boca: "mal", cejas: 1, mira: -0.8 }); e.objeto(c, (c) => e.caja(c, -290, -250 + 10 * w, 140, 180, 10, "#fff")); texto(c, -220, -160 + 10 * w, "6", 70, { color: "#e8334f" }); texto(c, -220, -100 + 10 * w, "a.m.", 48, { color: "#1f1b3d" }); c.restore(); } letrero(c, 540, 915, g ? "...of this" : "INNOCENT!", 134, { fondo: g ? "#fff" : "#8fe05c", k: p.rebota(p.rango(t, g ? BUENO - 0.1 : INOCENTE - 0.1, (g ? BUENO - 0.1 : INOCENTE - 0.1) + 0.2)), ang: -0.03 });
  });
}
