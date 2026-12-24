// «If it follows you, stop. And stand still.» El oso da un paso... y otro; en «stop» se vuelven estatuas de piedra con una paloma en la cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, estallido, mochila, osoPie, sombra, tiembla } from "../comun.js";
const f = voz.frase(10);
export const empieza = "if@10", SIGUE = f.en("follows"), PARA = f.en("stop"), QUIETO = f.en("still");
export function pinta(c, t) {
  const st = t > PARA, w = Math.sin(t * 9), ox = p.recorrido([[f.desde, 1020], [PARA, 850], [f.hasta + 0.6, 800]])(t), gris = { ...NORA, piel: "#b9bfd0", colorPelo: "#8f97b0", ropa: "#a9b0c6", franja: "#c3cbdc", pantalon: "#9aa1b8", zapatos: "#8f97b0" }, x = p.recorrido([[f.desde, 420], [PARA, 300]])(t), al = 860, [a, b] = tiembla(t, PARA, 0.25, 20), pal = p.rango(t, QUIETO - 0.35, QUIETO);
  p.pantalla(c, { x: p.recorrido([[f.desde, 560], [PARA, 540], [f.hasta + 0.6, 500]])(t) + a, y: 1050 + b, zoom: p.recorrido([[f.desde, 1.02], [PARA, 1.08], [PARA + 0.15, 1.02], [f.hasta + 0.6, 1.16]])(t) }, () => {
    bosque(c, t); sombra(c, ox, 1700, 260); osoPie(c, ox, 1690, 0.9, t, { anda: st ? 0 : 1, boca: st ? "o" : "feliz", mira: -1, miraY: 0.4, ladea: st ? 0.24 * Math.sin(t * 3) : 0.05 * w, manoI: st && t > QUIETO ? [-330, -440 + 24 * w] : undefined }); sombra(c, x, 1846, 180); if (!st) mochila(c, x - 40, 1840, al); else e.objeto(c, (c) => e.caja(c, x - 190, 1800, 380, 100, 12, "#8b95b5"));
    const r = {}, S = st ? 1806 : 1840; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x, suelo: S, alto: al, quien: st ? gris : NORA, pose: st ? "quieto" : "camina", cara: st ? "susto" : "preocupado", mira: st ? Math.sin(t * 4) : 1, t: st ? PARA : t, ...(st ? { manoI: [x - 150, S - 330], manoD: [x + 150, S - 560] } : {}) }))); estallido(c, x, 1420, 420, p.rango(t, PARA, PARA + 0.2), "#e6e9f2");
    if (pal > 0) { const [X, Y] = r.cabeza, R = r.radio, px = p.mezcla(-200, X, pal), py = p.mezcla(620, Y - R * 1.02, pal), al2 = pal < 1 ? Math.sin(t * 40) : 0; e.objeto(c, (c) => { c.save(); c.translate(px, py + (pal === 1 ? -6 * Math.abs(w) : 0)); e.pieza(c, (g) => p.ovalo(g, 0, -44, 72, 46), "#ffffff"); e.pieza(c, (g) => p.ovalo(g, -14, -50 - 24 * al2, 44, 22 + 14 * Math.abs(al2), 0.3), "#cfd6ea"); e.bola(c, 58, -88 + (pal === 1 ? 6 * w : 0), 32, "#ffffff"); c.fillStyle = "#1f1b3d"; p.circulo(c, 66, -92, 7); c.fill(); e.pieza(c, (g) => p.poligono(g, [[86, -92], [120, -82], [86, -74]]), "#ff9d3c", { grosor: 5 }); c.restore(); }); }
  });
}
