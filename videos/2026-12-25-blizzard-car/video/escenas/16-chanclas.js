// «Send this to the friend who drives in winter wearing shorts.» Bruno al volante en bañador y chanclas, con piña colada y flotador; por fuera, el fin del mundo helado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, gente, nieve, ojos, reno, tira } from "../comun.js";
import { copo } from "./10-copo.js";
const f = voz.frase(16);
export const empieza = "send@16", CONDUCE = f.en("drives"), CORTOS = f.en("shorts");
export function pinta(c, t) {
  const w = Math.sin(t * 6), z = p.suaviza(p.rango(t, CORTOS - 0.35, CORTOS + 0.05));
  p.pantalla(c, { x: 540, y: p.mezcla(1130, 1270, z), zoom: p.recorrido([[f.desde, 1.18], [CONDUCE, 1.02], [f.hasta + 0.6, 1.1]])(t), gira: 0.012 * Math.sin(t * 9) }, () => {
    c.fillStyle = "#a6c2e2"; c.fillRect(-900, -900, 2900, 3700); nieve(c, t, { n: 70, viento: 2, s: 1.3 }); reno(c, 880, 1130, 0.85, t, { mira: -1 }); c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(-900, 700, 2900, 640); e.objeto(c, (c) => { e.caja(c, -400, -900, 1900, 1540, 30, "#ff5c9c"); e.caja(c, -200, 1330, 1480, 80, 30, "#3a3560"); }); c.fillStyle = "#5a5490"; c.fillRect(-900, 1400, 2900, 1700); e.objeto(c, (c) => e.caja(c, 150, 1300, 520, 1000, 90, "#6b64a0")); gente(c, { ...BRUNO, ropa: "#ffd23c", franja: "#ff7a3d", pantalon: "#ffd2b0", zapatos: "#4cc9f0" }, { x: 410, suelo: 2090, alto: 1080, pose: "quieto", cara: "contento", mira: 0.6, giro: 0.07 * w, t, manoD: [600, 1590 + 24 * w] }); e.objeto(c, (c) => { e.caja(c, 296, 1745, 104, 130, 20, "#ff5c6c"); e.caja(c, 420, 1745, 104, 130, 20, "#ff5c6c"); e.caja(c, 296, 1725, 228, 60, 16, "#ff5c6c"); c.save(); c.translate(690, 1600); c.rotate(0.3 * w); c.strokeStyle = "#1f1b3d"; c.lineWidth = 50; c.beginPath(); c.ellipse(0, 0, 90, 160, 0.2, 0, 7); c.stroke(); c.strokeStyle = "#8a93ad"; c.lineWidth = 28; c.stroke(); c.restore(); e.bola(c, 610, 1590 + 24 * w, 46, "#ffd2b0"); e.bola(c, 410, 1130 - 8, 1, "#ffd23c", { grosor: 1 }); }); e.objeto(c, (c) => { c.save(); c.translate(900, 1720 + 8 * w); e.pieza(c, (g) => p.poligonoRedondo(g, [[-70, -120], [70, -120], [44, 70], [-44, 70]], 16), "#fff3a8"); tira(c, [20, -120, 70, -230], 16, "#ff5c6c"); e.pieza(c, (g) => { g.beginPath(); g.arc(-40, -150, 80, Math.PI, 0); g.closePath(); }, "#4cc9f0"); c.restore(); }); copo(c, 900, 960, 0.42, t, { boca: "o", brazo: 0 });
  });
}
