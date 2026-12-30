// «It was hide and seek. The best hiding spot of your life. And then, click.» Teo se mete en el maletero, encantado; la tapa cae. Clic.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, garatge, cul, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it@2", JOC = f.en("seek"), MILLOR = f.en("best"), CLIC = f.en("click");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CLIC, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    garatge(c, t); const u = p.suaviza(p.rango(t, f.en("and", 2) - 0.1, CLIC)), tapa = 1 - u * u; sombra(c, 560, 2070, 430); cul(c, 560, 2060, 1.12 + 0.03 * p.latido(t, CLIC, 0.3), { tapa: tapa > 0.35 ? 1 : tapa, dins: (c) => gente(c, TEO, { x: 0, suelo: -120, alto: 620, pose: "quieto", cara: "contento", mira: 0.8 * Math.sin(t * 2), t, manoD: t > MILLOR && t < CLIC ? [60, -500] : undefined, giro: 0.04 * w }) }); if (t > CLIC) for (const q of [-1, 1]) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineCap = "round"; for (let i = 0; i < 3; i++) { const v = p.rango(t, CLIC, CLIC + 0.4); if (v < 1) { c.beginPath(); c.moveTo(560 + q * (340 + 40 * v), 1480 - i * 70); c.lineTo(560 + q * (400 + 70 * v), 1450 - i * 84); c.stroke(); } } } const i = t > CLIC - 0.1 ? 2 : t > MILLOR - 0.1 ? 1 : 0; letrero(c, 540, 850, ["hide and seek!", "BEST spot EVER", "click."][i], [122, 108, 170][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [JOC - 0.4, MILLOR - 0.05, CLIC - 0.03][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
