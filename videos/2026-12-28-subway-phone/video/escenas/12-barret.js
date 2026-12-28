// «And if it's not a phone? If a person falls? You still don't jump.» Un sombrero cae a la vía; Samir quiere saltar e Iris lo frena con el brazo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, andana, sombra, letrero, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", CAU = f.en("falls"), NO = f.en("don't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAU, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const u = p.rango(t, f.en("person") - 0.2, CAU + 0.3), n = t > f.en("you") - 0.05; if (u > 0) { c.save(); c.translate(p.mezcla(820, 960, u), p.mezcla(620, 1490, u * u)); c.rotate(0.6 * Math.sin(u * 9) * (1 - u)); e.objeto(c, (c) => { p.ovalo(c, 0, 0, 120, 26); e.pieza(c, (g) => { g.beginPath(); g.ellipse(0, 0, 120, 26, 0, 0, 6.283); }, "#8a4fff"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-70, -4); g.lineTo(-60, -100); g.quadraticCurveTo(0, -130, 60, -100); g.lineTo(70, -4); g.closePath(); }, "#a06bff"); e.caja(c, -68, -34, 136, 26, 4, "#ffd23f"); }); c.restore(); } const x = p.mezcla(270, n ? 290 : 380, p.rango(t, CAU, CAU + 0.4)); sombra(c, x, 2016, 180); gente(c, SAMIR, { x, suelo: 2010, alto: 1000, pose: n ? "quieto" : t > CAU ? "corre" : "quieto", cara: "susto", mira: 0.9, miraY: 0.3, t }); sombra(c, 690, 2046, 170); gente(c, IRIS, { x: 690, suelo: 2040, alto: 930, pose: "quieto", cara: n ? "listo" : "susto", mira: n ? -0.8 : 0.4, t: t + 0.3, manoI: n ? [x + 125, 1680 + 5 * w] : undefined }); letrero(c, 540, 850, n ? "STILL don't jump" : "a person?", n ? 104 : 136, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? NO - 0.2 : f.en("person") - 0.1), ang: 0.03 });
  });
}
