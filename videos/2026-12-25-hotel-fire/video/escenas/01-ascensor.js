// «The hotel is on fire. Never take the elevator.» Samir, en albornoz y con maleta, corre hacia el ascensor, que sonríe demasiado; el humo asoma; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { albornoz, ascensor, humo, letrero, maleta, pasillo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FUEGO = f.en("fire"), NUNCA = f.en("never"), ASCENSOR = f.en("elevator");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, -0.4, NUNCA)), X = p.mezcla(-40, 250, u), w = Math.sin(t * 12), bl = 0.5 + 0.5 * Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.12], [FUEGO, 1.02], [NUNCA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    pasillo(c, t); c.fillStyle = `rgba(255,70,50,${0.05 + 0.1 * bl})`; c.fillRect(-900, -900, 2900, 3700); ascensor(c, 750, 1850, 0.88, t, { mira: -0.7, cejas: 0.6, num: "9" }); for (let i = 0; i < 4; i++) { const q = (t * 0.6 + i / 4) % 1; c.globalAlpha = 0.6 * (1 - q); c.fillStyle = "#5a5670"; p.circulo(c, 750 + 60 * Math.sin(i * 2 + t), 1840 - 60 * q, 40 + 60 * q); c.fill(); } c.globalAlpha = 1; maleta(c, X - 170, 2000, 0.74, t, { cejas: -0.8, boca: "o", mira: 0.8, ang: 0.08 * w }); sombra(c, X, 1996, 170); albornoz(c, { x: X, suelo: 1990 - (u < 1 ? 14 * Math.abs(w) : 0), alto: 860, pose: u < 1 ? "corre" : "quieto", cara: "grito", mira: 0.9, giro: 0.08, t }); if (t < NUNCA) letrero(c, 540, 870, "FIRE!", 150, { fondo: "#ff3b4e", color: "#fff", k: 1 + 0.05 * bl, ang: -0.04 }); prohibido(c, 750, 1520, 280, t > ASCENSOR - 0.15 ? p.rebota(p.rango(t, ASCENSOR - 0.15, ASCENSOR + 0.05)) : 0); void humo;
  });
}
