// «But wait. In one study, people listened to a bunch of voices. And their own voice was hidden in there.» El laboratorio: voluntarios con cascos y una pared de voces; una es la suya.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, ona, auric, sombra, letrero, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(9);
export const empieza = "but@9", ESPERA = f.en("wait"), ESTUDI = f.en("study"), VEUS = f.en("voices"), AMAGADA = f.en("hidden");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AMAGADA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fc3e8", "#86bae0", 2060, "#5f93bd"); const n = t > AMAGADA - 0.3, L = [["#ff8f3f", 220, 1050], ["#2fae6b", 540, 1050], ["#ff5c8a", 860, 1050], ["#7a5cff", 220, 1225], ["#ffd23f", 540, 1225], ["#38c6c6", 860, 1225]]; L.forEach(([col, x, y], i) => { const k = entra(t, VEUS - 0.5 + i * 0.08); if (k <= 0) return; const jo = n && i === 4, q = jo ? 1.12 + 0.04 * Math.sin(t * 8) : 1; c.save(); c.translate(x, y); c.scale(k * q, k * q); e.objeto(c, (c) => e.caja(c, -140, -74, 280, 148, 26, "#fff")); ona(c, 0, 0, 220, 100, t + i, { n: 11, col }); c.restore(); if (jo) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 14; c.beginPath(); c.roundRect(x - 172, y - 100, 344, 200, 40); c.stroke(); } }); [[SAMIR, 190, 730], [JO, 540, 740], [LOLA, 890, 730]].forEach(([Q, x, H], i) => { sombra(c, x, 2136, 130); const h = gente(c, Q, { x, suelo: 2130, alto: H, pose: i === 1 ? "piensa" : "quieto", cara: ["contento", "listo", "duda"][i], miraY: -0.5, mira: 0.4 * Math.sin(t * 2 + i), giro: 0.03 * Math.sin(t * 5 + i), t: t + i }); auric(c, h, ["#ffd23f", "#ff5c8a", "#4c8dff"][i]); }); const i = n ? 2 : t > ESTUDI - 0.2 ? 1 : 0; letrero(c, 540, 850, ["but WAIT", "a real STUDY", "yours is HIDDEN"][i], [180, 134, 112][i], { fondo: i === 2 ? "#ffd23f" : "#fff", k: entra(t, [ESPERA - 0.1, ESTUDI - 0.15, AMAGADA - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
