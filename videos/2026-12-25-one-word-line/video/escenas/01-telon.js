// «One word can get you to the front of the line. And you already use it every day.» Teo, al final de una cola eterna, suelta la palabra (tapada con un pitido): la cola se abre como un telón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, TEO, bocadillo, confeti, gente, letrero, polvo, rayos, sombra, estallido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PALABRA = f.en("word"), DELANTE = f.en("front"), COLA_T = f.en("line"), DIA = f.en("day");
export function pinta(c, t) {
  const a = p.suaviza(p.rango(t, DELANTE - 0.3, COLA_T - 0.05)), v = p.suaviza(p.rango(t, COLA_T, COLA_T + 1.1)), w = Math.sin(t * 7), y = p.mezcla(2000, 1560, v), alto = p.mezcla(960, 640, v), anda = v > 0 && v < 1;
  p.pantalla(c, { x: 540, y: p.mezcla(1130, 1080, v), zoom: p.recorrido([[0, 1.1], [PALABRA, 1], [COLA_T, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, "#6cc6e8", "#7bd0ee", 1000); c.fillStyle = "#4a9cc4"; c.beginPath(); c.moveTo(-900, 2900); c.lineTo(-900, 1900); c.lineTo(400, 1080); c.lineTo(680, 1080); c.lineTo(2000, 1900); c.lineTo(2000, 2900); c.closePath(); c.fill(); e.objeto(c, (c) => { e.caja(c, 330, 900, 420, 230, 20, "#ff8f5c"); e.caja(c, 290, 860, 500, 80, 20, "#ff5c6c"); }); for (let i = 0; i < 7; i++) { const u = i / 6, s = p.mezcla(0.42, 1, u * u), q = i % 2 ? 1 : -1, x = p.mezcla(600 + q * (50 + 170 * u), 540 + q * p.mezcla(230, 560, u * u), a), Y = p.mezcla(1180, 1790, u); sombra(c, x, Y + 5, 150 * s); gente(c, COLA[i % 6], { x, suelo: Y - 26 * Math.sin(Math.PI * a), alto: 860 * s, pose: a > 0 && a < 1 ? "camina" : a >= 1 ? "saluda" : "quieto", cara: a >= 1 ? "contento" : t > PALABRA + 0.1 ? "susto" : "normal", mira: a >= 1 ? -q : t > PALABRA + 0.1 ? -1 : 0, giro: 0.04 * Math.sin(t * 5 + i), t: t + i * 0.3 }); } const X = p.mezcla(p.mezcla(280, 500, a), 540, v); sombra(c, X, y + 5, alto * 0.18); if (anda) polvo(c, X, y, 200, (t * 2.4) % 1); gente(c, TEO, { x: X, suelo: y, alto, pose: anda ? "camina" : v >= 1 ? "arriba" : "quieto", ritmo: 1.2, cara: v >= 1 ? "feliz" : "contento", mira: a > 0 ? 0 : 1, giro: 0.05 * w, t, manoD: a < 0.05 ? [400, 1560 + 12 * w] : undefined }); if (t > PALABRA - 0.12 && v < 0.2) { bocadillo(c, 640, 830, "BLEEP", 150, p.rebota(p.rango(t, PALABRA - 0.12, PALABRA + 0.05)) * (1 - v * 5), { ang: -0.05 + 0.02 * Math.sin(t * 30), col: "#ffe27a" }); } if (v > 0.9) confeti(c, 540, 1100, 500, t, COLA_T + 1);
  });
}
