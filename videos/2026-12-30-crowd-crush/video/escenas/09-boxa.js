// «Hands up, in front of your chest. Like a boxer. That's the space your lungs need.» Iris, en guardia de boxeador; un arco protege el espacio para los pulmones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, concert, letrero, flecha, IRIS, BRUNO, SAMIR } from "../comun.js";
const f = voz.frase(9);
export const empieza = "hands@9", AMUNT = f.en("up"), BOXA = f.en("boxer"), ESPAI = f.en("space"), PULM = f.en("lungs");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BOXA, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const s = 24 * Math.sin(t * 2.4), n = t > ESPAI - 0.15; concert(c, t); for (const [Q, x, m] of [[BRUNO, -10, 1], [SAMIR, 1080, -1]]) gente(c, Q, { x: x + s, suelo: 2220, alto: 980, pose: "quieto", cara: "preocupado", mira: m, giro: 0.05 * m, t }); const u = p.llega(p.rango(t, AMUNT - 0.2, AMUNT + 0.2)); const r2 = gente(c, IRIS, { x: 540 + s, suelo: 2280, alto: 1240, pose: "quieto", cara: "listo", mira: 0, giro: 0.02 * Math.sin(t * 2.4), t, manoI: [p.mezcla(380, 450, u) + s, p.mezcla(1950, 1660, u) + 8 * Math.sin(t * 7)], manoD: [p.mezcla(700, 630, u) + s, p.mezcla(1950, 1660, u) - 8 * Math.sin(t * 7)] }); if (n) { const k = entra(t, ESPAI - 0.1), b = 1 + 0.05 * Math.sin(t * 4); c.strokeStyle = "rgba(143,224,92,0.95)"; c.lineWidth = 20; c.setLineDash([46, 26]); c.lineDashOffset = -t * 60; c.beginPath(); p.ovalo(c, 540 + s, 1720, 330 * k * b, 210 * k * b); c.stroke(); c.setLineDash([]); for (const q of [-1, 1]) flecha(c, 540 + s + q * 400, 1720, 110, q > 0 ? 0 : 3.1416, "#8fe05c", { ancho: 60, k }); } const i = n ? 2 : t > BOXA - 0.3 ? 1 : 0; letrero(c, 540, 850, ["HANDS up", "like a BOXER", "room to BREATHE"][i], [146, 126, 104][i], { fondo: ["#fff", "#ffd23f", "#8fe05c"][i], k: entra(t, [AMUNT - 0.2, BOXA - 0.2, ESPAI - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
