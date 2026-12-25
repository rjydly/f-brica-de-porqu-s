// «So somebody has some explaining to do.» Sala de interrogatorios: el Sol, esposado y sudando; Iris, detective, le enfoca con un flexo... que no se nota.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, letrero, sol, sombra, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "so@3", ALGUIEN = f.en("somebody"), EXPLICA = f.en("explaining");
export function pinta(c, t) {
  const w = Math.sin(t * 6), b = t > EXPLICA - 0.1 ? 16 * p.latido(t, EXPLICA, 0.12) : 0;
  p.pantalla(c, { x: 540, y: 1150 + b, zoom: p.recorrido([[f.desde, 1], [EXPLICA, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#4b5a72"; c.fillRect(-900, -900, 2900, 3700); c.strokeStyle = "#42506a"; c.lineWidth = 8; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(-600, 760 + i * 90); c.lineTo(1700, 760 + i * 90); c.stroke(); } c.fillStyle = "#364258"; c.fillRect(-900, 1880, 2900, 1500); sol(c, 700, 1390, 260, t, { boca: "mal", cejas: -0.9, mira: -0.7, brazoI: [-0.35, 0.95], brazoD: [0.35, 0.95] }); c.fillStyle = "#8fdcff"; for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; p.ovalo(c, 520 + i * 180, 1230 + 260 * q, 13, 21); c.globalAlpha = 1 - q; c.fill(); c.globalAlpha = 1; } e.objeto(c, (c) => { e.caja(c, 330, 1720, 900, 70, 14, "#8a94ab"); e.caja(c, 420, 1780, 60, 330, 8, "#6b7590"); }); e.objeto(c, (c) => { e.caja(c, 600, 1650, 90, 60, 26, "#c9cfe0"); e.caja(c, 716, 1650, 90, 60, 26, "#c9cfe0"); e.caja(c, 684, 1670, 38, 18, 6, "#c9cfe0"); }); c.save(); c.translate(400, 1720); e.objeto(c, (c) => { tira(c, [0, 0, -30, -150, 60, -250 + 8 * w], 20, "#2b2a45"); e.caja(c, -60, -20, 120, 26, 12, "#2b2a45"); c.save(); c.translate(60, -250 + 8 * w); c.rotate(-0.5); e.pieza(c, (g) => p.poligono(g, [[-20, -34], [20, -34], [70, 50], [-70, 50]]), "#3fbf7f"); e.bola(c, 0, 54, 26, "#fff3b0"); c.restore(); }); c.restore(); sombra(c, 180, 2026, 170); gente(c, { ...IRIS, ropa: "#c9a26c", franja: "#a8824f", gafas: true }, { x: 180, suelo: 2020, alto: 860, pose: "senala", cara: "enfado", mira: 0.8, giro: 0.04 * w, t }); if (t > ALGUIEN - 0.15) letrero(c, 540, 850, "SUSPECT #1", 120, { fondo: "#ffd23f", k: p.rebota(p.rango(t, ALGUIEN - 0.15, ALGUIEN + 0.05)), ang: -0.03 });
  });
}
