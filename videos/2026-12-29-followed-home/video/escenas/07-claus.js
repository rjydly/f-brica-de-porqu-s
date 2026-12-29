// «And at your door, you have to stop. And look for your keys. With your back to the street.» Delante de la puerta, Nora rebusca las llaves en el bolso; la sombra crece en la pared.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, silueta, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", PARAR = f.en("stop"), CLAUS = f.en("keys"), ESQUENA = f.en("back");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CLAUS, 1.04], [FIN + 0.4, 1.2]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#a8794f"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#9b6e47"; for (let j = 0; j < 14; j++) for (let i = -2; i < 8; i++) c.fillRect(i * 190 + (j % 2) * 95, 560 + j * 100, 176, 6); c.fillStyle = "#4a4888"; c.fillRect(-900, 1900, 2900, 1200); e.objeto(c, (c) => { e.caja(c, 600, 980, 420, 930, 16, "#4d3673"); e.caja(c, 630, 1010, 360, 900, 12, "#7a5cc0"); e.caja(c, 680, 1070, 260, 260, 12, "#6a4cae"); e.bola(c, 672, 1500, 30, "#ffd23f"); }); const u = p.rango(t, CLAUS, FIN + 0.3); c.save(); c.globalAlpha = 0.25 + 0.4 * u; silueta(c, 170 + 60 * u, 2040, 700 + 520 * u, "#1a1838"); c.restore(); sombra(c, 460, 2046, 170); const h = 14 * Math.sin(t * 16); gente(c, NORA, { x: 460, suelo: 2040, alto: 960, pose: "quieto", cara: t > ESQUENA - 0.3 ? "susto" : "ahogo", mira: t > ESQUENA - 0.3 ? -0.7 : 0.5, miraY: 0.5, t, manoD: [560 + h, 1700], manoI: [420, 1720] }); e.objeto(c, (c) => { e.caja(c, 430, 1690, 210, 160, 26, "#ff8f3f"); e.caja(c, 430, 1690, 210, 50, 20, "#e0762c"); }); for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.translate(535 + (i - 1) * 120 * q, 1690 - 200 * Math.sin(q * 3)); c.rotate(q * 5); e.caja(c, -26, -16, 52, 32, 8, ["#8fe05c", "#ff8fc0", "#9fdcff"][i], { grosor: 5 }); c.restore(); } letrero(c, 540, 850, t > ESQUENA - 0.3 ? "back to the STREET" : t > CLAUS - 0.2 ? "keys? KEYS?" : "you have to STOP", t > ESQUENA - 0.3 ? 84 : t > CLAUS - 0.2 ? 130 : 106, { fondo: t > ESQUENA - 0.3 ? "#ff3b4e" : "#fff", color: t > ESQUENA - 0.3 ? "#fff" : undefined, k: entra(t, t > ESQUENA - 0.3 ? ESQUENA - 0.2 : t > CLAUS - 0.2 ? CLAUS - 0.1 : PARAR - 0.2), ang: -0.03 });
  });
}
