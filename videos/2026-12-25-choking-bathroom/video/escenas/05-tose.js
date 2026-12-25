// «Can you cough? Then cough. Loud. Ugly. Like an old car.» Samir tose y todo salta; al final le sale humo y pasa un coche viejo tosiendo igual que él.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, estallido, gente, mesa, ojos, resto, texto, tiembla, tos } from "../comun.js";
const f = voz.frase(5);
export const empieza = "can@5", TOSE = f.en("cough", 2), FUERTE = f.en("loud"), FEO = f.en("ugly"), COCHE = f.en("car");
export function pinta(c, t) {
  const G = [TOSE, FUERTE, FEO, COCHE], s = Math.max(...G.map((T) => p.latido(t, T + 0.1, 0.35))), v = p.suaviza(p.rango(t, FEO + 0.2, COCHE)), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540 + 14 * s * Math.sin(t * 80), y: 1150, zoom: p.recorrido([[f.desde, 1.12], [TOSE, 1.02], [f.hasta + 0.4, 1]])(t) + 0.03 * s }, () => {
    resto(c, t); const x = p.mezcla(480, 330, v); gente(c, SAMIR, { x, suelo: 2100, alto: 1080, pose: t > TOSE - 0.1 ? "jarras" : "quieto", cara: t > TOSE - 0.1 ? "dolor" : "duda", mira: 1, giro: 0.06 + 0.14 * s, t, tinte: ["#c04aa0", 0.3 * (1 - v)] }); if (t > TOSE) tos(c, x + 250, 1450, t); if (v > 0) e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(1500, 760, v), 1960); c.rotate(0.03 * Math.sin(t * 30)); c.scale(0.86, 0.86 * (1 + 0.05 * s)); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, -200); g.lineTo(-90, -370); g.lineTo(150, -370); g.lineTo(210, -200); g.closePath(); }, "#9fc3b0"); e.caja(c, -300, -220, 610, 160, 50, "#7fae98"); e.caja(c, 60, -190, 120, 60, 6, "#c98a52"); for (const q of [-180, 190]) { e.bola(c, q, -50, 72, "#2b2a45"); e.bola(c, q, -50, 30, "#c5cbdd"); } ojos(c, -200, -160, 0.95, t, { boca: s > 0.3 ? "o" : "mal", mira: -1, cejas: -0.7 }); c.restore(); }); if (v > 0.6) for (let i = 0; i < 6; i++) { const u = (t * 1.1 + i / 6) % 1; c.save(); c.globalAlpha = 0.8 * (1 - u); c.fillStyle = "#6f7690"; p.circulo(c, 560 + 40 * Math.sin(i * 3), 1660 - 300 * u, 30 + 60 * u); c.fill(); c.restore(); } [["COUGH", TOSE], ["LOUD", FUERTE], ["UGLY", FEO]].forEach(([q, T], i) => { const fin = i < 2 ? [FUERTE, FEO][i] : COCHE - 0.2; if (t > T - 0.05 && t < fin) texto(c, 600, 860, q, 190 + i * 14, { color: ["#fff", "#ffe04a", "#8fe05c"][i], contorno: "#1f1b3d", k: p.rebota(p.rango(t, T - 0.05, T + 0.1)), ang: [-0.06, 0.05, -0.08][i] + 0.03 * Math.sin(t * 30) }); });
  });
}
