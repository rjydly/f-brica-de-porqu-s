// «One scientist says, maybe thirteen times better than you can see it.» El ojo enorme del T. rex; Nora, al lado, con gafas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, VERD, FOSCA, NO, trex, sombra, letrero, SAMIR } from "../comun.js";
const f = voz.frase(3);
export const empieza = "one@3", CIENT = f.en("scientist"), TRETZE = f.en("thirteen"), MILLOR = f.en("better");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TRETZE - 0.2; if (!n) { fondo(c, "#8fd0f0", "#86c8ea", 2060, "#5f9fc8"); sombra(c, 300, 2126, 170); gente(c, { ...SAMIR, gafas: true, ropa: "#ffffff", franja: null, colorPelo: "#8a6a5a" }, { x: 300, suelo: 2120, alto: 980, pose: "quieto", cara: "listo", habla: true, mira: 0.6, t, manoD: [470, 1690 + 12 * Math.sin(t * 6)] }); c.save(); c.translate(770, 2060); e.objeto(c, (c) => e.caja(c, -190, -260, 380, 270, 20, "#8a5a3c")); c.beginPath(); c.rect(-400, -900, 900, 640); c.clip(); trex(c, -190, 90, 0.86, t, { ulls: "normal", boca: 0.2 }); c.restore(); letrero(c, 540, 850, "one SCIENTIST:", 122, { fondo: "#fff", k: entra(t, CIENT - 0.15), ang: -0.03 }); return; } c.fillStyle = VERD; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = FOSCA; for (const [a, b, R] of [[90, 1120, 50], [960, 1180, 40], [1000, 1960, 60], [60, 1800, 36], [880, 2080, 34]]) { p.circulo(c, a, b, R); c.fill(); } const k = 1 + 0.03 * Math.sin(t * 3); e.objeto(c, (c) => e.bola(c, 560, 1560, 400 * k, "#fff8d8")); c.fillStyle = "#ffb52e"; p.circulo(c, 560 + 26 * Math.sin(t * 2), 1570, 250 * k); c.fill(); c.fillStyle = "#1f1b3d"; p.ovalo(c, 560 + 30 * Math.sin(t * 2), 1570, 74, 210); c.fill(); c.fillStyle = "#fff"; p.circulo(c, 480, 1440, 46); c.fill(); gente(c, { ...NO, gafas: true }, { x: 210, suelo: 2160, alto: 520, pose: "quieto", cara: "duda", mira: 0.7, miraY: -0.5, t }); letrero(c, 540, 850, t > MILLOR - 0.15 ? "13x BETTER" : "maybe 13x", t > MILLOR - 0.15 ? 154 : 156, { fondo: "#ffd23f", k: entra(t, t > MILLOR - 0.15 ? MILLOR - 0.1 : TRETZE - 0.1), ang: 0.03 });
  });
}
