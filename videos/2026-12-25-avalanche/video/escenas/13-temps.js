// «So before you go, check the avalanche forecast. Yes, that exists. It takes one minute.» El alud, con corbata, presenta el tiempo ante un mapa de montañas: verde, naranja, rojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { alud, fondo, letrero, ojos, texto, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", MIRA = f.en("check"), EXISTE = f.en("exists"), MINUTO = f.en("minute");
export function pinta(c, t) {
  const w = Math.sin(t * 5), i0 = Math.floor(t * 1.6) % 3;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [MIRA, 1.02], [EXISTE, 1.06], [MINUTO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#3f4c9c", "#4856a8", 1880, "#2b3478"); e.objeto(c, (c) => { e.caja(c, 60, 780, 960, 640, 40, "#2b2a45"); e.caja(c, 90, 810, 900, 580, 24, "#bfe4ff"); }); c.save(); c.beginPath(); c.roundRect(96, 816, 888, 568, 20); c.clip(); [[250, "#7ed06a", "1"], [540, "#ffb52e", "3"], [830, "#ff5c5c", "5"]].forEach(([x, col, s], i) => { const h = 300 + i * 60; c.fillStyle = "#fff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 10; p.poligono(c, [[x - 190, 1420], [x, 1400 - h], [x + 190, 1420]]); c.fill(); c.stroke(); const k = 1 + (i === i0 ? 0.14 * Math.abs(w) : 0); c.save(); c.translate(x, 1270); c.scale(k, k); e.objeto(c, (c) => e.pieza(c, (g) => p.poligono(g, [[0, -74], [74, 0], [0, 74], [-74, 0]]), col)); texto(c, 0, 4, s, 80, { color: "#1f1b3d" }); c.restore(); }); c.restore(); alud(c, 560, 1945, 0.6, t, { corbata: 1, boca: "risa", cejas: -0.1, mira: 0.3 * w, miraY: 0 }); if (t > EXISTE - 0.2) letrero(c, 540, 880, t > MINUTO - 0.4 ? "1 minute" : "it's real", 104, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > MINUTO - 0.4 ? MINUTO - 0.4 : EXISTE - 0.2, (t > MINUTO - 0.4 ? MINUTO - 0.4 : EXISTE - 0.2) + 0.2)), ang: -0.03 }); void ojos; void tira;
  });
}
