// «But this is oil. And oil floats. So the water goes straight to the bottom.» Corte de la sartén: el aceite dorado, tranquilo, en flotador; las gotas se hunden de cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gota, letrero, llama, ojos, rayos, texto } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", ACEITE = f.en("oil"), FLOTA = f.en("floats"), FONDO = f.en("bottom");
export const corte = (c, t, { calor = 0 } = {}) => { e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(60, 1240); g.lineTo(110, 1240); g.lineTo(150, 1790); g.lineTo(930, 1790); g.lineTo(970, 1240); g.lineTo(1020, 1240); g.lineTo(980, 1860); g.lineTo(100, 1860); g.closePath(); }, "#4c5570")); c.fillStyle = "#ffbf3d"; c.beginPath(); c.moveTo(118, 1360); for (let i = 0; i <= 12; i++) c.lineTo(118 + i * 70.4, 1360 + 12 * Math.sin(t * 5 + i)); c.lineTo(930, 1786); c.lineTo(150, 1786); c.closePath(); c.fill(); c.fillStyle = "rgba(255,255,255,0.3)"; c.fillRect(190, 1420, 30, 280); if (calor) { c.fillStyle = `rgba(255,60,30,${0.55 * calor})`; c.fillRect(148, 1700, 784, 88); } for (let i = 0; i < 6; i++) llama(c, 200 + i * 136, 1960, 100, t + i, { cara: 0 }); };
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: p.recorrido([[f.desde, 1150], [FLOTA, 1150], [FONDO, 1210]])(t), zoom: p.recorrido([[f.desde, 1], [FLOTA, 1.05], [FONDO, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#5f6fd8", "#6b7be2", 1400); corte(c, t); ojos(c, 540, 1480 + 8 * Math.sin(t * 5), 1.9, t, { boca: t > FLOTA - 0.1 ? "feliz" : "raya", mira: 0.6 * Math.sin(t * 2), cierra: t > FLOTA && t < FLOTA + 0.5 ? 1 : 0 }); if (t > ACEITE - 0.15 && t < FLOTA + 0.6) letrero(c, 540, 860, t > FLOTA - 0.15 ? "floats" : "OIL", 130, { fondo: "#ffbf3d", k: p.rebota(p.rango(t, (t > FLOTA - 0.15 ? FLOTA : ACEITE) - 0.15, (t > FLOTA - 0.15 ? FLOTA : ACEITE) + 0.05)), ang: -0.03 }); [[260, 0], [540, 0.28], [820, 0.14]].forEach(([x, d], i) => { const u = p.rango(t, f.en("so") - 0.1 + d, FONDO + d * 0.6); if (u > 0) gota(c, x + 14 * Math.sin(t * 6 + i), p.mezcla(700, 1716, u * u * 0.4 + u * 0.6), 56, t, { boca: u < 1 ? "o" : "raya", cejas: -0.6 }); });
  });
}
