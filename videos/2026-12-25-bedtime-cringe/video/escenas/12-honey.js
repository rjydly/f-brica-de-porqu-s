// «And your teacher? She doesn’t even remember. She’s in bed too. Thinking about the day she called the principal honey.» La profe, en su cama, feliz; de golpe, ojos como platos: «honey».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, bocadillo, cama, cerebro, gente, letrero, mando, nit, pantalla } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", NO = f.en("remember"), PIENSA = f.en("thinking"), DIRE = f.en("principal"), CARINO = f.en("honey");
const PROFE = { ...NORA, pelo: "mono", colorPelo: "#8a8fa8", ropa: "#8fe0c0", franja: "#fff", pantalon: "#4a4a6a" };
export function pinta(c, t) {
  const g = t > PIENSA - 0.1, k = p.rebota(p.rango(t, PIENSA, PIENSA + 0.25)), h = t > CARINO - 0.15, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [NO, 1.03], [PIENSA, 1], [CARINO, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    nit(c, t, { a: "#2f5a6a", b: "#346274", s: "#234654" }); cama(c, PROFE, t, { x: 400, s: 0.95, y: 130, cara: h ? "susto" : g ? "preocupado" : "dormido", mira: g ? 0.3 : 0, op: { miraY: g ? -0.6 : 0 } }); if (!g) { if (t > NO - 0.3) letrero(c, 540, 870, "zero memory", 114, { fondo: "#8fdcff", k: p.rebota(p.rango(t, NO - 0.3, NO - 0.1)), ang: -0.03 }); return; } cerebro(c, 870, 1700 + 8 * w, 140, t, { boca: "risa", cejas: 0.5, mira: -0.7, brazos: [[-1.05, 0.7], [0.9, -0.9]] }); mando(c, 996, 1560 + 8 * w, 0.75, -0.3); if (k > 0.03) { c.save(); c.translate(560, 1060); c.scale(k, k); pantalla(c, 0, 0, 760, 420, (c) => { c.fillStyle = "#ffe2b2"; c.fillRect(-400, -300, 800, 600); c.fillStyle = "#c98a5c"; c.fillRect(-400, 150, 800, 200); gente(c, { ...PROFE, ropa: "#3f9c78", gafas: true }, { x: -190, suelo: 330, alto: 470, pose: h ? "boca" : "saluda", cara: h ? "susto" : "feliz", mira: h ? 0 : 0.8, giro: 0.03 * w, t }); gente(c, { ...SAMIR, ropa: "#4a4f7a", franja: "#e8334f", pantalon: "#2b2a45" }, { x: 200, suelo: 330, alto: 500, pose: "quieto", cara: h ? "duda" : "normal", mira: -0.8, t }); if (h) bocadillo(c, -30, -130, "bye, honey", 66, p.rebota(p.rango(t, CARINO - 0.15, CARINO + 0.05)), { ang: -0.03, lado: -1 }); }, {}); c.restore(); } void DIRE;
  });
}
