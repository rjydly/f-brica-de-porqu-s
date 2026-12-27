// «Send this to the friend who always forgets where they parked.» Samir, perdido entre filas de coches, aprieta la llave; los coches disimulan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, coche, sombra, letrero, SAMIR } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIC = f.en("friend"), OBLIDA = f.en("forgets"), ON = f.en("where");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [OBLIDA, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#a9dcf7"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#6a7192"; c.fillRect(-900, 1240, 2900, 2000); const C = ["#ffd23f", "#4cc9f0", "#8fe05c", "#ff9ec2", "#a895ff", "#ff8a3d"], z = Math.sin(t * 7); for (let i = 0; i < 4; i++) coche(c, 20 + i * 350, 1400, 0.44, t + i, { col: C[i], boca: "feliz", mira: Math.sin(t * 3 + i), cierra: 0 }); for (const [x, k] of [[170, 4], [920, 5]]) coche(c, x, 1690, 0.62, t + k, { col: C[k], boca: "o", mira: x < 500 ? -1 : 1, miraY: -0.6 }); sombra(c, 540, 2030, 190); gente(c, SAMIR, { x: 540, suelo: 2024, alto: 940, pose: "quieto", cara: t > ON - 0.2 ? "preocupado" : "duda", mira: z > 0 ? 0.8 : -0.8, giro: 0.03 * z, t, manoD: [850, 1390 + 14 * z], manoI: [430, 1760] }); e.objeto(c, (c) => { e.bola(c, 858, 1350 + 14 * z, 30, "#ffd23f"); e.caja(c, 828, 1252 + 14 * z, 60, 90, 16, "#33324f"); }); for (let i = 0; i < 3; i++) { const q = (t * 1.4 + i / 3) % 1; c.strokeStyle = "rgba(255,255,255," + (1 - q) + ")"; c.lineWidth = 11; c.beginPath(); c.arc(858, 1260 + 14 * z, 60 + 120 * q, -2.3, -0.8); c.stroke(); } letrero(c, 540, 850, t > ON - 0.2 ? "beep? beep??" : "this friend", 124, { fondo: t > ON - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > ON - 0.2 ? ON - 0.2 : AMIC - 0.2), ang: 0.03 });
  });
}
