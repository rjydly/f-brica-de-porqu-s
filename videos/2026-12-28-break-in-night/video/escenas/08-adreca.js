// «Now call nine one one. And whisper your address first.» Teo, agachado, susurra la dirección al móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, movil, TEOP, habitacio, mobil911, sombra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "now@8", NOU = f.en("nine"), XIUXIUEJA = f.en("whisper"), ADRECA = f.en("address");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [XIUXIUEJA, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, { x: 60 }); c.fillStyle = "rgba(140,230,180,0.14)"; p.circulo(c, 620, 1560, 380 + 14 * w); c.fill(); sombra(c, 460, 2036, 220); gente(c, TEOP, { x: 460, suelo: 2030, alto: 1080, pose: "agachado", cara: t > XIUXIUEJA - 0.1 ? "ahogo" : "preocupado", mira: 0.7, t, manoD: [690, 1660 + 6 * w] }); movil(c, 730, 1590 + 6 * w, 0.5, t, { ang: 0.12, dentro: mobil911 }); const k = entra(t, ADRECA - 0.35); if (k > 0) bocadillo(c, 540, 1010, "24 Oak Street", 92, k, { ang: -0.02, lado: -1 }); else letrero(c, 540, 850, t > XIUXIUEJA - 0.1 ? "whisper" : "911", t > XIUXIUEJA - 0.1 ? 124 : 180, { fondo: "#fff", k: entra(t, t > XIUXIUEJA - 0.1 ? XIUXIUEJA - 0.05 : NOU - 0.05), ang: 0.03 });
  });
}
