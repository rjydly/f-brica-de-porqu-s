// «And the platform stayed right there.» Cae un palmo; los dientes muerden el raíl y sueltan chispas; el público se destapa los ojos, salta, y él levanta la chistera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { OTIS, chistera, confeti, estallido, feria, plataforma, publico, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", QUEDA = f.en("stayed"), AHI = f.en("there");
export function pinta(c, t) {
  const T = f.desde + 0.22, y = 820 + 240 * p.rango(t, f.desde - 0.45, T) ** 2, [a, b] = tiembla(t, T, 0.4, 34), ok = t > QUEDA + 0.1, w = Math.sin(t * 9), s = p.rebota(p.rango(t, QUEDA + 0.1, QUEDA + 0.35));
  p.pantalla(c, { x: 540 + a, y: p.recorrido([[f.desde - 0.5, 900], [T, 1020], [QUEDA, 1000], [f.hasta + 0.5, 1040]])(t) + b, zoom: p.recorrido([[f.desde - 0.5, 1.2], [T, 1.24], [QUEDA + 0.2, 0.98], [f.hasta + 0.5, 1.1]])(t) }, () => {
    feria(c, t); plataforma(c, y); c.strokeStyle = "#e0b878"; c.lineWidth = 20; c.beginPath(); c.moveTo(540, y - 600); c.quadraticCurveTo(600 + 30 * w, y - 660, 690, y - 590 + 10 * w); c.stroke();
    e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => p.poligono(g, [[540 + q * 270, y - 640], [540 + q * 356, y - 600], [540 + q * 270, y - 550]]), "#ffd23c", { grosor: 8 }); }); if (t < QUEDA + 0.5) for (const q of [-1, 1]) for (let i = 0; i < 7; i++) { const u = (t * 3.4 + i / 7) % 1, an = -1.57 + q * (0.3 + 0.22 * i); if (t > T - 0.05) { c.strokeStyle = i % 2 ? "#ff7a3d" : "#ffd23c"; c.globalAlpha = 1 - u; c.lineWidth = 11; c.beginPath(); const X = 540 + q * 330, Y = y - 600; c.moveTo(X + Math.cos(an) * 150 * u, Y + Math.sin(an) * 150 * u + 90 * u * u); c.lineTo(X + Math.cos(an) * (150 * u + 34), Y + Math.sin(an) * (150 * u + 34) + 90 * u * u); c.stroke(); c.globalAlpha = 1; } }
    e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: y + 4 - 34 * Math.sin(Math.PI * p.rango(t, T, T + 0.3)), alto: 460, quien: OTIS, pose: "quieto", cara: ok ? "contento" : "susto", giro: 0.05 * w, t, ...(ok ? { manoD: [540 + 104, y - 340 + 8 * w], manoI: [430, y - 190] } : {}) }); if (ok) chistera(c, r, { dx: 116, dy: 24 + 8 * w, ang: 0.4 + 0.1 * w }); else chistera(c, r, { dy: -40 * Math.sin(Math.PI * p.rango(t, T, T + 0.3)) }); });
    publico(c, t, ok ? { salta: s } : { tapa: 1 }); estallido(c, 540, y + 40, 420, p.rango(t, T, T + 0.16), "#fff6b8"); confeti(c, t, AHI);
  });
}
