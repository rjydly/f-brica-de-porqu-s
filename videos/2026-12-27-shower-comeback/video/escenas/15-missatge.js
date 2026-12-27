// «Send this to the friend who texts you, you know what I should have said?» El móvil vibra a las 11:47 de la noche con el mensaje del amigo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, movil, texto, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", AMIC = f.en("friend"), SAPS = f.en("know"), DIT = f.en("said");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SAPS, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#33407c", "#3a4888", 2100, "#28326a"); const n = t > SAPS - 0.3, z = n && t < DIT ? 9 * Math.sin(t * 70) : 0; movil(c, 540 + z, 1560, 1.8, t, { ang: 0.03 * w, dentro: (c) => { c.fillStyle = "#4f8cff"; c.fillRect(-140, -250, 280, 520); texto(c, 0, -170, "11:47", 74, { color: "#fff" }); const k = n ? p.rebota(p.rango(t, SAPS - 0.3, SAPS)) : 0; if (k > 0) { c.save(); c.translate(0, 0); c.scale(k, k); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-116, -80, 232, 170, 24); c.fill(); ["you know what", "I should have", "SAID???"].forEach((s, i) => texto(c, 0, -44 + i * 48, s, i === 2 ? 44 : 30, { color: "#1f1b3d" })); c.restore(); } else ojos(c, 0, 20, 0.9, t, { boca: "o", cierra: 1 }); if (n) ojos(c, 0, 160, 0.8, t, { boca: "o", cejas: -0.8, miraY: -0.8 }); } }); letrero(c, 540, 850, t > DIT - 0.15 ? "go to SLEEP" : "send this", 126, { fondo: t > DIT - 0.15 ? "#ffd23f" : "#fff", k: entra(t, t > DIT - 0.15 ? DIT - 0.15 : AMIC - 0.3), ang: -0.03 });
  });
}
