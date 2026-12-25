// «You will quit your New Year’s resolution on January twelfth. It’s a Tuesday.» Lola levanta la mancuerna, orgullosa; las hojas del calendario vuelan hasta el 12; se le cae todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { DEP, calendario, cinta, estallido, gente, gimnasio, letrero, pesa, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, DEJAS = f.en("quit"), ENERO = f.en("january"), DOCE = f.en("twelfth"), MARTES = f.en("tuesday");
export function pinta(c, t) {
  const n = t > DOCE - 0.05, d = Math.min(12, 1 + Math.floor(11.99 * p.rango(t, 0.25, DOCE - 0.05))), w = Math.sin(t * 7), [dx, dy] = tiembla(t, DOCE, 0.4, 26), g = p.rango(t, DOCE, DOCE + 0.3);
  p.pantalla(c, { x: 540 + dx, y: 1150 + dy, zoom: p.recorrido([[0, 1.14], [DEJAS, 1], [ENERO, 1.02], [DOCE, 1.08], [f.hasta + 0.4, 1]])(t) }, () => {
    gimnasio(c, t); sombra(c, 330, 1986, 190); const r = gente(c, DEP, { x: 330, suelo: 1980, alto: 960, pose: n ? "cabeza" : "arriba", cara: n ? "susto" : "feliz", mira: 0.6, giro: n ? 0.02 * Math.sin(t * 30) : 0.05 * w, t }); cinta(c, r); if (!n) pesa(c, r.cabeza[0], r.cabeza[1] - r.radio - 120 + 24 * w, 1.05, 0.04 * w); else pesa(c, 330 + 330 * g, 1000 + 1020 * g * g, 1.05, 2.4 * g); calendario(c, 800, 1290 + 8 * w, 1.05, t, { dia: String(d), boca: "feliz", cejas: n ? 1 : 0, ang: n ? 0.03 * w : 0.02 * Math.sin(t * 30) }); if (d < 12 && t > 0.25) for (let i = 0; i < 3; i++) { const q = (t * 4 + i / 3) % 1; c.save(); c.translate(800 + 200 * q, 1180 - 380 * q); c.rotate(q * 3 + i); c.fillStyle = "#fff"; c.fillRect(-60, -70, 120, 140); c.fillStyle = "#ff3b4e"; c.fillRect(-60, -70, 120, 34); c.restore(); } estallido(c, 800, 1290, 480, p.rango(t, DOCE - 0.05, DOCE + 0.2), "#ffe04a"); if (t > MARTES - 0.15) letrero(c, 790, 1720, "Tuesday", 120, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, MARTES - 0.15, MARTES + 0.05)), ang: -0.04 });
  });
}
