// «Slide it on from the side. Slowly. Like you’re tucking in a baby. A baby made of fire.» La tapa entra de lado; la llama, con chupete, se encoge y bosteza bajo ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, cocina, gente, llama, ojos, sarten, sombra, tapa, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "slide@9", LADO = f.en("side"), BEBE = f.en("baby"), FUEGO = f.en("fire");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde, BEBE + 0.3)), n = t > f.en("tucking") - 0.1, x = p.mezcla(430, 610, u), w = Math.sin(t * 4);
  p.pantalla(c, { x: p.recorrido([[f.desde, 440], [BEBE, 500]])(t), y: p.recorrido([[f.desde, 1150], [BEBE, 1200]])(t), zoom: p.recorrido([[f.desde, 1], [LADO, 1.03], [BEBE, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    cocina(c, t, { campana: 0, a: n ? "#8f9be8" : "#9fe0d0", b: n ? "#8591e2" : "#93d8c7" }); const h = p.mezcla(430, 270, u); llama(c, p.mezcla(780, 850, u), 1440, h, t, { boca: n ? null : "risa", cejas: n ? 0 : 0.8, cierra: n && Math.sin(t * 3) > -0.3 ? 1 : 0, mira: -0.6 }); if (n) { const y = 1440 - h * 0.17; e.objeto(c, (c) => { e.bola(c, p.mezcla(780, 850, u), y, 30, "#4cc9f0"); e.bola(c, p.mezcla(780, 850, u), y, 13, "#fff"); }); } sarten(c, 740, 1430, 0.92, t); tapa(c, x - 10, 1410 - 40 * (1 - u), 0.92, t, { mira: 0.8, boca: n ? "feliz" : "raya", ang: -0.1 * (1 - u) }); sombra(c, p.mezcla(30, 170, u), 2006, 160); gente(c, SAMIR, { x: p.mezcla(30, 170, u), suelo: 2000, alto: 820, pose: "empuja", cara: n ? "contento" : "listo", mira: 0.8, giro: 0.03 * w, t, manoD: [x - 235, 1470], manoI: [x - 260, 1500] }); if (n) for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; texto(c, 900 + 60 * Math.sin(q * 5), 1190 - 190 * q, "z", 60 + 40 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
