// «You found one? Don't break it. Take a photo. Throw a towel over it. And get out.» Nora hace la foto, tira una toalla encima y sale con la maleta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, pis, maleta, sombra, letrero, prohibido, NORA } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", TROBADA = f.en("found"), NO = f.en("don't"), FOTO = f.en("photo"), TOVALLOLA = f.en("towel"), FORA = f.en("out");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NO, 1.04], [FOTO, 1.0], [TOVALLOLA, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const i = t > f.en("get") - 0.1 ? 3 : t > f.en("throw") - 0.05 ? 2 : t > f.en("take") - 0.05 ? 1 : 0; pis(c, t, { obre: 0, ull: i < 2 ? 0.8 : 0 }); if (i >= 2) { const u = p.rango(t, f.en("throw"), TOVALLOLA + 0.15), X = p.mezcla(330, 585, u), Y = p.mezcla(1500, 1590, u) - 330 * Math.sin(u * 3.14); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(X - 135, Y + 100); g.quadraticCurveTo(X - 120, Y - 80, X, Y - 84); g.quadraticCurveTo(X + 120, Y - 80, X + 135, Y + 100); for (let q = 0; q < 3; q++) g.quadraticCurveTo(X + 90 - q * 90, Y + 72, X + 45 - q * 90, Y + 104); g.closePath(); }, "#7dd3f5")); } if (i < 3) { sombra(c, 260, 2036, 180); gente(c, NORA, { x: 260, suelo: 2030, alto: 1000, pose: "quieto", cara: i ? "listo" : "susto", mira: 0.9, miraY: 0.2, t, manoD: i === 1 ? [470, 1570] : i === 2 ? [500, 1520] : undefined }); if (i === 1) { movil(c, 480, 1500, 0.4, t, { ang: 0.06 }); const l = p.latido(t, FOTO + 0.1, 0.5); if (l > 0) { c.fillStyle = "rgba(255,255,255," + 0.45 * l + ")"; c.fillRect(-900, -900, 2900, 3800); } } } else { const u = p.rango(t, f.en("get") - 0.1, FIN + 0.3), x = p.mezcla(300, -180, u); sombra(c, x, 2036, 180); maleta(c, x + 210, 2050, 0.95, 0.05 * w); gente(c, NORA, { x, suelo: 2030, alto: 1000, pose: "corre", cara: "susto", mira: -1, t }); } if (!i && t > NO - 0.1) prohibido(c, 600, 1590, 160, entra(t, NO - 0.1)); letrero(c, 540, 850, i === 3 ? "and OUT" : i === 2 ? "towel on it" : i ? "take a PHOTO" : t > NO - 0.1 ? "don't touch it" : "found one", i === 0 ? 122 : 126, { fondo: ["#fff", "#ffd23f", "#9fdcff", "#8fe05c"][i], k: entra(t, i === 3 ? FORA - 0.2 : i === 2 ? TOVALLOLA - 0.2 : i ? FOTO - 0.2 : t > NO - 0.1 ? NO - 0.05 : TROBADA - 0.1), ang: i % 2 ? 0.03 : -0.03 });
  });
}
