// «Third floor. No elevator. And your friend is on the stairs, with your coffee, pointing. Careful.» Samir, bajo el piano, en la escalera; Teo, arriba, con el café, señala.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, piano, cafe, PX, PY, escala, letrero, TEO, SAMIR } from "../comun.js";
const f = voz.frase(13);
export const empieza = "third@13", TERCER = f.en("Third"), ASC = f.en("elevator"), CAFE = f.en("coffee"), COMPTE = f.en("Careful");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAFE, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    escala(c); const u = p.rango(t, f.desde, FIN), s = 5 * Math.sin(t * 17), X = 300 + 60 * u, Y = 2080 - (X - 15) / PX * PY - 6; gente(c, SAMIR, { x: X, suelo: Y, alto: 720, pose: "quieto", cara: t > COMPTE - 0.1 ? "enfado" : "dolor", sudor: true, mira: 0.7, miraY: -0.3, giro: 0.02 * Math.sin(t * 17), t, manoI: [X - 130, Y - 380], manoD: [X + 130, Y - 390] }); piano(c, X, Y - 640 + s, 0.72, -0.12 + 0.02 * Math.sin(t * 5)); const TX = 890, TY = 1590; gente(c, TEO, { x: TX, suelo: TY, alto: 620, pose: "senala", cara: "listo", mira: -0.8, habla: t > COMPTE - 0.1, t }); cafe(c, TX + 130, TY - 250, 0.8, t);  const i = t > ASC - 0.4 ? 1 : 0; if (t > COMPTE - 0.2) letrero(c, 540, 850, "“careful.”", 150, { fondo: "#8fc3ff", k: entra(t, COMPTE - 0.1), ang: 0.03 }); else letrero(c, 540, 850, t > CAFE - 0.3 ? "YOUR coffee" : ["3rd FLOOR", "NO elevator"][i], t > CAFE - 0.3 ? 130 : [150, 128][i], { fondo: t > CAFE - 0.3 ? "#ffd23f" : i ? "#ff3b4e" : "#fff", color: i && t < CAFE - 0.3 ? "#fff" : undefined, k: entra(t, t > CAFE - 0.3 ? CAFE - 0.2 : [TERCER, ASC - 0.25][i]), ang: i ? 0.03 : -0.03 });
  });
}
