// «Strangers catch it the least. Friends, more. Family, the most.» Tres filas: el desconocido ni caso; el amigo, media boca; la familia entera, abuelo y perro incluidos, de par en par.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, LOLA, NORA, PELOS, SAMIR, TEO, bosteza, gente, letrero, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "strangers@12", MENOS = f.en("least"), AMIGOS = f.en("friends"), FAMILIA = f.en("family"), MAS = f.en("most");
export function pinta(c, t) {
  const F = [["#5a6bd8", "STRANGERS", f.desde, [PELOS, SAMIR, IRIS], 1], ["#ff8f3c", "FRIENDS", AMIGOS, [TEO, BRUNO, SAMIR], 2], ["#e0559a", "FAMILY", FAMILIA, [ABUELO, LOLA, IRIS], 3]], w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.04], [AMIGOS, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    c.fillStyle = "#2b2a55"; c.fillRect(-900, -900, 2900, 3700); F.forEach(([col, s, T, G, n], j) => { const Y = 820 + j * 400, k = p.llega(p.rango(t, T - 0.2, T + 0.1)); c.fillStyle = ["#3d489a", "#a85a24", "#8f3563"][j]; c.fillRect(-900, Y, 2900, 384); for (let i = 0; i < 4; i++) texto(c, 160 + i * 255, Y + 190 + 16 * Math.sin(t * 5 + i + j), "?", 170, { color: "rgba(255,255,255,0.35)", ang: 0.2 * Math.sin(t * 3 + i) }); if (k <= 0) return; const X = (1 - k) * (j % 2 ? 1400 : -1400); c.save(); c.translate(X, 0); c.fillStyle = col; c.fillRect(-900, Y, 2900, 384); c.save(); c.beginPath(); c.rect(-900, Y - (j ? 60 : 0), 2900, 384 + (j ? 60 : 0)); c.clip(); G.forEach((q, i) => { const u = i < n && !(j === 0) ? p.suaviza(p.rango(t, T + 0.15 + i * 0.14, T + 0.45 + i * 0.14)) : j === 0 && i === 1 ? 0.35 * p.suaviza(p.rango(t, T + 0.3, T + 0.6)) : 0; const r = gente(c, q, { x: 510 + i * 220, suelo: Y + 800, alto: 860, pose: "quieto", cara: u > 0.2 ? "dormido" : "normal", mira: 0.8 * Math.sin(t * 2 + i), giro: 0.05 * Math.sin(t * 5 + i + j), t: t + i }); bosteza(c, r, u); }); c.restore(); letrero(c, 175, Y + 200, s, j ? 58 : 42, { fondo: "#1f1b3d", color: "#fff", k: 1, ang: -0.06 }); c.restore(); });
  });
}
