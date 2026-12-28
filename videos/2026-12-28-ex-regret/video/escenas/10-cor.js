// «A heart. On a beach photo. From grandma.» El corazón late, enorme; la notificación: a la abuela le gusta tu foto de 2019.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, AVIA, cor, platja, texto, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "a@10", PLATJA = f.en("beach"), AVI = f.en("grandma");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AVI, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc2d4", "#ffb6cb"); const b = p.latido(t % 0.8, 0, 0.35); cor(c, 540, 1350, 3 * entra(t, f.desde - 0.25, 0.25) * (1 + 0.08 * b)); c.save(); c.translate(540, 1370); c.rotate(-0.03); const k = entra(t, PLATJA - 0.2); if (k > 0) { c.scale(k, k); e.objeto(c, (c) => e.caja(c, -150, -180, 300, 330, 14, "#fff")); platja(c, -130, -160, 260, 260, t); } c.restore(); const q = p.llega(p.rango(t, AVI - 0.35, AVI)); if (q > 0) { const y = p.mezcla(2500, 1900, q); e.objeto(c, (c) => e.caja(c, 70, y - 130, 940, 250, 50, "#fff")); c.save(); p.circulo(c, 210, y, 96); c.fillStyle = "#d9ceff"; c.fill(); c.clip(); gente(c, AVIA, { x: 210, suelo: y + 250, alto: 350, pose: "quieto", cara: "contento", t }); c.restore(); texto(c, 640, y - 44, "Grandma", 84, { color: "#1f1b3d" }); texto(c, 640, y + 52, "liked your photo", 68, { color: "#6a6a85" }); } letrero(c, 540, 850, t > AVI - 0.35 ? "from GRANDMA" : "from 2019", t > AVI - 0.35 ? 102 : 136, { fondo: t > AVI - 0.35 ? "#ffd23f" : "#fff", k: entra(t, t > AVI - 0.35 ? AVI - 0.05 : PLATJA - 0.1), ang: -0.03 });
  });
}
