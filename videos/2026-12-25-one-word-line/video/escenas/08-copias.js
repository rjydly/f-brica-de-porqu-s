// «Can I go first, because I have to make copies?» Teo, muy serio, con la frase en un cartel; todos se quedan mirando, pasa una bola del desierto y un grillo canta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, TEO70, bocadillo, gente, letrero, setenta, sombra, texto, copiadora } from "../comun.js";
const f = voz.frase(8);
export const empieza = "can@8", PORQUE = f.en("because"), COPIAS = f.en("copies");
export function pinta(c, t) {
  const w = Math.sin(t * 5), k = p.rebota(p.rango(t, PORQUE - 0.1, PORQUE + 0.1)), z = p.rango(t, COPIAS + 0.1, f.hasta + 0.5), r = p.rango(t, PORQUE + 0.2, f.hasta + 0.5), bx = p.mezcla(1250, -200, r);
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1], [PORQUE, 1.04], [f.hasta + 0.5, 1.07]])(t) }, () => {
    setenta(c, t); [[790, COLA[0]], [960, COLA[5]], [640, COLA[3]]].forEach(([x, q], i) => { sombra(c, x, 1796 + i * 20, 130); gente(c, q, { x, suelo: 1790 + i * 20, alto: 780, pose: "quieto", cara: t > COPIAS - 0.2 ? "duda" : "normal", mira: -1, giro: 0.04 * Math.sin(t * 3 + i), t: t + i }); }); sombra(c, 290, 1976, 190); gente(c, TEO70, { x: 290, suelo: 1970, alto: 1020, pose: "quieto", cara: "listo", mira: 1, giro: 0.03 * w, t, manoD: [470, 1500 + 10 * w] }); bocadillo(c, 520, 745, "Can I go first...", 88, p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.15))); if (t > PORQUE - 0.1) letrero(c, 540, 905, "BECAUSE I HAVE TO MAKE COPIES", 50, { fondo: "#ff5c6c", color: "#ffffff", k, ang: -0.03 + 0.01 * w }); if (r > 0) { sombra(c, bx, 2040, 90); c.save(); c.translate(bx, 1960 - 60 * Math.abs(Math.sin(r * 16))); c.rotate(-r * 22); c.strokeStyle = "#1f1b3d"; c.lineWidth = 17; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(0, 0, 78, 30 + i * 9, i * 0.63, 0, 7); c.stroke(); } c.strokeStyle = "#c98a3c"; c.lineWidth = 9; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(0, 0, 78, 30 + i * 9, i * 0.63, 0, 7); c.stroke(); } c.restore(); }
  });
}
