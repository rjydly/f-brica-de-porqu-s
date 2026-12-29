// «The truth is worse. You never heard it.» Las letras de DANIEL llegan volando a la oreja y chocan contra una puerta cerrada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, DANIEL, sombra, texto, estallido, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "the@4", PITJOR = f.en("worse"), MAI = f.en("never"), SENTIR = f.en("heard");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a43a0", "#453e98"); const s = p.latido(t, SENTIR - 0.1, 0.4); sombra(c, 190, 2096, 180); gente(c, DANIEL, { x: 190, suelo: 2090, alto: 860, pose: "quieto", cara: t > SENTIR ? "duda" : "contento", mira: 0.9, habla: t < SENTIR, t }); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(700, 1180); g.bezierCurveTo(1010, 1090, 1080, 1480, 940, 1640); g.quadraticCurveTo(880, 1720, 860, 1860); g.quadraticCurveTo(820, 2010, 690, 1950); g.quadraticCurveTo(600, 1880, 660, 1600); g.quadraticCurveTo(600, 1300, 700, 1180); g.closePath(); }, "#b97a50"); }); c.strokeStyle = "#8a5636"; c.lineWidth = 22; c.lineCap = "round"; c.beginPath(); c.moveTo(740, 1260); c.bezierCurveTo(960, 1220, 980, 1480, 880, 1580); c.stroke(); c.save(); c.translate(730 + 14 * s * Math.sin(t * 70), 1610); e.objeto(c, (c) => { e.caja(c, -104, -190, 208, 380, 18, "#7a4a34"); e.caja(c, -80, -166, 160, 332, 10, "#a8693f"); e.bola(c, -50, 10, 16, "#ffd23f"); }); c.save(); c.translate(0, -70); c.rotate(-0.08 + 0.1 * s); e.objeto(c, (c) => e.caja(c, -74, -34, 148, 68, 10, "#ff3b4e")); texto(c, 0, 2, "BUSY", 48, { color: "#fff" }); c.restore(); c.restore(); "DANIEL".split("").forEach((l, i) => { const T = MAI - 0.5 + i * 0.12, u = p.rango(t, T, T + 0.4), d = p.rango(t, T + 0.4, T + 1.0); const x = u < 1 ? p.mezcla(330, 590, u) : 590 - 230 * d - i * 12, y = u < 1 ? 1500 + 50 * Math.sin(u * 6 + i) : 1520 + 500 * d * d - 200 * d + (i % 2) * 40; if (u <= 0) return; texto(c, x, y, l, 150, { color: "#ffd23f", contorno: "#1f1b3d", ang: d * (i % 2 ? 3 : -3) }); if (u >= 1 && d < 0.4) estallido(c, 600, 1540, 90, d / 0.4); }); letrero(c, 540, 850, t > MAI - 0.2 ? "you NEVER heard it" : "it's WORSE", t > MAI - 0.2 ? 94 : 146, { fondo: t > MAI - 0.2 ? "#ff3b4e" : "#fff", color: t > MAI - 0.2 ? "#fff" : undefined, k: entra(t, t > MAI - 0.2 ? MAI - 0.05 : PITJOR - 0.1), ang: -0.03 });
  });
}
