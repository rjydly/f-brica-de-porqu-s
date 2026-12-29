// «So the last people on Earth would be Icelanders. In a hot tub.» Los dos últimos humanos, en una bañera caliente bajo las estrellas, brindan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, estrelles, neva, gorra, vapor, letrero, BRUNO, ABUELO } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", ULTIMS = f.en("last"), ISL = f.en("Icelanders"), BANY = f.en("tub");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BANY, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1b1b48"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t); c.fillStyle = "#565a92"; p.poligono(c, [[-200, 1640], [170, 1300], [420, 1560], [760, 1260], [1300, 1640]]); c.fill(); c.fillStyle = "#e6ecff"; c.fillRect(-900, 1600, 2900, 1800); neva(c, t, 16); const b = 6 * Math.sin(t * 3), hot = t > f.en("in") - 0.1; const r1 = gente(c, { ...ABUELO, ropa: "#eeb083", franja: "#eeb083" }, { x: 320, suelo: 2420 + b, alto: 1080, pose: "quieto", cara: hot ? "feliz" : "normal", mira: 0.8, t, manoD: [470, 1720 + b] }); gorra(c, r1, "#4c8dff"); const r2 = gente(c, { ...BRUNO, ropa: "#ffd2b0", franja: "#ffd2b0" }, { x: 760, suelo: 2400 - b, alto: 1040, pose: "quieto", cara: hot ? "feliz" : "normal", mira: -0.8, t: t + 1, manoI: [610, 1720 + b] }); gorra(c, r2, "#ff5c5c"); for (const [x, q] of [[500, 1], [580, -1]]) { c.save(); c.translate(x, 1680 + b); c.rotate(q * 0.12 * (1 + p.latido(t, BANY, 0.3))); e.objeto(c, (c) => { e.caja(c, -36, -70, 72, 110, 12, "#ffb02e"); e.caja(c, -42, -96, 84, 36, 16, "#fff"); }); c.restore(); } e.objeto(c, (c) => { e.caja(c, 60, 1880, 960, 330, 60, "#a8693f"); }); c.fillStyle = "#8a5230"; for (let i = 1; i < 8; i++) c.fillRect(60 + i * 120, 1960, 8, 240); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 540, 1890, 470, 66), "#7fd6f0")); for (let i = 0; i < 9; i++) { const q = (t * 1.3 + i / 9) % 1; c.fillStyle = "rgba(255,255,255," + 0.8 * (1 - q) + ")"; p.circulo(c, 180 + (i * 0.618 % 1) * 720, 1900 - 10 * q, 10 + 20 * q); c.fill(); } vapor(c, 540, 1840, 860, t, 8); const i = hot ? 2 : t > ISL - 0.5 ? 1 : 0; letrero(c, 540, 850, ["the LAST people", "ICELANDERS", "in a HOT TUB"][i], [114, 140, 126][i], { fondo: ["#fff", "#8fc3ff", "#ff8a1f"][i], k: entra(t, [ULTIMS - 0.1, ISL - 0.3, f.en("in")][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
