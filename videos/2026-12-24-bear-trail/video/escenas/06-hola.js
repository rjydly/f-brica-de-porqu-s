// «Low and calm. Hello, bear. I’m just leaving, bear.» Un mando de volumen baja; luego la conversación más educada del bosque: bocadillo a bocadillo, manos abiertas y el oso que parpadea.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, bocadillo, mochila, osoPie, sombra, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "low@6", CALMA = f.en("calm"), HOLA = f.en("hello"), VOY = f.en("I'm"), FIN = f.en("leaving");
export function pinta(c, t) {
  const w = Math.sin(t * 5), v = p.suaviza(p.rango(t, HOLA - 0.35, HOLA + 0.05)), vol = p.recorrido([[f.desde, 1], [CALMA + 0.2, 0.22]])(t), k1 = p.rebota(p.rango(t, HOLA - 0.05, HOLA + 0.18)) * (1 - p.rango(t, VOY - 0.2, VOY - 0.05)), k2 = p.rebota(p.rango(t, VOY, VOY + 0.2)), par = (t - HOLA) % 1.15 > 1.0, sal = p.latido(t, HOLA + 0.7, 0.3);
  p.pantalla(c, { x: p.mezcla(330, 540, v), y: p.mezcla(1090, 1050, v), zoom: p.recorrido([[f.desde, 1.42], [HOLA - 0.35, 1.34], [HOLA + 0.05, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    bosque(c, t); sombra(c, 800, 1700, 260); osoPie(c, 800, 1690, 0.9, t, { boca: t > FIN ? "feliz" : "raya", mira: -1, miraY: 0.5, ladea: 0.1 * w, cierra: par ? 1 : 0, manoD: t > HOLA + 0.55 && t < VOY + 0.3 ? [250 + 60 * Math.sin(t * 12), -830] : undefined });
    const pr = t > FIN ? 40 * (t - FIN) : 0, x = 260 - pr; sombra(c, x, 1846, 170); mochila(c, x - 40, 1840, 880); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1840, alto: 880, quien: NORA, pose: "quieto", cara: t < HOLA ? "normal" : "contento", habla: true, mira: 1, miraY: -0.4, giro: 0.03 * w, t, manoI: [x - 150, 1480 - 26 * w], manoD: [x + 160, 1440 + 26 * w] }));
    if (v < 1) { c.save(); c.globalAlpha = 1 - v; e.objeto(c, (c) => { e.caja(c, 560, 860, 110, 560, 50, "#ffffff"); e.caja(c, 584, 1396 - 510 * vol, 62, 510 * vol, 30, vol > 0.6 ? "#ff5c5c" : "#2fc77e"); e.bola(c, 615, 1396 - 510 * vol, 56, "#ffc93c"); }); c.restore(); }
    if (k1 > 0.02 && t > HOLA - 0.05) { bocadillo(c, 370, 780, 520, 190, k1, { px: -60, py: 90 }); texto(c, 370, 784, "Hello, bear.", 82, { color: "#1f1b3d", contorno: "#ffffff", k: k1 }); } if (t > VOY) { bocadillo(c, 390, 760, 600, 220, k2, { px: -90, py: 90 }); texto(c, 390, 716, "Just leaving,", 76, { color: "#1f1b3d", contorno: "#ffffff", k: k2 }); texto(c, 390, 806, "bear.", 76, { color: "#1f1b3d", contorno: "#ffffff", k: k2 }); }
  });
}
