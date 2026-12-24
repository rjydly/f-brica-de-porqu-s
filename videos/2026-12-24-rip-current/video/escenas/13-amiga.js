// «Send this to the friend who always picks the calm spot.» Iris corre feliz hacia el hueco con su flotador; Teo la agarra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, TEO, sombra } from "../comun.js";
import { marDeFrente } from "./12-hueco.js";
const f = voz.frase(18);
export const empieza = "send@18", CORRE = f.en("friend"), COGE = f.en("calm");
export function pinta(c, t) {
  c.save(); c.translate(-360, 0); marDeFrente(c, t, { luz: 0.9, corre: 0 }); c.restore();
  const tira = p.rango(t, COGE, COGE + 0.2), x = p.recorrido([[f.desde, 760], [CORRE, 640], [COGE, 440], [COGE + 0.25, 490]])(t) + (t > COGE + 0.2 ? 5 * Math.sin(t * 16) : 0);
  const xt = p.recorrido([[f.desde, 1180], [COGE - 0.55, 1090], [COGE, 850]])(t), suelo = 1660;
  sombra(c, x, suelo + 4, 180); sombra(c, xt, suelo + 24, 180);
  // Iris, con el flotador de pato en la cintura
  e.objeto(c, (c) => p.persona(c, e, { x, suelo, alto: 860, quien: IRIS, pose: t < COGE ? "corre" : ["corre", "senala", tira], cara: t < COGE + 0.1 ? "feliz" : "susto", mira: -1, t, ritmo: t < COGE ? 1 : 0.6 }));
  const fy = suelo - 300 + 6 * Math.sin(t * 12);
  e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, x, fy, 190, 72), "#ffc93c"); e.pieza(c, (g) => p.ovalo(g, x - 6, fy - 22, 104, 26), "#f2a516", { plano: true }); });
  e.objeto(c, (c) => { const X = x - 190, Y = fy - 90; e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - 20, fy + 20); g.quadraticCurveTo(X - 40, Y, X, Y - 20); g.lineTo(X + 50, Y + 10); g.quadraticCurveTo(X + 30, fy - 20, X + 70, fy); g.closePath(); }, "#ffc93c"); e.bola(c, X + 6, Y - 26, 52, "#ffc93c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - 38, Y - 40); g.lineTo(X - 104, Y - 18); g.lineTo(X - 36, Y - 4); g.closePath(); }, "#ff7a3d"); c.fillStyle = e.color.contorno; p.circulo(c, X - 8, Y - 42, 9); c.fill(); });
  // Teo la coge del flotador
  e.objeto(c, (c) => p.persona(c, e, { x: xt, suelo: suelo + 20, alto: 940, quien: TEO, pose: t < COGE - 0.1 ? "corre" : "empuja", cara: t < COGE ? "grito" : "enfado", mira: -1, t, ...(t > COGE - 0.1 ? { manoI: [x + 178, fy - 14] } : {}) }));
}
