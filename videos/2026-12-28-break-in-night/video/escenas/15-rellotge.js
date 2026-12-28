// «You stay on the line. You don't move. One minute. Five. Ten.» El reloj de la mesita avanza: 1, 5, 10 minutos; Teo no se mueve.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, TEOP, habitacio, mobil911, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "you@15", LINIA = f.en("line"), UN = f.en("one"), CINC = f.en("five"), DEU = f.en("ten");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [UN, 1.04], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, { x: 60 }); c.fillStyle = "rgba(15,14,45,0.35)"; c.fillRect(-900, -900, 2900, 3800); sombra(c, 340, 2036, 220); gente(c, TEOP, { x: 340, suelo: 2030, alto: 1000, pose: "sentado", cara: "preocupado", mira: 0.7, giro: 0.01 * w, t }); movil(c, 560, 1930, 0.36, t, { ang: 0.1, dentro: mobil911 }); const i = t > DEU - 0.08 ? 3 : t > CINC - 0.08 ? 2 : t > UN - 0.08 ? 1 : 0, T = [LINIA, UN, CINC, DEU][i]; sombra(c, 800, 2040, 190); e.objeto(c, (c) => { e.caja(c, 640, 1680, 320, 350, 16, "#8a5a44"); e.caja(c, 670, 1510, 260, 170, 30, "#2b2a45"); }); texto(c, 800, 1596, ["2:03", "2:04", "2:08", "2:13"][i], 96 * (0.8 + 0.2 * entra(t, T - 0.08)), { color: "#ff5c5c" }); letrero(c, 540, 850, i ? ["", "1 minute", "5 minutes", "10 minutes"][i] : "stay on the line", i ? 130 : 108, { fondo: i ? "#fff" : "#8fe05c", k: entra(t, i ? T - 0.08 : LINIA - 0.25), ang: i % 2 ? 0.03 : -0.03 });
  });
}
