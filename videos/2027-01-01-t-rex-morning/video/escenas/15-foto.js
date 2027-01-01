// «Send this to the friend who would stop to take a picture.» Bruno con el palo de selfie; el T. rex posa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, trex, carrer, sombra, letrero, BRUNO } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", AMIC = f.en("friend"), PARA = f.en("stop"), FOTO = f.en("picture");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, { x: 300 }); const fl = t > FOTO - 0.05 ? Math.max(0, 1 - (t - FOTO + 0.05) * 4) : 0; sombra(c, 330, 2110, 320); trex(c, 210, 2100, 0.92, t, { boca: 0.25, ulls: "feliz", brac: t > PARA ? 1 : 0.2 }); sombra(c, 740, 2136, 160); gente(c, BRUNO, { x: 780, suelo: 2130, alto: 760, pose: "quieto", cara: "feliz", mira: 0.5, miraY: -0.3, t, manoD: [935, 1770] }); c.strokeStyle = "#1f1b3d"; c.lineWidth = 20; c.lineCap = "round"; c.beginPath(); c.moveTo(938, 1780); c.lineTo(965, 1400); c.stroke(); movil(c, 965, 1330, 0.38, t, { ang: 0.1 }); if (fl > 0) { c.fillStyle = "rgba(255,255,255," + 0.55 * fl + ")"; c.fillRect(-900, -900, 2900, 3900); } letrero(c, 540, 850, t > FOTO - 0.15 ? "say CHEESE!" : t > PARA - 0.15 ? "one SELFIE..." : "THIS friend", t > FOTO - 0.15 ? 142 : 134, { fondo: t > FOTO - 0.15 ? "#8fe05c" : "#ffd23f", k: entra(t, t > FOTO - 0.15 ? FOTO - 0.1 : t > PARA - 0.15 ? PARA - 0.1 : AMIC - 0.1), ang: -0.03 });
  });
}
