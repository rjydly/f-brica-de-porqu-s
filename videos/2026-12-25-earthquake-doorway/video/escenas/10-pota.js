// «And hold on to the leg. Because the table is also trying to leave.» La mesa corre con zapatillas y arrastra a Bruno, agarrado a una pata.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, casa, gente, letrero, mesa, polvo, rayas, sombra, temblor } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", PATA = f.en("leg"), MESA = f.en("table"), IRSE = f.en("leave");
export function pinta(c, t) {
  const n = t > MESA - 0.1, [a, b] = temblor(t, 0.6), v = n ? (t - MESA + 0.1) * 900 : 0, w = Math.sin(t * 6), x = 560 + (n ? 40 * Math.sin(t * 3) : 0);
  p.pantalla(c, { x: 540 + a, y: 1200 + b, zoom: p.recorrido([[f.desde, 1.1], [PATA, 1.18], [MESA, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    casa(c, t, { lampara: 0, cuadro: 0 }); e.objeto(c, (c) => { for (let i = 0; i < 4; i++) { const X = ((i * 520 - v) % 2080 + 2080) % 2080 - 500; e.caja(c, X, 900 + (i % 2) * 90, 210, 170, 10, ["#8a5a34", "#ff7a5c", "#4c8dff", "#3fbf7f"][i]); e.caja(c, X + 22, 922 + (i % 2) * 90, 166, 126, 6, "#fff3d9"); } }); sombra(c, x, 2006, 420); if (n) { polvo(c, x - 440, 1990, 220, (t * 2.6) % 1, { dir: -1 }); } const L = 384 * 0.9; const bru = () => gente(c, BRUNO, n ? { x: x - 370 + 10 * w, suelo: 1990 - 40 * Math.abs(Math.sin(t * 9)), alto: 640, pose: "empuja", cara: "grito", mira: 1, giro: 0.3, t } : { x: x - 40, suelo: 1980, alto: 620, pose: "agachado", cara: "listo", mira: -0.8, t }); if (!n) bru(); mesa(c, x + (n ? 190 : 0), 1990 - (n ? 24 * Math.abs(Math.sin(t * 9)) : 0), 1.15, t, { cara: 1, corre: n, mira: n ? 0.9 : -0.5 }); if (n) bru(); void L; if (t > IRSE - 0.2) letrero(c, 600, 900, "bye!", 150, { k: p.rebota(p.rango(t, IRSE - 0.2, IRSE)), ang: -0.05 });
  });
}
