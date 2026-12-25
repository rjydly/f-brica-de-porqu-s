// «And don’t catch the snake. Nobody at the hospital wants to meet it.» Teo entra en la sala de espera con la serpiente en brazos, sonriente; el médico y la abuela, subidos a las sillas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NORA, TEO, bocadillo, fondo, gente, serpiente, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", COGE = f.en("catch"), NADIE = f.en("nobody"), CONOCE = f.en("meet");
export function pinta(c, t) {
  const n = t > NADIE - 0.1, w = Math.sin(t * 7), k = p.rebota(p.rango(t, NADIE - 0.1, NADIE + 0.15)), x = p.mezcla(-200, 270, p.suaviza(p.rango(t, f.desde - 0.2, COGE)));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [NADIE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#d6ecff", "#c9e4fb", 1800, "#8fb8d9"); c.fillStyle = "#ff5c6c"; c.fillRect(800, 700, 50, 170); c.fillRect(740, 760, 170, 50); for (const X of [700, 930]) e.objeto(c, (c) => { e.caja(c, X - 95, 1530, 24, 240, 6, "#6f7690"); e.caja(c, X - 95, 1740, 190, 44, 14, "#4c8dff"); for (const q of [-84, 66]) e.caja(c, X + q, 1780, 20, 170, 6, "#6f7690"); }); [[NORA, 700], [ABUELO, 930]].forEach(([q, X], i) => gente(c, i ? { ...q, ropa: "#fff", franja: "#dfe8ff" } : q, { x: X + (n ? 5 * Math.sin(t * 40 + i) : 0), suelo: p.mezcla(1950, 1740, n ? Math.min(1, k) : 0), alto: 700, pose: n ? "cabeza" : "quieto", cara: n ? "grito" : "normal", mira: -1, t: t + i })); sombra(c, x, 2066, 180); const r = gente(c, TEO, { x, suelo: 2060, alto: 1000, pose: x < 260 ? "camina" : "quieto", cara: "contento", mira: 1, giro: 0.04 * w, t, manoD: [x + 160, 1640], manoI: [x + 20, 1680] }); void r; serpiente(c, x + 110, 1690, 0.62, t, { boca: "risa", cejas: 0, largo: 250, alto: 260, onda: 0.5 }); e.objeto(c, (c) => { e.bola(c, x + 160, 1640, 44, "#b97a50"); }); if (t > CONOCE - 0.15) bocadillo(c, 420, 850, "Say hi!", 120, p.rebota(p.rango(t, CONOCE - 0.15, CONOCE + 0.05)), { lado: -1, ang: -0.04 });
  });
}
