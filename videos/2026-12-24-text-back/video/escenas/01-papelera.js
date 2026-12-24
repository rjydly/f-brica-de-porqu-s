// «Why do they text back the second you stop caring?» Iris suelta el móvil en la papelera, tan feliz; antes de tocar el fondo, el móvil vibra, salta y se le planta delante con un «hey».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, bocadillo, estallido, gente, movil, sala, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SEGUNDO = f.en("second"), PASA = f.en("caring");
export function pinta(c, t) {
  const T = SEGUNDO, u = p.rango(t, 0.12, T - 0.25), s = p.rango(t, T - 0.05, T + 0.45), ya = t > T - 0.05, w = Math.sin(t * 8), [a, b] = tiembla(t, T, 0.45, 26), mx = p.mezcla(p.mezcla(560, 770, u), 700, s), my = ya ? p.mezcla(1620, 1130, p.llega(s)) - 120 * Math.sin(Math.PI * s) : p.mezcla(1240, 1620, u * u) - 160 * Math.sin(Math.PI * u);
  p.pantalla(c, { x: 540 + a, y: 1110 + b, zoom: p.recorrido([[0, 1.1], [T, 1.02], [PASA, 1.12], [f.hasta + 0.4, 1.22]])(t) }, () => {
    sala(c, t); sombra(c, 790, 1906, 190); const r = ya ? 0.05 * Math.sin(t * 40) : 0; e.objeto(c, (c) => { c.fillStyle = "#3a3f63"; p.ovalo(c, 790, 1560, 190, 46); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 11; c.stroke(); }); const m = () => movil(c, mx, my, 0.74, t, { ang: ya ? 0.12 * w : u * 5, cara: ya ? "risa" : "o", mira: ya ? -1 : 0, suena: ya ? 1 : 0 }); if (my > 1330 || !ya) m(); e.objeto(c, (c) => { c.save(); c.translate(790, 1900); c.rotate(r); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, -340); g.quadraticCurveTo(0, -270, 190, -340); g.lineTo(150, 0); g.lineTo(-150, 0); g.closePath(); }, "#7a86b8"); c.strokeStyle = "#5a6598"; c.lineWidth = 14; for (const x of [-90, 0, 90]) { c.beginPath(); c.moveTo(x, -270); c.lineTo(x * 0.8, -30); c.stroke(); } c.restore(); }); if (ya && my <= 1330) m();
    sombra(c, 320, 1916, 170); gente(c, IRIS, { x: 320, suelo: 1910 - (ya ? 60 * Math.sin(Math.PI * p.rango(t, T, T + 0.3)) : 0), alto: 900, pose: ya ? "quieto" : "quieto", cara: ya ? "susto" : "contento", mira: 1, giro: 0.05 * w, t, ...(ya ? {} : { manoD: [500, 1400 - 60 * u] }) }); estallido(c, 780, 1450, 420, p.rango(t, T - 0.05, T + 0.15), "#fff"); bocadillo(c, 700, 790, "hey :)", 130, ya ? p.rebota(p.rango(t, T + 0.2, T + 0.4)) * (t > T + 0.2 ? 1 : 0) : 0, { ang: 0.04 * w });
  });
}
