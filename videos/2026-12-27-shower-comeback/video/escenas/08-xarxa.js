// «Exactly the ones you needed.» Bruno, con una red de cazar mariposas, da redadas al aire; dentro, nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, BRB, sombra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "exactly@8", UNES = f.en("ones"), NEC = f.en("needed");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [NEC, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fe0b0", "#80d8a4", 1960, "#5ab87a"); const a = 0.7 * Math.sin(t * 6), n = t > NEC - 0.1; sombra(c, 480, 2056, 190); const hx = 680, hy = 1560; gente(c, BRB, { x: 480, suelo: 2050 - (n ? 0 : 30 * Math.abs(Math.sin(t * 6))), alto: 980, pose: "quieto", cara: n ? "triste" : "enfado", mira: 0.8, miraY: n ? 0.4 : -0.6, giro: n ? 0 : 0.08 * a, t, manoD: [hx, hy], manoI: [620, 1640] }); c.save(); c.translate(hx, hy); c.rotate(n ? 0.5 : 0.5 + a); e.objeto(c, (c) => { e.caja(c, -14, -420, 28, 480, 12, "#c98a4a"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-120, -520); g.quadraticCurveTo(-90, -300, 30 + 30 * w, -240); g.quadraticCurveTo(110, -330, 120, -520); g.closePath(); }, "#eaf6ff"); }); c.strokeStyle = "#ff5c5c"; c.lineWidth = 22; p.ovalo(c, 0, -520, 124, 44); c.stroke(); c.restore(); if (!n) letrero(c, 250 + 60 * w, 1130 - 30 * Math.sin(t * 9), "RAGE", 66, { fondo: "#ff5c5c", ang: 0.2 * w }); letrero(c, 540, 850, n ? "nothing." : "come BACK!", 134, { k: entra(t, n ? NEC - 0.1 : f.desde + 0.15), ang: -0.03 });
  });
}
