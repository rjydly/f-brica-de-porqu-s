// «You're at the supermarket. Nuclear alert. Never run to your car.» Tres clientes con los móviles gritando; luego Lola corre hacia el coche y cae el prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, coche, LOL, botiga, alarma, sombra, rayas, letrero, prohibido, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ALERTA = f.en("nuclear"), MAI = f.en("never"), COTXE = f.en("car");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [ALERTA, 1.0], [MAI - 0.1, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > MAI - 0.12; if (!n) { botiga(c); for (const [q, x, d] of [[SAMIR, 215, 0.7], [IRIS, 875, 1.3]]) { sombra(c, x, 1906, 140); gente(c, q, { x: x + 5 * Math.sin(t * 40 + d), suelo: 1900, alto: 820, pose: "quieto", cara: "susto", mira: x < 500 ? 0.5 : -0.5, t: t + d, manoD: [x + 130, 1300], manoI: [x - 120, 1620] }); alarma(c, x + 120, 1230, 0.42, t + d, { ang: 0.1 }); } sombra(c, 540, 2036, 190); gente(c, LOL, { x: 540, suelo: 2030, alto: 960, pose: "quieto", cara: "grito", t, manoI: [420, 1700], manoD: [660, 1700] }); alarma(c, 540, 1660, 0.82, t); letrero(c, 540, 850, "NUCLEAR ALERT", 106, { fondo: "#ff3b4e", color: "#fff", k: entra(t, ALERTA - 0.15) * (1 + 0.02 * w), ang: -0.03 }); return; } c.fillStyle = "#bfe6ff"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#8a92ab"; c.fillRect(-900, 1700, 2900, 1400); rayas(c, t, { y0: 1100, y1: 1800, dir: -1, n: 9 }); coche(c, 850, 1990, 0.92, t, { boca: "risa", mira: -1, bota: 6 }); const x = p.mezcla(120, 330, p.rango(t, MAI - 0.12, FIN)); sombra(c, x, 2020, 170); gente(c, LOL, { x, suelo: 2010, alto: 920, pose: "corre", cara: "susto", mira: 1, t }); prohibido(c, 780, 1700, 270, entra(t, COTXE - 0.12)); letrero(c, 540, 860, "NEVER", 170, { fondo: "#ff3b4e", color: "#fff", k: entra(t, MAI - 0.1), ang: -0.03 });
  });
}
