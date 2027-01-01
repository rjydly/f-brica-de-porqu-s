// «Zip up. Hoods on. Hands inside your jacket. And sit close. Very close.» Cremalleras, capuchas, manos dentro; los dos muy pegados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, neu, serra, cable, cadira, germans, corazones, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "zip@10", ZIP = f.en("Zip"), CAPUTXA = f.en("Hoods"), MANS = f.en("Hands"), PROP = f.en('close'), MOLT = f.en('close', 2);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PROP, 1.06], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.llega(p.rango(t, PROP - 0.3, MOLT)), hood = t > CAPUTXA - 0.05, m = t > MANS; serra(c, t, { h: 0, y: 2010 }); c.fillStyle = "rgba(50,60,160,0.45)"; c.fillRect(-900, -900, 2900, 3900); cable(c, 540, 1010); cadira(c, 540, 1010, 1.05, t, { ang: 0.01 * Math.sin(t) }, (c) => { if (hood) { const k = p.rebota(p.rango(t, CAPUTXA - 0.05, CAPUTXA + 0.2)), a = 150 - 40 * u; for (const [X, Y, R, col] of [[-a + 6, -258, 196, "#1f52b0"], [a + 6, -206, 156, "#e8961e"]]) e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, X, Y, R * k, R * 1.04 * k), col)); } germans(c, t, { junts: u, cap: hood, g: { cara: u > 0.5 ? "contento" : "listo", mira: u > 0.5 ? 0.5 : 0, giro: 0.06 * u, ...(m ? { manoI: [-190 + 40 * u, -30], manoD: [-130 + 40 * u, -30] } : {}) }, k: { cara: u > 0.5 ? "contento" : "preocupado", mira: -0.5, giro: -0.1 * u, ...(m ? { manoI: [130 - 40 * u, -40], manoD: [185 - 40 * u, -40] } : {}) } }); const a = 150 - 40 * u; if (m) e.objeto(c, (c) => { e.caja(c, -a - 70, -64, 140, 66, 26, "#2f6fd8"); e.caja(c, a - 44, -66, 110, 56, 24, "#ffb52e"); }); const z = p.rango(t, ZIP, ZIP + 0.4); c.fillStyle = "#fff"; if (t > ZIP && !m) { c.fillRect(-a - 6, 20 - 150 * z, 12, 150 * z); p.circulo(c, -a, 20 - 150 * z, 15); c.fill(); } }); if (u > 0.5) corazones(c, 540, 1200, t, { n: 4, ancho: 700, alto: 160 }); neu(c, t, 30); const i = u > 0 ? 3 : t > MANS - 0.15 ? 2 : hood ? 1 : 0; letrero(c, 540, 850, ["ZIP UP", "HOODS ON", "hands INSIDE", "sit CLOSE"][i], [190, 160, 132, 160][i], { fondo: ["#fff", "#ffd23f", "#fff", "#ff9ec2"][i], k: entra(t, [ZIP + 0.02, CAPUTXA - 0.05, MANS - 0.15, PROP - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
