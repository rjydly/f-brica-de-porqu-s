// «I know, it makes sense. Hot thing, cold thing. Math.» Pizarra: llama + cubito = mano feliz; un gran suspenso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, fondo, gente, hielo, letrero, llama, mano, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", CALOR = f.en("hot"), FRIO = f.en("cold"), MATES = f.en("math");
export function pinta(c, t) {
  const k = (T) => (t > T - 0.2 ? p.rebota(p.rango(t, T - 0.2, T)) : 0), w = Math.sin(t * 5), a = k(CALOR), b = k(FRIO), d = k(MATES);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CALOR, 1], [MATES, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffe0b8", "#ffd9aa", 1980, "#c98a5c"); e.objeto(c, (c) => { e.caja(c, 50, 990, 980, 640, 20, "#a8613a"); e.caja(c, 84, 1024, 912, 572, 8, "#3f7f5c"); }); c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 9; c.lineCap = "round"; c.setLineDash([26, 20]); [230, 530, 860].forEach((x, i) => { const q = p.rango(t, f.desde - 0.1 + i * 0.35, f.desde + 0.25 + i * 0.35); if (q > 0) { c.beginPath(); c.arc(x, 1300, 116, -1.57, -1.57 + 6.283 * q); c.stroke(); } }); c.setLineDash([]); if (a > 0.02) llama(c, 230, 1440, 270 * a, t, { boca: "risa" }); if (b > 0.02) hielo(c, 530, 1440, 0.72 * b, t, { ang: 0.04 * w }); if (b > 0.02) texto(c, 378, 1340, "+", 150, { color: "#fff" }); if (d > 0.02) { texto(c, 690, 1340, "=", 150, { color: "#fff" }); mano(c, 860, 1500, 0.6 * d, t, { boca: "risa", cejas: 0, rojo: 0, manga: "#ff5c8a" }); } gente(c, BRU, { x: 540, suelo: 2420, alto: 960, pose: "senala", cara: "listo", mira: 0, miraY: -0.7, giro: 0.03 * w, t }); if (d > 0.02) letrero(c, 540, 880, "genius!", 118, { fondo: "#ffd23f", k: d, ang: -0.03 });
  });
}
