// «You’re stuck in quicksand. Never pull your leg out.» Teo se hunde de golpe hasta la cintura con un chof; se agarra la pierna y tira con toda el alma: aspa roja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aro, charco, chof, hombre, playa, prohibido, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, NUNCA = f.en("never"), TIRA = f.en("pull");
export function pinta(c, t) {
  const cae = p.rango(t, 0, 0.22), h = 330 * cae * cae + 40 * p.rango(t, 0.3, NUNCA), tira = p.rango(t, NUNCA - 0.1, NUNCA + 0.1), s = 34 * Math.abs(Math.sin(t * 8)) * tira, w = Math.sin(t * 9), [a, b] = tiembla(t, 0.18, 0.4, 34), k = t > TIRA - 0.05 ? p.rebota(p.rango(t, TIRA - 0.05, TIRA + 0.15)) : 0;
  p.pantalla(c, { x: 540 + a, y: 1120 + b, zoom: p.recorrido([[0, 1.02], [0.25, 1.1], [NUNCA, 1.06], [f.hasta + 0.4, 1.24]])(t) }, () => {
    playa(c, t); charco(c, 540, 1690, 470, t, (c) => hombre(c, { x: 540 + 6 * w, suelo: 1720 + h - s, alto: 960, pose: tira ? "quieto" : "cae", cara: tira ? "dolor" : "susto", giro: 0.08 * w, t, ...(tira ? { manoI: [450, 1600 - s * 0.6], manoD: [630, 1600 - s * 0.6] } : {}) })); aro(c, 540, 1690, 200, t); chof(c, 540, 1660, 430, p.rango(t, 0.12, 0.9)); if (tira) for (let i = 0; i < 6; i++) { const u = (t * 2 + i / 6) % 1, q = i % 2 ? 1 : -1; c.strokeStyle = "#4cc9f0"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(540 + q * (190 + 90 * u), 1080 - 60 * u + i * 26); c.lineTo(540 + q * (220 + 90 * u), 1066 - 60 * u + i * 26); c.stroke(); } prohibido(c, 810, 900, 118, k);
  });
}
