// «Everybody else was busy. Thinking about their own T-shirt.» Cada uno se tapa su propia mancha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, letrero, NORA, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(11);
export const empieza = "everybody@11", OCUPATS = f.en("busy"), SEVA = f.en("own");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd98a", "#fbd07c", 2060, "#d99a4a"); [[NORA, 190, "stain"], [SAMIR, 540, "hole"], [LOLA, 890, "sock"]].forEach(([Q, X, w], i) => { const k = t > SEVA - 0.4 + i * 0.1, A = 860; sombra(c, X, 2046, 140); const h = gente(c, { ...Q, franja: null, ...(w === "sock" ? { zapatos: "#4c8dff" } : {}) }, { x: X, suelo: 2040, alto: A, pose: w === "hole" ? "cabeza" : "quieto", cara: "preocupado", mira: 0.5 * Math.sin(t * 2 + i), miraY: w === "sock" ? 0.8 : 0.3, t: t + i }); const [x, y] = h.pecho; if (w === "stain") { c.fillStyle = "#b8302a"; for (const [a, b, R] of [[0, 40, 42], [36, 68, 22], [-34, 76, 18]]) { p.circulo(c, x + a, y + b, R); c.fill(); } } if (w === "hole") { const [hx, hy] = h.cabeza; c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.lineCap = "round"; for (const a of [-1.9, -1.57, -1.24]) { c.beginPath(); c.moveTo(hx + h.radio * Math.cos(a), hy + h.radio * Math.sin(a)); c.lineTo(hx + (h.radio + 110) * Math.cos(a), hy + (h.radio + 110 + 10 * Math.sin(t * 7)) * Math.sin(a)); c.stroke(); } } if (w === "sock") e.objeto(c, (c) => e.caja(c, X - 86, 1992, 84, 50, 24, "#ff5c8a")); if (k) { const q = 1 + 0.06 * Math.sin(t * 7 + i); c.strokeStyle = "#ff3b4e"; c.lineWidth = 13; p.circulo(c, w === "stain" ? x : w === "hole" ? h.cabeza[0] : X - 30, w === "stain" ? y + 56 : w === "hole" ? h.cabeza[1] - h.radio - 30 : 2010, (w === "hole" ? 120 : 96) * q); c.stroke(); } }); letrero(c, 540, 850, t > SEVA - 0.4 ? "their OWN T-shirt" : "BUSY", t > SEVA - 0.4 ? 100 : 210, { fondo: t > SEVA - 0.4 ? "#ffd23f" : "#fff", k: entra(t, t > SEVA - 0.4 ? SEVA - 0.35 : OCUPATS - 0.15), ang: 0.03 });
  });
}
