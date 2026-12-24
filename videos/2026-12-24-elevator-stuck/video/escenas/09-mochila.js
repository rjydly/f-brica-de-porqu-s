// «Check the stop button. Sometimes a backpack leans on it.» El botón rojo pide auxilio, aplastado por la mochila de Samir, que silba y mira a otro lado; Nora y Teo la señalan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, cara, mochila, texto, NORA } from "../comun.js";
const f = voz.frase(9);
export const empieza = "check@9", BOTON = f.en("button"), MOCHILA = f.en("backpack"), APOYA = f.en("leans");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, MOCHILA - 0.3, MOCHILA + 0.05)), w = Math.sin(t * 9), ap = 0.5 + 0.5 * Math.sin(t * 14), pilla = t > APOYA + 0.1;
  p.pantalla(c, { x: p.mezcla(330, 560, v), y: p.mezcla(1000, 1050, v), zoom: p.recorrido([[f.desde, 1.5], [BOTON, 1.66], [MOCHILA + 0.05, 1.02], [f.hasta + 0.4, 1.16]])(t) }, () => {
    c.fillStyle = "#e9a45a"; c.fillRect(-900, -900, 2900, 2450); c.fillStyle = "#dd9348"; for (let i = 0; i < 12; i++) c.fillRect(-900 + i * 250, -900, 14, 2450); c.fillStyle = "#7a4a5e"; c.fillRect(-900, 1540, 2900, 1500);
    e.objeto(c, (c) => { e.caja(c, 170, 620, 320, 780, 50, "#565c86"); for (let i = 0; i < 6; i++) e.bola(c, 260 + (i % 2) * 140, 720 + Math.floor(i / 2) * 100, 34, "#ffffff", { grosor: 7 }); }); c.save(); c.translate(330, 1130); c.scale(1 + 0.12 * ap, 1 - 0.12 * ap); e.objeto(c, (c) => { e.bola(c, 0, 0, 142, "#ffd23c"); e.bola(c, 0, 0, 116, "#ff3b4e"); }); cara(c, 0, -10, 1.35, t, { boca: pilla ? "mal" : "o", mira: 1, miraY: -0.2 }); c.restore();
    e.objeto(c, (c) => p.persona(c, e, { x: 900, suelo: 1870, alto: 1040, quien: SAMIR, pose: "quieto", cara: pilla ? "susto" : "normal", mira: pilla ? -1 : 1, miraY: pilla ? 0.4 : -0.4, giro: 0.03 * w, t })); mochila(c, 560 - 26 * ap, 1290, 1.2, t, { boca: "o", mira: pilla ? w : 1 }); for (const [k, W] of [["#1f1b3d", 40], ["#1d6f66", 24]]) { c.strokeStyle = k; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(610 - 20 * ap, 900); c.quadraticCurveTo(720, 1200, 810, 1420); c.stroke(); }
    if (v > 0.5) for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; texto(c, 590 + 70 * Math.sin(u * 5 + i), 860 - 260 * u, i % 2 ? "♪" : "♫", 92, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * u) }); }
  });
}
