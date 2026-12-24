// «There were also elephants. And it went very badly.» Un elefante con gorro de fiesta cruza la pantalla a la carrera, arrastrando guirnaldas; detrás, una mesa que vuela.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, elefante, fuegos, polvo, rayas, tiembla, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "there@2", ELE = f.en("elephants"), MAL = f.en("badly");
export function pinta(c, t) {
  const x = p.recorrido([[f.desde, -900], [ELE - 0.15, 200], [ELE + 0.5, 480], [MAL - 0.3, 640], [f.hasta + 0.5, 1500]])(t), [a, b] = [9 * Math.sin(t * 22) * p.rango(t, f.desde, ELE), 12 * Math.abs(Math.sin(t * 11))], w = Math.sin(t * 9);
  p.pantalla(c, { x: 540 + a, y: 1060 + b, zoom: p.recorrido([[f.desde, 1], [ELE, 1.12], [MAL, 1], [f.hasta + 0.5, 1.08]])(t) }, () => {
    c.fillStyle = "#2b2a6b"; c.fillRect(-900, -900, 2900, 3300); fuegos(c, t, f.desde - 1.2); c.fillStyle = "#8f5fd6"; c.fillRect(-900, 1560, 2900, 1500); c.fillStyle = "#9d70e0"; for (let i = 0; i < 14; i++) { p.ovalo(c, -500 + i * 170, 1680 + (i % 3) * 110, 60, 14); c.fill(); }
    for (let k = 0; k < 2; k++) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 8; c.beginPath(); c.moveTo(-300, 600 + k * 70); c.quadraticCurveTo(540, 800 + k * 90 + 20 * w, 1380, 600 + k * 70); c.stroke(); for (let i = 0; i < 12; i++) { const u = i / 11, X = -300 + 1680 * u, Y = 600 + k * 70 + (100 + 10 * w) * 4 * u * (1 - u) * 0.9; c.fillStyle = ["#ff5c9c", "#ffd23c", "#7dffb0", "#4cc9f0"][(i + k) % 4]; p.poligono(c, [[X - 30, Y], [X + 30, Y], [X + 10 * w, Y + 66]]); c.fill(); } }
    [[930, BRUNO, 1], [90, IRIS, -1]].forEach(([X, q, m]) => { const d = p.rango(t, ELE - 0.1, ELE + 0.5), Y = 1720 - 520 * Math.sin(Math.PI * Math.min(1, d)) * (m > 0 ? 1 : 0.4); e.objeto(c, (c) => p.persona(c, e, { x: X + m * 130 * d, suelo: Y, alto: 700, quien: q, pose: d > 0 && d < 1 ? "cae" : "quieto", cara: "grito", mira: -m, t })); });
    rayas(c, t, { dir: 1, n: 12, y0: 900, y1: 1750 }); for (const d of [0, 0.33, 0.66]) polvo(c, x - 380, 1800, 280, (t * 2.4 + d) % 1, { dir: -1 }); elefante(c, x, 1800, 1.02, t, { gorro: 1, boca: "risa", trompa: 0.6 + 0.4 * w, ritmo: 1.1 }); for (let i = 0; i < 9; i++) { const u = (t * 0.8 + i / 9) % 1; c.save(); c.translate(x - 200 - 500 * u, 1200 + 300 * Math.sin(i * 2) * u); c.rotate(t * 5 + i); e.caja(c, -22, -13, 44, 26, 6, ["#ff5c9c", "#ffd23c", "#7dffb0"][i % 3], { grosor: 5 }); c.restore(); }
    texto(c, 540, 700, "OOPS", 200, { color: "#ff5c5c", contorno: "#ffffff", k: p.rebota(p.rango(t, MAL - 0.08, MAL + 0.14)), ang: -0.08 + 0.03 * w });
  });
}
