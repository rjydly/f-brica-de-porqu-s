// «How many noticed? The students guessed, about half.» Doce cabezas de frente; Teo piensa y, una a una, la mitad se pone roja con un ojo encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, carota, gente, ojazo, sombra, texto, entra } from "../comun.js";
import { TODA } from "./05-sala.js";
const f = voz.frase(6);
export const empieza = "how@6", CREEN = f.en("guessed"), MITAD = f.en("half");
// La cuadrícula de caras: cuántas se han fijado (de 12) y desde cuándo.
export function caras(c, t, encendida) { for (let i = 0; i < 12; i++) { const x = 180 + (i % 4) * 240, y = 740 + Math.floor(i / 4) * 236, k = encendida(i); e.objeto(c, (c) => e.caja(c, x - 106, y - 104, 212, 212, 30, p.mezclaColor("#6d8fd6", "#ff4b55", k))); c.save(); c.beginPath(); c.roundRect(x - 98, y - 96, 196, 196, 26); c.clip(); p.persona(c, e, { x, suelo: y + 300, alto: 400, quien: TODA[(i * 5 + 1) % 6], pose: "quieto", cara: k > 0.5 ? "susto" : "normal", mira: k > 0.5 ? 0 : i % 2 ? 1 : -1, miraY: k > 0.5 ? 1 : 0, giro: 0.05 * Math.sin(t * 4 + i), t: t + i * 0.4 }); c.restore(); } }
export const ORDEN = [5, 2, 8, 3, 10, 0];
export function pinta(c, t) {
  const w = Math.sin(t * 6), T = (i) => p.mezcla(CREEN, MITAD, ORDEN.indexOf(i) / 6);
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.08], [CREEN, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#2f3f7c"; c.fillRect(-900, -900, 2900, 3700); caras(c, t, (i) => (ORDEN.includes(i) && t > T(i) ? p.rango(t, T(i), T(i) + 0.12) : 0)); const r = gente(c, { ...TEO, ropa: "#ffffff", franja: "#ffffff" }, { x: 330, suelo: 2210, alto: 900, pose: "quieto", cara: t > CREEN ? "preocupado" : "duda", mira: 0.6, miraY: -1, giro: 0.05 * w, t, manoD: [430, 1650] }); carota(c, r.pecho[0], r.pecho[1] + 34, 0.76, t, { boca: "risa", mira: w }); if (t < CREEN) texto(c, 770, 1640, "?", 330, { color: "#ffe27a", contorno: "#1f1b3d", k: 1 + 0.06 * w, ang: 0.1 * w }); else texto(c, 770, 1640, `${Math.round(50 * p.rango(t, CREEN, MITAD))}%`, 230, { color: "#ff5c6c", contorno: "#fff", k: 1 + 0.18 * p.latido(t, MITAD, 0.25) });
  });
}
