// «Phone in your hand. Headphones out. Head up.» El móvil en la mano, los auriculares fuera, la cabeza alta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, carrer, auriculars, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(9);
export const empieza = "phone@9", MOBIL = f.en("phone"), FORA = f.en("out"), CAP = f.en("head"), AMUNT = f.en("up");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [AMUNT, 1.08], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const o = t > f.en("headphones") - 0.05, h = t > CAP - 0.05, q = p.rango(t, FORA - 0.25, FORA + 0.35); carrer(c, t, 2300 + t * 120); sombra(c, 440, 2110, 220); const r2 = gente(c, NORA, { x: 440, suelo: 2100, alto: 1180, pose: "quieto", cara: h ? "listo" : "preocupado", mira: h ? 0.9 : 0.4, miraY: h ? -0.2 : p.mezcla(0.6, 0.1, p.rango(t, f.desde, CAP)), giro: h ? 0 : 0.03, t, manoD: [690, 1700] }); movil(c, 715, 1640, 0.5, t, { ang: 0.08 }); if (q < 1) { c.save(); c.translate(170 * q, 700 * q * q); c.rotate(0.4 * q); auriculars(c, r2); c.restore(); } letrero(c, 540, 850, h ? "head UP" : o ? "headphones OUT" : "phone in HAND", h ? 150 : 108, { fondo: h ? "#8fe05c" : "#fff", k: entra(t, h ? CAP : o ? f.en("headphones") : MOBIL), ang: h ? 0.03 : -0.03 });
  });
}
