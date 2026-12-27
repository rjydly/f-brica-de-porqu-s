// «The muscles that close your hand are stronger than the ones that open it. So the hand holds on.» Pulso: el músculo que cierra, enorme, tumba al que abre; luego la mano, bien cerrada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, maTossuda, muscul, texto, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "the@6", TANCA = f.en("close"), FORTS = f.en("stronger"), OBRE = f.en("open"), MA = f.en("holds");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [FORTS, 1.05], [f.en('so') - 0.05, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("so") - 0.05; if (n) { rayos(c, t * 2, "#ffd76a", "#ffcf54", 1500); const b = p.latido(t, MA, 0.3); maTossuda(c, 610 + 6 * Math.sin(t * 60), 1560, 1.35 + 0.09 * b, t, { boca: "mal", cejas: -0.9, miraY: -0.7 }); letrero(c, 540, 850, "stuck.", 160, { fondo: "#ff3b4e", color: "#fff", k: entra(t, MA - 0.1), ang: -0.03 }); return; } rayos(c, t, "#8fdcff", "#7fd2fa", 1500); const k = p.suaviza(p.rango(t, FORTS - 0.2, OBRE)), q = 26 * Math.sin(t * 11) * (1 - k), hx = p.mezcla(560, 700, k) + q, hy = p.mezcla(1500, 1700, k); muscul(c, 300, 1870, 1.35, t, { boca: k > 0.5 ? "risa" : "raya", cejas: 0.9, mira: 0.8, ma: [(hx - 300) / 1.35, (hy - 1870) / 1.35] }); muscul(c, 860, 1870, 0.72, t, { col: "#8fe05c", boca: k > 0.5 ? "mal" : "o", cejas: -0.9, mira: -0.8, ma: [(hx - 860) / 0.72, (hy - 1870) / 0.72] }); e.objeto(c, (c) => { e.bola(c, hx, hy, 70, "#ffd23f"); e.caja(c, -200, 1840, 1480, 70, 20, "#a8613a"); e.caja(c, -100, 1900, 1280, 700, 0, "#8a4a2c"); }); texto(c, 300, 1990, "CLOSE", 110, { color: "#fff" }); texto(c, 850, 1990, "OPEN", 84, { color: "#fff" }); letrero(c, 540, 900, k > 0.6 ? "CLOSE wins" : "muscle fight", 124, { fondo: k > 0.6 ? "#ff6b6b" : "#fff", k: entra(t, k > 0.6 ? FORTS + 0.15 : f.desde + 0.2), ang: 0.03 });
  });
}
