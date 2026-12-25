// «Right now, that volcano isn’t awake. It’s snoring.» De noche, el volcán, con gorro, ronca bolitas de humo; un guardabosques de puntillas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, gente, letrero, texto, volcan } from "../comun.js";
const f = voz.frase(13);
export const empieza = "right@13", DESPIERTO = f.en("awake"), RONCA = f.en("snoring");
export function pinta(c, t) {
  const w = Math.sin(t * 2.4), x = p.mezcla(-120, 330, p.rango(t, f.desde - 0.3, f.hasta));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.04], [DESPIERTO, 1], [RONCA, 1.05], [f.hasta + 0.5, 1.12]])(t) }, () => {
    c.fillStyle = "#2a2a68"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#fff"; for (let i = 0; i < 30; i++) { const y = 580 + (i * 137) % 700; p.circulo(c, (i * 263) % 1080, y, 4 + 2 * Math.sin(t * 3 + i)); c.fill(); } c.fillStyle = "#fff3b8"; p.circulo(c, 170, 1050, 80); c.fill(); c.fillStyle = "#33357c"; for (const [a, r] of [[60, 340], [980, 380]]) { p.ovalo(c, a, 1860, r, 260); c.fill(); } volcan(c, 620, 1930, 1.12, t, { cierra: 1, boca: w > 0 ? "o" : "feliz", cejas: 0, hincha: 0.5 + 0.5 * w, gorro: 1 }); c.fillStyle = "#3f7f5c"; c.fillRect(-900, 1910, 2900, 1000); gente(c, { ...SAMIR, ropa: "#8a9a4c", franja: "#ffd23f", pantalon: "#5a4a30" }, { x, suelo: 2030 - 20 * Math.abs(Math.sin(t * 4)), alto: 520, pose: "camina", cara: "listo", mira: 0.8, giro: 0.04 * w, t }); for (let i = 0; i < 3; i++) { const q = (t * 0.4 + i / 3) % 1; c.globalAlpha = Math.min(1, (1 - q) * 2); texto(c, 850 + 70 * q, 1330 - 200 * q, "Z", 70 + 70 * q, { color: "#fff", contorno: "#1f1b3d", ang: 0.2 }); } c.globalAlpha = 1; if (t > RONCA - 0.2) letrero(c, 540, 870, "shhh", 136, { fondo: "#8fb4ff", k: p.rebota(p.rango(t, RONCA - 0.2, RONCA)), ang: -0.03 });
  });
}
