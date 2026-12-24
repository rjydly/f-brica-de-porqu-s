// «Send this to whoever always picks rock. After you’ve played them.» El hermano, sin pizza, recibe el vídeo en el móvil; mira despacio su propio puño... y detrás pasa el otro, masticando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, TITO, mano, pizza, salon, sombra, texto } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", PIEDRA = f.en("rock"), DESPUES = f.en("after");
export function pinta(c, t) {
  const w = Math.sin(t * 9), v = p.suaviza(p.rango(t, PIEDRA - 0.25, PIEDRA + 0.1)), d = t > DESPUES - 0.1, k = p.rebota(p.rango(t, PIEDRA - 0.2, PIEDRA + 0.05)), x2 = p.recorrido([[DESPUES - 0.2, 1500], [DESPUES + 0.35, 850], [f.hasta + 0.6, 840]])(t);
  p.pantalla(c, { x: p.mezcla(500, 540, v), y: 1070, zoom: p.recorrido([[f.desde, 1.2], [PIEDRA - 0.2, 1.26], [PIEDRA + 0.1, 1.08], [f.hasta + 0.6, 1.16]])(t) }, () => {
    salon(c, t); if (d) { sombra(c, x2, 1806, 170); e.objeto(c, (c) => { const r = p.persona(c, e, { x: x2, suelo: 1800 - 24 * Math.abs(w), alto: 860, quien: TEO, pose: "quieto", cara: "contento", mira: -1, giro: 0.05 * w, t, manoI: [x2 - 120, 1310] }); pizza(c, r.manoI[0] - 10, r.manoI[1] - 60, 0.42, t, -0.4 + 0.1 * w); }); }
    const x = 380; sombra(c, x, 1866, 190); const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x, suelo: 1860, alto: 960, quien: TITO, pose: "sentado", cara: v > 0.5 ? (d ? "susto" : "duda") : "triste", mira: v > 0.5 ? 0.9 : 0.4, miraY: v > 0.5 ? 0.2 : 0.8, giro: 0.02 * w, t, manoD: v < 0.5 ? [x + 130, 1560] : undefined })); if (v < 0.5) p.movil(c, e, r.manoD[0], r.manoD[1] - 60, 130, (c, { w: W, h }) => { c.fillStyle = "#ffd23c"; c.fillRect(0, 0, W, h); c.fillStyle = "#e0442f"; p.poligono(c, [[W * 0.34, h * 0.36], [W * 0.34, h * 0.64], [W * 0.72, h * 0.5]]); c.fill(); }); }); if (v > 0.2) mano(c, 640 - 40 * (1 - v), 1560 + 12 * w, 0.8 * k, t, "piedra", { piel: "#b97a50", manga: TITO.ropa, ang: -0.12 + 0.12 * Math.sin(t * 4), lado: -1, brazo: 420, cara: d ? "mal" : "feliz", mira: -1 });
    if (d) texto(c, 380, 760, "...", 170, { color: "#ffffff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, DESPUES, DESPUES + 0.2)) });
  });
}
