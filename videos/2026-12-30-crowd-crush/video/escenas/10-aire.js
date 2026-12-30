// «Don't scream. Save your air.» La boca que grita gasta el aire del medidor; la cierra y el medidor se para.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, letrero, prohibido, IRIS } from "../comun.js";
const f = voz.frase(10);
export const empieza = "don't@10", CRIDIS = f.en("scream"), AIRE = f.en("air");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a3a94", "#443489"); const n = t > f.en("save") - 0.05; sombra(c, 400, 2126, 220); gente(c, IRIS, { x: 390, suelo: 2120, alto: 1080, pose: "quieto", cara: n ? "listo" : "grito", mira: 0.3, t, manoI: [310, 1650], manoD: [470, 1650] }); const h = n ? 0.42 : 0.9 - 0.48 * p.rango(t, f.desde, f.en("save")); e.objeto(c, (c) => e.caja(c, 770, 1130, 190, 880, 95, "#fff")); c.save(); c.beginPath(); c.roundRect(792, 1152, 146, 836, 73); c.clip(); c.fillStyle = "#dfeaff"; c.fillRect(780, 1140, 180, 860); c.fillStyle = n ? "#8fe05c" : "#4cc3ff"; c.beginPath(); c.moveTo(780, 2000); c.lineTo(780, 1988 - 836 * h + 10 * w); c.quadraticCurveTo(865, 1968 - 836 * h - 10 * w, 950, 1988 - 836 * h + 10 * w); c.lineTo(950, 2000); c.fill(); for (let i = 0; i < 5; i++) { const q = (t * 0.6 + i / 5) % 1; c.fillStyle = "rgba(255,255,255,0.6)"; p.circulo(c, 830 + (i % 3) * 34, 1980 - 836 * h * q, 10); c.fill(); } c.restore(); if (!n) prohibido(c, 390, 1450, 200, entra(t, CRIDIS - 0.05)); letrero(c, 540, 850, n ? "SAVE your air" : "DON'T scream", 126, { fondo: n ? "#8fe05c" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, n ? f.en("save") : f.desde + 0.05), ang: n ? 0.03 : -0.03 });
  });
}
