// «You just landed. Hard. And there's an orange light in the window that shouldn't be there.» El avión toca tierra de golpe; luz naranja en la ventanilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, flama, nit, avio, estallido, polvo, rayas, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you@2", TERRA = f.en("landed"), FORT = f.en("Hard"), LLUM = f.en("orange"), NO = f.en("shouldn't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [LLUM - 0.3, 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("and") - 0.05) { nit(c, t); const u = p.rango(t, f.desde - 0.2, FORT), y = p.mezcla(1240, 1690, u * u) - 60 * p.latido(t, FORT + 0.16, 0.4); avio(c, 520 + 40 * u, y, 0.92, t, { foc: 0 }); polvo(c, 440, 1890, 260, p.rango(t, FORT, FORT + 0.7)); rayas(c, t, { y0: 1100, y1: 1800, n: 8, dir: -1, color: "rgba(255,255,255,0.25)" }); if (t > FORT - 0.05) estallido(c, 470, 1870, 230, p.rango(t, FORT, FORT + 0.4)); letrero(c, 540, 850, t > FORT - 0.1 ? "HARD." : "you LANDED", t > FORT - 0.1 ? 200 : 136, { fondo: t > FORT - 0.1 ? "#ff3b4e" : "#8fe05c", color: t > FORT - 0.1 ? "#fff" : undefined, k: entra(t, t > FORT - 0.1 ? FORT - 0.1 : TERRA - 0.15), ang: -0.03 }); return; } c.fillStyle = "#e9e3f2"; c.fillRect(-900, -900, 2900, 3800); const X = 660, Y = 1390; e.objeto(c, (c) => e.caja(c, X - 300, Y - 400, 600, 800, 250, "#fff")); c.save(); c.beginPath(); c.roundRect(X - 230, Y - 330, 460, 660, 200); c.fillStyle = "#3a2f66"; c.fill(); c.clip(); const g = 0.5 + 0.5 * Math.sin(t * 5); c.fillStyle = "rgba(255,140,50," + (0.45 + 0.25 * g) + ")"; c.fillRect(X - 300, Y - 400, 600, 800); flama(c, X - 90, Y + 350, 2.6, t); flama(c, X + 120, Y + 360, 2.2, t, 3); c.restore(); c.fillStyle = "rgba(255,140,50,0.12)"; c.fillRect(-900, -900, 2900, 3800); gente(c, JO, { x: 210, suelo: 2360, alto: 1150, pose: "quieto", cara: t > LLUM ? "susto" : "duda", mira: 0.9, miraY: -0.1, tinte: ["#ff9a4a", 0.18 + 0.1 * g], t }); letrero(c, 540, 850, t > NO - 0.1 ? "NOT normal" : "ORANGE light", t > NO - 0.1 ? 144 : 124, { fondo: t > NO - 0.1 ? "#ff3b4e" : "#ff9a2e", color: t > NO - 0.1 ? "#fff" : undefined, k: entra(t, t > NO - 0.1 ? NO - 0.1 : LLUM - 0.1), ang: 0.03 });
  });
}
