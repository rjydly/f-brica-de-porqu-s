// «So, how do you cross a flooded road? You don't. You turn around.» El coche da media vuelta de golpe siguiendo una flecha enorme.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, coche, conduce, BRU, lluvia, cielo, corriente, carretera, polvo, letrero, flecha } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", COMO = f.en("cross"), NO = f.en("don't"), MEDIA = f.en("around");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [NO, 1.06], [MEDIA - 0.2, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const g = t > f.en("you", 2) - 0.05 || t > MEDIA - 0.45, u = p.suaviza(p.rango(t, MEDIA - 0.4, MEDIA + 0.1)), S = Math.cos(u * Math.PI), sx = Math.abs(S) < 0.12 ? 0.12 * Math.sign(S || 1) : S, x = 430 - 700 * p.rango(t, MEDIA + 0.25, FIN + 0.5) ** 2; cielo(c, t, { a: "#a9dcf7", b: "#fff" }); carretera(c, 1850, 760); lluvia(c, t, 16); corriente(c, 1800, t, { x0: 760 }); void g;
    c.save(); c.translate(x, 1856 - 90 * Math.sin(u * 3.14)); c.scale(sx, 1); coche(c, 0, 0, 0.98, t, { boca: u > 0.5 ? "risa" : "raya", cejas: u > 0.5 ? 0.2 : -0.5, mira: 0.8, gira: t * 6, bota: 6, dentro: conduce(BRU, t, { cara: u > 0.5 ? "contento" : "duda" }) }); c.restore(); if (u >= 1) polvo(c, x + 320, 1840, 170, p.rango(t, MEDIA + 0.1, MEDIA + 0.7), { color: "#dfe6f2" });
    if (t > MEDIA - 0.4) { c.save(); c.strokeStyle = "#1f1b3d"; for (const [col, W] of [["#1f1b3d", 104], ["#8fe05c", 76]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "butt"; c.beginPath(); c.arc(540, 1130, 170, 1.45, 1.45 - 3.0 * u - 0.02, true); c.stroke(); } c.restore(); if (u > 0.9) { flecha(c, 540, 962, 120, Math.PI, "#8fe05c", { ancho: 78 }); } } else if (t > NO - 0.1) letrero(c, 540, 900, "you don't", 150, { fondo: "#ff3b4e", color: "#fff", k: entra(t, NO - 0.1), ang: -0.04 }); else letrero(c, 540, 900, "how to cross:", 116, { k: entra(t, COMO - 0.2), ang: 0.02 }); if (t > MEDIA - 0.1) letrero(c, 540, 1400, "turn around", 124, { fondo: "#8fe05c", k: entra(t, MEDIA - 0.1), ang: -0.03 });
  });
}
