// «You burned your hand. Never put ice on it.» Bruno toca la sartén, salta; la mano, roja, con cara; el cubito con capa llega volando; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, cocina, estallido, gente, hielo, letrero, mano, prohibido, rayos, sarten, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, QUEMA = f.en("burned"), NUNCA = f.en("never"), HIELO = f.en("ice");
export function pinta(c, t) {
  const n = t > NUNCA - 0.12, T = 0.22, g = t > T, [dx, dy] = tiembla(t, T, 0.4, 18), w = Math.sin(t * 30);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[0, 1.12], [T, 1.02], [NUNCA - 0.12, 1.08], [NUNCA, 1], [HIELO, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { cocina(c, t, { campana: 0 }); sarten(c, 760, 1500, 0.95, t, { lado: 1, cara: "bien" }); c.strokeStyle = "#ff6a2c"; c.lineWidth = 13; c.lineCap = "round"; for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.moveTo(640 + i * 110, 1440 - 160 * q); c.quadraticCurveTo(666 + i * 110, 1400 - 160 * q, 640 + i * 110, 1360 - 160 * q); c.stroke(); } c.globalAlpha = 1; const h = g ? 120 * Math.abs(Math.sin((t - T) * 7)) * Math.max(0, 1 - (t - T) * 0.8) : 0; sombra(c, 270, 1996, 170); const r = gente(c, BRU, { x: 270, suelo: 1990 - h, alto: 900, pose: "quieto", cara: g ? "grito" : "feliz", mira: 0.8, miraY: g ? 0 : 0.2, giro: g ? -0.08 + 0.02 * w : 0, t, manoD: g ? [500 + 8 * w, 1290] : [560, 1500] }); if (g) { c.fillStyle = "rgba(255,60,60,0.8)"; p.circulo(c, r.manoD[0], r.manoD[1], 34); c.fill(); estallido(c, r.manoD[0], r.manoD[1], 250, p.rango(t, T, T + 0.25), "#ffe04a"); letrero(c, 600, 880, "OW!", 160, { fondo: "#ff5c3d", color: "#fff", k: p.rebota(p.rango(t, T, T + 0.2)), ang: 0.05 }); } return; } rayos(c, t, "#8fd8ff", "#82cef6", 1500); const u = p.llega(p.rango(t, NUNCA - 0.1, HIELO)); mano(c, 330, 1980, 1.15, t, { boca: "o", cejas: -0.8, mira: 0.8, miraY: -0.3 }); hielo(c, p.mezcla(1500, 770, u), p.mezcla(1200, 1800, u), 1.15, t, { capa: 1, mira: -0.8, ang: 0.25 * (1 - u) + 0.04 * Math.sin(t * 5) }); prohibido(c, 770, 1620, 260, t > HIELO - 0.05 ? p.rebota(p.rango(t, HIELO - 0.05, HIELO + 0.15)) : 0); void QUEMA;
  });
}
