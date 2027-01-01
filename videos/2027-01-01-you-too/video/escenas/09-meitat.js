// «They were sure that half the room noticed.» Lo que él cree: media aula mirándolo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, careta, letrero, NORA, TEO, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(9);
export const empieza = "they@9", SEGUR = f.en("sure"), MEITAT = f.en("half"), NOTA = f.en("noticed");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#4a43a0"; c.fillRect(-900, -900, 2900, 3900); const L = [NORA, LOLA, SAMIR, IRIS, ABUELO, TEO]; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const X = 150 + i * 260, Y = 1330 + j * 222, k = j * 4 + i, on = (i + j) % 2 === 0 && t > MEITAT - 0.15 + k * 0.03; if (on) { c.fillStyle = "rgba(255,210,63,0.9)"; p.circulo(c, X, Y - 118, 106 + 5 * Math.sin(t * 6 + k)); c.fill(); } gente(c, L[(k * 5) % 6], { x: X, suelo: Y, alto: 262, pose: on ? "senala" : "quieto", cara: on ? "feliz" : "normal", mira: on ? 0 : 0.5, miraY: on ? 0.5 : 0, t: t + k }); } const h = gente(c, { ...BRUNO, ropa: "#ffe07a", franja: null }, { x: 540, suelo: 2262, alto: 490, pose: "cabeza", cara: "susto", giro: 0.03 * Math.sin(t * 16), t }); careta(c, h, t); letrero(c, 540, 850, t > MEITAT - 0.15 ? "HALF the room" : "they were SURE", t > MEITAT - 0.15 ? 120 : 110, { fondo: t > MEITAT - 0.15 ? "#ffd23f" : "#fff", k: entra(t, t > MEITAT - 0.15 ? MEITAT - 0.1 : SEGUR - 0.15), ang: 0.03 });
  });
}
