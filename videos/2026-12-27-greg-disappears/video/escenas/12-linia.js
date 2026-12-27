// «Want to catch it? Left eye closed. Star again. Now bring this broken line closer. See? Your brain just fixed it.» SEGUNDA PRUEBA: la estrella y una línea rota; al acercar el móvil, el hueco se rellena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, bocadillo, entra, movil, PLA, pla, estel, cervell, texto, letrero, flecha } from "../comun.js";
const f = voz.frase(12);
export const empieza = "want@12", ESTEL = f.en("star"), LINIA = f.en("line"), FET = f.en("fixed");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.0]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("left") - 0.08) { rayos(c, t, "#c9b8ff", "#bfaaff", 1450); cervell(c, 540, 1520 + 16 * w, 1.5, t, { boca: "o", cejas: -0.6, mira: Math.sin(t * 9) }); bocadillo(c, 540, 870, "who, me?", 124, entra(t, f.desde + 0.05), { ang: 0.03, lado: 1 }); return; } pla(c); const g = t > f.en("now") - 0.6, u = p.rango(t, f.en("now"), FET), k = p.suaviza(p.rango(t, f.en("left"), f.en("left") + 0.5)); for (const [a, b] of [[500, 770], [925, 1200]]) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 46; c.lineCap = "butt"; c.beginPath(); c.moveTo(a, 822); c.lineTo(p.mezcla(a, b, k), 822); c.stroke(); } estel(c, 130, 800, 0.95, t, { compte: g ? u : 0 }); flecha(c, 130, 1130 + 14 * w, 130, -1.571, "#ff5c5c", { ancho: 54 }); letrero(c, 330, 1240, "look here", 92, { fondo: "#ffd23f", k: entra(t, ESTEL - 0.3) }); letrero(c, 330, 1400, "left eye closed", 60, { k: entra(t, f.en("left") - 0.1) }); const q = 0.38 + 0.4 * p.suaviza(u); movil(c, 330, 1730, q, t, { dentro: (c) => { c.fillStyle = PLA; c.fillRect(-140, -250, 280, 500); texto(c, 0, 0, "closer", 70); } });
  });
}
