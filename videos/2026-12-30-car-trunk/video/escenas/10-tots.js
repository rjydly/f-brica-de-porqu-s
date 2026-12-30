// «They got out. And she didn't stop until every new American car with a trunk had one.» La madre con el tirador en alto; detrás, los coches se encienden uno a uno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, MARE, tirador, cul, sombra, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "they@10", FORA = f.en("out"), PARAR = f.en("stop"), TOTS = f.en("every");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd23f", "#fbc92f", 2030, "#d99a2a"); const n = t > TOTS - 0.3; for (let i = 0; i < 6; i++) { const T = TOTS - 0.2 + i * 0.13, k = entra(t, T); if (k > 0) { const x = 170 + (i % 3) * 370, y = 1330 + Math.floor(i / 3) * 270; cul(c, x, y, 0.38 * k, { col: ["#ff5c5c", "#4c8dff", "#2fae6b", "#ff8f3f", "#a895ff", "#38c6c6"][i] }); if (t > T + 0.12) tirador(c, x, y - 150, 0.36, t, 1); } } const b = 14 * Math.abs(Math.sin(t * 5)); sombra(c, 540, 2106, 190); const r2 = gente(c, MARE, { x: 540, suelo: 2100 - (n ? b : 0), alto: n ? 780 : 1000, pose: "arriba", cara: n ? "contento" : "listo", t }); if (r2.manoD) tirador(c, r2.manoD[0] + 8, r2.manoD[1] - 30, 0.75, t, 1); const i = n ? 2 : t > PARAR - 0.3 ? 1 : 0; letrero(c, 540, 850, ["they got OUT", "she DIDN'T stop", "EVERY new car"][i], [130, 116, 126][i], { fondo: ["#fff", "#ff9ec2", "#9dff6a"][i], k: entra(t, [FORA - 0.15, PARAR - 0.2, TOTS - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
