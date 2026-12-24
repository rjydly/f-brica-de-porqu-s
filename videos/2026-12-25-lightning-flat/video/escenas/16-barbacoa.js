// «Send this to whoever says, it’s just a little rain.» Bruno, con chanclas y delantal, hace una barbacoa bajo el diluvio; la salchicha nada y el rayo hace cola con un plato.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, destello, estallido, gente, lluvia, ojos, rayo, relampago, sombra, texto, tormenta } from "../comun.js";
const f = voz.frase(16);
export const empieza = "send@16", DICE = f.en("says"), LLUVIA = f.en("rain");
export function pinta(c, t) {
  const w = Math.sin(t * 7), r = p.suaviza(p.rango(t, DICE, LLUVIA)), s = Math.abs(Math.sin(t * 5));
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.12], [DICE, 1.02], [f.hasta + 0.6, 1.16]])(t) }, () => {
    tormenta(c, t, { flash: 0.4 * relampago(t, LLUVIA) }); lluvia(c, t + 0.4, { n: 46, a: 0.7 }); c.fillStyle = "rgba(76,150,220,0.75)"; c.beginPath(); c.ellipse(540, 1960, 760, 110, 0, 0, 7); c.fill(); if (r > 0) rayo(c, p.mezcla(1400, 930, r), 1800, 0.95, t, { boca: "risa", cejas: 0, mira: -1, ang: 0.05 * w, brazos: [[-250, -290 + 16 * w], [200, -240]] }); if (r > 0.3) e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, p.mezcla(1400, 930, r) - 260, 1510 + 16 * w, 88, 22), "#fff")); gente(c, { ...BRUNO, ropa: "#ff5c6c", franja: "#ffffff" }, { x: 290, suelo: 1930, alto: 900, pose: "quieto", cara: "contento", mira: 1, giro: 0.05 * w, t, manoD: [470, 1400 - 60 * s] }); e.objeto(c, (c) => { for (const q of [-90, 90]) e.caja(c, 560 + q - 10, 1640, 20, 290, 6, "#4a4a63"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(390, 1540); g.quadraticCurveTo(420, 1720, 560, 1720); g.quadraticCurveTo(700, 1720, 730, 1540); g.closePath(); }, "#e0442f"); c.fillStyle = "#4c96dc"; p.ovalo(c, 560, 1540, 160, 26); c.fill(); c.save(); c.translate(560, 1500 - 170 * s); c.rotate(t * 5); e.caja(c, -90, -28, 180, 56, 28, "#b5653c"); c.restore(); e.caja(c, 462, 1370 - 60 * s, 22, 130, 8, "#c5cbdd"); }); for (let i = 0; i < 4; i++) { const u = (t * 0.8 + i / 4) % 1; c.save(); c.globalAlpha = 0.7 * (1 - u); c.fillStyle = "#e9ecff"; p.circulo(c, 560 + 50 * Math.sin(t * 3 + i * 2), 1500 - 330 * u, 26 + 44 * u); c.fill(); c.restore(); } destello(c, relampago(t, LLUVIA) * 0.5);
  });
}
