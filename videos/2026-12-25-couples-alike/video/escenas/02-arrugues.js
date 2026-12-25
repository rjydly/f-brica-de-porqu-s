// «For years, science had a beautiful answer. You laugh at the same jokes, so you get the same wrinkles.» La ciencia, con bata, enseña un corazón; la pareja, ya con canas, se ríe y las arrugas salen a la vez.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, ELLA, SAMIR, arrugas, cana, corazones, fondo, gente, lazo, letrero, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "for@2", CIENCIA = f.en("science"), RIE = f.en("laugh"), ARRUGA = f.en("wrinkles");
export function pinta(c, t) {
  const n = t > f.en("you") - 0.12, k = p.rango(t, f.en("so") - 0.2, ARRUGA + 0.2), w = Math.sin(t * 14), h = p.latido((t * 1.6) % 1, 0.3, 0.3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CIENCIA, 1.02], [f.en("you") - 0.12, 1.06], [f.en("you"), 1], [ARRUGA, 1.1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (!n) { rayos(c, t, "#ffc2d6", "#ffb3cc", 1500); c.fillStyle = "#e07a9c"; c.fillRect(-900, 1960, 2900, 900); sombra(c, 260, 1996, 180); gente(c, { ...SAMIR, ropa: "#ffffff", franja: "#dfe6f2", gafas: true }, { x: 260, suelo: 1990, alto: 900, pose: "senala", cara: "contento", mira: 0.8, giro: 0.02 * w * 0.4, t, manoD: [540, 1510] }); c.save(); c.translate(780, 1480); c.scale(1 + 0.1 * h, 1 + 0.1 * h); e.objeto(c, (c) => e.pieza(c, (g) => p.corazon(g, 0, 0, 380), "#ff4f7a")); texto(c, 0, 10, "=", 200, { color: "#fff" }); c.restore(); if (t > CIENCIA - 0.2) letrero(c, 540, 880, "SCIENCE", 130, { k: p.rebota(p.rango(t, CIENCIA - 0.2, CIENCIA)), ang: -0.03 }); return; } fondo(c, "#ffd9b0", "#ffcf9e", 2100, "#c98a5c"); const b = 16 * Math.abs(w); for (const [Q, x, q] of [[cana(EL), 285, 1], [cana(ELLA), 795, -1]]) { const r = gente(c, Q, { x, suelo: 2330 - b, alto: 1130, pose: "quieto", cara: "contento", mira: 0.5 * q, giro: 0.06 * q * w, t }); arrugas(c, r, k); if (q < 0) lazo(c, r); } if (t > RIE - 0.1) { c.save(); for (let i = 0; i < 6; i++) { const q = (t * 0.9 + i / 6) % 1; c.globalAlpha = 1 - q; texto(c, 540 + (i % 2 ? 1 : -1) * (60 + 330 * q), 1220 - 230 * q, "HA", 76, { color: "#fff", contorno: "#1f1b3d", ang: 0.2 * w }); } c.restore(); } if (t > ARRUGA - 0.2) letrero(c, 540, 860, "matching set", 112, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, ARRUGA - 0.2, ARRUGA)), ang: 0.03 }); void corazones;
  });
}
