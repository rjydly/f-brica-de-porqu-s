// «Then your phone dies. No calls. No news. So how do you know when to leave?» El móvil se queda sin batería y se duerme; al fondo del pasillo oscuro, algo brilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, fondo, entra, movil, LOL, passadis, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "then@14", MOR = f.en("dies"), SAP = f.en("know"), SURT = f.en("leave");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MOR, 1.08], [f.en('so') - 0.05, 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("so") - 0.05; if (!n) { fondo(c, "#8f86d8", "#877dd0"); const u = p.rango(t, MOR - 0.15, MOR + 0.25); movil(c, 540, 1500 + 40 * u, 1.75, t, { ang: 0.04 * w * (1 - u) + 0.16 * u, dentro: (c) => { c.fillStyle = u > 0.4 ? "#33324f" : "#dff3ff"; c.fillRect(-140, -250, 280, 500); c.strokeStyle = u > 0.4 ? "#fff" : "#1f1b3d"; c.lineWidth = 10; c.strokeRect(-64, -190, 118, 60); c.fillStyle = "#ff3b4e"; c.fillRect(-56, -182, u > 0.4 ? 0 : 20 + 6 * w, 44); c.fillStyle = c.strokeStyle; c.fillRect(56, -174, 12, 28); if (u > 0.4) { c.fillStyle = "#8a92c8"; p.ovalo(c, 0, 20, 116, 92); c.fill(); } ojos(c, 0, 0, 1.25, t, { boca: u > 0.4 ? null : "mal", cierra: u > 0.4, cejas: u > 0.4 ? 0 : -0.8 }); } }); letrero(c, 540, 850, t > f.en("no") - 0.1 ? "no news" : t > MOR - 0.15 ? "0%" : "1%", 150, { fondo: t > MOR - 0.15 ? "#fff" : "#ff5c5c", color: t > MOR - 0.15 ? undefined : "#fff", k: entra(t, t > f.en("no") - 0.1 ? f.en("no") - 0.08 : t > MOR - 0.15 ? MOR - 0.12 : f.desde + 0.1), ang: 0.03 }); return; } passadis(c, t); letrero(c, 540, 850, "when is it safe?", 112, { fondo: "#ffd23f", k: entra(t, SAP - 0.15), ang: -0.03 }); gente(c, LOL, { x: 200, suelo: 2300, alto: 900, pose: "quieto", cara: "susto", mira: 0.8, miraY: -0.2, t });
  });
}
