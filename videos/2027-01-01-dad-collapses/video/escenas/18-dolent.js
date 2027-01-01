// «It's a terrible joke. Everybody cries.» El chiste es malísimo: todos ríen, lloran y lo abrazan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, FILLA, GERMA, PARE, cuina, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(18);
export const empieza = "it's@18", DOLENT = f.en("terrible"), PLORA = f.en("cries");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    cuina(c, t, { a: "#ffd0d8" }); const b = (i) => 14 * Math.abs(Math.sin(t * 7 + i)); sombra(c, 540, 2130, 380); gente(c, PARE, { x: 540, suelo: 2120 - b(0), alto: 1130, pose: "quieto", cara: "feliz", giro: 0.03 * Math.sin(t * 6), t }); gente(c, FILLA, { x: 270, suelo: 2140 - b(1), alto: 760, pose: "quieto", cara: "feliz", mira: 0.7, giro: 0.08, t, manoD: [440, 1800] }); gente(c, GERMA, { x: 820, suelo: 2140 - b(2), alto: 760, pose: "quieto", cara: "feliz", mira: -0.7, giro: -0.08, t, manoI: [650, 1800] }); if (t > PLORA - 0.5) for (let i = 0; i < 8; i++) { const q = (t * 1.0 + i / 8) % 1, d = i % 2 ? 1 : -1, x0 = [270, 820][Math.floor(i / 2) % 2]; c.fillStyle = "rgba(110,190,255," + (1 - q) + ")"; p.circulo(c, x0 + d * (80 + 130 * q), 1420 - 90 * q + 260 * q * q, 16); c.fill(); } corazones(c, 540, 1180, t, { n: 7, ancho: 820, alto: 240 }); letrero(c, 540, 850, t > PLORA - 0.3 ? "everybody CRIES" : "TERRIBLE joke", t > PLORA - 0.3 ? 110 : 124, { fondo: t > PLORA - 0.3 ? "#ff9ec2" : "#fff", k: entra(t, t > PLORA - 0.3 ? PLORA - 0.25 : DOLENT - 0.15), ang: 0.03 });
  });
}
