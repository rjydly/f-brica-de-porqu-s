// «Everyone wants to check. Maybe it's just the cat. But almost everyone forgets one sound.» El gato duerme a los pies de la cama: no ha sido él.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, TEOP, habitacio, llit, gat, texto, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "everyone@2", GAT = f.en("cat"), SO = f.en("sound");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GAT, 1.07], [f.en('but') - 0.05, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("but") - 0.05; if (!n) { habitacio(c, { x: 60 }); llit(c, 420, 2020, () => gente(c, TEOP, { x: -60, suelo: 60, alto: 940, pose: "quieto", cara: t > GAT - 0.1 ? "susto" : "duda", mira: t > GAT - 0.1 ? 0.7 : -0.3, miraY: t > GAT - 0.1 ? 0.8 : 0, t })); gat(c, 700, 1850, 0.95, t); for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; texto(c, 720 + 60 * q, 1560 - 220 * q, "z", 60 + 40 * q, { color: "rgba(255,255,255," + (1 - q) + ")" }); } letrero(c, 540, 850, t > GAT - 0.1 ? "not the cat" : "the cat?", 130, { fondo: t > GAT - 0.1 ? "#ff5c5c" : "#fff", color: t > GAT - 0.1 ? "#fff" : undefined, k: entra(t, t > GAT - 0.1 ? GAT + 0.05 : f.desde + 0.1), ang: -0.03 }); return; } fondo(c, "#201f49", "#1c1b43"); for (let i = 0; i < 4; i++) { const q = (t * 0.55 + i / 4) % 1; c.strokeStyle = "rgba(255,210,63," + 0.8 * (1 - q) + ")"; c.lineWidth = 18; p.circulo(c, 540, 1480, 90 + 480 * q); c.stroke(); } texto(c, 540, 1480, "?", 300 + 16 * Math.sin(t * 5), { color: "#ffd23f", contorno: "#12112f" }); letrero(c, 540, 850, "1 sound", 150, { fondo: "#ffd23f", k: entra(t, SO - 0.3), ang: 0.03 });
  });
}
