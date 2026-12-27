// «It already pulls to one side. Like the shopping cart with the bad wheel.» Mitad y mitad: el coche tira hacia un lado y el carrito del súper, con su rueda loca, igual.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, entra, LOL, goma, coixo, via, sombra, letrero, flecha } from "../comun.js";
const f = voz.frase(6);
export const empieza = "it@6", LADO = f.en("side"), CARRO = f.en("cart"), MALA = f.en("wheel");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [LADO, 1.05], [CARRO, 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("like") - 0.1, d = 120 * Math.sin(t * 2.6); if (!n) { via(c, t, 1.2); coixo(c, 440 + d, 2010, 1.1, t, { gira: t * 14, ang: 0.04 + 0.03 * w, mira: 0.9, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 470, cara: "susto", mira: 0.6, giro: 0.16, t }) }); flecha(c, 540, 1300, 300 + 30 * w, 0.25, "#ff5c5c", { ancho: 90, k: entra(t, f.en("already")) }); return; } fondo(c, "#c8f0e4", "#b8e8d8", 1960, "#8fb8c8"); e.objeto(c, (c) => { for (let i = 0; i < 3; i++) { e.caja(c, -60, 1020 + i * 230, 1200, 34, 8, "#c98a4c"); for (let j = 0; j < 9; j++) e.caja(c, -20 + j * 130 - ((t * 200) % 130), 900 + i * 230 + (j % 2) * 24, 84, 120 - (j % 2) * 24, 12, ["#ff5c5c", "#ffd23f", "#5cc0ff", "#8fe05c"][(i + j) % 4]); } }); const X = 590 + d; sombra(c, X, 2060, 280); gente(c, LOL, { x: X - 370, suelo: 2050, alto: 980, pose: "empuja", cara: "enfado", mira: 0.8, giro: 0.14 + 0.05 * w, t }); e.objeto(c, (c) => { tira(c, [X - 230, 1530, X - 170, 1600, X - 90, 1900], 22, "#8a92ab"); tira(c, [X - 90, 1900, X + 260, 1900], 22, "#8a92ab"); e.pieza(c, (g) => p.poligonoRedondo(g, [[X - 180, 1600], [X + 330, 1560], [X + 270, 1840], [X - 110, 1840]], 16), "#dfe6f2"); for (const q of [X - 70]) e.bola(c, q, 1980, 48, "#2b2a45"); }); c.strokeStyle = "#8a92ab"; c.lineWidth = 8; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(X - 110 + i * 76, 1600 - i * 6); c.lineTo(X - 70 + i * 60, 1836); c.stroke(); } goma(c, X + 240, 2040, 0.42, t, { boca: "risa", cejas: 0.8, mira: Math.sin(t * 9), ang: 0.4 * Math.sin(t * 16) }); letrero(c, 540, 850, t > MALA - 0.3 ? "the BAD wheel" : "same energy", 116, { fondo: t > MALA - 0.3 ? "#ffd23f" : "#fff", k: entra(t, t > MALA - 0.3 ? MALA - 0.3 : f.en("like") - 0.05), ang: -0.03 });
  });
}
