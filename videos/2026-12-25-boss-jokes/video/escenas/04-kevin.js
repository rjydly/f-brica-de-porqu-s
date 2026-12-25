// «You think they’re faking it. Some are. Hi, Kevin.» Primer plano de Kevin: la sonrisa es de papel, pegada con cinta; se despega de un lado y debajo hay cara de lunes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { KEVIN, fondo, gente, letrero, sombra, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "you@4", FINGE = f.en("faking"), KEV = f.en("kevin");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, f.en("some") - 0.1, KEV)), w = Math.sin(t * 5), s = 0.5 * Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [FINGE, 1.05], [KEV - 0.2, 1.08], [KEV, 1.16], [f.hasta + 0.4, 1.2]])(t) }, () => {
    fondo(c, "#ffe08a", "#ffd76a", 1880, "#e8a04c"); sombra(c, 540, 2350, 260); const r = gente(c, KEVIN, { x: 540, suelo: 2380, alto: 1400, pose: "quieto", cara: a > 0.3 ? "preocupado" : "listo", mira: a > 0.3 ? s : 0, giro: 0.015 * w, t }), [x, y] = r.boca; c.save(); c.translate(x - 118, y - 6); c.rotate(1.05 * a + 0.03 * w); c.translate(118, 6); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-120, -54); g.quadraticCurveTo(0, -20, 120, -54); g.quadraticCurveTo(108, 84, 0, 88); g.quadraticCurveTo(-108, 84, -120, -54); g.closePath(); }, "#fff"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-88, -26); g.quadraticCurveTo(0, 4, 88, -26); g.quadraticCurveTo(74, 60, 0, 62); g.quadraticCurveTo(-74, 60, -88, -26); g.closePath(); }, "#a8263c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-78, -20); g.quadraticCurveTo(0, 8, 78, -20); g.lineTo(70, 6); g.quadraticCurveTo(0, 32, -70, 6); g.closePath(); }, "#fff"); }); for (const q of [-1, 1]) { c.save(); c.translate(q * 122, -46); c.rotate(q * 0.5); c.fillStyle = "rgba(200,230,255,0.85)"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 6; c.fillRect(-44, -18, 88, 36); c.strokeRect(-44, -18, 88, 36); c.restore(); } c.restore(); if (t > KEV - 0.15) letrero(c, 540, 900, "hi, Kevin", 118, { fondo: "#8fd0ff", k: p.rebota(p.rango(t, KEV - 0.15, KEV + 0.05)), ang: -0.03 }); else if (t > FINGE - 0.15 && t < f.en("some") - 0.1) letrero(c, 540, 880, "FAKE", 140, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, FINGE - 0.15, FINGE + 0.05)), ang: 0.04 }); void tira;
  });
}
