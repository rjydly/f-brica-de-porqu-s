// «Why does the boring guy get the second date, and you get a thumbs up?» Samir, soso, se va con Nora y corazones; Teo, con su rosa, recibe un pulgar arriba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, TEO, bar, corazones, gente, letrero, movil, rosa, sombra, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SOSO = f.en("boring"), CITA = f.en("second"), TU = f.en("you"), PULGAR = f.en("thumbs");
export const pulgar = (c, x, y, s, col = "#ffd23f") => e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-30, -10); g.lineTo(-6, -110); g.quadraticCurveTo(40, -130, 44, -80); g.lineTo(34, -20); g.lineTo(90, -20); g.quadraticCurveTo(120, 0, 104, 80); g.quadraticCurveTo(90, 106, 40, 104); g.lineTo(-30, 96); g.closePath(); }, col); e.caja(c, -96, -20, 62, 124, 14, "#4c8dff"); c.restore(); });
export function pinta(c, t) {
  const n = t > TU - 0.12, w = Math.sin(t * 7), k = p.rebota(p.rango(t, PULGAR - 0.15, PULGAR + 0.1));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[0, 1.1], [SOSO, 1.03], [CITA, 1], [TU, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!n) { bar(c, t, { a: "#ff8fb0", b: "#ff82a6", s: "#c9507a" }); const x = 40 * p.rango(t, 0, TU); sombra(c, 330 + x, 1966, 160); sombra(c, 740 + x, 1966, 160); gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92", pantalon: "#8a8577" }, { x: 330 + x, suelo: 1960, alto: 900, pose: "camina", ritmo: 0.8, cara: "normal", mira: 0.7, t }); gente(c, NORA, { x: 740 + x, suelo: 1960, alto: 860, pose: "camina", ritmo: 0.8, cara: "feliz", mira: -0.8, t }); corazones(c, 540 + x, 1130, t, { n: 8, ancho: 620, alto: 420, tam: 50 }); if (t > SOSO - 0.12) letrero(c, 330, 860, "boring", 110, { fondo: "#d8d3c6", k: p.rebota(p.rango(t, SOSO - 0.12, SOSO + 0.08)), ang: -0.04 }); return; }
    bar(c, t, { a: "#5f7fd8", b: "#5776d0", s: "#3a4f98", luces: 0 }); sombra(c, 330, 1966, 170); const r = gente(c, TEO, { x: 330, suelo: 1960, alto: 900, pose: "quieto", cara: k > 0.5 ? "triste" : "feliz", mira: 0.8, giro: 0.03 * w, t }); rosa(c, r.manoI[0], r.manoI[1], 1.15, { triste: k > 0.5 ? 1 : 0 }); movil(c, 770, 1420 + 8 * w, 1.15, t, { ang: 0.05, dentro: (c) => { e.objeto(c, (c) => e.caja(c, -110, 60, 200, 80, 30, "#c9e4ff")); if (k > 0.02) pulgar(c, 0, -60 + 6 * w, 1.05 * k); } });
  });
}
