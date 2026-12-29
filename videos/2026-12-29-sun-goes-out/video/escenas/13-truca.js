// «But those eight minutes? You already know who you'd call.» Lola, en la playa, marca un número a toda prisa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, LOLA2, mar, solet, sombra, texto, corazones, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "but@13", VUIT = f.en("eight"), SAPS = f.en("know"), TRUCA = f.en("call");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.18]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    mar(c, t); solet(c, 830, 1130, 110, t); sombra(c, 420, 2150, 240); const n = t > SAPS - 0.2; const r2 = gente(c, LOLA2, { x: 420, suelo: 2140, alto: 1100, pose: "quieto", cara: n ? "contento" : "ahogo", mira: 0.7, miraY: 0.25, t, manoD: [660, 1690 + 4 * w], manoI: [330, 1800] }); movil(c, 700, 1620, 0.6, t, { ang: 0.08, dentro: (c) => { c.fillStyle = n ? "#2fae6b" : "#2b2a45"; c.fillRect(-140, -250, 280, 500); if (n) { corazones(c, 0, 120, t); e.bola(c, 0, -20, 84 + 5 * w, "#ff5c8a"); texto(c, 0, -20, "YOU", 66, { color: "#fff" }); } else texto(c, 0, -40, "7:59", 100, { color: "#fff" }); } }); const i = t > TRUCA - 0.25 ? 2 : n ? 1 : 0; letrero(c, 540, 850, ["8 minutes left", "you already KNOW", "WHO?"][i], [118, 86, 150][i], { fondo: ["#fff", "#ffd23f", "#ff9ec2"][i], k: entra(t, [VUIT - 0.1, SAPS - 0.15, TRUCA - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
