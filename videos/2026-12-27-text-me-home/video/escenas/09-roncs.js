// «Send this to the friend who gets home, and never says it.» Bruno duerme como un tronco; a su lado, el móvil salta con 14 llamadas perdidas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, movil, cama, texto, letrero, BRUNO } from "../comun.js";
const f = voz.frase(9);
export const empieza = "send@9", AMIC = f.en("friend"), MAI = f.en("never"), DIU = f.en("says");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [AMIC, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#7a6fc8", "#7268c0", 1880, "#4f468c"); cama(c, { ...BRUNO, ropa: "#8fe05c" }, t, { x: 400, s: 0.95, y: -40, cara: "dormido" }); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; texto(c, 560 + 130 * q, 1240 - 200 * q, "Z", 60 + 70 * q, { color: "#fff" }); } const z = 12 * Math.sin(t * 60), J = 40 * Math.abs(Math.sin(t * 9)); e.objeto(c, (c) => e.caja(c, 730, 1880, 330, 300, 20, "#a8703c")); movil(c, 890 + z, 1650 - J, 0.82, t, { ang: 0.12 * Math.sin(t * 18), dentro: (c) => { c.fillStyle = "#ff3b4e"; c.fillRect(-140, -250, 280, 520); texto(c, 0, -140, "14", 130, { color: "#fff" }); texto(c, 0, -40, "missed", 56, { color: "#fff" }); ojos(c, 0, 80, 1.05, t, { boca: "o", cejas: -0.9 }); } }); letrero(c, 540, 850, t > MAI - 0.15 ? "14 missed calls" : "this friend", 116, { fondo: t > MAI - 0.15 ? "#ff3b4e" : "#fff", color: t > MAI - 0.15 ? "#fff" : undefined, k: entra(t, t > MAI - 0.15 ? MAI - 0.15 : AMIC - 0.2), ang: 0.03 });
  });
}
