// «So it worked. Now leave everything exactly as it is.» Nora se convierte en estatua; la tostadora, la lámpara y el hervidor le hacen señas para que los toque.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, cara, cocina, gas, sombra, estallido } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", PIEDRA = f.en("leave"), IGUAL = f.en("exactly");
function trasto(c, x, y, s, t, i, k) { if (k <= 0) return; const w = Math.sin(t * 9 + i * 2); e.objeto(c, (c) => { c.save(); c.translate(x, y - 24 * Math.abs(w)); c.rotate(0.1 * w); c.scale(s * k, s * k); for (const q of [-1, 1]) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 17; c.lineCap = "round"; c.beginPath(); c.moveTo(q * 110, -80); c.quadraticCurveTo(q * 190, -90, q * 180, -190 - 40 * w * q); c.stroke(); } if (i === 0) { e.caja(c, -60, -230, 90, 120, 20, "#d98a3d"); e.caja(c, -130, -180, 260, 180, 40, "#ff5c5c"); } else if (i === 1) { e.pieza(c, (g) => p.poligonoRedondo(g, [[-70, -200], [70, -200], [140, 0], [-140, 0]], 20), "#ffc93c"); } else { e.caja(c, -100, -200, 200, 200, 70, "#4cc9f0"); e.caja(c, 90, -170, 70, 40, 16, "#4cc9f0"); e.bola(c, 0, -210, 24, "#2f3350"); } cara(c, 0, -110, 0.9, t, { boca: "risa", mira: x < 540 ? 1 : -1 }); c.restore(); }); }
export function pinta(c, t) {
  const st = t > PIEDRA, T = st ? PIEDRA : t, gris = { ...NORA, piel: "#b9bfd0", colorPelo: "#9aa1b8", ropa: "#a9b0c6", franja: "#c3cbdc", pantalon: "#a9b0c6", zapatos: "#9aa1b8" };
  p.pantalla(c, { x: 540, y: 1030, zoom: p.recorrido([[f.desde, 1.08], [PIEDRA, 1.2], [PIEDRA + 0.3, 1.04], [f.hasta + 0.3, 1.12]])(t) }, () => {
    cocina(c, t); gas(c, 780, 760, 0.62, t, { boca: "feliz", mira: -1, miraY: 0.6 }); sombra(c, 540, 1806, 190);
    if (st) e.objeto(c, (c) => e.caja(c, 330, 1760, 420, 110, 14, "#8b95b5")); e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: st ? 1766 : 1800, alto: 900, quien: st ? gris : NORA, pose: "quieto", cara: st ? "susto" : "listo", mira: st ? Math.sin(t * 5) : 0, t: T, manoD: [690, 1130], manoI: [440, 1330] })); estallido(c, 540, 1300, 460, p.rango(t, PIEDRA, PIEDRA + 0.22), "#e6e9f2");
    [[170, 1560, 1], [910, 1560, 1], [190, 1130, 0.8]].forEach(([x, y, s], i) => { const T0 = IGUAL - 0.25 + i * 0.16; trasto(c, x, y, s, t, i, t > T0 ? p.rebota(p.rango(t, T0, T0 + 0.25)) : 0); });
  });
}
