// «No way out? Then pick a room with a lock. Close the door. Lock it.» Teo cierra la puerta y echa el pestillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEOP, habitacio, porta, sombra, estallido, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "no@6", PANY = f.en("lock"), TANCA = f.en("close"), CLAU = f.en("lock");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TANCA, 1.03], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const L = f.en("lock", 2), u = p.llega(p.rango(t, TANCA - 0.2, TANCA + 0.15)); habitacio(c, { x: 700 }); porta(c, 640, 1900, { clau: p.rebota(p.rango(t, L - 0.1, L + 0.12)) * (t > L - 0.1 ? 1 : 0) }); if (u < 1) { c.fillStyle = "#12112f"; c.fillRect(350, 930, 580 * (1 - u), 960); } sombra(c, 260, 2036, 180); const h = t > TANCA - 0.2; gente(c, TEOP, { x: 300, suelo: 2030, alto: 960, pose: "quieto", cara: t > L ? "ahogo" : "susto", mira: 0.8, t, manoD: h ? [t > L - 0.4 ? 560 : 480, t > L - 0.4 ? 1500 : 1560] : undefined }); if (t > L - 0.1) estallido(c, 920, 1420, 120, p.rango(t, L - 0.05, L + 0.35)); letrero(c, 540, 850, t > L - 0.15 ? "LOCKED" : t > TANCA - 0.15 ? "close it" : "pick a room", 136, { fondo: t > L - 0.15 ? "#8fe05c" : "#fff", k: entra(t, t > L - 0.15 ? L - 0.1 : t > TANCA - 0.15 ? TANCA - 0.1 : f.en("pick") - 0.1), ang: -0.03 });
  });
}
