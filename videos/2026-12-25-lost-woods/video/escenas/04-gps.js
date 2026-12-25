// «Scientists tracked people with GPS. They crossed their own path, and had no idea.» La pantalla del GPS se llena de garabatos; Samir, científico, mira y se rasca la barba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fondo, gente, letrero, ojos, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "scientists@4", GPS = f.en("gps"), CRUZA = f.en("crossed"), IDEA = f.en("idea");
export function pinta(c, t) {
  const u = p.rango(t, f.desde + 0.1, f.hasta - 0.2), w = Math.sin(t * 5), P = (q) => { const a = q * 15 - 2; return [560 + (120 + 150 * Math.sin(q * 5.2)) * Math.cos(a) + 70 * Math.sin(q * 9), 1150 + (90 + 90 * Math.cos(q * 4.1)) * Math.sin(a * 1.1) + 40 * Math.cos(q * 7)]; };
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.04], [GPS, 1], [CRUZA, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#cfe0ff", "#c2d6fb", 1880, "#8f9fc8"); e.objeto(c, (c) => { e.caja(c, 130, 790, 820, 690, 50, "#2b2a45"); e.caja(c, 170, 830, 740, 610, 24, "#1f4a3a"); }); c.save(); c.beginPath(); c.roundRect(176, 836, 728, 598, 22); c.clip(); c.strokeStyle = "rgba(140,255,190,0.2)"; c.lineWidth = 4; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(170 + i * 70, 830); c.lineTo(170 + i * 70, 1440); c.moveTo(170, 830 + i * 60); c.lineTo(910, 830 + i * 60); c.stroke(); } c.strokeStyle = "#8fff9c"; c.lineWidth = 14; c.lineCap = c.lineJoin = "round"; c.beginPath(); for (let i = 0; i <= 160 * u; i++) c.lineTo(...P(i / 160)); c.stroke(); c.restore(); const [x, y] = P(u); e.objeto(c, (c) => e.bola(c, x, y, 40, "#ff7a3d")); ojos(c, x, y - 4, 0.34, t, { boca: "feliz" }); if (t > CRUZA) { const k = p.latido((t - CRUZA) % 0.7, 0.1, 0.2), [a, b] = P(0.3); c.strokeStyle = "#ff5c6c"; c.lineWidth = 12; p.circulo(c, a, b, 50 + 26 * k); c.stroke(); } sombra(c, 540, 2006, 170); gente(c, { ...SAMIR, ropa: "#ffffff", franja: "#dfe7f5", gafas: true }, { x: 540, suelo: 2090, alto: 720, pose: "piensa", cara: "duda", mira: p.rango(x, 200, 900) * 1.6 - 0.8, miraY: -0.8, giro: 0.03 * w, t }); if (t > IDEA - 0.35) letrero(c, 815, 1790, "new trail!", 72, { fondo: "#8fff9c", k: p.rebota(p.rango(t, IDEA - 0.35, IDEA - 0.1)), ang: 0.05 });
  });
}
