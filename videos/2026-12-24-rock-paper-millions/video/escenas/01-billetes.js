// «Two kids won a twenty million dollar deal with rock, paper, scissors.» Dos gemelas sobre una montaña de billetes; sus manos de tijera van cortando los que caen; en «scissors» todos se parten.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GEMA, GEMB, billete, confeti, gemela, mano, texto, estallido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MILLON = f.en("twenty"), PIEDRA = f.en("rock"), PAPEL = f.en("paper"), TIJERA = f.en("scissors");
export function pinta(c, t) {
  const w = Math.sin(t * 9), g = t < PIEDRA ? "tijera" : t < PAPEL ? "piedra" : t < TIJERA ? "papel" : "tijera", T = t < PIEDRA ? 0 : t < PAPEL ? PIEDRA : t < TIJERA ? PAPEL : TIJERA, golpe = p.latido(t, T + 0.06, 0.2), k = p.rebota(p.rango(t, MILLON - 0.05, MILLON + 0.2)) * (1 - p.rango(t, PIEDRA - 0.25, PIEDRA - 0.1));
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[0, 1.12], [MILLON, 1], [PIEDRA - 0.1, 1.04], [TIJERA, 1.1], [f.hasta + 0.4, 1.18]])(t) + 0.03 * golpe }, () => {
    e.fondo(c, { rayos: t * 10 }); for (let i = 0; i < 16; i++) { const u = (t * 0.42 + i / 16) % 1, X = 40 + ((i * 263) % 1010); billete(c, X + 40 * Math.sin(t * 3 + i), 300 + 1300 * u, 0.86, Math.sin(t * 4 + i) * 0.6, t > TIJERA || (i % 3 === 0 && u > 0.35) ? 1 : 0); }
    for (let k = 0; k < 6; k++) for (let i = 0; i < 9 - k; i++) billete(c, 540 + (i - (8 - k) / 2) * 158 + 10 * Math.sin(k * 3 + i), 1980 - k * 74, 1.14, 0.16 * Math.sin(i * 7 + k * 5)); 
    for (const [q, quien] of [[-1, GEMA], [1, GEMB]]) { const x = 540 + q * 175, S = 1640 - 34 * Math.abs(Math.sin(t * 8 + (q > 0 ? 1.2 : 0))); gemela(c, quien, { x, suelo: S, alto: 700, pose: "quieto", cara: t > TIJERA ? "contento" : "listo", giro: q * 0.05 + 0.03 * w, mira: q * 0.3, t: t + q, [q < 0 ? "manoI" : "manoD"]: [x + q * 130, S - 480] }); mano(c, x + q * 200, S - 560 - 70 * golpe, 0.78, t, g, { ang: q * 0.2 + 0.06 * w, manga: quien.ropa, lado: q, brazo: 230, corta: g === "tijera" ? 0.5 + 0.5 * Math.sin(t * 16) : 0 }); }
    if (k > 0.02) { estallido(c, 540, 700, 420, p.rango(t, MILLON, MILLON + 0.24), "#ffffff"); texto(c, 540, 700, "$20,000,000", 170, { color: "#7dffb0", contorno: "#1f1b3d", k, ang: -0.04 }); } confeti(c, t, TIJERA);
  });
}
