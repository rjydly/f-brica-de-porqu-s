// «Send this to the only person whose number you know by heart. If there is one.» Dos móviles se dan la mano; del papel sale un corazón; uno se queda mirando a cámara, pillado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { corazones, movil, papel, rayos, tira } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", UNICA = f.en("only"), CORAZON = f.en("heart"), SI = f.en("if");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde - 0.1, UNICA)), k = t > CORAZON - 0.1 ? p.rebota(p.rango(t, CORAZON - 0.1, CORAZON + 0.12)) : 0, w = Math.sin(t * 6), d = t > SI - 0.05;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [CORAZON, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    rayos(c, t, "#ff8fb0", "#ff9fbc", 1200); papel(c, 540, 1050 + 10 * w, 1.15, t, { ang: 0.04 * w, corazon: k }); const a = p.mezcla(-200, 270, u), b = p.mezcla(1280, 810, u); for (const [x, q, boca, mira] of [[a, 1, d ? "raya" : "risa", d ? 0 : 0.8], [b, -1, d ? "o" : "feliz", d ? -0.9 : -0.8]]) { for (const g of [-60, 60]) tira(c, [x + g, 1930, x + g + 10 * Math.sin(t * 8 + g), 2040], 34, "#2b2a45"); movil(c, x, 1690 - 16 * Math.abs(Math.sin(t * 6 + q)), 0.92, t, { ang: q * 0.05 * w, on: 1, boca, mira, dentro: (c) => { c.fillStyle = q > 0 ? "#ffe98a" : "#a8e6ff"; c.fillRect(-130, -270, 260, 540); } }); } if (u > 0.9) { const Y = 1780 + 26 * w; tira(c, [a + 130, 1750, 540, Y], 42, "#2b2a45"); tira(c, [b - 130, 1750, 540, Y], 42, "#2b2a45"); e.objeto(c, (c) => { e.bola(c, 526, Y, 42, "#ffe98a"); e.bola(c, 560, Y + 6, 38, "#a8e6ff"); }); } if (k > 0 && !d) corazones(c, 540, 1560, t, { n: 6, ancho: 620, alto: 520 });
  });
}
