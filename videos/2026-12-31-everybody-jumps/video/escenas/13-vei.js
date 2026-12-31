// «So no, we can't move the Earth. But your upstairs neighbor keeps trying.» El vecino de arriba salta; la lámpara de Teo, en la cama, tiembla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, VEI, espai, terra, texto, polvo, letrero, prohibido, TEO } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", NO = f.en("no"), TERRA = f.en("Earth"), VEI2 = f.en("neighbor"), PROVA = f.en("trying");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [VEI2 - 0.6, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("but") - 0.05; if (!n) { espai(c, t); terra(c, 540, 1560, 400, t); prohibido(c, 540, 1560, 420, entra(t, TERRA - 0.2)); letrero(c, 540, 850, "it WON'T move", 124, { fondo: "#fff", k: entra(t, NO), ang: -0.03 }); return; } const q = (t * 1.7) % 1, y = 4 * q * (1 - q), im = Math.exp(-q * 9), sx = 10 * im * Math.sin(t * 70); c.fillStyle = "#5a4a90"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#e8a06a"; c.fillRect(-900, 960, 2900, 640); c.fillStyle = "#2f3678"; c.fillRect(-900, 1640, 2900, 1400); gente(c, VEI, { x: 560, suelo: 1590 - 90 * y, alto: 480, pose: y > 0.3 ? "salta" : "agachado", cara: "feliz", t }); e.objeto(c, (c) => e.caja(c, -200, 1586, 1500, 62, 6, "#8a5a44")); polvo(c, 560, 1660, 190, q * 1.4, { color: "#d9d3ee" }); c.save(); c.translate(760 + sx, 1650); c.rotate(0.35 * im * Math.sin(t * 40) + 0.08 * Math.sin(t * 5)); e.objeto(c, (c) => { e.caja(c, -5, 0, 10, 130, 4, "#2b2a45"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-50, 120], [50, 120], [86, 200], [-86, 200]], 10), "#ffd23f"); }); c.restore(); c.save(); c.translate(0, 8 * im); gente(c, TEO, { x: 330, suelo: 2480, alto: 760, pose: "quieto", cara: "enfado", miraY: -0.9, mira: 0.3, t }); e.objeto(c, (c) => { e.caja(c, 60, 2010, 620, 300, 40, "#ff8f3f"); e.caja(c, 60, 1990, 620, 70, 30, "#fff"); }); c.restore(); letrero(c, 540, 850, "THIS guy tries", 122, { fondo: "#ffd23f", k: entra(t, VEI2 - 0.4), ang: 0.03 }); if (im > 0.4 && t > VEI2) texto(c, 230, 1130, "THUD", 130, { color: "#fff", contorno: "#1f1b3d", ang: -0.12 });
  });
}
