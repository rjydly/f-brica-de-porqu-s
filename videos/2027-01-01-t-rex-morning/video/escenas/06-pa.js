// «And last night, you had garlic bread.» El pan de ajo de anoche: un olor verde sale del armario.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, NO, habitacio, paAll, pudor, sombra, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", NIT = f.en("night"), PA = f.en("garlic");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PA - 0.3; if (!n) { habitacio(c, t, { nit: 1 }); sombra(c, 540, 2126, 180); gente(c, NO, { x: 540, suelo: 2120, alto: 980, pose: "quieto", cara: "feliz", habla: true, t, manoD: [680, 1640 + 20 * Math.sin(t * 8)], manoI: [400, 1700] }); paAll(c, 740, 1580 + 20 * Math.sin(t * 8), 0.8, t, -0.5); paAll(c, 360, 1690, 0.7, t, 0.3); letrero(c, 540, 850, "last NIGHT...", 140, { fondo: "#fff", k: entra(t, NIT - 0.15), ang: 0.03 }); return; } fondo(c, "#ffe9a8", "#fbe29a"); const k = p.rebota(p.rango(t, PA - 0.3, PA)); for (let i = 0; i < 2; i++) paAll(c, 540, 1740 - i * 90, 2.0 * k, t, 0.05 * Math.sin(t * 5 + i)); pudor(c, 260, 1560, t, { dx: -120, n: 4, amp: 380 }); pudor(c, 560, 1480, t + 0.3, { dx: 80, n: 5, amp: 360 }); pudor(c, 800, 1560, t + 0.6, { dx: 120, n: 4, amp: 380 }); letrero(c, 540, 850, "GARLIC BREAD", 128, { fondo: "#8fe05c", k: entra(t, PA - 0.25), ang: -0.03 });
  });
}
