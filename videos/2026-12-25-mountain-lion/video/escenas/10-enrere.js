// «Then back away. Slowly. And leave him a way out. Nobody likes a crowded elevator.» Nora recula de puntillas; el puma tiene un camino libre con flecha; y luego, él y ella, apretados en un ascensor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, LOLA, NORA2, SAMIR, flecha, gente, letrero, monte, puma, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "then@10", LENTO = f.en("slowly"), SALIDA = f.en("out"), ASCENSOR = f.en("elevator");
export function pinta(c, t) {
  const n = t > f.en("nobody") - 0.12, u = p.rango(t, f.desde, f.en("nobody")), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [LENTO, 1.03], [SALIDA, 1], [f.en("nobody") - 0.12, 1.03], [ASCENSOR, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!n) { monte(c, t); sombra(c, 200, 1990, 270); puma(c, 210, 1980, 0.86, t, { mira: t > SALIDA ? -1 : 1, boca: "raya", cejas: 0, miraX: t > SALIDA ? -0.7 : 0.9 }); const x = p.mezcla(730, 860, u); sombra(c, x, 1996, 170); gente(c, NORA2, { x, suelo: 1990, alto: 860, pose: "camina", ritmo: 0.45, cara: "listo", mira: -0.9, giro: 0.03, t, manoI: [x - 170, 1560 + 6 * w], manoD: [x - 130, 1600 + 6 * w] }); if (t > SALIDA - 0.25) { const k = p.rebota(p.rango(t, SALIDA - 0.25, SALIDA)); flecha(c, 420, 1160, 300, Math.PI, "#8fe05c", { ancho: 80, k }); letrero(c, 540, 870, "exit this way", 104, { fondo: "#8fe05c", k, ang: -0.03 }); } else if (t > LENTO - 0.15) letrero(c, 540, 870, "slooowly", 120, { k: p.rebota(p.rango(t, LENTO - 0.15, LENTO + 0.05)), ang: 0.03 }); return; } c.fillStyle = "#b9c4d8"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#c9d3e4"; for (let i = 0; i < 5; i++) c.fillRect(-40 + i * 240, 560, 210, 1330); c.fillStyle = "#6f7a94"; c.fillRect(-900, 1890, 2900, 1500); e.objeto(c, (c) => e.caja(c, -60, 1500, 1200, 32, 16, "#eef2fa")); for (const [Q, x, m] of [[LOLA, 160, 0.7], [BRUNO, 930, -0.7]]) gente(c, Q, { x, suelo: 1960, alto: 820, pose: "quieto", cara: "preocupado", mira: m, t }); puma(c, 390, 1995, 0.92, t, { sentado: 1, boca: "mal", cejas: -0.8, orejas: 0.7, miraX: 0.6 * w }); gente(c, SAMIR, { x: 800, suelo: 2010, alto: 780, pose: "quieto", cara: "ahogo", mira: -0.8, giro: 0.02 * w, t }); if (t > ASCENSOR - 0.4) letrero(c, 540, 870, "floor 47", 110, { fondo: "#2b2038", color: "#ff8a5c", k: p.rebota(p.rango(t, ASCENSOR - 0.4, ASCENSOR - 0.2)) });
  });
}
