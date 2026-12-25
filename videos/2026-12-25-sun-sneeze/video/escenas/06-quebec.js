// «Could that happen? It did. Nineteen eighty nine. Quebec went dark in ninety seconds.» Una pared de bombillas con cara; el calendario salta a 1989; un cronómetro corre y se apagan en cadena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, letrero, ojos, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "could@6", SI = f.en("did"), AÑO = f.en("nineteen"), QUEBEC = f.en("quebec");
export function pinta(c, t) {
  const n = Math.floor(16 * p.rango(t, QUEBEC, f.hasta - 0.05)), w = Math.sin(t * 6), s = Math.round(90 * p.rango(t, QUEBEC, f.hasta - 0.05));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [SI, 1.02], [f.hasta + 0.4, 1.07]])(t) }, () => {
    c.fillStyle = p.mezclaColor("#4a63c8", "#15142e", n / 16); c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 16; i++) { const X = 150 + (i % 4) * 260, Y = 1130 + Math.floor(i / 4) * 265, off = i < n; if (!off) { c.save(); c.globalAlpha = 0.25; c.fillStyle = "#ffe04a"; p.circulo(c, X, Y, 124 + 8 * Math.sin(t * 5 + i)); c.fill(); c.restore(); } e.objeto(c, (c) => { c.save(); c.translate(X, Y); c.rotate(0.07 * Math.sin(t * 5 + i)); e.caja(c, -34, 60, 68, 62, 12, "#8a93ad"); e.bola(c, 0, 0, 82, off ? "#5a5880" : "#ffe04a"); ojos(c, 0, -10, 0.62, t + i, { boca: off ? "mal" : t > SI ? "o" : "feliz", cierra: off, mira: off ? 0 : 0.8 * Math.sin(t * 3) }); c.restore(); }); } if (t < SI - 0.05) texto(c, 540, 880, "?", 330, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.2)), ang: 0.15 * w }); else if (t < AÑO - 0.05) letrero(c, 540, 860, "IT DID", 180, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, SI - 0.05, SI + 0.12)), ang: -0.05 }); else if (t < QUEBEC) letrero(c, 540, 860, "1989", 220, { fondo: "#fff", color: "#ff3b4e", k: p.rebota(p.rango(t, AÑO - 0.05, AÑO + 0.12)), ang: 0.03 * w }); else letrero(c, 540, 860, `${s} s`, 220, { fondo: "#1f1b3d", color: s > 88 ? "#ff5c6c" : "#ffe04a", k: 1 + 0.06 * Math.abs(Math.sin(t * 9)), ang: 0.02 * w });
  });
}
