// «So don’t ask for the ride. Ask for something insane. Hey, can you help me move on Saturday? Fourth floor. There’s a piano.» Bocadillo de Nora; luego, escaleras arriba, un piano con cara saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, bocadillo, fondo, gente, letrero, piano, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "so@3", LOCO = f.en("insane"), HEY = f.en("hey"), CUARTO = f.en("fourth"), PIANO = f.en("piano");
export function pinta(c, t) {
  const n = t > CUARTO - 0.12, w = Math.sin(t * 5), h = t > HEY - 0.1, k = p.llega(p.rango(t, CUARTO, PIANO));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [LOCO, 1.05], [HEY, 1], [CUARTO - 0.12, 1.05], [CUARTO, 1], [PIANO, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { fondo(c, "#ffd76a", "#ffcf52", 1900, "#e0a030"); const X = h ? 300 : 540; sombra(c, X, 1996, 190); gente(c, NORA, { x: X, suelo: 1990, alto: 920, pose: h ? "quieto" : "piensa", cara: h ? "contento" : "listo", mira: 0.7, giro: 0.03 * w, t, ...(h ? { manoD: [500, 1540 + 14 * w] } : {}) }); if (h) { const q = p.llega(p.rango(t, HEY - 0.1, HEY + 0.3)); sombra(c, 1400 - 610 * q, 1996, 190); gente(c, BRUNO, { x: 1400 - 610 * q, suelo: 1990, alto: 960, pose: "quieto", cara: t > f.en("saturday") - 0.1 ? "susto" : "feliz", mira: -0.8, giro: -0.02 * w, t }); if (t > f.en("help") - 0.2) bocadillo(c, 480, 870, t > f.en("saturday") - 0.1 ? "SATURDAY!" : "help me move?", t > f.en("saturday") - 0.1 ? 120 : 100, p.rebota(p.rango(t, f.en("help") - 0.2, f.en("help"))), { ang: -0.03, lado: -1 }); } else if (t > LOCO - 0.15) letrero(c, 540, 870, "INSANE", 150, { fondo: "#ff5c8a", color: "#fff", k: p.rebota(p.rango(t, LOCO - 0.15, LOCO + 0.05)), ang: -0.05 }); return; } fondo(c, "#8fd0c0", "#83c6b5", 2400, "#5aa090"); e.objeto(c, (c) => { for (let i = 7; i >= 0; i--) e.caja(c, 480 - i * 80, 1560 + i * 100, 1300, 1200, 8, i % 2 ? "#e8c79a" : "#dab888"); }); piano(c, p.mezcla(1500, 770, k), 1566 - 14 * Math.abs(Math.sin(t * 5)), 0.78, t, { brazo: 1, mira: -0.7, ang: 0.02 * w }); gente(c, BRUNO, { x: 165, suelo: 2066, alto: 560, pose: "cabeza", cara: "grito", mira: 0.9, miraY: -0.7, giro: 0.02 * w, t }); letrero(c, 540, 860, t > PIANO - 0.15 ? "hi!!" : "4TH FLOOR", t > PIANO - 0.15 ? 140 : 124, { fondo: t > PIANO - 0.15 ? "#fff" : "#ffb52e", k: p.rebota(p.rango(t, t > PIANO - 0.15 ? PIANO - 0.15 : CUARTO - 0.1, (t > PIANO - 0.15 ? PIANO - 0.15 : CUARTO - 0.1) + 0.2)), ang: 0.03 });
  });
}
