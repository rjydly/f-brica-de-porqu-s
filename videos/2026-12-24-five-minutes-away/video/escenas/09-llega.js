// «And it works. Eight o’clock, there they are, out of breath and so, so sorry.» La puerta revienta, Teo entra derrapando, jadea y pide perdón a reverencias.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, TEO, comedor, polvo, puerta, rayas, reloj, sombra, texto, tiembla, vez } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", OCHO = f.en("eight") + 0.2, ENTRA = f.en("there"), PERDON = [vez(11, "so"), vez(11, "so", 1), f.en("sorry")];
export function pinta(c, t) {
  const [dx, dy] = tiembla(t, ENTRA, 0.45, 26), u = p.llega(p.rango(t, ENTRA, ENTRA + 0.5)), x = p.mezcla(900, 500, u), incl = PERDON.reduce((s, T) => s + p.latido(t, T + 0.12, 0.3), 0);
  p.pantalla(c, { x: p.recorrido([[f.desde, 420], [OCHO, 480], [ENTRA, 560], [f.hasta, 540]])(t) + dx, y: 1010 + dy, zoom: p.recorrido([[f.desde, 1.25], [OCHO + 0.2, 1.2], [ENTRA, 1.02], [PERDON[0], 1.05], [f.hasta + 0.3, 1.14]])(t) }, () => {
    comedor(c, t); reloj(c, 560, 740, 104, p.recorrido([[f.desde, 19.4], [OCHO, 20]])(t), { ang: t > OCHO ? 0.16 * Math.sin(t * 50) * Math.exp(-(t - OCHO) * 3) : 0 });
    puerta(c, 860, 1700, 420, 920, t < ENTRA ? 0 : p.rebota(p.rango(t, ENTRA, ENTRA + 0.18)));
    e.objeto(c, (c) => p.persona(c, e, { x: 190, suelo: 1760 - 60 * p.latido(t, ENTRA + 0.12, 0.3), alto: 900, quien: LOLA, pose: t < OCHO ? "jarras" : t < ENTRA ? "senala" : t < PERDON[0] ? "arriba" : "jarras", cara: t < ENTRA ? "listo" : t < ENTRA + 0.4 ? "susto" : "listo", mira: 1, t }));
    if (t > ENTRA) { const jad = Math.sin(t * 16), g = -0.12 * (1 - u) - 0.42 * incl; sombra(c, x, 1766, 170); e.objeto(c, (c) => { const r = p.persona(c, e, { x: x + 140 * incl, suelo: 1760 - 8 * jad, alto: 940, quien: TEO, pose: u < 0.95 ? "corre" : incl > 0.1 ? "quieto" : "agachado", cara: incl > 0.1 ? "dolor" : "ahogo", mira: -1, giro: g, sudor: true, t, ritmo: 1.5 }); }); polvo(c, x + 60, 1766, 280, p.rango(t, ENTRA + 0.15, ENTRA + 0.9)); for (let i = 0; i < 3; i++) { const k = (t * 1.8 + i / 3) % 1; if (t < PERDON[0] && u > 0.9) { c.save(); c.globalAlpha = 0.8 * (1 - k); c.fillStyle = "#fff"; p.circulo(c, x - 210 - 150 * k, 1180 - 30 * k, 24 + 40 * k); c.fill(); c.restore(); } } }
    PERDON.forEach((T, i) => texto(c, [620, 780, 640][i], [900, 780, 690][i], ["so", "so", "SORRY!"][i], [96, 120, 132][i], { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, T, T + 0.2)), ang: 0.1 * Math.sin(t * 11 + i) }));
  });
  if (t > ENTRA && t < ENTRA + 0.35) rayas(c, t, { dir: -1, n: 12 });
}
