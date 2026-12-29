// «And if it's too late? You've been calling him buddy for two years? Now you can't ask.» El calendario pasa volando: dos años de «hey, buddy».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, DANIEL, festa, sombra, texto, letrero, TEO } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", TARD = f.en("late"), BUDDY = f.en("buddy"), ANYS = f.en("years"), ARA = f.en("can't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ARA, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); const a = t > ARA - 0.4; sombra(c, 230, 2086, 180); sombra(c, 850, 2086, 180); const b = t > BUDDY - 0.5 && !a; gente(c, TEO, { x: 230, suelo: 2080, alto: 860, pose: b ? "saluda" : "quieto", cara: a ? "ahogo" : t > TARD - 0.3 && !b ? "preocupado" : "contento", mira: a ? 0.2 : 0.8, t }); gente(c, DANIEL, { x: 850, suelo: 2080, alto: 880, pose: b ? "saluda" : "quieto", cara: "contento", mira: -0.8, t }); if (t > BUDDY - 0.6) { const N = a ? 24 : Math.floor(24 * p.rango(t, BUDDY - 0.2, ANYS + 0.3)), z = (t * 7) % 1; c.save(); c.translate(540, 1850); e.objeto(c, (c) => { e.caja(c, -150, -170, 300, 330, 20, "#fff"); e.caja(c, -150, -170, 300, 86, 20, "#ff5c5c"); }); texto(c, 0, -126, "month", 56, { color: "#fff" }); texto(c, 0, 48, String(Math.max(1, N)), 170); if (!a && t < ANYS + 0.3) { c.save(); c.globalAlpha = 1 - z; c.translate(150 * z, -260 * z); c.rotate(z * 1.4); e.objeto(c, (c) => e.caja(c, -130, -80, 260, 220, 14, "#fff")); c.restore(); } c.restore(); } if (b) if (t < ANYS - 0.5) bocadillo(c, 330, 960, "hey, buddy!", 96, entra(t, BUDDY - 0.3), { lado: 1 }); const i = a ? 2 : t > ANYS - 0.5 ? 1 : 0; if (i || !b) letrero(c, 540, 850, ["too LATE?", "2 YEARS", "you CAN'T ask"][i], [150, 170, 122][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [TARD - 0.2, ANYS - 0.4, ARA - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
