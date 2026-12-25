// «Because if you run, you’re not a person anymore. You’re a tennis ball.» Bruno corre; ¡pop!, se convierte en pelota de tenis con patas; al perro se le hacen los ojos chiribitas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calle, estallido, gente, perro, polvo, sombra, tenis } from "../comun.js";
const f = voz.frase(2);
export const empieza = "because@2", PERSONA = f.en("person"), TENIS = f.en("tennis");
export function pinta(c, t) {
  const n = t > TENIS - 0.1, b = 60 * Math.abs(Math.sin(t * 8)), k = p.rebota(p.rango(t, TENIS - 0.1, TENIS + 0.12));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [PERSONA, 1], [TENIS, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    calle(c, t, { corre: 1 }); sombra(c, 760, 1956, 150); polvo(c, 660, 1950, 180, (t * 2.6) % 1, { dir: -1 }); if (!n) gente(c, BRUNO, { x: 760, suelo: 1950 - b * 0.4, alto: 900, pose: "corre", ritmo: 1.5, cara: "grito", mira: 1, t }); else tenis(c, 770, 1560 - b, 210 * k, t, { boca: "o" }); estallido(c, 770, 1520, 480, p.rango(t, TENIS - 0.1, TENIS + 0.15), "#fff"); perro(c, 210 + 20 * Math.sin(t * 3), 2080, 0.95, t, { corre: 1, abre: 0.7, cara: n ? "feliz" : "enfado", cola: n });
  });
}
