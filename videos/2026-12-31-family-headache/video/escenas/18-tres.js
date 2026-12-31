// «Everybody. Outside. Count.» Tres fichas: todos, fuera, cuenta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, PETIT, PARE, neu, texto, fichas, flecha } from "../comun.js";
const f = voz.frase(18);
export const empieza = "everybody@18", TOTS = f.en("everybody"), FORA = f.en("outside"), COMPTA = f.en("count");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#2f3678", "#2b3170"); neu(c, t, 24); c.save(); c.translate(0, 230); fichas(c, t, [{ T: TOTS, dice: "EVERYBODY", tam: 78, color: "#ff8a1f", icono: (c, t) => { c.save(); p.circulo(c, 0, 0, 118); c.fillStyle = "#ffe0b8"; c.fill(); c.clip(); gente(c, PARE, { x: -42, suelo: 330, alto: 430, pose: "quieto", cara: "contento", t }); gente(c, PETIT, { x: 46, suelo: 330, alto: 370, pose: "quieto", cara: "contento", t: t + 1 }); c.restore(); } }, { T: FORA, dice: "OUTSIDE", tam: 88, color: "#2fae6b", icono: (c, t) => { e.objeto(c, (c) => { e.caja(c, -70, -100, 130, 200, 10, "#ffe9a8"); e.pieza(c, (g) => p.poligonoRedondo(g, [[60, -100], [110, -120], [110, 124], [60, 100]], 6), "#7a3f5a"); }); flecha(c, -100 - 10 * Math.sin(t * 6), 10, 110, 0, "#ff3b4e", { ancho: 50 }); } }, { T: COMPTA, dice: "COUNT", color: "#4c8dff", icono: (c, t) => texto(c, 0, 6, "1 2 3", 92, { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.06 * Math.sin(t * 5) }) }]); c.restore();
  });
}
