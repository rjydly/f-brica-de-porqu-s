// «Send this to the friend you'd trust with the broom.» Iris, de pie, entrega la escoba como una espada; Bruno, de rodillas, la recibe emocionado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, granera, sombra, letrero, IRIS, BRUNO } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIC = f.en("friend"), CONFIA = f.en("trust"), ESC = f.en("broom");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CONFIA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t * 1.6, "#ffd76a", "#ffcf54", 1500); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[120, 2060], [960, 2060], [1200, 2500], [-120, 2500]]), "#ff3b4e"); }); sombra(c, 270, 2056, 170); sombra(c, 800, 2066, 200); const d = 20 * w; gente(c, { ...IRIS, ropa: "#8a7ae0", franja: "#ffd23f" }, { x: 270, suelo: 2050, alto: 1000, pose: "quieto", cara: "listo", mira: 0.8, miraY: 0.3, t, manoD: [500, 1650 + d], manoI: [400, 1690 + d] }); gente(c, { ...BRUNO, ropa: "#8fe05c", franja: "#fff" }, { x: 800, suelo: 2060, alto: 940, pose: "agachado", cara: t > ESC - 0.2 ? "contento" : "susto", mira: -0.8, miraY: -0.5, t, manoI: [660, 1770 + d], manoD: [720, 1800 + d] }); granera(c, 300, 1610 + d, 0.62, -1.3, t, { boca: "risa", cierra: 1 }); if (t > ESC) for (let i = 0; i < 10; i++) { const a = i * 0.628 + t, q = 0.5 + 0.5 * Math.sin(t * 7 + i * 2); c.fillStyle = "#fff"; p.estrella(c, 640 + Math.cos(a) * 330, 1640 + Math.sin(a) * 300, 4, 42 * q, 12 * q, 0); c.fill(); } letrero(c, 540, 850, t > ESC - 0.25 ? "the chosen one" : "send this", 118, { fondo: t > ESC - 0.25 ? "#ffd23f" : "#fff", k: entra(t, t > ESC - 0.25 ? ESC - 0.25 : f.desde + 0.15), ang: -0.03 });
  });
}
