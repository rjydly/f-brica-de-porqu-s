// «Then back out, slowly. Or put your back against a rock. So he has only one way in.» Iris recula; pega la espalda a una roca con cara de portero de discoteca; flecha: una sola entrada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, flecha, gente, letrero, mar, mascara, ojos, sombra, tibu } from "../comun.js";
const f = voz.frase(9);
export const empieza = "then@9", ATRAS = f.en("slowly"), ROCA = f.en("rock"), UNA = f.en("one");
export function pinta(c, t) {
  const n = t > f.en("or") - 0.1, k = p.llega(p.rango(t, f.en("or") - 0.1, ROCA)), x = n ? p.mezcla(700, 690, k) : p.mezcla(560, 720, p.rango(t, f.desde, f.en("or"))), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [ATRAS, 1.02], [ROCA, 1], [UNA, 1.05], [f.hasta + 0.4, 1.08]])(t) }, () => {
    mar(c, t); if (n) { const X = p.mezcla(1500, 940, k); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo ? p.poligonoRedondo(g, [[X - 270, 2000], [X - 300, 1500], [X - 150, 1080], [X + 130, 1020], [X + 330, 1400], [X + 360, 2000]], 70) : p.poligono(g, [[X - 270, 2000], [X - 300, 1500], [X - 150, 1080], [X + 130, 1020], [X + 330, 1400], [X + 360, 2000]]), "#7a7f96")); ojos(c, X + 20, 1150, 1.05, t, { boca: "raya", cejas: 0.9, mira: -0.8 }); } tibu(c, p.mezcla(90, 130, k) + 16 * w, 1480, 0.72, t, { cejas: n ? -0.4 : 0.5, cara: n ? "mal" : "feliz" }); const r = gente(c, IRIS, { x, suelo: 1960, alto: 760, pose: n ? "jarras" : "camina", ritmo: 0.5, cara: n ? "listo" : "preocupado", mira: -0.8, giro: 0.02 * w, t }); mascara(c, r); burbujas(c, r.cabeza[0] + 40, r.cabeza[1] - r.radio * 1.1, t, { alto: 260 }); if (t > UNA - 0.15) { flecha(c, 330, 1760, 200, 0, "#ffd23f", { ancho: 60, k: p.rebota(p.rango(t, UNA - 0.15, UNA + 0.05)) }); letrero(c, 430, 860, "one way in", 110, { fondo: "#ffd23f", k: p.rebota(p.rango(t, UNA - 0.15, UNA + 0.05)), ang: -0.03 }); }
  });
}
