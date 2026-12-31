// «Hour two. There's a guy with a hot dog cart. He is now the king.» Hora dos: el hombre del carrito de perritos, coronado rey.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, REI, gentada, camp, carret, sombra, confeti, letrero, TEO, IRIS, BRUNO } from "../comun.js";
const f = voz.frase(10);
export const empieza = "hour@10", HORA = f.en("Hour"), CARRET = f.en("cart"), REI2 = f.en("king");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [REI2 - 0.4, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > REI2 - 0.3; camp(c, t, { a: n ? "#ffe08a" : "#ffb98a" }); gentada(c, t, { y0: 1230, y1: 1620, aire: n ? 0.8 : 0 }); if (n) { c.fillStyle = "rgba(255,240,170,0.35)"; p.poligono(c, [[400, -100], [680, -100], [960, 2160], [120, 2160]]); c.fill(); } const b = n ? 14 * Math.abs(Math.sin(t * 6)) : 0; sombra(c, 330, 2110, 170); gente(c, n ? REI : { ...BRUNO, ropa: "#ff5c5c", franja: "#ffe9a8", gorro: "gorra", colorGorro: "#fff" }, { x: 330, suelo: 2104 - b, alto: 960, pose: n ? "jarras" : "quieto", cara: n ? "listo" : "contento", mira: 0.3, t }); carret(c, 760, 2130, 1.05, t); if (n) { confeti(c, 760, 1250, t, REI2 - 0.25, { n: 40 }); [[TEO, 90], [IRIS, 990]].forEach(([Q, x], i) => gente(c, Q, { x, suelo: 2420, alto: 700, pose: "arriba", cara: "feliz", t: t + i })); } letrero(c, 540, 850, n ? "the KING" : t > CARRET - 0.5 ? "HOT DOGS!" : "HOUR 2", 158, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? REI2 - 0.2 : t > CARRET - 0.5 ? CARRET - 0.45 : HORA + 0.03), ang: 0.03 });
  });
}
