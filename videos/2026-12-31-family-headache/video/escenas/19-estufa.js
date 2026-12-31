// «Send this to the friend who sleeps next to a heater.» Samir duerme abrazado a una estufa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, estufa, sombra, texto, letrero, SAMIR } from "../comun.js";
const f = voz.frase(19);
export const empieza = "send@19", AMIC = f.en("friend"), ESTUFA = f.en("heater");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc48a", "#fbbb7e", 2040, "#c98a5a"); estufa(c, 720, 2080, 1.9, t); for (let i = 0; i < 4; i++) { const q = (t * 0.6 + i / 4) % 1; c.strokeStyle = "rgba(255,120,60," + 0.7 * Math.sin(q * 3.14) + ")"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(560 + i * 100 + 14 * Math.sin(k + t * 4), 1400 - 140 * q - k * 22); c.stroke(); } sombra(c, 350, 2106, 190); gente(c, { ...SAMIR, gorro: "lana", colorGorro: "#4c8dff" }, { x: 350, suelo: 2100, alto: 960, pose: "quieto", cara: t > ESTUFA - 0.2 ? "ahogo" : "dormido", mira: 0.6, giro: 0.09 + 0.02 * Math.sin(t * 2), t, manoD: [560, 1740], manoI: [500, 1800] }); if (t < ESTUFA - 0.2) for (let i = 0; i < 2; i++) { const q = (t * 0.6 + i / 2) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 230 - 70 * q, 1230 - 130 * q, "z", 70 + 40 * q, { color: "#fff", contorno: "#1f1b3d" }); c.globalAlpha = 1; } letrero(c, 540, 850, "THIS friend", 134, { fondo: "#ffd23f", k: entra(t, AMIC - 0.1), ang: -0.03 });
  });
}
