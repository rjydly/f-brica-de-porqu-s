// «Cover your face with your hands.» Primer plano: Lola se tapa la cara con las dos manos; la llama se asoma y no encuentra a nadie.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, rayos, entra, llama, LOL, PIEL, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "cover@8", TAPA = f.en("cover"), CARA = f.en("face"), MANOS = f.en("hands");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [CARA, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.desde - 0.05, CARA)); rayos(c, t, "#d9c8ff", "#ccb8fb", 1500); const g = gente(c, LOL, { x: 540, suelo: 2560, alto: 1500, pose: "quieto", cara: "preocupado", giro: 0.02 * w, t, manoI: [300, 1900], manoD: [780, 1900] }), [x, y] = g.cabeza, R = g.radio; for (const q of [-1, 1]) { const X = p.mezcla(540 + q * 330, x + q * R * 0.42, u), Y = p.mezcla(2000, y + R * 0.2, u); e.objeto(c, (c) => { tira(c, [540 + q * 260, 2080, 540 + q * 420, 1900, X + q * 40, Y + 90], 110, "#a06bff"); for (let i = 0; i < 4; i++) tira(c, [X + q * (54 - i * 38), Y - 20, X + q * (60 - i * 42), Y - 170 + Math.abs(i - 1.4) * 22], 48, PIEL); e.caja(c, X - 100, Y - 70, 200, 180, 70, PIEL); }); } const v = p.suaviza(p.rango(t, CARA + 0.1, MANOS)); llama(c, 1010 - 60 * v, 2130, 520 * (0.6 + 0.4 * v), t, { boca: "raya", cejas: -0.3, mira: -0.9, miraY: -0.4 }); letrero(c, 540, 850, t > MANOS - 0.1 ? "where did she go?" : "3. COVER", t > MANOS - 0.1 ? 92 : 144, { fondo: t > MANOS - 0.1 ? "#fff" : "#8fdcff", k: entra(t, t > MANOS - 0.1 ? MANOS - 0.1 : TAPA - 0.05), ang: -0.03 });
  });
}
