// «New Year is on January first because of a wall in Spain.» Brindis con fuegos artificiales; el suelo se abre en dos y debajo, a lo suyo, un señor con barba pone una piedra en una muralla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, TEO, confeti, copa, fuegos, muralla, piedra, polvo, tiembla, vecino, estallido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ABRE = f.en("because"), MURO = f.en("wall");
export function pinta(c, t) {
  const a = p.llega(p.rango(t, ABRE - 0.1, ABRE + 0.35)), [dx, dy] = tiembla(t, ABRE - 0.1, 0.55, 30), w = Math.sin(t * 9), v = p.suaviza(p.rango(t, ABRE, MURO - 0.1)), n = 11 + (t > MURO + 0.05 ? 1 : 0), br = t < ABRE;
  p.pantalla(c, { x: 540 + dx, y: p.mezcla(1060, 1290, v) + dy, zoom: p.recorrido([[0, 1.1], [ABRE, 1], [MURO, 1.08], [f.hasta + 0.4, 1.16]])(t) }, () => {
    c.fillStyle = "#2b2a6b"; c.fillRect(-900, -900, 2900, 4300); c.fillStyle = "#fff"; for (let i = 0; i < 30; i++) { p.circulo(c, ((i * 317) % 1300) - 100, 200 + ((i * 193) % 900), 4); c.fill(); } fuegos(c, t, -0.5); c.fillStyle = "#3f3d8f"; for (let i = 0; i < 12; i++) { const h = 240 + ((i * 137) % 260); c.fillRect(-260 + i * 150, 1500 - h, 130, h); }
    // lo de debajo: la muralla y el vecino, a lo suyo
    c.fillStyle = "#e8b56b"; c.fillRect(-900, 1500, 2900, 2000); c.fillStyle = "#c9a24f"; c.fillRect(-900, 2010, 2900, 1500); muralla(c, 20, 2030, n, { cols: 6 }); { const S = 2030, k = p.rango(t, MURO - 0.35, MURO + 0.05); if (a > 0.02) vecino(c, { x: 640, suelo: S - 208 + 20, alto: 430, pose: "quieto", cara: t > MURO + 0.1 ? "duda" : "listo", miraY: t > MURO + 0.1 ? -1 : 0.6, giro: 0.05 * w, t, manoI: [540, S - 208 - 170 + 90 * k], manoD: [610, S - 208 - 170 + 90 * k] }); if (k < 1 && a > 0.02) e.objeto(c, (c) => piedra(c, 560, S - 208 - 190 + 130 * k, 0.8, 0.1 * w)); if (t > MURO) polvo(c, 560, S - 230, 160, p.rango(t, MURO, MURO + 0.5)); }
    // el suelo de la fiesta, que se parte
    for (const q of [-1, 1]) { c.save(); c.translate(540 + q * (620 * a), 1500 + 90 * a); c.rotate(q * 0.16 * a); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, q < 0 ? [[-1300, 0], [20, 0], [-30, 90], [40, 190], [-20, 300], [30, 430], [-1300, 1200]] : [[1300, 0], [20, 0], [-30, 90], [40, 190], [-20, 300], [30, 430], [1300, 1200]]), "#8f5fd6"); }); c.restore(); }
    [[190, IRIS, 0], [540, BRUNO, 1], [890, TEO, 2]].forEach(([x, q, i]) => { const X = x + (i === 1 ? 0 : (i - 1) * 60 * a), S = 1510 - (br ? 22 * Math.abs(Math.sin(t * 7 + i)) : 0) + (i === 1 ? -420 * Math.sin(Math.PI * Math.min(1, a * 0.7)) * a : 60 * a); if (i === 1 && a > 0.95) return; e.objeto(c, (c) => { const r = p.persona(c, e, { x: X, suelo: S, alto: 760, quien: q, pose: br ? "quieto" : "cae", cara: br ? "contento" : "grito", giro: 0.05 * Math.sin(t * 7 + i), t: t + i, ...(br ? { manoD: [X + 185, S - 400 - 14 * w] } : {}) }); copa(c, r.manoD[0], r.manoD[1] - 30, 0.95, t, 0.2 * w + a * 2); }); }); estallido(c, 540, 1500, 560, p.rango(t, ABRE - 0.1, ABRE + 0.1), "#ffffff"); if (br) confeti(c, 540, 1300, t, -0.4);
  });
}
