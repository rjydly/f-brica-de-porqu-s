// «January eighteenth is the saddest day of the year. There’s even a formula.» El lunes, azul y enorme, se sienta encima de Samir en la cama; caen letras de fórmula.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAM, az, estallido, gente, letrero, lunes, texto } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, TRISTE = f.en("saddest"), FORMULA = f.en("formula");
export function pinta(c, t) {
  const T = 0.35, u = p.rango(t, 0, T), y = p.mezcla(1340, 1730, u * u), b = t > T ? 26 * Math.exp(-(t - T) * 5) * Math.cos((t - T) * 24) : 0, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200 + b * 0.6, zoom: p.recorrido([[0, 1.14], [TRISTE, 1.02], [f.en("there's"), 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo2(c); e.objeto(c, (c) => { e.caja(c, 40, 1330, 60, 680, 20, "#8a5a34"); }); c.save(); c.translate(0, t > T ? 16 : 0); e.objeto(c, (c) => e.caja(c, 110, 1700, 260, 130, 50, "#fff4d6")); gente(c, SAM, { x: 290, suelo: 2200, alto: 1000, pose: "quieto", cara: t > T ? "dolor" : "dormido", mira: 0.8, giro: -0.12 + 0.02 * w, t }); e.objeto(c, (c) => { c.fillStyle = "#4a5a96"; c.fillRect(-900, 2020, 2900, 900); e.caja(c, 100, 1950, 900, 80, 8, "#36437a"); e.caja(c, 90, 1960, 60, 80, 8, "#8a5a34"); e.caja(c, 940, 1960, 60, 80, 8, "#8a5a34"); e.caja(c, 60, 1870, 980, 110, 30, "#fff"); e.caja(c, 90, 1730, 950, 190, 60, "#8f7ae8"); }); c.restore(); if (t > FORMULA - 0.4) "W+D=T:(x)".split("").forEach((s, i) => { const q = p.rango(t, FORMULA - 0.4 + i * 0.05, FORMULA + 0.7 + i * 0.05); if (q > 0 && q < 1) texto(c, 120 + i * 105, 1010 + 640 * q * q + 40 * az(i), s, 100, { color: "#ffe27a", contorno: "#1f1b3d", ang: 2 * q * (az(i + 4) - 0.5) }); }); estallido(c, 690, 1700, 330, p.rango(t, T - 0.02, T + 0.25), "#fff"); lunes(c, 700, y + b, 1.12, t, { boca: "mal", cejas: -0.7, mira: -0.5, miraY: 0.4 }); letrero(c, 540, 870, t > FORMULA - 0.2 ? "with a formula!" : "JAN 18", t > FORMULA - 0.2 ? 104 : 140, { fondo: "#5a8ae8", color: "#fff", k: p.rebota(p.rango(t, t > FORMULA - 0.2 ? FORMULA - 0.2 : T, (t > FORMULA - 0.2 ? FORMULA - 0.2 : T) + 0.2)), ang: -0.03 });
  });
}
function fondo2(c) { c.fillStyle = "#6f86c9"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#7b92d4"; for (let i = 0; i < 12; i++) c.fillRect(-300 + i * 160, -900, 80, 2860); c.fillStyle = "#4a5a96"; c.fillRect(-900, 1960, 2900, 900); }
