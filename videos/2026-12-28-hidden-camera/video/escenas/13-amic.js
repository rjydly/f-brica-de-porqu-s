// «Send this to whoever you're traveling with. Before they unpack.» Samir vacía la maleta por los aires; le llega el mensaje.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, pis, maleta, sombra, texto, letrero, SAMIR } from "../comun.js";
const f = voz.frase(13);
export const empieza = "send@13", AMB = f.en("whoever"), ABANS = f.en("before"), DESFA = f.en("unpack");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ABANS, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pis(c, t, { obre: 1 }); maleta(c, 330, 2080, 1.1, 0.04 * Math.sin(t * 9)); const C = ["#ff5c5c", "#ffd23f", "#8fe05c", "#a895ff", "#ff9ec2", "#4cc9f0"], stop = t > ABANS - 0.1; for (let i = 0; i < 7; i++) { const q = (t * 0.8 + i / 7) % 1, x = 330 + (i - 3) * 110 * q, y = 1720 - 900 * Math.sin(q * 3.14) + 330 * q; c.save(); c.translate(x, y); c.rotate(q * 5 + i); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[-70, -46], [-30, -56], [30, -56], [70, -46], [54, -8], [36, -14], [36, 60], [-36, 60], [-36, -14], [-54, -8]], 8), C[i % 6])); c.restore(); } sombra(c, 740, 2036, 190); gente(c, SAMIR, { x: 740, suelo: 2030, alto: 1020, pose: stop ? "quieto" : "arriba", cara: stop ? "susto" : "contento", mira: stop ? -0.6 : 0, miraY: stop ? 0.4 : 0, t, manoI: stop ? [590, 1620] : undefined }); if (stop) movil(c, 560, 1560, 0.42, t, { ang: -0.08 + 0.05 * Math.sin(t * 30) * (t < DESFA ? 1 : 0), dentro: (c) => { c.fillStyle = "#eaf6ff"; c.fillRect(-140, -250, 280, 500); e.caja(c, -100, -120, 200, 130, 26, "#7dd3a0", { grosor: 6 }); texto(c, 0, -54, "STOP", 62); } }); letrero(c, 540, 850, stop ? "not yet!" : "this one", 136, { fondo: stop ? "#ffd23f" : "#fff", k: entra(t, stop ? DESFA - 0.2 : AMB - 0.1), ang: -0.03 });
  });
}
