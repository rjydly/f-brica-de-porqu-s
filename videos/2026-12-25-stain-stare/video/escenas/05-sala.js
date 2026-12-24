// «And sent them into a room full of people.» Una puerta se abre de golpe; al otro lado, treinta cabezas; Teo traga saliva y lo empujan dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, carota, estallido, fondo, gente, sombra, tiembla } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", SALA = f.en("room"), GENTES = f.en("people");
export const TODA = ["nora", "iris", "bruno", "lola", "samir", "abuelo"].map((n) => p.GENTE[n]);
export function pinta(c, t) {
  const k = p.suaviza(p.rango(t, SALA - 0.25, SALA + 0.05)), w = Math.sin(t * 7), [a, b] = tiembla(t, SALA, 0.35, 22);
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.16], [SALA, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#7f78c8", "#8780d0", 1800, "#4f4a86"); c.fillStyle = "#ffe3a8"; c.fillRect(120, 740, 840, 1070); c.save(); c.beginPath(); c.rect(120, 740, 840, 1070); c.clip(); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const q = TODA[(i * 5 + j * 2) % 6], g = t > SALA + 0.05 + ((i + j) % 4) * 0.06; p.persona(c, e, { x: 150 + i * 158 + (j % 2) * 40, suelo: 1390 + j * 160 + 9 * Math.sin(t * 5 + i * 2 + j), alto: 560, quien: q, pose: "quieto", cara: g ? "susto" : "normal", mira: g ? 0 : i % 2 ? 1 : -1, miraY: g ? 0.7 : 0, t: t + i * 0.3 }); } c.restore(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; c.strokeRect(120, 740, 840, 1070); e.objeto(c, (c) => { for (const q of [-1, 1]) { const W = 420 * (1 - k) + 16; e.caja(c, q < 0 ? 120 : 960 - W, 740, W, 1070, 8, "#c98a52"); if (k < 0.6) e.bola(c, 540 + q * (30 + 390 * k), 1240, 24, "#ffd23c"); } }); const x = 540 + 14 * w, s = p.suaviza(p.rango(t, GENTES - 0.2, GENTES + 0.2)); sombra(c, x, 2066, 200); const r = gente(c, { ...TEO, ropa: "#ffffff", franja: "#ffffff" }, { x, suelo: 2060 - 80 * s, alto: 900 - 60 * s, pose: "tiembla", cara: k > 0.5 ? "ahogo" : "preocupado", mira: 0.8 * w, t }); carota(c, r.pecho[0], r.pecho[1] + 34, 0.76, t, { boca: "risa", mira: -0.8 * w }); estallido(c, 540, 1200, 700, p.rango(t, SALA - 0.02, SALA + 0.2), "#fff");
  });
}
