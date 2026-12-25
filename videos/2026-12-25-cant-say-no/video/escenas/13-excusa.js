// «Send this to the friend who already said yes. And is already looking for an excuse.» Lola ensaya excusas delante del espejo: tos, termómetro, gato en brazos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, fondo, gente, letrero, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "send@13", SI = f.en("yes"), EXCUSA = f.en("excuse");
export function pinta(c, t) {
  const g = t > f.en("and") - 0.1, w = Math.sin(t * 5), e2 = g ? Math.floor((t - f.en("and") + 0.1) / Math.max(0.5, (EXCUSA - f.en("and")) / 2.4)) : -1, S = ["cough cough", "it's my cat", "I'm in space"][Math.min(2, Math.max(0, e2))], T0 = g ? f.en("and") - 0.1 + Math.min(2, e2) * Math.max(0.5, (EXCUSA - f.en("and")) / 2.4) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [SI, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    fondo(c, "#ffc6d8", "#ffbacf", 1900, "#d97a9a"); e.objeto(c, (c) => { e.caja(c, 610, 1060, 420, 900, 60, "#ffd23f"); e.caja(c, 644, 1094, 352, 832, 40, "#dff4ff"); }); const P = e2 === 0 ? "boca" : e2 === 1 ? "quieto" : e2 >= 2 ? "arriba" : "quieto", C = e2 === 0 ? "dolor" : e2 === 1 ? "triste" : e2 >= 2 ? "listo" : t > SI - 0.2 ? "susto" : "feliz"; c.save(); c.beginPath(); c.roundRect(650, 1100, 340, 820, 36); c.clip(); gente(c, LOLA, { x: 820, suelo: 1960, alto: 720, pose: P, cara: C, mira: -0.8, giro: -0.04 * w, t }); c.fillStyle = "rgba(220,244,255,0.35)"; c.fillRect(640, 1090, 360, 840); c.fillStyle = "rgba(255,255,255,0.6)"; p.poligono(c, [[690, 1920], [760, 1920], [980, 1100], [910, 1100]]); c.fill(); c.restore(); sombra(c, 290, 2006, 170); const r = gente(c, LOLA, { x: 290 + (e2 === 0 ? 10 * Math.sin(t * 26) : 0), suelo: 2000, alto: 900, pose: P, cara: C, mira: 0.8, giro: 0.04 * w, t }); if (e2 === 1) { const [x, y] = r.pecho; e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (h) => p.poligono(h, [[x + q * 30, y + 10], [x + q * 90, y + 10], [x + q * 80, y - 56]]), "#ffb52e"); e.caja(c, x - 100, y, 200, 190, 80, "#ffb52e"); }); ojos(c, x, y + 70, 1, t, { boca: "raya", cejas: 0.6 }); } if (g) bocadillo(c, 500, 880, S, 108, p.rebota(p.rango(t, T0, T0 + 0.18)), { ang: -0.03, lado: -1 }); else letrero(c, 540, 870, "YES! wait.", 118, { fondo: "#8fe05c", k: t > SI - 0.2 ? p.rebota(p.rango(t, SI - 0.2, SI)) : 0, ang: 0.03 }); void tira;
  });
}
