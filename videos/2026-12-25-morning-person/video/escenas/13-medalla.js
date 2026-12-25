// «Congratulations. You’re a morning person. Just not in the morning.» Podio y confeti; el gallo le pone la medalla; luego mira el reloj, y a la medalla se le cae la cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COR, confeti, gallo, gente, letrero, ojos, rayos, sombra, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "congratulations@13", PERSONA = f.en("person"), NOT = f.en("just");
export function pinta(c, t) {
  const g = t > NOT - 0.1, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [PERSONA, 1], [NOT, 1.05], [f.hasta + 0.4, 1.16]])(t) }, () => {
    rayos(c, t, g ? "#4a5298" : "#ffd98a", g ? "#525ba4" : "#ffd078", 1500); e.objeto(c, (c) => { e.caja(c, 180, 1880, 420, 400, 14, "#fff"); e.caja(c, 640, 1980, 380, 300, 14, "#fff"); }); const r = gente(c, COR, { x: 390, suelo: 1880, alto: 800, pose: g ? "quieto" : "arriba", cara: g ? "dormido" : "feliz", mira: 0.5, giro: g ? 0.14 + 0.03 * w : 0.05 * w, t }); const [x, y] = r.pecho, R = r.radio; e.objeto(c, (c) => { tira(c, [x - R * 0.45, y - R * 0.35, x, y + R * 0.5], 22, "#ff5c5c"); tira(c, [x + R * 0.45, y - R * 0.35, x, y + R * 0.5], 22, "#ff5c5c"); e.bola(c, x, y + R * 0.75, R * 0.4, "#ffd23f"); }); ojos(c, x, y + R * 0.72, R / 210, t, { boca: g ? "mal" : "risa" }); gallo(c, 830, 1980, 1, t, { mira: -0.7, canta: g ? 0 : 1, cejas: g ? -0.8 : 0.4, encoge: g ? 0.8 : 0 }); if (!g) confeti(c, 540, 1300, t, f.desde, { n: 46, fuerza: 700 }); letrero(c, 540, 870, g ? "wrong morning" : t > PERSONA - 0.4 ? "morning person" : "bravo!", g || t > PERSONA - 0.4 ? 104 : 126, { fondo: g ? "#fff" : "#8fe05c", k: p.rebota(p.rango(t, g ? NOT - 0.1 : t > PERSONA - 0.4 ? PERSONA - 0.4 : f.desde, (g ? NOT - 0.1 : t > PERSONA - 0.4 ? PERSONA - 0.4 : f.desde) + 0.2)), ang: -0.03 }); void sombra;
  });
}
