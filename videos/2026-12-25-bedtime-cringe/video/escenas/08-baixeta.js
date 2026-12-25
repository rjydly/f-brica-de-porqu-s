// «The better they slept in the dreaming part, the quieter the alarm the next day.» Barra de sueño que sube; la alarma pierde volumen, se pone gorro y bosteza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { alarma, fondo, letrero, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "the@8", SUENO = f.en("dreaming"), BAJITO = f.en("quieter"), DIA = f.en("next");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde, SUENO + 0.4)), s = 1 - p.rango(t, SUENO, BAJITO + 0.2), w = Math.sin(t * 3), g = s <= 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [SUENO, 1], [BAJITO, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, g ? "#cfd8ff" : "#ffd0dc", g ? "#c3cdfa" : "#ffc4d2", 1600); c.fillStyle = "#8a80c8"; c.fillRect(-900, 1960, 2900, 900); e.objeto(c, (c) => { e.caja(c, 110, 1060, 150, 900, 60, "#fff"); }); c.fillStyle = "#7a9cff"; c.beginPath(); c.roundRect(130, 1080 + 860 * (1 - u), 110, 860 * u, 44); c.fill(); texto(c, 185, 1010, "dreams", 58, { color: "#1f1b3d" }); for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; c.globalAlpha = u * (1 - q); c.fillStyle = "#fff"; p.circulo(c, 185 + 26 * Math.sin(i * 2 + t), 1920 - 760 * q * u, 12); c.fill(); } c.globalAlpha = 1; sombra(c, 640, 1990, 260); alarma(c, 640, 1980, 1.35 * (1 + (g ? 0.015 * w : 0)), t, { suena: s, boca: g ? (Math.sin(t * 2.2) > 0.2 ? "o" : "feliz") : "o", cejas: g ? 0 : -0.8, cierra: g ? 1 : 0, gorro: t > BAJITO - 0.05 ? 1 : 0 }); if (t > BAJITO - 0.15) letrero(c, 560, 870, t > DIA - 0.1 ? "weee... oh." : "shhh", 124, { fondo: "#8fb4ff", k: p.rebota(p.rango(t, t > DIA - 0.1 ? DIA - 0.1 : BAJITO - 0.15, (t > DIA - 0.1 ? DIA - 0.1 : BAJITO - 0.15) + 0.2)), ang: -0.03 }); void fondo;
  });
}
