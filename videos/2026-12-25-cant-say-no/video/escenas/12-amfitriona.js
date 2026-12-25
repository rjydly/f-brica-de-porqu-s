// «Oh, and the party? The host was hoping somebody would cancel.» La casa de Iris con globos; ella, arreglada, se abre la bata: debajo, pijama; mira el móvil con los dedos cruzados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, confeti, fondo, gente, letrero, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "oh@12", FIESTA = f.en("party"), ESPERA = f.en("hoping"), CANCELA = f.en("cancel");
export function pinta(c, t) {
  const g = t > ESPERA - 0.15, w = Math.sin(t * 5), u = p.rango(t, ESPERA - 0.15, ESPERA + 0.25);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [FIESTA, 1], [ESPERA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffd0a8", "#ffc69a", 1900, "#d98a5c"); const COL = ["#ff5c8a", "#4cc3ff", "#8fe05c", "#ffd23f"]; [[130, 1240], [950, 1200], [240, 1400], [860, 1420]].forEach(([x, y], i) => { const Y = y + 16 * Math.sin(t * 2 + i); c.strokeStyle = "#1f1b3d"; c.lineWidth = 6; c.beginPath(); c.moveTo(x, Y + 90); c.quadraticCurveTo(x + 24, Y + 240, x, 1900); c.stroke(); e.objeto(c, (c) => e.pieza(c, (h) => p.ovalo(h, x, Y, 82, 100), COL[i])); ojos(c, x, Y, 0.85, t + i, { boca: g ? "o" : "feliz", mira: x < 540 ? 0.8 : -0.8 }); }); sombra(c, 540, 2006, 190); c.save(); if (u > 0 && u < 1) { c.translate(540, 0); c.scale(Math.cos(u * 6.283) || 0.01, 1); c.translate(-540, 0); } const r = gente(c, u > 0.5 ? { ...IRI, ropa: "#c8b0ff", franja: "#fff", pantalon: "#c8b0ff" } : { ...IRI, ropa: "#ffd23f", franja: "#ff5c8a" }, { x: 540, suelo: 2000, alto: 920, pose: "quieto", cara: g ? "duda" : "feliz", mira: g ? 0.6 : 0, miraY: g ? 0.5 : 0, giro: 0.04 * w, t, ...(g ? { manoD: [690, 1560] } : {}) }); if (g) e.objeto(c, (c) => { c.save(); c.translate(r.manoD[0] + 10, r.manoD[1] - 40); c.rotate(0.15 + 0.04 * Math.sin(t * 20)); e.caja(c, -46, -90, 92, 170, 18, "#2b2a45"); e.caja(c, -36, -76, 72, 142, 8, "#bfe8ff"); c.restore(); }); c.restore(); void tira; if (!g) confeti(c, 540, 1300, t, f.desde, { n: 30, fuerza: 560 }); letrero(c, 540, 910, t > CANCELA - 0.2 ? "please cancel" : g ? "please..." : "welcome!", 114, { fondo: g ? "#fff" : "#ffd23f", k: p.rebota(p.rango(t, t > CANCELA - 0.2 ? CANCELA - 0.2 : g ? ESPERA - 0.1 : FIESTA - 0.2, (t > CANCELA - 0.2 ? CANCELA - 0.2 : g ? ESPERA - 0.1 : FIESTA - 0.2) + 0.2)), ang: -0.03 });
  });
}
